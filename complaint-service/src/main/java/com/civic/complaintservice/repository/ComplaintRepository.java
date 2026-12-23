// repository/ComplaintRepository.java
package com.civic.complaintservice.repository;

import com.civic.complaintservice.model.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;

public interface ComplaintRepository extends JpaRepository<Complaint, UUID> {}