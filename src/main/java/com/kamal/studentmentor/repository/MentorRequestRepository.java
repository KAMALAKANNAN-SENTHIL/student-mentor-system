package com.kamal.studentmentor.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.kamal.studentmentor.entity.MentorRequest;
import com.kamal.studentmentor.entity.MentorRequestStatus;
import com.kamal.studentmentor.entity.User;

public interface MentorRequestRepository
        extends JpaRepository<MentorRequest, Long> {

	List<MentorRequest> findByStudent(User student);
	List<MentorRequest> findByMentor(User mentor);
	
	List<MentorRequest> findByMentorAndStatus(
            User mentor,
            MentorRequestStatus status
    );

    boolean existsByStudentAndMentorAndStatus(
        User student,
        User mentor,
        MentorRequestStatus status
    );
    long countByStudent(User student);
    long countByStudentAndStatus(User student, MentorRequestStatus status);

    long countByMentor(User mentor);
    long countByMentorAndStatus(User mentor, MentorRequestStatus status);

}
