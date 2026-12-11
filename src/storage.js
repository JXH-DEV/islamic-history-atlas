// localStorage can throw (private mode, blocked cookies, full quota) and must
// never take the app down, so every access goes through these helpers.

export function readStorage(key) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

export function writeStorage(key, value) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* private mode or a full store */
  }
}

export const QUIZ_KEY = 'prophets-quiz-v1'

export function loadStats() {
  const empty = { score: 0, streak: 0, best: 0 }
  try {
    const raw = JSON.parse(readStorage(QUIZ_KEY) || 'null')
    if (!raw || typeof raw !== 'object') return empty
    const count = (value) => (Number.isFinite(value) && value > 0 ? Math.floor(value) : 0)
    return { score: count(raw.score), streak: count(raw.streak), best: count(raw.best) }
  } catch {
    return empty
  }
}

export const CHAPTER_QUIZ_KEY = 'pm-chapter-quiz'
