package com.example.processor.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.processor.entity.RawLog;

@Repository
public interface RawLogRepository extends JpaRepository<RawLog, Long> {
    // Spring Data JPA magically creates this query for us!
    List<RawLog> findByStatus(String status);
}