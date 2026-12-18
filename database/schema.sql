-- InterviewForge 6-table 3NF Relational Schema Reference (PostgreSQL / MySQL adaptable)
CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(160) NOT NULL UNIQUE,
    role_type VARCHAR(20) NOT NULL DEFAULT 'CANDIDATE'
);

CREATE TABLE job_roles (
    id VARCHAR(40) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    short_name VARCHAR(60),
    description TEXT,
    color VARCHAR(20)
);

CREATE TABLE questions (
    id VARCHAR(20) PRIMARY KEY,
    role_id VARCHAR(40) NOT NULL REFERENCES job_roles(id),
    category VARCHAR(60) NOT NULL,
    difficulty VARCHAR(15) NOT NULL,
    title VARCHAR(255) NOT NULL,
    prompt TEXT,
    starter_code TEXT,
    is_bookmarked BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE INDEX idx_questions_filter ON questions (role_id, difficulty, category);

CREATE TABLE interview_sessions (
    id VARCHAR(64) PRIMARY KEY,
    user_id BIGINT REFERENCES users(id),
    role_id VARCHAR(40) NOT NULL REFERENCES job_roles(id),
    difficulty VARCHAR(15) NOT NULL DEFAULT 'All',
    mode VARCHAR(20) NOT NULL DEFAULT 'Candidate',
    duration_minutes INT NOT NULL DEFAULT 15,
    status VARCHAR(20) NOT NULL DEFAULT 'IN_PROGRESS',
    time_spent_seconds INT NOT NULL DEFAULT 0,
    question_ids TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP
);

CREATE TABLE interview_responses (
    id BIGSERIAL PRIMARY KEY,
    session_id VARCHAR(64) NOT NULL REFERENCES interview_sessions(id),
    question_id VARCHAR(20) NOT NULL REFERENCES questions(id),
    answer_text TEXT,
    code_snippet TEXT,
    flagged BOOLEAN NOT NULL DEFAULT FALSE,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_session_question UNIQUE (session_id, question_id)
);

CREATE TABLE ai_evaluations (
    id BIGSERIAL PRIMARY KEY,
    response_id BIGINT NOT NULL REFERENCES interview_responses(id),
    status VARCHAR(30) NOT NULL DEFAULT 'OFFLINE_PHASE_1',
    score DECIMAL(4,2),
    feedback TEXT
);
