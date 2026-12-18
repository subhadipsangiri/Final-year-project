package com.interviewforge.model;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "interview_responses", uniqueConstraints = {
    @UniqueConstraint(name = "uq_session_question", columnNames = {"session_id", "question_id"})
})
public class InterviewResponse {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "session_id", nullable = false, length = 64)
    private String sessionId;

    @Column(name = "question_id", nullable = false, length = 20)
    private String questionId;

    @Column(name = "answer_text", columnDefinition = "TEXT")
    private String answerText = "";

    @Column(name = "code_snippet", columnDefinition = "TEXT")
    private String codeSnippet = "";

    @Column(nullable = false)
    private boolean flagged = false;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt = Instant.now();

    public Long getId() { return id; }
    public String getSessionId() { return sessionId; }
    public void setSessionId(String sessionId) { this.sessionId = sessionId; }
    public String getQuestionId() { return questionId; }
    public void setQuestionId(String questionId) { this.questionId = questionId; }
    public String getAnswerText() { return answerText; }
    public void setAnswerText(String answerText) { this.answerText = answerText; }
    public String getCodeSnippet() { return codeSnippet; }
    public void setCodeSnippet(String codeSnippet) { this.codeSnippet = codeSnippet; }
    public boolean isFlagged() { return flagged; }
    public void setFlagged(boolean flagged) { this.flagged = flagged; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
}
