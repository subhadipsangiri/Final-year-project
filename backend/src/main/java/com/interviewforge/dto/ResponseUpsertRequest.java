package com.interviewforge.dto;

import jakarta.validation.constraints.NotBlank;

public record ResponseUpsertRequest(
    @NotBlank String sessionId,
    @NotBlank String questionId,
    String answerText,
    String codeSnippet,
    boolean flagged
) {}
