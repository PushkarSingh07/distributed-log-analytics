package com.example.query.repository;

import java.util.List;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.query.entity.RawLog;

@Repository
public interface LogAnalyticsRepository extends JpaRepository<RawLog, Long> {
    List<RawLog> findByStatus(String status);
    
    // This method fetches logs sorted by newest first
    List<RawLog> findByStatusOrderByCreatedAtDesc(String status, Pageable pageable);
}