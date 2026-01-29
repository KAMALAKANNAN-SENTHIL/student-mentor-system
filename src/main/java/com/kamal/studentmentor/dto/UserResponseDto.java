package com.kamal.studentmentor.dto;

import com.kamal.studentmentor.entity.Role;

// Response sent to client
public class UserResponseDto {

    private Long id;
    private String name;
    private String email;
    private Role role;
    private String token; // JWT token

    // for register
    public UserResponseDto(Long id, String name, String email, Role role) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.role = role;
    }

    // for login
    public UserResponseDto(Long id, String name, String email, Role role, String token) {
        this(id, name, email, role);
        this.token = token;
    }

    // getters
    public Long getId() { return id; }
    public String getName() { return name; }
    public String getEmail() { return email; }
    public Role getRole() { return role; }
    public String getToken() { return token; }
}
