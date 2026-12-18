# InterviewForge — Frontend (React 18 + Tailwind CSS)

A modular, easy-to-explain React 18 web application for configuring, conducting, and reviewing technical mock interviews.

## Quick Start

```bash
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

## Folder Responsibilities

- `src/data/` — Static seeded data matching the 6-table relational SQL schema and REST API contracts.
- `src/utils/` — Pure helper functions (`formatTime`, badge styles) and safe `localStorage` persistence.
- `src/components/layout/` — App shell navigation (`Sidebar.jsx`, `MobileHeader.jsx`).
- `src/components/common/` — Reusable feedback banners (`AiOfflineBanner.jsx`, `SaveBanner.jsx`).
- `src/views/` — One focused file per screen (Dashboard, New Interview, Question Bank, Interview Room, Transcript Review, SQL/Java API Inspector).
- `src/App.jsx` — Holds shared state (bookmarks, sessions, active interview timer) and routes between views.
