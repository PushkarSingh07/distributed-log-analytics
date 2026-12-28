package com.example.processor.service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Async;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import com.example.processor.entity.RawLog;
import com.example.processor.repository.RawLogRepository;

@Service
public class LogProcessorService {

    @Autowired
    private RawLogRepository rawLogRepository;

    // This regex extracts: Timestamp, Level, Service, Message
    // Example: "2026-12-28 10:15:30 [ERROR] [AuthService] Login failed"
    private static final Pattern LOG_PATTERN = Pattern.compile(
        "^(.*?)\\s+\\[(.*?)\\]\\s+\\[(.*?)\\]\\s+(.*)$"
    );

    // Runs every 5 seconds automatically
    @Scheduled(fixedRate = 5000)
    public void processPendingLogs() {
        List<RawLog> pendingLogs = rawLogRepository.findByStatus("PENDING");
        
        if (pendingLogs.isEmpty()) {
            return; // Nothing to do
        }

        System.out.println("Found " + pendingLogs.size() + " pending logs. Processing concurrently...");

        // Process each log asynchronously using our Thread Pool
        for (RawLog log : pendingLogs) {
            parseAndSaveLogAsync(log);
        }
    }

    @Async // <-- THIS IS THE MULTITHREADING MAGIC
    public void parseAndSaveLogAsync(RawLog log) {
        try {
            Matcher matcher = LOG_PATTERN.matcher(log.getRawText());
            if (matcher.find()) {
                // Parse timestamp
                String timeStr = matcher.group(1).trim();
                LocalDateTime timestamp = LocalDateTime.parse(timeStr, DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));
                
                log.setTimestamp(timestamp);
                log.setLogLevel(matcher.group(2).trim());
                log.setServiceName(matcher.group(3).trim());
                log.setMessage(matcher.group(4).trim());
                log.setStatus("PROCESSED");

                rawLogRepository.save(log);
                System.out.println("Successfully processed log ID: " + log.getId() + " on thread: " + Thread.currentThread().getName());
            } else {
                log.setStatus("FAILED_TO_PARSE");
                rawLogRepository.save(log);
            }
        } catch (Exception e) {
            log.setStatus("ERROR");
            rawLogRepository.save(log);
            System.err.println("Error processing log ID: " + log.getId());
        }
    }
}