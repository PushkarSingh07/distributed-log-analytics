package com.example.query.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.query.dto.AnalyticsResponseDto;
import com.example.query.entity.RawLog;
import com.example.query.service.AnalyticsService;

@RestController
@RequestMapping("/api/analytics")
@CrossOrigin(origins = "*") // Allows React frontend to call this
public class AnalyticsController {

    @Autowired
    private AnalyticsService analyticsService;

    @GetMapping("/dashboard")
    public ResponseEntity<AnalyticsResponseDto> getDashboardData() {
        AnalyticsResponseDto data = analyticsService.getAnalytics();
        return ResponseEntity.ok(data);
    }

    @GetMapping("/logs")
    public ResponseEntity<List<RawLog>> getRecentLogs(@RequestParam(defaultValue = "50") int limit) {
        List<RawLog> logs = analyticsService.getRecentLogs(limit);
        return ResponseEntity.ok(logs);
    }
}