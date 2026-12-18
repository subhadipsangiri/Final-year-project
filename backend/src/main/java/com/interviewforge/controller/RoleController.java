package com.interviewforge.controller;

import com.interviewforge.model.JobRole;
import com.interviewforge.service.InterviewService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/roles")
public class RoleController {
    private final InterviewService service;

    public RoleController(InterviewService service) {
        this.service = service;
    }

    @GetMapping
    public Map<String, Object> listRoles() {
        List<JobRole> roles = service.getAllRoles();
        return Map.of("status", "OK", "count", roles.size(), "data", roles);
    }
}
