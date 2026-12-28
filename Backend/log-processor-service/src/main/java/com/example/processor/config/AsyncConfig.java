package com.example.processor.config;

import java.util.concurrent.Executor;

import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.AsyncConfigurer;
import org.springframework.scheduling.concurrent.ThreadPoolTaskExecutor;

@Configuration
public class AsyncConfig implements AsyncConfigurer {

    @Override
    public Executor getAsyncExecutor() {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
        executor.setCorePoolSize(5);      // Always keep 5 threads alive
        executor.setMaxPoolSize(10);      // Allow up to 10 threads during spikes
        executor.setQueueCapacity(100);   // Hold 100 tasks in line if all threads are busy
        executor.setThreadNamePrefix("LogProcessor-");
        executor.initialize();
        return executor;
    }
}