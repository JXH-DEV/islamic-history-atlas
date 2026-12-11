// Pure helpers for story mode: no imports from Vite, so tests can load them.
import { displayName } from './i18n.js'

// A step with an event but no bounds frames the event with this much margin.
const EVENT_SPAN = [4, 2.6]

export function eventBounds([lng, lat]) {
  return [
    [lng - EVENT_SPAN[0], lat - EVENT_SPAN[1]],
    [lng + EVENT_SPAN[0], lat + EVENT_SPAN[1]],
  ]
}

// Events close to the chosen year on the History map. The open event always
// stays, so a click never makes its own dot vanish when the year moves.
export const EVENT_WINDOW = 12

export function eventsNear(events, year, keepId = null, window = EVENT_WINDOW) {
  return events.filter((item) => item.id === keepId || Math.abs(item.year - year) <= window)
}

// Where the camera should go for a history step, or null to use the realm.
export function stepBounds(step, eventsById) {
  if (step.bounds) return step.bounds
  const event = step.event ? eventsById[step.event] : null
  return event ? eventBounds(event.coords) : null
}

export function stepPin(step, eventsById, lang) {
  const event = step.event ? eventsById[step.event] : null
  if (!event) return null
  return { coords: event.coords, name: event.name[lang] || event.name.en }
}

export function stepTitle(step, lang, { prophets = [], eventsById = {}, caliphs = [] } = {}) {
  const pick = (text) => text?.[lang] || text?.en
  if (step.title) return pick(step.title)
  const event = step.event ? eventsById[step.event] : null
  if (event) return pick(event.name)
  const prophet = step.prophet ? prophets.find((item) => item.id === step.prophet) : null
  if (prophet) return displayName(prophet, lang)
  const caliph = step.caliph ? caliphs.find((item) => item.id === step.caliph) : null
  return caliph ? pick(caliph.name) : ''
}

// "TDV İslâm Ansiklopedisi: Malazgirt Savaşı" or "Thomas W. Arnold, The Caliphate (1924)".
export function sourceLabel(source) {
  if (source.entry) return `${source.work}: ${source.entry}`
  const year = source.year ? ` (${source.year})` : ''
  return `${source.author}, ${source.work}${year}`
}

// What to cite under a step: its own sources, else the event's, else the
// first Quran reference for a prophet, else the ruler's. Returns plain strings.
export function stepSources(step, lang, { prophets = [], eventsById = {}, caliphs = [] } = {}) {
  if (step.sources?.length) return step.sources.map(sourceLabel)
  const event = step.event ? eventsById[step.event] : null
  if (event?.sources?.length) return event.sources.map(sourceLabel)
  const prophet = step.prophet ? prophets.find((item) => item.id === step.prophet) : null
  if (prophet?.refs?.length) return [`Quran ${prophet.refs[0][lang] || prophet.refs[0].en}`]
  const caliph = step.caliph ? caliphs.find((item) => item.id === step.caliph) : null
  return caliph?.sources?.length ? caliph.sources.map(sourceLabel) : []
}

// The position to open at: a link, then where the reader stopped, then the start.
export function resolvePosition(chapters, { chapterId, step } = {}) {
  const chapter = chapters.find((item) => item.id === chapterId) || chapters[0]
  if (!chapter) return { chapter: null, index: 0 }
  const wanted = Number.isInteger(step) ? step : 0
  return { chapter, index: Math.min(chapter.steps.length - 1, Math.max(0, wanted)) }
}

// Next and previous positions across chapter boundaries; null at either end.
export function neighbour(chapters, chapterId, index, delta) {
  const c = chapters.findIndex((item) => item.id === chapterId)
  if (c < 0) return null
  const target = index + delta
  if (target >= 0 && target < chapters[c].steps.length) return { chapterId, step: target }
  const next = chapters[c + (delta > 0 ? 1 : -1)]
  if (!next) return null
  return { chapterId: next.id, step: delta > 0 ? 0 : next.steps.length - 1 }
}

export function parseSaved(value) {
  if (typeof value !== 'string') return null
  const [chapterId, step] = value.split(':')
  const index = Number(step)
  if (!chapterId || !Number.isInteger(index) || index < 0) return null
  return { chapterId, step: index }
}
