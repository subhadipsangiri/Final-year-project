import React, { useState } from "react";
import { User, Briefcase, AlertTriangle, PlayCircle } from "lucide-react";
import { JOB_ROLES } from "../data/jobRoles";

export default function NewInterviewView({ onStartSession }) {
  const [roleId, setRoleId] = useState("backend-java");
  const [difficulty, setDifficulty] = useState("All");
  const [count, setCount] = useState(4);
  const [durationMinutes, setDurationMinutes] = useState(15);
  const [mode, setMode] = useState("Candidate");

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">New Interview</h1>
        <p className="text-sm text-slate-500 mt-1">
          Configure your timed mock interview session and launch the Interview Room.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-5">
        {/* Role Track */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Engineering Role / Track
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {JOB_ROLES.map((role) => (
              <button
                type="button"
                key={role.id}
                onClick={() => setRoleId(role.id)}
                className={`text-left p-3.5 rounded-lg border transition-all ${
                  roleId === role.id
                    ? "border-indigo-600 bg-indigo-50/60 ring-1 ring-indigo-600"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="font-semibold text-sm text-slate-900">{role.name}</div>
                <div className="text-xs text-slate-500 mt-0.5">{role.shortName}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Difficulty & Mode */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Difficulty</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="All">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Workspace Mode</label>
            <div className="grid grid-cols-2 gap-2">
              {["Candidate", "Recruiter"].map((m) => (
                <button
                  type="button"
                  key={m}
                  onClick={() => setMode(m)}
                  className={`py-2 px-3 rounded-lg border text-sm font-medium inline-flex items-center justify-center gap-1.5 ${
                    mode === m
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {m === "Candidate" ? (
                    <User className="w-3.5 h-3.5" />
                  ) : (
                    <Briefcase className="w-3.5 h-3.5" />
                  )}
                  {m}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Count & Duration */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Number of Questions ({count})
            </label>
            <input
              type="range"
              min="1"
              max="6"
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>1</span>
              <span>3</span>
              <span>6</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Time Limit (minutes)
            </label>
            <input
              type="number"
              min="5"
              max="90"
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(Math.max(5, Number(e.target.value) || 15))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Phase 1 AI Boundary Note */}
        <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 flex items-start gap-2.5 text-xs text-slate-600">
          <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          <span>
            <strong>Phase 1 Note:</strong> AI evaluation, hints, and adaptive follow-ups are disabled behind{" "}
            <code className="font-mono bg-slate-200/70 px-1 rounded">app.ai-assistant.enabled=false</code> (returns
            HTTP 503). All core interview workflows and local persistence are fully active.
          </span>
        </div>

        <button
          onClick={() => onStartSession({ roleId, difficulty, count, durationMinutes, mode })}
          className="w-full py-2.5 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm transition-colors inline-flex items-center justify-center gap-2"
        >
          <PlayCircle className="w-4 h-4" /> Launch Interview Room
        </button>
      </div>
    </div>
  );
}
