// dto/ComplaintCreatedEvent.java
package com.civic.complaintservice.dto;

import java.util.UUID;

public record ComplaintCreatedEvent(
        UUID complaintId,
        String imageUrl,
        String description,
        double latitude,
        double longitude,
        String region
) {}