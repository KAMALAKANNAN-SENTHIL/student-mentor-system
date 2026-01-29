package com.kamal.studentmentor.controller;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.kamal.studentmentor.dto.LoginRequestDto;
import com.kamal.studentmentor.dto.UserRequestDto;
import com.kamal.studentmentor.dto.UserResponseDto;
import com.kamal.studentmentor.service.AuthService;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    // Register user
    @PostMapping("/register")
    public UserResponseDto register(@RequestBody UserRequestDto dto) {
        return authService.register(dto);
    }

    // Login user
    @PostMapping("/login")
    public UserResponseDto login(@RequestBody LoginRequestDto request) {
        return authService.login(request);
    }
}
