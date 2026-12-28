package com.example.query.dto;

import java.util.Map;

public class AnalyticsResponseDto {
    private long totalLogs;
    private Map<String, Long> logsByLevel;   // e.g., {"ERROR": 15, "INFO": 85}
    private Map<String, Long> logsByService; // e.g., {"AuthService": 50, "PaymentService": 50}

    // Getters and Setters
    public long getTotalLogs() { return totalLogs; }
    public void setTotalLogs(long totalLogs) { this.totalLogs = totalLogs; }
    public Map<String, Long> getLogsByLevel() { return logsByLevel; }
    public void setLogsByLevel(Map<String, Long> logsByLevel) { this.logsByLevel = logsByLevel; }
    public Map<String, Long> getLogsByService() { return logsByService; }
    public void setLogsByService(Map<String, Long> logsByService) { this.logsByService = logsByService; }
}