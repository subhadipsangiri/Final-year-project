INSERT INTO users (full_name, email, role_type) VALUES
('Subhadip Sangiri', 'subhadip@interviewforge.local', 'CANDIDATE');

INSERT INTO job_roles (id, name, short_name, description, color) VALUES
('backend-java', 'Backend Java', 'Java / Spring', 'Java 17, Spring Boot 3, REST APIs, JPA, concurrency & JVM.', 'indigo'),
('frontend-react', 'Frontend React', 'React 18 / UI', 'Hooks, state management, rendering optimization & Tailwind CSS.', 'sky'),
('full-stack', 'Full Stack', 'Full Stack', 'End-to-end architecture, API contracts, auth & system design.', 'emerald'),
('sql-dbms', 'SQL & DBMS', 'SQL / DBMS', '3NF normalization, indexing, ACID transactions & query tuning.', 'amber');

INSERT INTO questions (id, role_id, category, difficulty, title, prompt, starter_code, is_bookmarked) VALUES
('Q-101', 'backend-java', 'Spring Boot', 'Medium', 'Explain idempotent REST endpoints and how you implement them in Spring Boot.', 'Why is idempotency important for autosaving interview responses?', '@PutMapping("/api/responses")', TRUE),
('Q-102', 'backend-java', 'Java Core', 'Easy', 'What is the difference between HashMap and ConcurrentHashMap in Java 17?', 'Compare thread safety, locking granularity, and null key/value support.', 'Map<String, Object> cache = new ConcurrentHashMap<>();', FALSE),
('Q-103', 'backend-java', 'JPA & Data', 'Hard', 'How do you diagnose and fix the N+1 query problem in Spring Data JPA?', 'Compare JOIN FETCH, @EntityGraph, and batch fetching.', 'SELECT s FROM InterviewSession s LEFT JOIN FETCH s.responses', FALSE),
('Q-201', 'frontend-react', 'React Hooks', 'Easy', 'When should you use useMemo and useCallback in a React 18 application?', 'Give practical examples from the Question Bank.', 'const list = useMemo(() => filter(items), [items]);', FALSE),
('Q-301', 'full-stack', 'API Contracts', 'Medium', 'Explain the contract-first integration approach between React and Spring Boot.', 'How do DTOs and HTTP status codes prevent drift?', '// POST /api/sessions', FALSE),
('Q-401', 'sql-dbms', 'Normalization', 'Easy', 'Explain 1NF-3NF using the InterviewForge schema.', 'Why are the 6 entities separated into distinct tables?', 'UNIQUE (session_id, question_id)', FALSE),
('Q-402', 'sql-dbms', 'SQL Queries', 'Medium', 'Write an idempotent upsert query for interview_responses.', 'Compare PostgreSQL ON CONFLICT with MySQL ON DUPLICATE KEY UPDATE.', 'ON CONFLICT (session_id, question_id) DO UPDATE', TRUE);
