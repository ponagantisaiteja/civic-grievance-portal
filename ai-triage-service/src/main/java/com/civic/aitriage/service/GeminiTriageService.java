package com.civic.aitriage.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

import java.util.List;
import java.util.Map;

@Service
public class GeminiTriageService {

    @Value("${gemini.api.key}")
    private String apiKey;

    @Value("${gemini.api.url}")
    private String apiUrl;

    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();

    public JsonNode classifyComplaint(String description, String region) {
        String prompt = """
            You are a civic grievance triage assistant. Analyze this citizen complaint and respond ONLY with a valid JSON object (no markdown, no backticks) with these exact keys:
            {
              "category": "ROADS | WATER | SANITATION | ELECTRICITY | OTHER",
              "severity": "LOW | MEDIUM | HIGH | CRITICAL",
              "priorityScore": 1 to 100 integer,
              "aiSummary": "one short sentence summary",
              "assignedOffice": "specific municipal department name"
            }
            Complaint description: %s
            Region: %s
            """.formatted(description, region);

        Map<String, Object> body = Map.of(
                "contents", List.of(
                        Map.of("parts", List.of(Map.of("text", prompt)))
                )
        );

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        String url = apiUrl + "?key=" + apiKey;
        ResponseEntity<String> response = restTemplate.postForEntity(
                url, new HttpEntity<>(body, headers), String.class
        );

        try {
            JsonNode root = objectMapper.readTree(response.getBody());
            String text = root.path("candidates").get(0)
                    .path("content").path("parts").get(0)
                    .path("text").asText()
                    .replace("```json", "")
                    .replace("```", "")
                    .trim();
            return objectMapper.readTree(text);
        } catch (Exception e) {
            throw new RuntimeException("Failed to parse Gemini API response: " + e.getMessage(), e);
        }
    }
}