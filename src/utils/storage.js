const PLAYER_NAME_KEY = "playerName";
const COMPLETED_LESSONS_KEY = "completedLessons";

export function loadPlayerName() {
  return localStorage.getItem(PLAYER_NAME_KEY) || "";
}

export function savePlayerName(name) {
  localStorage.setItem(PLAYER_NAME_KEY, name);
}

export function loadCompletedLessons() {
  try {
    const saved = JSON.parse(localStorage.getItem(COMPLETED_LESSONS_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function saveCompletedLessons(completedLessons) {
  localStorage.setItem(COMPLETED_LESSONS_KEY, JSON.stringify(completedLessons));
}

export function resetStoredProgress() {
  localStorage.removeItem(PLAYER_NAME_KEY);
  localStorage.removeItem(COMPLETED_LESSONS_KEY);
}
