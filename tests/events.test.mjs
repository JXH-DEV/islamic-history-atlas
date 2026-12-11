import test from 'node:test'
import assert from 'node:assert/strict'
import { readJson } from './helpers.mjs'

const events = readJson('events.json')
const caliphs = readJson('caliphs.json')
const byId = Object.fromEntries(events.map((item) => [item.id, item]))

test('key dates match the standard chronology', () => {
  const anchors = {
    hijra: 622,
    badr: 624,
    yarmouk: 636,
    karbala: 680,
    'baghdad-founded': 762,
    manzikert: 1071,
    hattin: 1187,
    'baghdad-falls': 1258,
    'ain-jalut': 1260,
    'istanbul-1453': 1453,
    ridaniya: 1517,
    mohacs: 1526,
    'vienna-1683': 1683,
    'kucuk-kaynarca': 1774,
    'caliphate-abolished': 1924,
  }
  for (const [id, year] of Object.entries(anchors)) {
    assert.ok(byId[id], `missing event ${id}`)
    assert.equal(byId[id].year, year, id)
  }
})

test('events agree with the caliph timeline', () => {
  const reigning = (year) => caliphs.filter((c) => c.line === 'main' && c.start <= year && c.end >= year)
  // Baghdad falls in the last year of al-Musta'sim; the main line is vacant at Ain Jalut.
  assert.ok(reigning(1258).some((c) => c.id === 'al-mustasim'))
  assert.equal(reigning(1260).length, 0)
  // The caliphate ends the year it is abolished.
  assert.equal(Math.max(...caliphs.map((c) => c.end)), byId['caliphate-abolished'].year)
})

test('events in the same city share one point', () => {
  const same = [
    ['baghdad-founded', 'tughril-baghdad', 'baghdad-falls'],
    ['jerusalem-637', 'crusade-jerusalem'],
    ['vienna-1529', 'vienna-1683'],
  ]
  for (const group of same) {
    const [first, ...rest] = group.map((id) => byId[id].coords.join(','))
    for (const coords of rest) assert.equal(coords, first, group.join(' / '))
  }
})

test('every event names a source', () => {
  for (const item of events) {
    assert.ok(item.sources.length > 0, item.id)
    for (const source of item.sources) assert.ok(source.work && (source.entry || source.author), item.id)
  }
})

test('contested caliphs carry attributed views', () => {
  const selim = caliphs.find((c) => c.id === 'selim-i')
  assert.ok(selim.contested)
  assert.ok(selim.views.length >= 2)
  for (const view of selim.views) {
    assert.ok(view.source.author, 'each view names who holds it')
    for (const lang of ['en', 'sq', 'ar', 'tr']) assert.ok(view.text[lang] && view.perspective[lang])
  }
  assert.ok(caliphs.every((c) => c.sources?.length), 'every caliph has a source')
})
