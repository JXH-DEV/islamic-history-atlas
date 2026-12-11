// Story chapters and the events they point at. Imported lazily (see
// useLazy in App.jsx) so the prophets view starts without them.
import events from './events.json'

const files = import.meta.glob('./story/*.json', { eager: true, import: 'default' })

export const chapters = Object.keys(files)
  .sort()
  .map((path) => files[path])
export const eventsById = Object.fromEntries(events.map((item) => [item.id, item]))
