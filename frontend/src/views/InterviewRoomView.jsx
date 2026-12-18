import React, { useState } from "react";
import {
  Code2,
  Clock,
  Pause,
  Play,
  RotateCcw,
  CheckCircle2,
  Flag,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Save,
} from "lucide-react";
import { INITIAL_QUESTIONS } from "../data/questions";
import { formatTime, getDifficultyBadge, getRoleName } from "../utils/formatters";
import SaveBanner from "../components/common/SaveBanner";
import AiOfflineBanner from "../components/common/AiOfflineBanner";

export default function InterviewRoomView({
  activeSession,
  currentQuestionIdx,
  setCurrentQuestionIdx,
  secondsLeft,
  timerRunning,
  onToggleTimer,
  onResetTimer,
  onUpdateResponse,
  onSaveResponse,
  onCompleteSession,
  onTriggerAI,
  saveBanner,
  aiOfflineNotice,
  onDismissAI,
  onNavigateNew,
}) {
  const [editorTab, setEditorTab] = useState("written");

  if (!activeSession) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-10 text-center max-w-lg mx-auto mt-10 shadow-sm">
        <Code2 className="w-10 h-10 text-indigo-500 mx-auto mb-3" />
        <h2 className="text-lg font-semibold text-slate-900">No Active Interview Session</h2>
        <p className="text-sm text-slate-500 mt-1 mb-5">
          Configure a new mock interview or click Practice on any question in the Question Bank.
        </p>
        <button
          onClick={onNavigateNew}
          className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium"
        >
          Configure New Interview
        </button>
      </div>
    );
  }

  const qId = activeSession.questionIds[currentQuestionIdx];
  const question = INITIAL_QUESTIONS.find((q) => q.id === qId);
  const response = activeSession.responses[qId] || { written: "", code: "", flagged: false };

  return (
    <div className="space-y-4">
      {/* Top Control Bar */}
      <div className="bg-white rounded-xl border border-slate-200 px-4 py-3 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded bg-indigo-50 text-indigo-700">
            {getRoleName(activeSession.roleId)}
          </span>
          <span className="text-xs text-slate-500">
            {activeSession.mode} Mode · Q{currentQuestionIdx + 1} of {activeSession.questionIds.length}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-sm font-semibold border ${
              secondsLeft < 60
                ? "bg-rose-50 text-rose-700 border-rose-200"
                : "bg-slate-50 text-slate-800 border-slate-200"
            }`}
          >
            <Clock className="w-4 h-4" />
            {formatTime(secondsLeft)}
          </div>
          <button
            onClick={onToggleTimer}
            className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700"
            title={timerRunning ? "Pause timer" : "Start timer"}
          >
            {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button
            onClick={onResetTimer}
            className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700"
            title="Reset timer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={onCompleteSession}
            className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <CheckCircle2 className="w-3.5 h-3.5" /> Complete Session
          </button>
        </div>
      </div>

      <SaveBanner message={saveBanner} />
      <AiOfflineBanner notice={aiOfflineNotice} onClose={onDismissAI} />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Main Workspace */}
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-slate-400">{question.id}</span>
                <span className="text-xs px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-medium">
                  {question.category}
                </span>
                <span className={`text-xs px-2 py-0.5 rounded border ${getDifficultyBadge(question.difficulty)}`}>
                  {question.difficulty}
                </span>
              </div>
              <button
                onClick={() => onUpdateResponse(qId, "flagged", !response.flagged)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium ${
                  response.flagged
                    ? "bg-amber-50 border-amber-300 text-amber-700"
                    : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                <Flag className={`w-3.5 h-3.5 ${response.flagged ? "fill-amber-500" : ""}`} />
                {response.flagged ? "Flagged for Review" : "Flag for Review"}
              </button>
            </div>
            <h2 className="text-lg font-semibold text-slate-900">{question.title}</h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">{question.prompt}</p>

            {/* AI Offline Boundary Buttons */}
            <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-slate-100">
              <button
                onClick={() => onTriggerAI("Hint")}
                className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-amber-50 hover:border-amber-200 text-slate-700 text-xs font-medium inline-flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500" /> AI Hint (503)
              </button>
              <button
                onClick={() => onTriggerAI("Follow-up")}
                className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-amber-50 hover:border-amber-200 text-slate-700 text-xs font-medium inline-flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500" /> AI Follow-up (503)
              </button>
            </div>
          </div>

          {/* Dual-Mode Editor */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-200 px-3 bg-slate-50">
              <div className="flex">
                <button
                  onClick={() => setEditorTab("written")}
                  className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors ${
                    editorTab === "written"
                      ? "border-indigo-600 text-indigo-700 bg-white"
                      : "border-transparent text-slate-500 hover:text-slate-800"
                  }`}
                >
                  Written Explanation
                </button>
                <button
                  onClick={() => setEditorTab("code")}
                  className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors ${
                    editorTab === "code"
                      ? "border-indigo-600 text-indigo-700 bg-white"
                      : "border-transparent text-slate-500 hover:text-slate-800"
                  }`}
                >
                  Code / SQL Snippet
                </button>
              </div>
              {response.savedAt && (
                <span className="text-[11px] text-emerald-600 font-mono hidden sm:inline">
                  Saved {response.savedAt}
                </span>
              )}
            </div>

            <div className="p-4">
              {editorTab === "written" ? (
                <textarea
                  rows={8}
                  value={response.written}
                  onChange={(e) => onUpdateResponse(qId, "written", e.target.value)}
                  placeholder="Type your structured technical explanation here..."
                  className="w-full rounded-lg border border-slate-200 p-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              ) : (
                <textarea
                  rows={10}
                  value={response.code}
                  onChange={(e) => onUpdateResponse(qId, "code", e.target.value)}
                  spellCheck={false}
                  placeholder="// Write Java, React, or SQL snippet here..."
                  className="w-full rounded-lg border border-slate-800 bg-slate-950 text-slate-100 p-4 font-mono text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              )}
            </div>

            <div className="px-4 py-3 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentQuestionIdx((i) => Math.max(0, i - 1))}
                  disabled={currentQuestionIdx === 0}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 text-xs font-medium disabled:opacity-40 inline-flex items-center gap-1"
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> Previous
                </button>
                <button
                  onClick={() =>
                    setCurrentQuestionIdx((i) => Math.min(activeSession.questionIds.length - 1, i + 1))
                  }
                  disabled={currentQuestionIdx === activeSession.questionIds.length - 1}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 text-xs font-medium disabled:opacity-40 inline-flex items-center gap-1"
                >
                  Next <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                onClick={() => onSaveResponse(qId)}
                className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <Save className="w-3.5 h-3.5" /> Save Response
              </button>
            </div>
          </div>
        </div>

        {/* Question Progress Mini-Map */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm h-fit">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
            Question Progress
          </h3>
          <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-3 gap-2">
            {activeSession.questionIds.map((id, idx) => {
              const r = activeSession.responses[id];
              const isAnswered = r && ((r.written && r.written.trim()) || r.savedAt);
              const isFlagged = r && r.flagged;
              const isCurrent = idx === currentQuestionIdx;

              let style = "bg-slate-50 border-slate-200 text-slate-600";
              if (isCurrent) style = "bg-indigo-600 border-indigo-600 text-white ring-2 ring-indigo-200";
              else if (isFlagged) style = "bg-amber-50 border-amber-300 text-amber-800";
              else if (isAnswered) style = "bg-emerald-50 border-emerald-300 text-emerald-800";

              return (
                <button
                  key={id}
                  onClick={() => setCurrentQuestionIdx(idx)}
                  className={`py-2 rounded-lg border text-xs font-semibold transition-all ${style}`}
                >
                  Q{idx + 1}
                </button>
              );
            })}
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-[11px] text-slate-500">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-indigo-600 inline-block" /> Current
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-emerald-100 border border-emerald-300 inline-block" /> Answered / Saved
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-amber-100 border border-amber-300 inline-block" /> Flagged for Review
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
