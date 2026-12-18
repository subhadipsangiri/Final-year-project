// Seeded technical question bank (12 questions across 4 tracks).

export const INITIAL_QUESTIONS = [
  {
    id: "Q-101",
    roleId: "backend-java",
    category: "Spring Boot",
    difficulty: "Medium",
    title: "Explain idempotent REST endpoints and how you implement them in Spring Boot.",
    prompt:
      "Why is idempotency important for autosaving interview responses? Describe how you design an endpoint (PUT or POST with composite key) to avoid duplicate rows in the database.",
    starterCode: `@PutMapping("/api/responses")\npublic ResponseEntity<ResponseDto> saveResponse(@Valid @RequestBody ResponseRequest req) {\n    // Implement idempotent upsert logic\n    return ResponseEntity.ok(service.upsertResponse(req));\n}`,
  },
  {
    id: "Q-102",
    roleId: "backend-java",
    category: "Java Core",
    difficulty: "Easy",
    title: "What is the difference between HashMap and ConcurrentHashMap in Java 17?",
    prompt:
      "Compare thread safety, locking granularity, null key/value support, and typical use cases in a multi-threaded backend service.",
    starterCode: `Map<String, Object> cache = new ConcurrentHashMap<>();\ncache.computeIfAbsent("session_1", key -> loadSession(key));`,
  },
  {
    id: "Q-103",
    roleId: "backend-java",
    category: "JPA & Data",
    difficulty: "Hard",
    title: "How do you diagnose and fix the N+1 query problem in Spring Data JPA?",
    prompt:
      "Explain what causes N+1 queries when fetching interview sessions with their responses, and compare JOIN FETCH, @EntityGraph, and batch fetching.",
    starterCode: `@Query("SELECT s FROM InterviewSession s LEFT JOIN FETCH s.responses WHERE s.id = :id")\nOptional<InterviewSession> findByIdWithResponses(@Param("id") Long id);`,
  },
  {
    id: "Q-201",
    roleId: "frontend-react",
    category: "React Hooks",
    difficulty: "Easy",
    title: "When should you use useMemo and useCallback in a React 18 application?",
    prompt:
      "Give practical examples from a searchable Question Bank or timed Interview Room. Explain the trade-offs of overusing memoization.",
    starterCode: `const filteredQuestions = useMemo(() => {\n  return questions.filter(q => q.title.toLowerCase().includes(query.toLowerCase()));\n}, [questions, query]);`,
  },
  {
    id: "Q-202",
    roleId: "frontend-react",
    category: "State Management",
    difficulty: "Medium",
    title: "How would you design a countdown timer in React without causing stale closures?",
    prompt:
      "Walk through using useEffect with setInterval, functional state updates, cleanup functions, and Pause/Reset controls.",
    starterCode: `useEffect(() => {\n  if (!isRunning) return;\n  const id = setInterval(() => {\n    setSecondsLeft(prev => Math.max(0, prev - 1));\n  }, 1000);\n  return () => clearInterval(id);\n}, [isRunning]);`,
  },
  {
    id: "Q-203",
    roleId: "frontend-react",
    category: "Architecture",
    difficulty: "Hard",
    title: "How do you handle graceful degradation when a backend microservice returns HTTP 503?",
    prompt:
      "Describe UI feedback patterns, feature flags, retry strategies, and keeping core user workflows unblocked when an AI service is offline.",
    starterCode: `if (res.status === 503) {\n  setAiStatus({ online: false, message: "AI Assistant offline (Phase 1)" });\n}`,
  },
  {
    id: "Q-301",
    roleId: "full-stack",
    category: "API Contracts",
    difficulty: "Medium",
    title: "Explain the contract-first integration approach between React and Spring Boot.",
    prompt:
      "How do DTOs, consistent JSON schemas, and HTTP status codes prevent frontend/backend drift during agile sprints?",
    starterCode: `// Sample contract: POST /api/sessions\n{\n  "roleId": "full-stack",\n  "difficulty": "Medium",\n  "durationMinutes": 20,\n  "mode": "Candidate"\n}`,
  },
  {
    id: "Q-302",
    roleId: "full-stack",
    category: "Security",
    difficulty: "Hard",
    title: "Outline how you would add JWT-based authentication to InterviewForge in Phase 2.",
    prompt:
      "Cover access vs. refresh tokens, Spring Security filter chain, role-based access (Candidate vs. Recruiter), and client-side token storage risks.",
    starterCode: `Authorization: Bearer <jwt_token>\n// Claims: sub, role (CANDIDATE | RECRUITER), exp`,
  },
  {
    id: "Q-303",
    roleId: "full-stack",
    category: "System Design",
    difficulty: "Easy",
    title: "Walk through the three-tier architecture of InterviewForge.",
    prompt:
      "Explain the responsibilities of the presentation tier (React), application tier (Spring Boot), and data tier (SQL).",
    starterCode: `Client (React 18) -> REST API (Spring Boot 3) -> Relational DB (SQL)`,
  },
  {
    id: "Q-401",
    roleId: "sql-dbms",
    category: "Normalization",
    difficulty: "Easy",
    title: "Explain First, Second, and Third Normal Form (1NF–3NF) using the InterviewForge schema.",
    prompt:
      "Why are users, job_roles, questions, interview_sessions, interview_responses, and ai_evaluations separated into distinct tables?",
    starterCode: `-- Composite unique key prevents duplicate responses\nALTER TABLE interview_responses\nADD CONSTRAINT uq_session_question UNIQUE (session_id, question_id);`,
  },
  {
    id: "Q-402",
    roleId: "sql-dbms",
    category: "SQL Queries",
    difficulty: "Medium",
    title: "Write an idempotent upsert query for interview_responses in PostgreSQL and MySQL.",
    prompt:
      "Compare PostgreSQL's ON CONFLICT ... DO UPDATE syntax with MySQL 8.0's ON DUPLICATE KEY UPDATE syntax.",
    starterCode: `-- PostgreSQL\nINSERT INTO interview_responses (session_id, question_id, answer_text, code_snippet)\nVALUES ($1, $2, $3, $4)\nON CONFLICT (session_id, question_id)\nDO UPDATE SET answer_text = EXCLUDED.answer_text,\n              code_snippet = EXCLUDED.code_snippet,\n              updated_at = NOW();`,
  },
  {
    id: "Q-403",
    roleId: "sql-dbms",
    category: "Indexing",
    difficulty: "Hard",
    title: "Design a composite B-tree index for the Question Bank multi-filter query.",
    prompt:
      "If users filter by role_id, difficulty, and category, how should you order the columns in the composite index and verify it with EXPLAIN?",
    starterCode: `CREATE INDEX idx_questions_filter\nON questions (role_id, difficulty, category);\n\nEXPLAIN SELECT * FROM questions\nWHERE role_id = 'sql-dbms' AND difficulty = 'Medium';`,
  },
];
