package com.civic.office.repository;

import com.civic.office.entity.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.UUID;

public interface ComplaintRepository extends JpaRepository<Complaint, UUID> {
    List<Complaint> findByAssignedOfficeIgnoreCaseOrderByPriorityScoreDescCreatedAtDesc(String assignedOffice);
    List<Complaint> findByStatusIgnoreCaseOrderByPriorityScoreDescCreatedAtDesc(String status);
    List<Complaint> findByAssignedOfficeIgnoreCaseAndStatusIgnoreCaseOrderByPriorityScoreDescCreatedAtDesc(String assignedOffice, String status);
    List<Complaint> findAllByOrderByPriorityScoreDescCreatedAtDesc();
    // DELETE the extra @Modifying  so there is only ONE:
    @Modifying
    @Query("UPDATE Complaint c SET c.duplicateOfId = null WHERE c.duplicateOfId = :parentId")
    void clearDuplicateReferences(@Param("parentId") UUID parentId);
}