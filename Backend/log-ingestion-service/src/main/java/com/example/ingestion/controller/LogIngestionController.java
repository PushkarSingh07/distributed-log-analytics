package com.example.ingestion.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.ingestion.dto.LogRequestDto;
import com.example.ingestion.service.LogIngestionService;

@RestController
@RequestMapping("/api/logs")
@CrossOrigin(origins = "*") // Allows your React frontend to call this API
public class LogIngestionController {

    @Autowired
    private LogIngestionService logIngestionService;

    @PostMapping
    public ResponseEntity<String> receiveLog(@RequestBody LogRequestDto logRequest) {
        String result = logIngestionService.ingestLog(logRequest);
        return ResponseEntity.ok(result);
    }
}