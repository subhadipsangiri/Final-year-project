package com.interviewforge.controller;

import com.interviewforge.model.Question;
import com.interviewforge.service.InterviewService;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/questions")
public class QuestionController {
    private final InterviewService service;

    public QuestionController(InterviewService service) {
        this.service = service;
    }

    @GetMapping
    public Map<String, Object> listQuestions(
            @RequestParam(required = false) String role,
            @RequestParam(required = false) String difficulty) {
        List<Question> items = service.getQuestions(role, difficulty);
        return Map.of("status", "OK", "count", items.size(), "data", items);
    }

    @PatchMapping("/{id}/bookmark")
    public Question toggleBookmark(@PathVariable String id) {
        return service.toggleBookmark(id);
    }
}
