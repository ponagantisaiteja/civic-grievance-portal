package com.civic.aitriage.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "complaints")
@Data
public class Complaint {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    private String citizenName;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String imageUrl;
    private Double latitude;
    private Double longitude;
    private String region;

    // Populated by ai-triage-service
    private String category;
    private String severity;
    private Integer priorityScore;

    @Column(columnDefinition = "TEXT")
    private String aiSummary;

    private String assignedOffice;
    private String status;
    private UUID duplicateOfId;
    private Integer reportCount = 1;
    private String resolutionRemarks;
    private LocalDateTime createdAt;
}