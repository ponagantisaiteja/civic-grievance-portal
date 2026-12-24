package com.civic.office.controller;

import com.civic.office.dto.ResolveRequest;
import com.civic.office.entity.Complaint;
import com.civic.office.repository.ComplaintRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/office/complaints")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class OfficeComplaintController {

    private final ComplaintRepository complaintRepository;

    // GET /api/office/complaints?office=Waste Management&status=TRIAGED
    @GetMapping
    public ResponseEntity<List<Complaint>> getComplaints(
            @RequestParam(required = false) String office,
            @RequestParam(required = false) String status) {

        if (office != null && status != null) {
            return ResponseEntity.ok(
                    complaintRepository.findByAssignedOfficeIgnoreCaseAndStatusIgnoreCaseOrderByPriorityScoreDescCreatedAtDesc(office, status)
            );
        } else if (office != null) {
            return ResponseEntity.ok(
                    complaintRepository.findByAssignedOfficeIgnoreCaseOrderByPriorityScoreDescCreatedAtDesc(office)
            );
        } else if (status != null) {
            return ResponseEntity.ok(
                    complaintRepository.findByStatusIgnoreCaseOrderByPriorityScoreDescCreatedAtDesc(status)
            );
        }
        return ResponseEntity.ok(complaintRepository.findAllByOrderByPriorityScoreDescCreatedAtDesc());
    }

    // PATCH /api/office/complaints/{id}/resolve
    @PatchMapping("/{id}/resolve")
    public ResponseEntity<Complaint> resolveComplaint(
            @PathVariable UUID id,
            @RequestBody ResolveRequest request) {

        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Complaint not found: " + id));

        complaint.setResolutionRemarks(request.getResolutionRemarks());
        complaint.setStatus(request.getStatus() != null ? request.getStatus().toUpperCase() : "RESOLVED");

        return ResponseEntity.ok(complaintRepository.save(complaint));
    }

    // DELETE /api/office/complaints/{id}
    // DELETE /api/office/complaints/{id}
    @DeleteMapping("/{id}")
    @Transactional
    public ResponseEntity<Void> deleteComplaint(@PathVariable UUID id) {
        if (!complaintRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        complaintRepository.clearDuplicateReferences(id);
        complaintRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}