package com.kamal.studentmentor.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.kamal.studentmentor.entity.MentorFeedback;
import com.kamal.studentmentor.entity.User;

public interface MentorFeedbackRepository
        extends JpaRepository<MentorFeedback, Long> {

    List<MentorFeedback> findByMentor(User mentor);
}
