package com.kamal.studentmentor.service;

import java.util.List;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.kamal.studentmentor.dto.UserRequestDto;
import com.kamal.studentmentor.entity.User;
import com.kamal.studentmentor.repository.UserRepository;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository,
            PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Register new user
    public void register(UserRequestDto dto) {

        // Check email already exists
        if (userRepository.existsByEmail(dto.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        User user = new User();
        user.setName(dto.getName());
        user.setEmail(dto.getEmail());

        // Encrypt password
        user.setPassword(passwordEncoder.encode(dto.getPassword()));

        user.setRole(dto.getRole());
        user.setActive(true);

        userRepository.save(user);
    }

    public List<User> getAllUsers() {
        // fetch all users from users table
        return userRepository.findAll();
    }

    // -----------------------------
    // Get ONE user by ID
    // -----------------------------
    public User getUserById(Long id) {
        // find user by id
        // if not found → throw error
        return userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    // -----------------------------
    // Deactivate user (soft delete)
    // -----------------------------
    public User deactivateUser(Long id) {
        User user = getUserById(id);

        // mark user as inactive instead of deleting
        user.setActive(false);

        return userRepository.save(user);
    }

    public User getByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    public List<User> getMentors() {
        return userRepository.findByRole(com.kamal.studentmentor.entity.Role.MENTOR);
    }
}
