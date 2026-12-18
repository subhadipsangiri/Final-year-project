import React, { useMemo, useState } from "react";
import { Bookmark, Search } from "lucide-react";
import { JOB_ROLES } from "../data/jobRoles";
import { INITIAL_QUESTIONS } from "../data/questions";
import { getDifficultyBadge, getRoleName } from "../utils/formatters";

export default function QuestionBankView({ bookmarks, onToggleBookmark, onStartSession }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRole, setFilterRole] = useState("all");
  const [filterDifficulty, setFilterDifficulty] = useState("All");
  const [filterCategory, setFilterCategory] = useState("All");
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(INITIAL_QUESTIONS.map((q) => q.category)))],
    []
  );

  const filteredQuestions = useMemo(() => {
    return INITIAL_QUESTIONS.filter((q) => {
      if (filterRole !== "all" && q.roleId !== filterRole) return false;
      if (filterDifficulty !== "All" && q.difficulty !== filterDifficulty) return false;
      if (filterCategory !== "All" && q.category !== filterCategory) return false;
      if (bookmarkedOnly && !bookmarks.includes(q.id)) return false;
      if (
        searchQuery.trim() &&
        !q.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !q.category.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [filterRole, filterDifficulty, filterCategory, bookmarkedOnly, searchQuery, bookmarks]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Question Bank</h1>
          <p className="text-sm text-slate-500 mt-1">
            Browse, filter, bookmark, and directly practice {INITIAL_QUESTIONS.length} technical questions.
          </p>
        </div>
        <button
          onClick={() => setBookmarkedOnly((prev) => !prev)}
          className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium self-start ${
            bookmarkedOnly
              ? "bg-indigo-50 border-indigo-300 text-indigo-700"
              : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
          }`}
        >
          <Bookmark className={`w-3.5 h-3.5 ${bookmarkedOnly ? "fill-indigo-600" : ""}`} />
          Bookmarked Only ({bookmarks.length})
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search questions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <select
          value={filterRole}
          onChange={(e) => setFilterRole(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="all">All Roles</option>
          {JOB_ROLES.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>

        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c === "All" ? "All Categories" : c}
            </option>
          ))}
        </select>

        <select
          value={filterDifficulty}
          onChange={(e) => setFilterDifficulty(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="All">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      {/* Question Cards */}
      <div className="space-y-3">
        {filteredQuestions.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">
            No questions match your current filters.
          </div>
        ) : (
          filteredQuestions.map((q) => {
            const isBookmarked = bookmarks.includes(q.id);
            return (
              <div
                key={q.id}
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-indigo-200 transition-colors flex flex-col sm:flex-row sm:items-start justify-between gap-4"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-slate-400">{q.id}</span>
                    <span className="text-xs font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                      {getRoleName(q.roleId)}
                    </span>
                    <span className="text-xs font-medium px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">
                      {q.category}
                    </span>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded border ${getDifficultyBadge(q.difficulty)}`}>
                      {q.difficulty}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">{q.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{q.prompt}</p>
                </div>

                <div className="flex sm:flex-col items-center gap-2 shrink-0">
                  <button
                    onClick={() => onToggleBookmark(q.id)}
                    className={`p-2 rounded-lg border transition-colors ${
                      isBookmarked
                        ? "bg-indigo-50 border-indigo-200 text-indigo-600"
                        : "bg-white border-slate-200 text-slate-400 hover:text-slate-600"
                    }`}
                    title={isBookmarked ? "Remove bookmark" : "Bookmark question"}
                  >
                    <Bookmark className={`w-4 h-4 ${isBookmarked ? "fill-indigo-600" : ""}`} />
                  </button>
                  <button
                    onClick={() =>
                      onStartSession({
                        roleId: q.roleId,
                        difficulty: q.difficulty,
                        count: 1,
                        durationMinutes: 10,
                        mode: "Candidate",
                        singleQuestionId: q.id,
                      })
                    }
                    className="px-3 py-2 rounded-lg bg-slate-900 hover:bg-indigo-600 text-white text-xs font-medium whitespace-nowrap"
                  >
                    Practice
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
