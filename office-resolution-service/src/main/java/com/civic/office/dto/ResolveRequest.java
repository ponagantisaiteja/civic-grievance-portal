package com.civic.office.dto;

import lombok.Data;

@Data
public class ResolveRequest {
    private String resolutionRemarks;
    private String status; // optional, defaults to "RESOLVED"
}