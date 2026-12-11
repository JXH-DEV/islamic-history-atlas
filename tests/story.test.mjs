import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { readJson } from './helpers.mjs'
import {
  eventBounds,
  neighbour,
  parseSaved,
  resolvePosition,
  sourceLabel,
  stepBounds,
  stepPin,
  stepSources,
  stepTitle,
} from '../src/data/story.js'

const folder = new URL('../src/data/story/', import.meta.url)
const chapters = readdirSync(folder)
  .filter((name) => name.endsWith('.json'))
  .sort()
  .map((name) => JSON.parse(readFileSync(new URL(name, folder), 'utf8')))
const events = readJson('events.json')
const prophets = readJson('prophets.json')
const caliphs = readJson('caliphs.json')
const eventsById = Object.fromEntries(events.map((item) => [item.id, item]))
const context = { prophets, eventsById, caliphs }
const all = chapters.flatMap((chapter) => chapter.steps)

test('the story runs from the prophets to 1924 in eight chapters', () => {
  assert.deepEqual(chapters.map((chapter) => chapter.id), [
    'prophets',
    'rashidun',
    'umayyad',
    'abbasid',
    'seljuk',
    'ottoman-rise',
    'ottoman-peak',
    'ottoman-end',
  ])
  assert.equal(chapters[0].steps[0].prophet, 3)
  assert.equal(all.at(-1).year, 1924)
})

test('history steps never go backwards in time within a chapter', () => {
  for (const chapter of chapters) {
    const years = chapter.steps.filter((step) => step.year).map((step) => step.year)
    assert.deepEqual(years, [...years].sort((a, b) => a - b), chapter.id)
  }
})

test('every step has a title, a source and a place on the map', () => {
  for (const step of all) {
    for (const lang of ['en', 'tr', 'ar', 'sq']) {
      assert.ok(stepTitle(step, lang, context), `${step.id} title ${lang}`)
      assert.ok(stepSources(step, lang, context).length > 0, `${step.id} sources ${lang}`)
    }
    const pin = stepPin(step, eventsById, 'en')
    if (step.event) assert.deepEqual(pin.coords, eventsById[step.event].coords, step.id)
    else assert.equal(pin, null, step.id)
  }
})

test('the 1517 step lists both positions with their authors', () => {
  const step = all.find((item) => item.id === 'ottoman-peak-4')
  assert.equal(step.caliph, 'selim-i')
  const labels = stepSources(step, 'en', context)
  assert.equal(labels.length, 2)
  assert.match(labels[0], /d’Ohsson/)
  assert.match(labels[1], /Arnold/)
})

test('sources are labelled the way a reader would cite them', () => {
  assert.equal(sourceLabel({ work: 'TDV İslâm Ansiklopedisi', entry: 'Hicret' }), 'TDV İslâm Ansiklopedisi: Hicret')
  assert.equal(sourceLabel({ work: 'The Caliphate', author: 'Thomas W. Arnold', year: 1924 }), 'Thomas W. Arnold, The Caliphate (1924)')
  const nuh = chapters[0].steps[0]
  assert.equal(stepSources(nuh, 'en', context)[0], `Quran ${prophets[2].refs[0].en}`)
})

test('the camera frames an event unless the step gives its own bounds', () => {
  const hattin = all.find((step) => step.event === 'hattin')
  const [[w, s], [e, n]] = stepBounds(hattin, eventsById)
  const [lng, lat] = eventsById.hattin.coords
  assert.ok(w < lng && lng < e && s < lat && lat < n)
  assert.deepEqual(eventBounds([10, 20]), [[6, 17.4], [14, 22.6]])
  const own = { bounds: [[1, 2], [3, 4]], event: 'hattin' }
  assert.deepEqual(stepBounds(own, eventsById), [[1, 2], [3, 4]])
  assert.equal(stepBounds({ year: 1100, realm: 'seljuk' }, eventsById), null)
})

test('opening position: a link, then the saved place, then the start', () => {
  assert.equal(resolvePosition(chapters, { chapterId: 'seljuk', step: 2 }).index, 2)
  assert.equal(resolvePosition(chapters, { chapterId: 'nope', step: 1 }).chapter.id, 'prophets')
  assert.equal(resolvePosition(chapters, { chapterId: 'seljuk', step: 99 }).index, chapters[4].steps.length - 1)
  assert.equal(resolvePosition(chapters, { chapterId: 'seljuk', step: -3 }).index, 0)
  assert.equal(resolvePosition([], {}).chapter, null)
  assert.deepEqual(parseSaved('seljuk:3'), { chapterId: 'seljuk', step: 3 })
  for (const bad of [null, '', 'seljuk', 'seljuk:x', ':2', 'seljuk:-1']) assert.equal(parseSaved(bad), null, String(bad))
})

test('next and back cross chapter borders and stop at both ends', () => {
  const last = chapters[0].steps.length - 1
  assert.deepEqual(neighbour(chapters, 'prophets', last, 1), { chapterId: 'rashidun', step: 0 })
  assert.deepEqual(neighbour(chapters, 'rashidun', 0, -1), { chapterId: 'prophets', step: last })
  assert.equal(neighbour(chapters, 'prophets', 0, -1), null)
  const end = chapters.at(-1)
  assert.equal(neighbour(chapters, end.id, end.steps.length - 1, 1), null)
  assert.deepEqual(neighbour(chapters, 'seljuk', 1, 1), { chapterId: 'seljuk', step: 2 })
  assert.equal(neighbour(chapters, 'missing', 0, 1), null)
})
