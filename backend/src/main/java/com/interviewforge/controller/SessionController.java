package com.interviewforge.controller;

import com.interviewforge.dto.SessionCreateRequest;
import com.interviewforge.model.InterviewResponse;
import com.interviewforge.model.InterviewSession;
import com.interviewforge.service.InterviewService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/sessions")
public class SessionController {
    private final InterviewService service;

    public SessionController(InterviewService service) {
        this.service = service;
    }

    @GetMapping
    public List<InterviewSession> listSessions() {
        return service.getAllSessions();
    }

    @PostMapping
    public ResponseEntity<InterviewSession> createSession(@Valid @RequestBody SessionCreateRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.createSession(req));
    }

    @PostMapping("/{id}/complete")
    public InterviewSession completeSession(
            @PathVariable String id,
            @RequestBody(required = false) Map<String, Integer> body) {
        int seconds = body != null ? body.getOrDefault("timeSpentSeconds", 0) : 0;
        return service.completeSession(id, seconds);
    }

    @GetMapping("/{id}/responses")
    public List<InterviewResponse> getResponses(@PathVariable String id) {
        return service.getSessionResponses(id);
    }
}
