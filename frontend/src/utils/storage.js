export const STORAGE_KEYS = {
  bookmarks: "interviewforge_bookmarks_v1",
  sessions: "interviewforge_sessions_v1",
};

/** Safely read JSON from localStorage with a fallback default. */
export function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

/** Safely persist JSON to localStorage (ignores quota errors). */
export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota issues
  }
}
