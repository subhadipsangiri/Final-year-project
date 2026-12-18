package com.interviewforge.repository;

import com.interviewforge.model.InterviewSession;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface InterviewSessionRepository extends JpaRepository<InterviewSession, String> {
    List<InterviewSession> findAllByOrderByCreatedAtDesc();
}
