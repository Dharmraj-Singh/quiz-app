// simple localStorage helpers
// Why: keep persistence isolated and resilient; callers do not handle JSON/string conversions.
const HIGHSCORES_KEY = "quiz:highscores";

export function getHighScores() {
  try {
    const raw = localStorage.getItem(HIGHSCORES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveHighScore(record) {
  const list = getHighScores();
  list.push(record);
  try {
    localStorage.setItem(HIGHSCORES_KEY, JSON.stringify(list));
  } catch {}
}
