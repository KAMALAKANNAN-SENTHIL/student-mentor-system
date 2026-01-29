package com.kamal.studentmentor.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.kamal.studentmentor.entity.User;
import com.kamal.studentmentor.service.UserService;

@RestController
@RequestMapping("/users")
public class UserController {

    private final UserService userService;

    // Constructor injection
    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/me")
    public Map<String, Object> me(
            @AuthenticationPrincipal UserDetails userDetails) {

        Map<String, Object> data = new HashMap<>();

        // Fetch custom user details to get Name if needed
        User user = userService.getByEmail(userDetails.getUsername());
        data.put("id", user.getId());
        data.put("name", user.getName());
        data.put("email", user.getEmail());

        data.put(
                "roles",
                userDetails.getAuthorities()
                        .stream()
                        .map(a -> a.getAuthority())
                        .toList());

        return data;
    }

    @GetMapping("/mentors")
    public List<User> getMentors() {
        return userService.getMentors();
    }

    // ----------------------------------
    // GET all users (JWT REQUIRED)
    // ----------------------------------
    @GetMapping
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }

    // ----------------------------------
    // GET user by ID (JWT REQUIRED)
    // ----------------------------------
    @GetMapping("/{id}")
    public User getUserById(@PathVariable Long id) {
        return userService.getUserById(id);
    }

    // ----------------------------------
    // Deactivate user (JWT REQUIRED)
    // ----------------------------------
    @PutMapping("/deactivate/{id}")
    public User deactivateUser(@PathVariable Long id) {
        return userService.deactivateUser(id);
    }
}
