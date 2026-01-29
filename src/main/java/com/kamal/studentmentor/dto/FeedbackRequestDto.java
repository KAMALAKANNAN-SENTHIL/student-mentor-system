package com.kamal.studentmentor.dto;

public class FeedbackRequestDto {

    private Long sessionId;
    private int rating;
    private String comment;

    public Long getSessionId() { return sessionId; }
    public int getRating() { return rating; }
    public String getComment() { return comment; }
}
