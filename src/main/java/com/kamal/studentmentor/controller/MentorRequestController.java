package com.kamal.studentmentor.controller;

import java.security.Principal;
import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.*;

import com.kamal.studentmentor.entity.MentorRequest;
import com.kamal.studentmentor.entity.MentorSession;
import com.kamal.studentmentor.service.MentorRequestService;

@RestController
@RequestMapping("/api/mentor/mentor-requests")
@CrossOrigin
public class MentorRequestController {

    private final MentorRequestService mentorRequestService;

    public MentorRequestController(MentorRequestService mentorRequestService) {
        this.mentorRequestService = mentorRequestService;
    }

    // ================= STUDENT =================

    @GetMapping("/student")
    public List<MentorRequest> studentRequests(Principal principal) {
        return mentorRequestService.getStudentRequests(principal.getName());
    }

    // ================= MENTOR =================

    @GetMapping("/all")
    public List<MentorRequest> mentorRequests(Principal principal) {
        return mentorRequestService.getMentorRequests(principal.getName());
    }

    @PostMapping("/{id}/accept")
    public MentorSession accept(
            @PathVariable Long id,
            @RequestBody Map<String, Object> body,
            Principal principal) {

        return mentorRequestService.acceptRequest(
                principal.getName(), id, body);
    }

    @PostMapping("/{id}/reject")
    public void reject(
            @PathVariable Long id,
            @RequestBody String reason,
            Principal principal) {

        mentorRequestService.rejectRequest(
                principal.getName(), id, reason);
    }

    @PostMapping("/send/{mentorId}")
    public MentorRequest sendRequest(
            @PathVariable Long mentorId,
            @RequestBody Map<String, String> body,
            Principal principal) {

        return mentorRequestService.sendRequest(
                principal.getName(),
                mentorId,
                body.get("topic"),
                body.get("message"));
    }
}
