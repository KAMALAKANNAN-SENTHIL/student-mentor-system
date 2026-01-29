	package com.kamal.studentmentor.dto;

public class DashboardResponseDto {

    private long totalRequests;
    private long pendingRequests;
    private long acceptedSessions;

    public DashboardResponseDto(
            long totalRequests,
            long pendingRequests,
            long acceptedSessions) {
        this.totalRequests = totalRequests;
        this.pendingRequests = pendingRequests;
        this.acceptedSessions = acceptedSessions;
    }

    public long getTotalRequests() { return totalRequests; }
    public long getPendingRequests() { return pendingRequests; }
    public long getAcceptedSessions() { return acceptedSessions; }
}
