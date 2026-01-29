package com.kamal.studentmentor.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

// User table represents STUDENT / MENTOR / ADMIN
@Entity
@Table(name = "users")
public class User {

    // Primary key
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // User full name
    @Column(nullable = false)
    private String name;

    // Email used for login (unique)
    @Column(nullable = false, unique = true)
    private String email;

    // Encrypted password
    @JsonIgnore
    @Column(nullable = false)
    private String password;

    // User role (STUDENT / MENTOR / ADMIN)
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role;

    // Active flag (soft delete support)
    @JsonIgnore
    @Column(nullable = false)
    private boolean active = true;

    // ===== GETTERS =====
    public Long getId() { return id; }

    public String getName() { return name; }

    public String getEmail() { return email; }

    public String getPassword() { return password; }

    public Role getRole() { return role; }

    public boolean isActive() { return active; }

    // ===== SETTERS =====
    public void setName(String name) { this.name = name; }

    public void setEmail(String email) { this.email = email; }

    public void setPassword(String password) { this.password = password; }

    public void setRole(Role role) { this.role = role; }

    public void setActive(boolean active) { this.active = active; }
}
