// Chapter quizzes: a few questions built from the steps a reader has just seen.
// Pure and language-neutral (options are years or ids), so tests can run it and
// the card renders the words. Random is injectable for deterministic tests.

const VAGUE_NATIONS = new Set(['His people'])
export const QUESTIONS_PER_QUIZ = 5

function shuffle(list, random) {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

// Wrong answers that are plausible: from a nearby time, never the right year.
function nearbyYears(allEvents, event, random) {
  const years = [...new Set(allEvents.map((item) => item.year))].filter((year) => year !== event.year)
  years.sort((a, b) => Math.abs(a - event.year) - Math.abs(b - event.year))
  return shuffle(years.slice(0, 8), random).slice(0, 3)
}

function nearbyEvents(allEvents, event, random) {
  const others = allEvents.filter((item) => item.year !== event.year)
  others.sort((a, b) => Math.abs(a.year - event.year) - Math.abs(b.year - event.year))
  return shuffle(others.slice(0, 8), random).slice(0, 3).map((item) => item.id)
}

function peopleDistractors(prophets, prophet, random) {
  const seen = new Set([prophet.nation.en])
  const picked = []
  for (const other of shuffle(prophets, random)) {
    if (seen.has(other.nation.en) || VAGUE_NATIONS.has(other.nation.en)) continue
    seen.add(other.nation.en)
    picked.push(other.id)
    if (picked.length === 3) break
  }
  return picked
}

// All questions a single step can give.
function stepQuestions(step, { eventsById, prophets, allEvents }, random) {
  const found = []
  const event = step.event ? eventsById[step.event] : null
  if (event) {
    const wrongYears = nearbyYears(allEvents, event, random)
    if (wrongYears.length === 3) {
      found.push({ type: 'year', ref: event.id, answer: event.year, options: shuffle([event.year, ...wrongYears], random) })
    }
    const wrongEvents = nearbyEvents(allEvents, event, random)
    if (wrongEvents.length === 3) {
      found.push({ type: 'event', ref: event.year, answer: event.id, options: shuffle([event.id, ...wrongEvents], random) })
    }
  }
  const prophet = step.prophet ? prophets.find((item) => item.id === step.prophet) : null
  if (prophet && !VAGUE_NATIONS.has(prophet.nation.en)) {
    const wrong = peopleDistractors(prophets, prophet, random)
    if (wrong.length === 3) {
      found.push({ type: 'people', ref: prophet.id, answer: prophet.id, options: shuffle([prophet.id, ...wrong], random) })
    }
  }
  return found
}

// One question per step, in a random order, at most `size` of them.
export function makeChapterQuiz(chapter, data, random = Math.random, size = QUESTIONS_PER_QUIZ) {
  const allEvents = Object.values(data.eventsById)
  const context = { ...data, allEvents }
  const seen = new Set()
  const picks = []
  for (const step of shuffle(chapter.steps, random)) {
    const options = stepQuestions(step, context, random)
    if (!options.length) continue
    const question = options[Math.floor(random() * options.length)]
    // The same event or prophet can recur in a chapter; ask about it once.
    const key = `${question.type}:${question.ref}`
    if (seen.has(key)) continue
    seen.add(key)
    picks.push(question)
    if (picks.length === size) break
  }
  return picks
}

// ---- saved best scores: { [chapterId]: { score, total } } ----

export function parseBest(raw) {
  try {
    const data = JSON.parse(raw || 'null')
    if (!data || typeof data !== 'object' || Array.isArray(data)) return {}
    const result = {}
    for (const [id, value] of Object.entries(data)) {
      const score = value?.score
      const total = value?.total
      if (Number.isInteger(score) && Number.isInteger(total) && total > 0 && score >= 0 && score <= total) {
        result[id] = { score, total }
      }
    }
    return result
  } catch {
    return {}
  }
}

// Keeps the better run (by share correct); a perfect score is never replaced.
export function withBest(best, chapterId, score, total) {
  const old = best[chapterId]
  if (old && old.score / old.total >= score / total) return best
  return { ...best, [chapterId]: { score, total } }
}
