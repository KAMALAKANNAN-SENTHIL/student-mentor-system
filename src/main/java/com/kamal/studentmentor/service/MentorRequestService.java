package com.kamal.studentmentor.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.kamal.studentmentor.entity.MentorRequest;
import com.kamal.studentmentor.entity.MentorRequestStatus;
import com.kamal.studentmentor.entity.MentorSession;
import com.kamal.studentmentor.entity.SessionMode;
import com.kamal.studentmentor.entity.User;
import com.kamal.studentmentor.repository.MentorRequestRepository;
import com.kamal.studentmentor.repository.MentorSessionRepository;
import com.kamal.studentmentor.repository.UserRepository;

@Service
@Transactional
public class MentorRequestService {

    private final MentorRequestRepository mentorRequestRepository;
    private final MentorSessionRepository mentorSessionRepository;
    private final UserRepository userRepository;

    public MentorRequestService(
            MentorRequestRepository mentorRequestRepository,
            MentorSessionRepository mentorSessionRepository,
            UserRepository userRepository) {

        this.mentorRequestRepository = mentorRequestRepository;
        this.mentorSessionRepository = mentorSessionRepository;
        this.userRepository = userRepository;
    }

    // ================= STUDENT =================

    public MentorRequest sendRequest(
            String studentEmail,
            Long mentorId,
            String topic,
            String message) {

        User student = userRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        User mentor = userRepository.findById(mentorId)
                .orElseThrow(() -> new RuntimeException("Mentor not found"));

        MentorRequest req = new MentorRequest();
        req.setStudent(student);
        req.setMentor(mentor);
        req.setTopic(topic);
        req.setMessage(message);
        req.setStatus(MentorRequestStatus.PENDING);

        return mentorRequestRepository.save(req);
    }

    public List<MentorRequest> getStudentRequests(String studentEmail) {
        User student = userRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        return mentorRequestRepository.findByStudent(student);
    }

    // ================= MENTOR =================

    public List<MentorRequest> getMentorRequests(String mentorEmail) {
        User mentor = userRepository.findByEmail(mentorEmail)
                .orElseThrow(() -> new RuntimeException("Mentor not found"));

        return mentorRequestRepository.findByMentor(mentor);
    }

    public MentorSession acceptRequest(
            String mentorEmail,
            Long requestId,
            Map<String, Object> body) {

        User mentor = userRepository.findByEmail(mentorEmail)
                .orElseThrow(() -> new RuntimeException("Mentor not found"));

        MentorRequest request = mentorRequestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found"));

        if (!request.getMentor().getId().equals(mentor.getId())) {
            throw new RuntimeException("Unauthorized");
        }

        if (request.getStatus() != MentorRequestStatus.PENDING) {
            throw new RuntimeException("Request already processed");
        }

        SessionMode mode = SessionMode.valueOf(body.get("mode").toString());
        String details = body.get("details").toString();
        String meetingTimeStr = body.get("meetingTime").toString();
        // Handle ISO 8601 format (e.g., 2023-10-27T10:00:00.000Z)
        LocalDateTime meetingTime;
        if (meetingTimeStr.endsWith("Z")) {
            meetingTime = java.time.ZonedDateTime.parse(meetingTimeStr).toLocalDateTime();
        } else {
            meetingTime = LocalDateTime.parse(meetingTimeStr);
        }

        // Duration & Conflict Check
        int duration = body.containsKey("duration") ? Integer.parseInt(body.get("duration").toString()) : 60;
        LocalDateTime endTime = meetingTime.plusMinutes(duration);

        List<MentorSession> studentSessions = mentorSessionRepository.findByStudentAndMeetingTimeAfter(
                request.getStudent(), LocalDateTime.now());

        for (MentorSession s : studentSessions) {
            LocalDateTime sStart = s.getMeetingTime();
            int sDur = s.getDuration() != null ? s.getDuration() : 60;
            LocalDateTime sEnd = sStart.plusMinutes(sDur);

            // Overlap: (StartA < EndB) and (EndA > StartB)
            if (meetingTime.isBefore(sEnd) && endTime.isAfter(sStart)) {
                throw new RuntimeException("Student has another session scheduled at this time.");
            }
        }

        MentorSession session = new MentorSession();
        session.setMentor(mentor);
        session.setStudent(request.getStudent());
        session.setMentorRequest(request);
        session.setMode(mode);
        session.setDetails(details);
        session.setMeetingTime(meetingTime);
        session.setDuration(duration);

        // IMPORTANT FIX
        if (mode == SessionMode.ONLINE) {
            session.setMeetingLink(details);
            session.setVenue(null);
        } else {
            session.setVenue(details);
            session.setMeetingLink(null);
        }

        request.setStatus(MentorRequestStatus.ACCEPTED);
        mentorRequestRepository.save(request);

        return mentorSessionRepository.save(session);
    }

    public void rejectRequest(
            String mentorEmail,
            Long requestId,
            String reason) {

        User mentor = userRepository.findByEmail(mentorEmail)
                .orElseThrow(() -> new RuntimeException("Mentor not found"));

        MentorRequest request = mentorRequestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found"));

        if (!request.getMentor().getId().equals(mentor.getId())) {
            throw new RuntimeException("Unauthorized");
        }

        request.setStatus(MentorRequestStatus.REJECTED);
        request.setRejectReason(reason);

        mentorRequestRepository.save(request);
    }
}
