import React from "react";
import { FileText, Trash2, Flag } from "lucide-react";
import { INITIAL_QUESTIONS } from "../data/questions";
import { formatTime, getRoleName } from "../utils/formatters";

export default function TranscriptReviewView({
  sessions,
  selectedTranscriptId,
  onSelectTranscript,
  onDeleteSession,
}) {
  const activeTranscript =
    sessions.find((s) => s.id === selectedTranscriptId) || sessions[0] || null;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Transcript Review</h1>
        <p className="text-sm text-slate-500 mt-1">
          Inspect completed interview sessions, written explanations, code snippets, and flagged items.
        </p>
      </div>

      {sessions.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-10 text-center shadow-sm">
          <FileText className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-medium text-slate-700">No completed transcripts yet</p>
          <p className="text-xs text-slate-500 mt-1">
            Complete an interview session in the Interview Room to view it here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Session List */}
          <div className="bg-white rounded-xl border border-slate-200 p-3 shadow-sm space-y-2 h-fit">
            {sessions.map((s) => (
              <div
                key={s.id}
                onClick={() => onSelectTranscript(s.id)}
                className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                  activeTranscript?.id === s.id
                    ? "bg-indigo-50 border-indigo-300"
                    : "bg-white border-slate-200 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-900">{getRoleName(s.roleId)}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteSession(s.id);
                    }}
                    className="text-slate-400 hover:text-rose-600 p-1"
                    title="Delete session"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="text-xs text-slate-500 mt-1 flex items-center justify-between">
                  <span>
                    {s.questionIds.length} Qs · {s.mode}
                  </span>
                  <span className="font-mono">{formatTime(s.timeSpentSeconds)}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Selected Transcript Details */}
          {activeTranscript && (
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {getRoleName(activeTranscript.roleId)} — Transcript
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5 font-mono">
                    ID: {activeTranscript.id} · Mode: {activeTranscript.mode} · Time:{" "}
                    {formatTime(activeTranscript.timeSpentSeconds)}
                  </p>
                </div>
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                  AI Evaluation: Offline (Phase 1)
                </span>
              </div>

              {activeTranscript.questionIds.map((qId, idx) => {
                const q = INITIAL_QUESTIONS.find((item) => item.id === qId);
                const r = activeTranscript.responses[qId] || {};
                return (
                  <div
                    key={qId}
                    className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-xs font-mono text-slate-400">
                          Question {idx + 1} · {qId}
                        </span>
                        <h3 className="text-sm font-semibold text-slate-900 mt-0.5">{q?.title}</h3>
                      </div>
                      {r.flagged && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200 shrink-0">
                          <Flag className="w-3 h-3 fill-amber-500" /> Flagged
                        </span>
                      )}
                    </div>

                    <div>
                      <div className="text-xs font-semibold text-slate-500 uppercase mb-1">
                        Written Explanation
                      </div>
                      <div className="text-sm text-slate-700 bg-slate-50 rounded-lg border border-slate-200 p-3 whitespace-pre-wrap">
                        {r.written && r.written.trim() ? r.written : "No written response recorded."}
                      </div>
                    </div>

                    {r.code && r.code.trim() && (
                      <div>
                        <div className="text-xs font-semibold text-slate-500 uppercase mb-1">
                          Code / SQL Snippet
                        </div>
                        <pre className="text-xs font-mono bg-slate-950 text-slate-100 rounded-lg p-3 overflow-x-auto">
                          {r.code}
                        </pre>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
