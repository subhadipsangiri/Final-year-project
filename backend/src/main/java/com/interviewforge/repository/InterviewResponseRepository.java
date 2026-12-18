package com.interviewforge.repository;

import com.interviewforge.model.InterviewResponse;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface InterviewResponseRepository extends JpaRepository<InterviewResponse, Long> {
    Optional<InterviewResponse> findBySessionIdAndQuestionId(String sessionId, String questionId);
    List<InterviewResponse> findBySessionId(String sessionId);
}
