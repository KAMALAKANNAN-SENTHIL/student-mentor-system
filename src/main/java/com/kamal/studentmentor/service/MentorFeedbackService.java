package com.kamal.studentmentor.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.kamal.studentmentor.entity.MentorFeedback;
import com.kamal.studentmentor.entity.MentorSession;
import com.kamal.studentmentor.entity.Role;
import com.kamal.studentmentor.entity.User;
import com.kamal.studentmentor.repository.MentorFeedbackRepository;
import com.kamal.studentmentor.repository.MentorSessionRepository;

@Service
public class MentorFeedbackService {

    private final MentorFeedbackRepository feedbackRepo;
    private final MentorSessionRepository sessionRepo;
    private final UserService userService;

    public MentorFeedbackService(
            MentorFeedbackRepository feedbackRepo,
            MentorSessionRepository sessionRepo,
            UserService userService) {
        this.feedbackRepo = feedbackRepo;
        this.sessionRepo = sessionRepo;
        this.userService = userService;
    }

    public MentorFeedback submitFeedback(
            String studentEmail,
            Long sessionId,
            int rating,
            String comment) {

        User student = userService.getByEmail(studentEmail);
        if (student.getRole() != Role.STUDENT) {
            throw new RuntimeException("Only students can give feedback");
        }

        MentorSession session = sessionRepo.findById(sessionId)
                .orElseThrow(() -> new RuntimeException("Session not found"));

        MentorFeedback feedback = new MentorFeedback();
        feedback.setSession(session);
        feedback.setMentor(session.getMentor());
        feedback.setStudent(student);
        feedback.setRating(rating);
        feedback.setComment(comment);

        return feedbackRepo.save(feedback);
    }

    public List<MentorFeedback> getMentorFeedback(String mentorEmail) {
        User mentor = userService.getByEmail(mentorEmail);
        return feedbackRepo.findByMentor(mentor);
    }
}
