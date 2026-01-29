package com.kamal.studentmentor.entity;

import java.time.LocalDateTime;

import jakarta.persistence.*;

// Entity for mentor request sent by student
@Entity
@Table(name = "mentor_requests")
public class MentorRequest {

    // Primary key
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Student who sends the request
    @ManyToOne
    @JoinColumn(name = "student_id", nullable = false)
    private User student;

    // Mentor who receives the request
    @ManyToOne
    @JoinColumn(name = "mentor_id", nullable = false)
    private User mentor;

    // Request status (PENDING / APPROVED / REJECTED)
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private MentorRequestStatus status;

    // Message sent by student
    @Column(length = 500)
    private String message;

 // Learning topic (Spring Boot, DSA, ML, etc.)
    @Column(nullable = false)
    private String topic;

    // Reason if mentor rejects the request
    @Column(length = 500)
    private String rejectReason;

    // Time when request was created
    @Column(nullable = false)
    private LocalDateTime createdAt;

    // Automatically set values before saving
    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
        this.status = MentorRequestStatus.PENDING;
    }

    // ===== GETTERS =====
    public Long getId() { return id; }

    public User getStudent() { return student; }

    public User getMentor() { return mentor; }

    public MentorRequestStatus getStatus() { return status; }

    public String getMessage() { return message; }

    public String getRejectReason() { return rejectReason; }

    public LocalDateTime getCreatedAt() { return createdAt; }

    // ===== SETTERS =====
    public void setStudent(User student) { this.student = student; }

    public void setMentor(User mentor) { this.mentor = mentor; }

    public void setStatus(MentorRequestStatus status) { this.status = status; }

    public void setMessage(String message) { this.message = message; }

    public void setRejectReason(String rejectReason) {
        this.rejectReason = rejectReason;
    }
    public String getTopic() { return topic; }
    
    public void setTopic(String topic) { this.topic = topic; }

}
