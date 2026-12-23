package com.civic.aitriage.repository;

import com.civic.aitriage.entity.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface ComplaintRepository extends JpaRepository<Complaint, UUID> {
    List<Complaint> findByCategoryAndRegionAndIdNot(String category, String region, UUID id);
}