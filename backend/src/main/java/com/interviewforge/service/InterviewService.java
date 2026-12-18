package com.interviewforge.service;

import com.interviewforge.dto.ResponseUpsertRequest;
import com.interviewforge.dto.SessionCreateRequest;
import com.interviewforge.model.InterviewResponse;
import com.interviewforge.model.InterviewSession;
import com.interviewforge.model.JobRole;
import com.interviewforge.model.Question;
import com.interviewforge.repository.InterviewResponseRepository;
import com.interviewforge.repository.InterviewSessionRepository;
import com.interviewforge.repository.JobRoleRepository;
import com.interviewforge.repository.QuestionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Service
public class InterviewService {
    private final JobRoleRepository roleRepo;
    private final QuestionRepository questionRepo;
    private final InterviewSessionRepository sessionRepo;
    private final InterviewResponseRepository responseRepo;

    public InterviewService(
            JobRoleRepository roleRepo,
            QuestionRepository questionRepo,
            InterviewSessionRepository sessionRepo,
            InterviewResponseRepository responseRepo) {
        this.roleRepo = roleRepo;
        this.questionRepo = questionRepo;
        this.sessionRepo = sessionRepo;
        this.responseRepo = responseRepo;
    }

    public List<JobRole> getAllRoles() {
        return roleRepo.findAll();
    }

    public List<Question> getQuestions(String roleId, String difficulty) {
        boolean hasRole = roleId != null && !roleId.isBlank() && !"all".equalsIgnoreCase(roleId);
        boolean hasDiff = difficulty != null && !difficulty.isBlank() && !"All".equalsIgnoreCase(difficulty);
        if (hasRole && hasDiff) return questionRepo.findByRoleIdAndDifficulty(roleId, difficulty);
        if (hasRole) return questionRepo.findByRoleId(roleId);
        if (hasDiff) return questionRepo.findByDifficulty(difficulty);
        return questionRepo.findAll();
    }

    @Transactional
    public Question toggleBookmark(String questionId) {
        Question q = questionRepo.findById(questionId)
                .orElseThrow(() -> new IllegalArgumentException("Question not found: " + questionId));
        q.setBookmarked(!q.isBookmarked());
        return questionRepo.save(q);
    }

    @Transactional
    public InterviewSession createSession(SessionCreateRequest req) {
        InterviewSession s = new InterviewSession();
        s.setRoleId(req.roleId());
        s.setDifficulty(req.difficulty() == null ? "All" : req.difficulty());
        s.setMode(req.mode() == null ? "Candidate" : req.mode());
        s.setDurationMinutes(req.durationMinutes() == null ? 15 : req.durationMinutes());
        if (req.questionIds() != null && !req.questionIds().isEmpty()) {
            s.setQuestionIds(String.join(",", req.questionIds()));
        }
        return sessionRepo.save(s);
    }

    public List<InterviewSession> getAllSessions() {
        return sessionRepo.findAllByOrderByCreatedAtDesc();
    }

    @Transactional
    public InterviewSession completeSession(String sessionId, int timeSpentSeconds) {
        InterviewSession s = sessionRepo.findById(sessionId)
                .orElseThrow(() -> new IllegalArgumentException("Session not found: " + sessionId));
        s.setStatus("COMPLETED");
        s.setTimeSpentSeconds(Math.max(0, timeSpentSeconds));
        s.setCompletedAt(Instant.now());
        return sessionRepo.save(s);
    }

    @Transactional
    public InterviewResponse upsertResponse(ResponseUpsertRequest req) {
        InterviewResponse r = responseRepo
                .findBySessionIdAndQuestionId(req.sessionId(), req.questionId())
                .orElseGet(() -> {
                    InterviewResponse created = new InterviewResponse();
                    created.setSessionId(req.sessionId());
                    created.setQuestionId(req.questionId());
                    return created;
                });
        r.setAnswerText(req.answerText() == null ? "" : req.answerText());
        r.setCodeSnippet(req.codeSnippet() == null ? "" : req.codeSnippet());
        r.setFlagged(req.flagged());
        r.setUpdatedAt(Instant.now());
        return responseRepo.save(r);
    }

    public List<InterviewResponse> getSessionResponses(String sessionId) {
        return responseRepo.findBySessionId(sessionId);
    }
}
