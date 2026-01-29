package com.kamal.studentmentor.dto;

// DTO used for login request
public class LoginRequestDto {

    // Email entered by user
    private String email;

    // Password entered by user
    private String password;

    // ===== GETTERS =====
    public String getEmail() {
        return email;
    }

    public String getPassword() {
        return password;
    }

    // ===== SETTERS =====
    public void setEmail(String email) {
        this.email = email;
    }

    public void setPassword(String password) {
        this.password = password;
    }
}
