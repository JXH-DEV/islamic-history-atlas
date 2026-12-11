import { test } from 'node:test'
import assert from 'node:assert/strict'
import { matchesCaliph, matchesProphet, normalize } from '../src/data/search.js'
import { readJson } from './helpers.mjs'

const prophets = readJson('prophets.json')
const caliphs = readJson('caliphs.json')
const find = (query) => prophets.filter((prophet) => matchesProphet(prophet, query)).map((prophet) => prophet.name.en)

test('normalize ignores case, accents, apostrophes and Arabic vowel marks', () => {
  assert.equal(normalize("Shu'ayb"), 'shuayb')
  assert.equal(normalize('  Al-Yasa '), 'alyasa')
  assert.equal(normalize('Süleyman'), 'suleyman')
  assert.equal(normalize('İbrahim'), 'ibrahim')
  assert.equal(normalize('إِبْرَاهِيمَ'), normalize('ابراهيم'))
  assert.equal(normalize(null), '')
})

test('prophet search finds names however they are typed', () => {
  assert.deepEqual(find('shuayb'), ["Shu'ayb"])
  assert.deepEqual(find("SHU'AYB"), ["Shu'ayb"])
  assert.deepEqual(find('alyasa'), ['Al-Yasa'])
  assert.deepEqual(find('شعيب'), ["Shu'ayb"])
  assert.ok(find('ibrahim').includes('Ibrahim'))
})

test('prophet search understands other familiar names', () => {
  assert.deepEqual(find('moses'), ['Musa'])
  assert.deepEqual(find('jesus'), ['Isa'])
  assert.deepEqual(find('jonah'), ['Yunus'])
  assert.deepEqual(find('noah'), ['Nuh'])
})

test('prophet search also matches people, region and the other languages', () => {
  assert.ok(find('thamud').includes('Salih'))
  assert.ok(find('egypt').includes('Yusuf'))
  assert.ok(find('Ademi').includes('Adam'))
})

test('an empty query matches everything and nonsense matches nothing', () => {
  assert.equal(find('').length, prophets.length)
  assert.equal(find('   ').length, prophets.length)
  assert.equal(find('zzzzqx').length, 0)
})

test('caliph search matches names and realms', () => {
  const hits = (query) => caliphs.filter((caliph) => matchesCaliph(caliph, query))
  assert.ok(hits('harun').some((caliph) => caliph.id === 'harun'))
  assert.ok(hits('ottoman').length > 20)
  assert.ok(hits('mutasim').length >= 2)
  assert.equal(hits('').length, caliphs.length)
})
