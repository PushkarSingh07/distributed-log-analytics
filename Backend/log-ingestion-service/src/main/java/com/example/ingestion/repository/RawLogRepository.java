package com.example.ingestion.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.ingestion.entity.RawLog;

@Repository
public interface RawLogRepository extends JpaRepository<RawLog, Long> {
    // Spring Boot automatically provides save(), findAll(), findById(), etc.
    // We will add custom queries in the Query Service later.
}