package com.civic.office.repository;

import com.civic.office.entity.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface ComplaintRepository extends JpaRepository<Complaint, UUID> {
    List<Complaint> findByAssignedOfficeIgnoreCaseOrderByPriorityScoreDescCreatedAtDesc(String assignedOffice);
    List<Complaint> findByStatusIgnoreCaseOrderByPriorityScoreDescCreatedAtDesc(String status);
    List<Complaint> findByAssignedOfficeIgnoreCaseAndStatusIgnoreCaseOrderByPriorityScoreDescCreatedAtDesc(String assignedOffice, String status);
    List<Complaint> findAllByOrderByPriorityScoreDescCreatedAtDesc();
}