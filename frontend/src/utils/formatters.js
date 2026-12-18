import { JOB_ROLES } from "../data/jobRoles";

/** Format seconds as MM:SS (e.g., 125 -> "02:05"). */
export function formatTime(totalSeconds) {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

/** Return Tailwind badge classes for a question difficulty level. */
export function getDifficultyBadge(difficulty) {
  switch (difficulty) {
    case "Easy":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "Medium":
      return "bg-amber-50 text-amber-700 border-amber-200";
    case "Hard":
      return "bg-rose-50 text-rose-700 border-rose-200";
    default:
      return "bg-slate-100 text-slate-700 border-slate-200";
  }
}

/** Look up the human-readable role track name from its ID. */
export function getRoleName(roleId) {
  return JOB_ROLES.find((r) => r.id === roleId)?.name || roleId;
}
