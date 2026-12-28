package com.example.query.service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.query.dto.AnalyticsResponseDto;
import com.example.query.entity.RawLog;
import com.example.query.repository.LogAnalyticsRepository;

@Service
public class AnalyticsService {

    @Autowired
    private LogAnalyticsRepository logAnalyticsRepository;

    public AnalyticsResponseDto getAnalytics() {
        // 1. Fetch all processed logs from the database
        List<RawLog> processedLogs = logAnalyticsRepository.findByStatus("PROCESSED");

        AnalyticsResponseDto response = new AnalyticsResponseDto();
        response.setTotalLogs(processedLogs.size());

        if (processedLogs.isEmpty()) {
            response.setLogsByLevel(Map.of());
            response.setLogsByService(Map.of());
            return response;
        }

        // 2. Use Java Streams to group and count by Log Level (ERROR, INFO, etc.)
        Map<String, Long> byLevel = processedLogs.stream()
                .collect(Collectors.groupingBy(RawLog::getLogLevel, Collectors.counting()));
        response.setLogsByLevel(byLevel);

        // 3. Use Java Streams to group and count by Service Name
        Map<String, Long> byService = processedLogs.stream()
                .collect(Collectors.groupingBy(RawLog::getServiceName, Collectors.counting()));
        response.setLogsByService(byService);

        return response;
    }
    public List<RawLog> getRecentLogs(int limit) {
    org.springframework.data.domain.Pageable pageable = org.springframework.data.domain.PageRequest.of(0, limit);
    return logAnalyticsRepository.findByStatusOrderByCreatedAtDesc("PROCESSED", pageable);
}
    
}