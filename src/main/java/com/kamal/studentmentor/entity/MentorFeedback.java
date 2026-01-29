package com.kamal.studentmentor.entity;

import jakarta.persistence.*;

@Entity
public class MentorFeedback {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private MentorSession session;

    @ManyToOne
    private User mentor;

    @ManyToOne
    private User student;

    private int rating; // 1–5

    @Column(length = 1000)
    private String comment;

    // getters & setters
    public Long getId() { return id; }
    public MentorSession getSession() { return session; }
    public void setSession(MentorSession session) { this.session = session; }
    public User getMentor() { return mentor; }
    public void setMentor(User mentor) { this.mentor = mentor; }
    public User getStudent() { return student; }
    public void setStudent(User student) { this.student = student; }
    public int getRating() { return rating; }
    public void setRating(int rating) { this.rating = rating; }
    public String getComment() { return comment; }
    public void setComment(String comment) { this.comment = comment; }
}
