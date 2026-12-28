package com.example.ingestion.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.ingestion.dto.LogRequestDto;
import com.example.ingestion.entity.RawLog;
import com.example.ingestion.repository.RawLogRepository;

@Service
public class LogIngestionService {

    @Autowired
    private RawLogRepository rawLogRepository;

    public String ingestLog(LogRequestDto logRequest) {
        RawLog log = new RawLog();
        log.setRawText(logRequest.getRawText());
        // Initially, everything else is null until the Processor Service parses it
        log.setStatus("PENDING"); 
        
        rawLogRepository.save(log);
        return "Log received and queued for processing";
    }
}