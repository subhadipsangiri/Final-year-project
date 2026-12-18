import { JOB_ROLES } from "./jobRoles";

// Simulated Spring Boot 3 REST API contracts displayed in the API Inspector.
export const API_ENDPOINTS = [
  {
    method: "GET",
    path: "/api/roles",
    status: 200,
    summary: "Retrieve available engineering role tracks.",
    response: {
      status: "OK",
      count: JOB_ROLES.length,
      data: JOB_ROLES.map((r) => ({ id: r.id, name: r.name })),
    },
  },
  {
    method: "GET",
    path: "/api/questions?role=backend-java&difficulty=Medium",
    status: 200,
    summary: "Search and filter technical questions from the question bank.",
    response: {
      status: "OK",
      filters: { role: "backend-java", difficulty: "Medium" },
      data: [
        {
          id: "Q-101",
          category: "Spring Boot",
          difficulty: "Medium",
          title: "Explain idempotent REST endpoints and how you implement them in Spring Boot.",
        },
      ],
    },
  },
  {
    method: "POST",
    path: "/api/sessions",
    status: 201,
    summary: "Create and initialize a new timed mock interview session.",
    response: {
      sessionId: "sess_8f42a91c",
      roleId: "full-stack",
      difficulty: "Medium",
      mode: "Candidate",
      durationMinutes: 20,
      status: "IN_PROGRESS",
      createdAt: "2026-12-17T16:58:00Z",
    },
  },
  {
    method: "PUT",
    path: "/api/responses",
    status: 200,
    summary: "Idempotently upsert written explanation, code snippet, and review flag.",
    response: {
      operation: "UPSERT_OK",
      sessionId: "sess_8f42a91c",
      questionId: "Q-101",
      flagged: false,
      savedAt: "2026-12-17T17:04:12Z",
      note: "Composite key (session_id, question_id) prevents duplicate rows.",
    },
  },
  {
    method: "GET",
    path: "/api/ai/status",
    status: 503,
    summary: "Phase 1 AI-offline boundary check (feature flag disabled).",
    response: {
      timestamp: "2026-12-17T17:05:00Z",
      status: 503,
      error: "Service Unavailable",
      code: "AI_ASSISTANT_OFFLINE",
      property: "app.ai-assistant.enabled=false",
      message:
        "AI scoring, hints, and adaptive follow-up generation are deferred to Phase 2. Core interview workflows remain fully operational.",
    },
  },
];
