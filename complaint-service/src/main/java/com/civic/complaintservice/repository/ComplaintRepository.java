package com.civic.complaintservice.repository;

import com.civic.complaintservice.model.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface ComplaintRepository extends JpaRepository<Complaint, UUID> {
    List<Complaint> findByUserIdOrderByCreatedAtDesc(UUID userId);
}