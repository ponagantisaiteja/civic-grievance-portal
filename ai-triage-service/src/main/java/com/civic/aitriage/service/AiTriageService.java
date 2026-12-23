package com.civic.aitriage.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.List;
import java.util.Map;

@Service
public class AiTriageService {

    private static final Logger log = LoggerFactory.getLogger(AiTriageService.class);

    private final RestClient restClient;
    private final String apiKey;
    private final String apiUrl;

    public AiTriageService(
            @Value("${gemini.api.key}") String apiKey,
            @Value("${gemini.api.url}") String apiUrl) {
        this.restClient = RestClient.create();
        this.apiKey = apiKey;
        this.apiUrl = apiUrl;
    }

    public String analyzeComplaint(String title, String description) {
        String prompt = """
                Classify the following civic complaint.
                Respond ONLY with a valid JSON object using these exact keys:
                "category" (e.g., Electrical, Water, Roads, Sanitation, Other),
                "priority" (HIGH, MEDIUM, or LOW),
                "department" (short department name),
                "summary" (one short sentence).

                Title: %s
                Description: %s
                """.formatted(title, description);

        Map<String, Object> requestBody = Map.of(
                "contents", List.of(
                        Map.of("parts", List.of(Map.of("text", prompt)))
                )
        );

        try {
            Map response = restClient.post()
                    .uri(apiUrl + "?key=" + apiKey)
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(requestBody)
                    .retrieve()
                    .body(Map.class);

            if (response == null) {
                throw new IllegalStateException("Empty response from Gemini API");
            }

            List candidates = (List) response.get("candidates");
            Map content = (Map) ((Map) candidates.get(0)).get("content");
            List parts = (List) content.get("parts");
            String text = ((Map) parts.get(0)).get("text").toString();

            log.info("Gemini AI triage output: {}", text);
            return text;
        } catch (Exception ex) {
            log.error("Gemini API call failed: {}", ex.getMessage(), ex);
            throw ex;
        }
    }
}