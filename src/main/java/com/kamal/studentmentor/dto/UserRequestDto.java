package com.kamal.studentmentor.dto;

import com.kamal.studentmentor.entity.Role;

// DTO used when creating/registering a user
public class UserRequestDto {

    // User name
    private String name;

    // User email (login id)
    private String email;

    // Plain password (will be encrypted in service)
    private String password;

    // User role (STUDENT / MENTOR)
    private Role role;

    // ===== GETTERS =====
    public String getName() { return name; }

    public String getEmail() { return email; }

    public String getPassword() { return password; }

    public Role getRole() { return role; }

    // ===== SETTERS =====
    public void setName(String name) { this.name = name; }

    public void setEmail(String email) { this.email = email; }

    public void setPassword(String password) { this.password = password; }

    public void setRole(Role role) { this.role = role; }
}
