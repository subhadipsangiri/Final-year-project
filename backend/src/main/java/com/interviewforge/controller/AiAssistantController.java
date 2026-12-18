package com.interviewforge.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.Instant;
import java.util.Map;

/**
 * Phase 1 AI-offline boundary controller.
 * Returns deterministic HTTP 503 while app.ai-assistant.enabled=false.
 */
@RestController
@RequestMapping("/api/ai")
public class AiAssistantController {

    @Value("${app.ai-assistant.enabled:false}")
    private boolean aiEnabled;

    private ResponseEntity<Map<String, Object>> disabledResponse() {
        return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body(Map.of(
            "timestamp", Instant.now().toString(),
            "status", 503,
            "error", "Service Unavailable",
            "code", "AI_ASSISTANT_OFFLINE",
            "property", "app.ai-assistant.enabled=false",
            "message", "AI scoring, hints, and adaptive follow-up generation are deferred to Phase 2. Core interview workflows remain operational."
        ));
    }

    @GetMapping("/status")
    public ResponseEntity<Map<String, Object>> status() {
        return aiEnabled ? ResponseEntity.ok(Map.of("status", "ONLINE")) : disabledResponse();
    }

    @PostMapping("/evaluate")
    public ResponseEntity<Map<String, Object>> evaluate() {
        return disabledResponse();
    }

    @PostMapping("/follow-up")
    public ResponseEntity<Map<String, Object>> followUp() {
        return disabledResponse();
    }

    @PostMapping("/hint")
    public ResponseEntity<Map<String, Object>> hint() {
        return disabledResponse();
    }
}
