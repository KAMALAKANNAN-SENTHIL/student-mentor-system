package com.kamal.studentmentor.controller;

import java.security.Principal;
import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.kamal.studentmentor.entity.MentorSession;
import com.kamal.studentmentor.service.MentorSessionService;

@RestController
@RequestMapping("/api")
public class MentorSessionController {

    private final MentorSessionService mentorSessionService;

    public MentorSessionController(MentorSessionService mentorSessionService) {
        this.mentorSessionService = mentorSessionService;
    }

    // =========================
    // STUDENT → VIEW MY SESSIONS
    // =========================
    @GetMapping("/student/sessions")
    public List<MentorSession> getStudentSessions(Principal principal) {
        return mentorSessionService.getStudentSessions(principal.getName());
    }

    // =========================
    // MENTOR → VIEW MY SESSIONS
    // =========================
    @GetMapping("/mentor/sessions")
    public List<MentorSession> getMentorSessions(Principal principal) {
        return mentorSessionService.getMentorSessions(principal.getName());
    }

    @PostMapping("/{id}/cancel")
    public void cancelSession(@PathVariable Long id, Principal principal) {
        mentorSessionService.cancelSession(id, principal.getName());
    }
}
