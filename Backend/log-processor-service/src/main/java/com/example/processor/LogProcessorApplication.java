package com.example.processor;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableAsync // <-- ADD THIS LINE
@EnableScheduling // <-- ADD THIS LINE (so we can run it on a timer)
public class LogProcessorApplication {
    public static void main(String[] args) {
        SpringApplication.run(LogProcessorApplication.class, args);
    }
}