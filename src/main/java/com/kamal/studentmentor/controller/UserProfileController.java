package com.kamal.studentmentor.controller;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.kamal.studentmentor.dto.UpdateProfileRequestDto;
import com.kamal.studentmentor.entity.UserProfile;
import com.kamal.studentmentor.service.UserProfileService;

@RestController
@RequestMapping("/api/profile")
public class UserProfileController {

    private final UserProfileService userProfileService;

    public UserProfileController(UserProfileService userProfileService) {
        this.userProfileService = userProfileService;
    }

    // =========================
    // GET MY PROFILE
    // =========================
    @GetMapping("/me")
    public UserProfile getMyProfile(Authentication authentication) {
        return userProfileService.getMyProfile(authentication.getName());
    }

    // =========================
    // UPDATE MY PROFILE
    // =========================
    @PutMapping("/me")
    public UserProfile updateMyProfile(
            Authentication authentication,
            @RequestBody UpdateProfileRequestDto dto) {

        return userProfileService.updateProfile(
                authentication.getName(),
                dto
        );
    }
}
