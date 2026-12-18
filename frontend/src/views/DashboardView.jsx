import React from "react";
import {
  CheckCircle2,
  Bookmark,
  Code2,
  Clock,
  WifiOff,
  ArrowRight,
  Play,
  FileText,
} from "lucide-react";
import { JOB_ROLES } from "../data/jobRoles";
import { formatTime, getDifficultyBadge, getRoleName } from "../utils/formatters";

export default function DashboardView({
  stats,
  sessions,
  onNavigate,
  onStartSession,
  onSelectTranscript,
}) {
  return (
    <div className="space-y-6">
      {/* Header & AI Offline Status Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">
            Unified technical mock interview workspace — React 18, Spring Boot 3 &amp; SQL architecture.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-amber-200 bg-amber-50 text-amber-800 text-xs font-medium self-start sm:self-auto">
          <WifiOff className="w-4 h-4 shrink-0" />
          <span>AI Assistant: Offline (HTTP 503 · Phase 1)</span>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
              Completed Sessions
            </span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2">{stats.completedCount}</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
              Bookmarked Questions
            </span>
            <Bookmark className="w-4 h-4 text-indigo-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2">{stats.bookmarkedCount}</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
              Questions Answered
            </span>
            <Code2 className="w-4 h-4 text-sky-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2">{stats.totalAnswered}</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
              Average Time
            </span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2">{stats.avgTime}</p>
        </div>
      </div>

      {/* Quick-Start Role Tracks */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-semibold text-slate-900">Quick-Start Role Tracks</h2>
          <button
            onClick={() => onNavigate("new")}
            className="text-xs font-medium text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1"
          >
            Custom Session <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {JOB_ROLES.map((role) => (
            <div
              key={role.id}
              className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between hover:border-indigo-300 transition-colors"
            >
              <div>
                <span className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 mb-3">
                  {role.shortName}
                </span>
                <h3 className="text-base font-semibold text-slate-900">{role.name}</h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{role.description}</p>
              </div>
              <button
                onClick={() =>
                  onStartSession({
                    roleId: role.id,
                    difficulty: "All",
                    count: 3,
                    durationMinutes: 15,
                    mode: "Candidate",
                  })
                }
                className="mt-4 w-full py-2 px-3 rounded-lg bg-slate-900 hover:bg-indigo-600 text-white text-xs font-medium transition-colors inline-flex items-center justify-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5" /> Start Track
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Session History */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900">Recent Session History</h2>
          <span className="text-xs text-slate-500">{sessions.length} saved in localStorage</span>
        </div>
        {sessions.length === 0 ? (
          <div className="p-8 text-center">
            <FileText className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="text-sm text-slate-600 font-medium">No completed sessions yet</p>
            <p className="text-xs text-slate-400 mt-1">
              Start a quick-start track or configure a new mock interview to record your first transcript.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase border-b border-slate-100">
                <tr>
                  <th className="px-5 py-3 font-medium">Role Track</th>
                  <th className="px-5 py-3 font-medium">Mode</th>
                  <th className="px-5 py-3 font-medium">Difficulty</th>
                  <th className="px-5 py-3 font-medium">Questions</th>
                  <th className="px-5 py-3 font-medium">Time Taken</th>
                  <th className="px-5 py-3 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sessions.slice(0, 6).map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50">
                    <td className="px-5 py-3 font-medium text-slate-900">{getRoleName(s.roleId)}</td>
                    <td className="px-5 py-3 text-slate-600">{s.mode}</td>
                    <td className="px-5 py-3">
                      <span className={`text-xs px-2 py-0.5 rounded border ${getDifficultyBadge(s.difficulty)}`}>
                        {s.difficulty}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-slate-600">{s.questionIds.length}</td>
                    <td className="px-5 py-3 font-mono text-xs text-slate-600">
                      {formatTime(s.timeSpentSeconds)}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <button
                        onClick={() => onSelectTranscript(s.id)}
                        className="text-xs font-medium text-indigo-600 hover:text-indigo-800"
                      >
                        Review Transcript
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
