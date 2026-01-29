package com.kamal.studentmentor.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.kamal.studentmentor.entity.MentorSession;
import com.kamal.studentmentor.entity.User;

public interface MentorSessionRepository extends JpaRepository<MentorSession, Long> {

    List<MentorSession> findByMentorEmail(String email);

    List<MentorSession> findByStudentEmail(String email);

    // For Conflict Checking
    List<MentorSession> findByStudentAndMeetingTimeAfter(User student, java.time.LocalDateTime now);

    // STUDENT accepted sessions
    long countByStudent(User student);

    // MENTOR accepted sessions
    long countByMentor(User mentor);
}
