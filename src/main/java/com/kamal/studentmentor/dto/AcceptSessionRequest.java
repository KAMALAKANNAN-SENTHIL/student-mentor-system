package com.kamal.studentmentor.dto;
import com.fasterxml.jackson.annotation.JsonFormat;
import com.kamal.studentmentor.entity.SessionMode;
import java.time.LocalDateTime;

public class AcceptSessionRequest {

    private SessionMode mode;
    private String details;

    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime meetingTime;

    public SessionMode getMode() {
        return mode;
    }

    public void setMode(SessionMode mode) {
        this.mode = mode;
    }

    public String getDetails() {
        return details;
    }

    public void setDetails(String details) {
        this.details = details;
    }

    public LocalDateTime getMeetingTime() {
        return meetingTime;
    }

    public void setMeetingTime(LocalDateTime meetingTime) {
        this.meetingTime = meetingTime;
    }
}

