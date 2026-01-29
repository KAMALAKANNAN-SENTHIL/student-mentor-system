package com.kamal.studentmentor.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.kamal.studentmentor.entity.User;

// Repository for User table
public interface UserRepository extends JpaRepository<User, Long> {

    // Find user by email (used for login)
    Optional<User> findByEmail(String email);

    // Check if email already exists (used during register)
    boolean existsByEmail(String email);

    // Find only active user by id
    Optional<User> findByIdAndActiveTrue(Long id);

    // Find users by role
    java.util.List<User> findByRole(com.kamal.studentmentor.entity.Role role);
}
