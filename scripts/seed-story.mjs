// Builds src/data/story/*.json from the chapter modules in scripts/story/.
// Run: node scripts/seed-story.mjs   then   npm run verify
//
// Each chapter is a list of steps that drive the map (see scripts/story/helpers.mjs).
// Step text is original; sources come from the event, prophet or ruler a step
// points at, or from `sources` on the step itself.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs'

const folder = new URL('../src/data/story/', import.meta.url)
mkdirSync(folder, { recursive: true })
for (const name of readdirSync(folder)) if (name.endsWith('.json')) rmSync(new URL(name, folder))

const files = readdirSync(new URL('./story/', import.meta.url)).filter((name) => /^ch\d+-.*\.mjs$/.test(name)).sort()
let steps = 0
for (const file of files) {
  const { default: chapter } = await import(`./story/${file}`)
  const name = `${String(chapter.order).padStart(2, '0')}-${chapter.id}.json`
  writeFileSync(new URL(name, folder), JSON.stringify(chapter, null, 2) + '\n')
  steps += chapter.steps.length
}
console.log('chapters', files.length, 'steps', steps)
