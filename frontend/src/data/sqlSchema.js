// Reference metadata for the 6-table relational SQL schema (3NF).

export const SQL_SCHEMA = [
  {
    table: "users",
    description: "Candidate, recruiter, and administrator accounts.",
    columns: [
      { name: "id", type: "BIGINT PK", note: "Auto-increment / Identity" },
      { name: "full_name", type: "VARCHAR(120)", note: "NOT NULL" },
      { name: "email", type: "VARCHAR(160)", note: "UNIQUE, NOT NULL" },
      { name: "role_type", type: "VARCHAR(20)", note: "CANDIDATE | RECRUITER | ADMIN" },
    ],
  },
  {
    table: "job_roles",
    description: "Engineering role/track definitions used to organize interviews.",
    columns: [
      { name: "id", type: "VARCHAR(40) PK", note: "e.g., backend-java" },
      { name: "name", type: "VARCHAR(100)", note: "NOT NULL" },
      { name: "description", type: "TEXT", note: "Track overview" },
    ],
  },
  {
    table: "questions",
    description: "Role-linked technical questions with category and difficulty metadata.",
    columns: [
      { name: "id", type: "VARCHAR(20) PK", note: "e.g., Q-101" },
      { name: "role_id", type: "VARCHAR(40) FK", note: "References job_roles(id)" },
      { name: "category", type: "VARCHAR(60)", note: "Indexed" },
      { name: "difficulty", type: "VARCHAR(15)", note: "Easy | Medium | Hard" },
      { name: "title", type: "VARCHAR(255)", note: "NOT NULL" },
      { name: "is_bookmarked", type: "BOOLEAN", note: "Default FALSE" },
    ],
  },
  {
    table: "interview_sessions",
    description: "Session ownership, configuration, timing, and lifecycle status.",
    columns: [
      { name: "id", type: "UUID PK", note: "Unique session identifier" },
      { name: "user_id", type: "BIGINT FK", note: "References users(id)" },
      { name: "role_id", type: "VARCHAR(40) FK", note: "References job_roles(id)" },
      { name: "difficulty", type: "VARCHAR(15)", note: "All | Easy | Medium | Hard" },
      { name: "duration_minutes", type: "INT", note: "Configured timer" },
      { name: "status", type: "VARCHAR(20)", note: "IN_PROGRESS | COMPLETED" },
      { name: "time_spent_seconds", type: "INT", note: "Recorded on completion" },
    ],
  },
  {
    table: "interview_responses",
    description: "Written answers and code/SQL snippets associated with session questions.",
    columns: [
      { name: "id", type: "BIGINT PK", note: "Auto-increment" },
      { name: "session_id", type: "UUID FK", note: "References interview_sessions(id)" },
      { name: "question_id", type: "VARCHAR(20) FK", note: "References questions(id)" },
      { name: "answer_text", type: "TEXT", note: "Written explanation" },
      { name: "code_snippet", type: "TEXT", note: "Code or SQL response" },
      { name: "flagged", type: "BOOLEAN", note: "Default FALSE" },
      { name: "UNIQUE(session_id, question_id)", type: "CONSTRAINT", note: "Enables idempotent upsert" },
    ],
  },
  {
    table: "ai_evaluations",
    description: "Isolated storage for AI evaluation state and future Phase-2 scoring.",
    columns: [
      { name: "id", type: "BIGINT PK", note: "Auto-increment" },
      { name: "response_id", type: "BIGINT FK", note: "References interview_responses(id)" },
      { name: "status", type: "VARCHAR(30)", note: "OFFLINE_PHASE_1" },
      { name: "score", type: "DECIMAL(4,2)", note: "NULL in Phase 1" },
      { name: "feedback", type: "TEXT", note: "Deferred to Phase 2 LLM" },
    ],
  },
];
