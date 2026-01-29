package com.kamal.studentmentor.service;

import org.springframework.stereotype.Service;

import com.kamal.studentmentor.dto.UpdateProfileRequestDto;
import com.kamal.studentmentor.entity.User;
import com.kamal.studentmentor.entity.UserProfile;
import com.kamal.studentmentor.repository.UserProfileRepository;

@Service
public class UserProfileService {

    private final UserProfileRepository userProfileRepository;
    private final UserService userService;

    public UserProfileService(
            UserProfileRepository userProfileRepository,
            UserService userService) {
        this.userProfileRepository = userProfileRepository;
        this.userService = userService;
    }

    // GET PROFILE
    public UserProfile getMyProfile(String email) {

        User user = userService.getByEmail(email);

        return userProfileRepository.findByUser(user)
                .orElseGet(() -> {
                    UserProfile profile = new UserProfile();
                    profile.setUser(user);
                    return userProfileRepository.save(profile);
                });
    }

    // UPDATE PROFILE
    public UserProfile updateProfile(
            String email,
            UpdateProfileRequestDto dto) {

        User user = userService.getByEmail(email);

        UserProfile profile = userProfileRepository
                .findByUser(user)
                .orElse(new UserProfile());

        profile.setUser(user);
        profile.setAbout(dto.getAbout());
        profile.setSkills(dto.getSkills());
        profile.setLinkedinUrl(dto.getLinkedinUrl());
        profile.setExperience(dto.getExperience());

        return userProfileRepository.save(profile);
    }
}
