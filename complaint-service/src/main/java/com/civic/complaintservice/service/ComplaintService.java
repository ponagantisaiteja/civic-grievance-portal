package com.civic.complaintservice.service;

import com.civic.complaintservice.dto.ComplaintCreatedEvent;
import com.civic.complaintservice.model.Complaint;
import com.civic.complaintservice.repository.ComplaintRepository;
import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final Cloudinary cloudinary;
    private final RabbitTemplate rabbitTemplate;

    @Value("${civic.rabbitmq.exchange}")
    private String exchange;

    @Value("${civic.rabbitmq.routing-key.created}")
    private String createdRoutingKey;

    public Complaint createComplaint(
            String citizenName, String description, String region,
            double latitude, double longitude, MultipartFile image
    ) throws IOException {

        // 1. Upload image to Cloudinary
        Map<?, ?> uploadResult = cloudinary.uploader().upload(
                image.getBytes(),
                ObjectUtils.asMap("folder", "civic-grievances")
        );
        String imageUrl = uploadResult.get("secure_url").toString();

        // 2. Save complaint in Neon Postgres
        UUID id = UUID.randomUUID();
        LocalDateTime now = LocalDateTime.now();

        Complaint complaint = Complaint.builder()
                .id(id)
                .citizenName(citizenName)
                .description(description)
                .imageUrl(imageUrl)
                .latitude(latitude)
                .longitude(longitude)
                .region(region)
                .status("PENDING_AI")
                .reportCount(1)
                .createdAt(now)
                .updatedAt(now)
                .build();

        // Attach the authenticated user's ID from the JWT
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth != null && auth.getPrincipal() instanceof String userIdStr) {
            complaint.setUserId(UUID.fromString(userIdStr));
        }

        complaintRepository.save(complaint);

        // 3. Publish event to RabbitMQ for ai-triage-service
        ComplaintCreatedEvent event = new ComplaintCreatedEvent(
                id, imageUrl, description, latitude, longitude, region
        );
        rabbitTemplate.convertAndSend(exchange, createdRoutingKey, event);

        return complaint;
    }

    public Complaint getComplaintById(UUID id) {
        return complaintRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Complaint not found: " + id));
    }

    public List<Complaint> getMyComplaints(UUID userId) {
        return complaintRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }
}