package com.kamal.studentmentor.controller;

import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.kamal.studentmentor.dto.FeedbackRequestDto;
import com.kamal.studentmentor.entity.MentorFeedback;
import com.kamal.studentmentor.service.MentorFeedbackService;

@RestController
@RequestMapping("/api/feedback")
public class MentorFeedbackController {

    private final MentorFeedbackService feedbackService;

    public MentorFeedbackController(MentorFeedbackService feedbackService) {
        this.feedbackService = feedbackService;
    }

    // STUDENT → SUBMIT FEEDBACK
    @PostMapping
    public MentorFeedback submitFeedback(
            Authentication auth,
            @RequestBody FeedbackRequestDto dto) {

        return feedbackService.submitFeedback(
                auth.getName(),
                dto.getSessionId(),
                dto.getRating(),
                dto.getComment()
        );
    }

    // MENTOR → VIEW FEEDBACK
    @GetMapping("/mentor")
    public List<MentorFeedback> getMentorFeedback(Authentication auth) {
        return feedbackService.getMentorFeedback(auth.getName());
    }
}
