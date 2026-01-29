package com.kamal.studentmentor.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.kamal.studentmentor.entity.User;
import com.kamal.studentmentor.entity.UserProfile;

public interface UserProfileRepository
        extends JpaRepository<UserProfile, Long> {

    Optional<UserProfile> findByUser(User user);
}
