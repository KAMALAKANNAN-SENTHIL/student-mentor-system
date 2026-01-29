package com.kamal.studentmentor.entity;

import java.time.LocalDateTime;
import jakarta.persistence.*;

@Entity
@Table(name = "mentor_sessions")
public class MentorSession {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // ================= RELATIONS =================

    @ManyToOne
    @JoinColumn(name = "mentor_id", nullable = false)
    private User mentor;

    @ManyToOne
    @JoinColumn(name = "student_id", nullable = false)
    private User student;

    @OneToOne
    @JoinColumn(name = "request_id", nullable = false, unique = true)
    private MentorRequest mentorRequest;

    // ================= SESSION INFO =================

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private SessionMode mode;

    // IMPORTANT: DB column name
    @Column(name = "meeting_details", nullable = false, length = 500)
    private String details;

    @Column(nullable = false)
    private LocalDateTime meetingTime;

    // ONLINE only
    @Column(name = "meeting_link")
    private String meetingLink;

    // OFFLINE only
    @Column(name = "venue")
    private String venue;

    @Column(nullable = false)
    private Integer duration = 60; // Default 60 mins

    // ================= META =================

    @Column(nullable = false)
    private boolean active = true;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    @PrePersist
    public void onCreate() {
        this.createdAt = LocalDateTime.now();
    }

    // ================= GETTERS & SETTERS =================

    public Long getId() {
        return id;
    }

    public User getMentor() {
        return mentor;
    }

    public void setMentor(User mentor) {
        this.mentor = mentor;
    }

    public User getStudent() {
        return student;
    }

    public void setStudent(User student) {
        this.student = student;
    }

    public MentorRequest getMentorRequest() {
        return mentorRequest;
    }

    public void setMentorRequest(MentorRequest mentorRequest) {
        this.mentorRequest = mentorRequest;
    }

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

    public String getMeetingLink() {
        return meetingLink;
    }

    public void setMeetingLink(String meetingLink) {
        this.meetingLink = meetingLink;
    }

    public String getVenue() {
        return venue;
    }

    public void setVenue(String venue) {
        this.venue = venue;
    }

    public boolean isActive() {
        return active;
    }

    public void setActive(boolean active) {
        this.active = active;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public Integer getDuration() {
        return duration;
    }

    public void setDuration(Integer duration) {
        this.duration = duration;
    }
}
