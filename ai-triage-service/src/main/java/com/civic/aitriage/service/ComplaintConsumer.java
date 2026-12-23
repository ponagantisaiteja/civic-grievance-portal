package com.civic.aitriage.service;

import com.civic.aitriage.entity.Complaint;
import com.civic.aitriage.repository.ComplaintRepository;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@Service
public class ComplaintConsumer {

    private static final Logger log = LoggerFactory.getLogger(ComplaintConsumer.class);

    private final AiTriageService aiTriageService;
    private final ComplaintRepository complaintRepository;
    private final ObjectMapper objectMapper;

    public ComplaintConsumer(
            AiTriageService aiTriageService,
            ComplaintRepository complaintRepository) {
        this.aiTriageService = aiTriageService;
        this.complaintRepository = complaintRepository;
        this.objectMapper = new ObjectMapper();
    }

    @RabbitListener(queues = "${app.rabbitmq.complaint-queue}")
    public void handleComplaintCreated(Map<String, Object> payload) {
        if (payload == null || payload.isEmpty()) {
            log.warn("Received empty or null complaint payload. Skipping.");
            return;
        }

        log.info("Received complaint event: {}", payload);

        // Accept either "complaintId" (manual tests) or "id" (from complaint-service)
        String complaintIdStr = getStringValue(payload, "complaintId");
        if (complaintIdStr == null) {
            complaintIdStr = getStringValue(payload, "id");
        }
        if (complaintIdStr == null) {
            log.error("Missing required field 'complaintId' or 'id' in payload: {}", payload);
            return;
        }

        UUID complaintId = null;
        try {
            complaintId = UUID.fromString(complaintIdStr);
        } catch (IllegalArgumentException ignored) {
            // Non-UUID test ID like "201" — will create a new complaint row with a generated UUID
        }

        String title = getStringValue(payload, "title");
        if (title == null) {
            title = "Civic Complaint";
        }
        String description = getStringValue(payload, "description");
        String region = getStringValue(payload, "region");
        String citizenName = getStringValue(payload, "citizenName");
        String latStr = getStringValue(payload, "latitude");
        String lngStr = getStringValue(payload, "longitude");

        try {
            log.info("Processing AI triage for complaintId={}", complaintIdStr);

            String rawJson = aiTriageService.analyzeComplaint(title, description);
            String cleanJson = stripMarkdownFences(rawJson);

            JsonNode node = objectMapper.readTree(cleanJson);
            String category = node.path("category").asText("Other");
            String severity = node.path("priority").asText("MEDIUM").toUpperCase();
            String assignedOffice = node.path("department").asText("General");
            String aiSummary = node.path("summary").asText("");

            int priorityScore = switch (severity) {
                case "HIGH" -> 80;
                case "LOW" -> 20;
                default -> 50;
            };

            Complaint complaint = (complaintId != null
                    ? complaintRepository.findById(complaintId)
                    : Optional.<Complaint>empty())
                    .orElseGet(() -> {
                        Complaint newComplaint = new Complaint();
                        newComplaint.setCitizenName(citizenName != null ? citizenName : "Anonymous");
                        newComplaint.setDescription(description);
                        newComplaint.setLatitude(latStr != null ? Double.parseDouble(latStr) : 0.0);
                        newComplaint.setLongitude(lngStr != null ? Double.parseDouble(lngStr) : 0.0);
                        newComplaint.setCreatedAt(LocalDateTime.now());
                        return newComplaint;
                    });

            complaint.setCategory(category);
            complaint.setSeverity(severity);
            complaint.setPriorityScore(priorityScore);
            complaint.setAssignedOffice(assignedOffice);
            complaint.setAiSummary(aiSummary);
            complaint.setStatus("TRIAGED");

            if (region != null) {
                complaint.setRegion(region);
            }

            // Save first so a newly created test complaint gets a generated UUID before checking duplicates
            complaint = complaintRepository.save(complaint);

            if (complaint.getRegion() != null) {
                List<Complaint> matches = complaintRepository
                        .findByCategoryAndRegionAndIdNot(category, complaint.getRegion(), complaint.getId());

                if (!matches.isEmpty()) {
                    Complaint original = matches.get(0);
                    int currentCount = original.getReportCount() != null ? original.getReportCount() : 1;
                    original.setReportCount(currentCount + 1);
                    complaintRepository.save(original);

                    complaint.setDuplicateOfId(original.getId());
                    complaint.setStatus("DUPLICATE");
                    complaint = complaintRepository.save(complaint);

                    log.info("Duplicate detected! complaintId={} linked to originalId={}, reportCount={}",
                            complaint.getId(), original.getId(), original.getReportCount());
                }
            }

            log.info("Saved triaged complaint to Neon DB: id={}, category={}, severity={}, office={}, status={}",
                    complaint.getId(), complaint.getCategory(), complaint.getSeverity(),
                    complaint.getAssignedOffice(), complaint.getStatus());

        } catch (Exception ex) {
            log.error("Failed to process complaintId={}: {}", complaintIdStr, ex.getMessage(), ex);
        }
    }

    private String stripMarkdownFences(String text) {
        if (text == null) {
            return "{}";
        }
        return text.replaceAll("(?s)^```(?:json)?\\s*", "")
                .replaceAll("(?s)\\s*```$", "")
                .trim();
    }

    private String getStringValue(Map<String, Object> payload, String key) {
        Object value = payload.get(key);
        return value != null ? value.toString() : null;
    }
}