# InterviewForge — Full-Stack (React 18 + Java 17 Spring Boot 3 + SQL)

Complete, modular project combining both the frontend and backend layers in a clean, easy-to-explain structure.

## Folder Structure

- `frontend/` — React 18 + Vite + Tailwind CSS + Lucide React (`http://localhost:5173`)
- `backend/` — Java 17 + Spring Boot 3 + Spring Data JPA + H2 (`http://localhost:8080`)
- `database/schema.sql` — Reference 6-table 3NF SQL DDL

## How to Run Both in VS Code

### 1. Start the Java Backend
```bash
cd backend
mvn spring-boot:run
```
Runs at `http://localhost:8080`. Verify:
- `GET http://localhost:8080/api/roles` → `200 OK`
- `GET http://localhost:8080/api/questions` → `200 OK`
- `GET http://localhost:8080/api/ai/status` → `503 Service Unavailable` (Phase 1 AI-offline boundary)
- H2 Console: `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:mem:interviewforge`, user: `sa`, empty password)

### 2. Start the React Frontend (in a second terminal)
```bash
cd frontend
npm install
npm run dev
```
Runs at `http://localhost:5173`.
