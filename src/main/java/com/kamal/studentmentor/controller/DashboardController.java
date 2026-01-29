package com.kamal.studentmentor.controller;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.kamal.studentmentor.dto.DashboardResponseDto;
import com.kamal.studentmentor.service.DashboardService;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping
    public DashboardResponseDto getDashboard(Authentication authentication) {
        return dashboardService.getDashboard(authentication.getName());
    }
}
