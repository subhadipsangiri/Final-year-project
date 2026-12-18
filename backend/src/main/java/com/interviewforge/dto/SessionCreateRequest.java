package com.interviewforge.dto;

import jakarta.validation.constraints.NotBlank;
import java.util.List;

public record SessionCreateRequest(
    @NotBlank String roleId,
    String difficulty,
    String mode,
    Integer durationMinutes,
    List<String> questionIds
) {}
