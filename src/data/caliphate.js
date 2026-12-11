// Heavy caliphate data (over 2 MB raw, about 100 kB compressed). Import this
// module lazily so the prophets view starts without it; see useLazy in App.jsx.
import caliphRows from './caliphs.json'
import phaseRows from './phases.json'
import frameData from './realm-frames.json'
import eventRows from './events.json'

// Borders: one Cliopatria frame per phase, keyed by phase id.
const geometry = Object.fromEntries(frameData.frames.map((frame) => [frame.id, frame.geometry]))

export const events = eventRows
export const eventsById = Object.fromEntries(eventRows.map((item) => [item.id, item]))

export const caliphs = caliphRows
export const phases = phaseRows.map((phase) => ({
  ...phase,
  geometry: geometry[phase.id] || null,
}))
