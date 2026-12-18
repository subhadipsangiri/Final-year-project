package com.interviewforge.controller;

import com.interviewforge.dto.ResponseUpsertRequest;
import com.interviewforge.model.InterviewResponse;
import com.interviewforge.service.InterviewService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/responses")
public class ResponseController {
    private final InterviewService service;

    public ResponseController(InterviewService service) {
        this.service = service;
    }

    @PutMapping
    public Map<String, Object> upsert(@Valid @RequestBody ResponseUpsertRequest req) {
        InterviewResponse saved = service.upsertResponse(req);
        return Map.of(
            "operation", "UPSERT_OK",
            "id", saved.getId(),
            "sessionId", saved.getSessionId(),
            "questionId", saved.getQuestionId(),
            "flagged", saved.isFlagged(),
            "savedAt", saved.getUpdatedAt().toString()
        );
    }
}
