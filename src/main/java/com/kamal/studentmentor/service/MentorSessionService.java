package com.kamal.studentmentor.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.kamal.studentmentor.entity.MentorSession;
import com.kamal.studentmentor.repository.MentorSessionRepository;

@Service
public class MentorSessionService {

    private final MentorSessionRepository mentorSessionRepository;

    public MentorSessionService(MentorSessionRepository mentorSessionRepository) {
        this.mentorSessionRepository = mentorSessionRepository;
    }

    // =========================
    // STUDENT → VIEW MY SESSIONS
    // =========================
    public List<MentorSession> getStudentSessions(String studentEmail) {
        return mentorSessionRepository.findByStudentEmail(studentEmail);
    }

    // =========================
    // MENTOR → VIEW MY SESSIONS
    // =========================
    // =========================
    // MENTOR → VIEW MY SESSIONS
    // =========================
    public List<MentorSession> getMentorSessions(String mentorEmail) {
        return mentorSessionRepository.findByMentorEmail(mentorEmail);
    }

    public void cancelSession(Long sessionId, String userEmail) {
        MentorSession session = mentorSessionRepository.findById(sessionId)
                .orElseThrow(() -> new RuntimeException("Session not found"));

        // Security Check: Only involved parties can cancel
        String sEmail = session.getStudent().getEmail();
        String mEmail = session.getMentor().getEmail();

        if (!sEmail.equals(userEmail) && !mEmail.equals(userEmail)) {
            throw new RuntimeException("Unauthorized to cancel this session");
        }

        // Actually cancel
        session.setActive(false);
        mentorSessionRepository.save(session);
    }
}
