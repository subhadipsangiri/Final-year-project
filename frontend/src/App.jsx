import React, { useState, useEffect, useMemo } from "react";
import {
  LayoutDashboard,
  PlayCircle,
  BookOpen,
  Code2,
  FileText,
  Database,
} from "lucide-react";

import { INITIAL_QUESTIONS } from "./data/questions";
import { formatTime } from "./utils/formatters";
import { STORAGE_KEYS, loadFromStorage, saveToStorage } from "./utils/storage";

import MobileHeader from "./components/layout/MobileHeader";
import Sidebar from "./components/layout/Sidebar";

import DashboardView from "./views/DashboardView";
import NewInterviewView from "./views/NewInterviewView";
import QuestionBankView from "./views/QuestionBankView";
import InterviewRoomView from "./views/InterviewRoomView";
import TranscriptReviewView from "./views/TranscriptReviewView";
import ApiInspectorView from "./views/ApiInspectorView";

export default function App() {
  const [activeView, setActiveView] = useState("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Persisted bookmarks & completed sessions
  const [bookmarks, setBookmarks] = useState(() =>
    loadFromStorage(STORAGE_KEYS.bookmarks, ["Q-101", "Q-402"])
  );
  const [sessions, setSessions] = useState(() =>
    loadFromStorage(STORAGE_KEYS.sessions, [])
  );

  // Active Interview Room state
  const [activeSession, setActiveSession] = useState(null);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [saveBanner, setSaveBanner] = useState(null);
  const [aiOfflineNotice, setAiOfflineNotice] = useState(null);

  // Transcript selection
  const [selectedTranscriptId, setSelectedTranscriptId] = useState(null);

  // Persist changes to localStorage
  useEffect(() => saveToStorage(STORAGE_KEYS.bookmarks, bookmarks), [bookmarks]);
  useEffect(() => saveToStorage(STORAGE_KEYS.sessions, sessions), [sessions]);

  // Countdown timer effect
  useEffect(() => {
    if (!timerRunning || !activeSession) return;
    const intervalId = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(intervalId);
  }, [timerRunning, activeSession]);

  // Derived Dashboard statistics
  const stats = useMemo(() => {
    const completed = sessions.filter((s) => s.status === "COMPLETED");
    const totalAnswered = completed.reduce((sum, s) => {
      const answered = Object.values(s.responses || {}).filter(
        (r) => (r.written && r.written.trim()) || (r.code && r.code.trim())
      ).length;
      return sum + answered;
    }, 0);
    const avgSeconds =
      completed.length > 0
        ? Math.round(
            completed.reduce((sum, s) => sum + (s.timeSpentSeconds || 0), 0) /
              completed.length
          )
        : 0;

    return {
      completedCount: completed.length,
      bookmarkedCount: bookmarks.length,
      totalAnswered,
      avgTime: formatTime(avgSeconds),
    };
  }, [sessions, bookmarks]);

  // Handlers
  const navigate = (viewId) => {
    setActiveView(viewId);
    setMobileMenuOpen(false);
  };

  const toggleBookmark = (questionId) => {
    setBookmarks((prev) =>
      prev.includes(questionId)
        ? prev.filter((id) => id !== questionId)
        : [...prev, questionId]
    );
  };

  const startSession = ({
    roleId,
    difficulty,
    count,
    durationMinutes,
    mode,
    singleQuestionId,
  }) => {
    let pool = INITIAL_QUESTIONS;

    if (singleQuestionId) {
      pool = INITIAL_QUESTIONS.filter((q) => q.id === singleQuestionId);
    } else {
      if (roleId !== "all") pool = pool.filter((q) => q.roleId === roleId);
      if (difficulty !== "All") {
        const byDiff = pool.filter((q) => q.difficulty === difficulty);
        if (byDiff.length > 0) pool = byDiff;
      }
      pool = pool.slice(0, Math.max(1, count));
    }

    if (pool.length === 0) pool = INITIAL_QUESTIONS.slice(0, 1);

    const initialResponses = {};
    pool.forEach((q) => {
      initialResponses[q.id] = {
        written: "",
        code: q.starterCode || "",
        flagged: false,
        savedAt: null,
      };
    });

    setActiveSession({
      id: `sess_${Date.now().toString(36)}`,
      roleId: singleQuestionId ? pool[0].roleId : roleId,
      difficulty,
      mode,
      durationMinutes,
      totalSeconds: durationMinutes * 60,
      timeSpentSeconds: 0,
      questionIds: pool.map((q) => q.id),
      responses: initialResponses,
      status: "IN_PROGRESS",
      createdAt: new Date().toISOString(),
    });
    setCurrentQuestionIdx(0);
    setSecondsLeft(durationMinutes * 60);
    setTimerRunning(true);
    setSaveBanner(null);
    setAiOfflineNotice(null);
    navigate("room");
  };

  const updateResponse = (questionId, field, value) => {
    if (!activeSession) return;
    setActiveSession((prev) => ({
      ...prev,
      responses: {
        ...prev.responses,
        [questionId]: {
          ...prev.responses[questionId],
          [field]: value,
        },
      },
    }));
  };

  const saveResponse = (questionId) => {
    if (!activeSession) return;
    const timestamp = new Date().toLocaleTimeString();
    setActiveSession((prev) => ({
      ...prev,
      responses: {
        ...prev.responses,
        [questionId]: {
          ...prev.responses[questionId],
          savedAt: timestamp,
        },
      },
    }));
    setSaveBanner(
      `PUT /api/responses → 200 OK · Upserted (${activeSession.id}, ${questionId}) at ${timestamp}`
    );
    setTimeout(() => setSaveBanner(null), 3500);
  };

  const triggerAI = (actionLabel) => {
    const endpoint = actionLabel === "Hint" ? "/api/ai/hint" : "/api/ai/follow-up";
    setAiOfflineNotice({
      endpoint,
      actionLabel,
      status: 503,
      message:
        "HTTP 503 Service Unavailable — app.ai-assistant.enabled=false. AI scoring, hints, and follow-up generation are deferred to Phase 2.",
    });
  };

  const completeSession = () => {
    if (!activeSession) return;
    const completed = {
      ...activeSession,
      status: "COMPLETED",
      timeSpentSeconds: Math.max(0, activeSession.totalSeconds - secondsLeft),
      completedAt: new Date().toISOString(),
    };
    setSessions((prev) => [completed, ...prev]);
    setSelectedTranscriptId(completed.id);
    setTimerRunning(false);
    setActiveSession(null);
    navigate("transcript");
  };

  const deleteSession = (sessionId) => {
    setSessions((prev) => prev.filter((s) => s.id !== sessionId));
    if (selectedTranscriptId === sessionId) setSelectedTranscriptId(null);
  };

  const openTranscript = (sessionId) => {
    setSelectedTranscriptId(sessionId);
    navigate("transcript");
  };

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "new", label: "New Interview", icon: PlayCircle },
    { id: "bank", label: "Question Bank", icon: BookOpen },
    { id: "room", label: "Interview Room", icon: Code2, badge: activeSession ? "Live" : null },
    { id: "transcript", label: "Transcript Review", icon: FileText },
    { id: "inspector", label: "SQL / Java API", icon: Database },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col lg:flex-row">
      <MobileHeader
        mobileMenuOpen={mobileMenuOpen}
        onToggle={() => setMobileMenuOpen((o) => !o)}
      />

      <Sidebar
        navItems={navItems}
        activeView={activeView}
        onNavigate={navigate}
        mobileMenuOpen={mobileMenuOpen}
      />

      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
        {activeView === "dashboard" && (
          <DashboardView
            stats={stats}
            sessions={sessions}
            onNavigate={navigate}
            onStartSession={startSession}
            onSelectTranscript={openTranscript}
          />
        )}

        {activeView === "new" && <NewInterviewView onStartSession={startSession} />}

        {activeView === "bank" && (
          <QuestionBankView
            bookmarks={bookmarks}
            onToggleBookmark={toggleBookmark}
            onStartSession={startSession}
          />
        )}

        {activeView === "room" && (
          <InterviewRoomView
            activeSession={activeSession}
            currentQuestionIdx={currentQuestionIdx}
            setCurrentQuestionIdx={setCurrentQuestionIdx}
            secondsLeft={secondsLeft}
            timerRunning={timerRunning}
            onToggleTimer={() => setTimerRunning((r) => !r)}
            onResetTimer={() => {
              setSecondsLeft(activeSession.totalSeconds);
              setTimerRunning(false);
            }}
            onUpdateResponse={updateResponse}
            onSaveResponse={saveResponse}
            onCompleteSession={completeSession}
            onTriggerAI={triggerAI}
            saveBanner={saveBanner}
            aiOfflineNotice={aiOfflineNotice}
            onDismissAI={() => setAiOfflineNotice(null)}
            onNavigateNew={() => navigate("new")}
          />
        )}

        {activeView === "transcript" && (
          <TranscriptReviewView
            sessions={sessions}
            selectedTranscriptId={selectedTranscriptId}
            onSelectTranscript={setSelectedTranscriptId}
            onDeleteSession={deleteSession}
          />
        )}

        {activeView === "inspector" && <ApiInspectorView />}
      </main>
    </div>
  );
}
