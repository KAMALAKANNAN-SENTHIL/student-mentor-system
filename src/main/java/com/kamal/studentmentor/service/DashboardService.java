package com.kamal.studentmentor.service;

import org.springframework.stereotype.Service;

import com.kamal.studentmentor.dto.DashboardResponseDto;
import com.kamal.studentmentor.entity.MentorRequestStatus;
import com.kamal.studentmentor.entity.Role;
import com.kamal.studentmentor.entity.User;
import com.kamal.studentmentor.repository.MentorRequestRepository;
import com.kamal.studentmentor.repository.MentorSessionRepository;

@Service
public class DashboardService {

    private final UserService userService;
    private final MentorRequestRepository mentorRequestRepository;
    private final MentorSessionRepository mentorSessionRepository;

    public DashboardService(
            UserService userService,
            MentorRequestRepository mentorRequestRepository,
            MentorSessionRepository mentorSessionRepository) {

        this.userService = userService;
        this.mentorRequestRepository = mentorRequestRepository;
        this.mentorSessionRepository = mentorSessionRepository;
    }

    public DashboardResponseDto getDashboard(String email) {

        User user = userService.getByEmail(email);

        if (user.getRole() == Role.STUDENT) {

            long total = mentorRequestRepository.countByStudent(user);
            long pending = mentorRequestRepository.countByStudentAndStatus(
                    user, MentorRequestStatus.PENDING);
            long accepted = mentorSessionRepository.countByStudent(user);

            return new DashboardResponseDto(total, pending, accepted);
        }

        if (user.getRole() == Role.MENTOR) {

            long total = mentorRequestRepository.countByMentor(user);
            long pending = mentorRequestRepository.countByMentorAndStatus(
                    user, MentorRequestStatus.PENDING);
            long accepted = mentorSessionRepository.countByMentor(user);

            return new DashboardResponseDto(total, pending, accepted);
        }

        throw new RuntimeException("Invalid role");
    }
}
