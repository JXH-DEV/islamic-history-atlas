import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { readJson, seeded } from './helpers.mjs'
import { makeChapterQuiz, parseBest, withBest, QUESTIONS_PER_QUIZ } from '../src/data/chapterQuiz.js'
import { eventsNear } from '../src/data/story.js'

const folder = new URL('../src/data/story/', import.meta.url)
const chapters = readdirSync(folder)
  .filter((name) => name.endsWith('.json'))
  .sort()
  .map((name) => JSON.parse(readFileSync(new URL(name, folder), 'utf8')))
const events = readJson('events.json')
const prophets = readJson('prophets.json')
const eventsById = Object.fromEntries(events.map((item) => [item.id, item]))
const data = { eventsById, prophets }

test('every chapter makes a full quiz with one right answer among four options', () => {
  for (const chapter of chapters) {
    for (let seed = 1; seed <= 20; seed++) {
      const quiz = makeChapterQuiz(chapter, data, seeded(seed))
      assert.ok(quiz.length >= 3 && quiz.length <= QUESTIONS_PER_QUIZ, `${chapter.id}: ${quiz.length} questions`)
      for (const question of quiz) {
        assert.equal(question.options.length, 4)
        assert.equal(new Set(question.options).size, 4, 'options are distinct')
        assert.equal(question.options.filter((option) => option === question.answer).length, 1)
      }
    }
  }
})

test('a year question never offers the right year twice, and an event question never offers a same-year event', () => {
  for (const chapter of chapters) {
    for (let seed = 1; seed <= 20; seed++) {
      for (const question of makeChapterQuiz(chapter, data, seeded(seed))) {
        if (question.type === 'event') {
          const years = question.options.map((id) => eventsById[id].year)
          assert.equal(years.filter((year) => year === question.ref).length, 1, 'only the answer happened that year')
        }
        if (question.type === 'year') assert.equal(question.answer, eventsById[question.ref].year)
        if (question.type === 'people') {
          const nations = question.options.map((id) => prophets.find((item) => item.id === id).nation.en)
          assert.equal(new Set(nations).size, 4, 'each option has a different people')
        }
      }
    }
  }
})

test('the same seed gives the same quiz, and no question repeats', () => {
  const chapter = chapters[1]
  assert.deepEqual(makeChapterQuiz(chapter, data, seeded(7)), makeChapterQuiz(chapter, data, seeded(7)))
  const quiz = makeChapterQuiz(chapters[0], data, seeded(3))
  const keys = quiz.map((question) => `${question.type}:${question.ref}`)
  assert.equal(new Set(keys).size, keys.length)
})

test('saved best scores are read defensively and only improve', () => {
  assert.deepEqual(parseBest(null), {})
  assert.deepEqual(parseBest('not json'), {})
  assert.deepEqual(parseBest('[1,2]'), {})
  assert.deepEqual(parseBest('{"a":{"score":9,"total":5},"b":{"score":3,"total":5}}'), { b: { score: 3, total: 5 } })
  let best = withBest({}, 'a', 3, 5)
  assert.deepEqual(best, { a: { score: 3, total: 5 } })
  assert.equal(withBest(best, 'a', 2, 5), best, 'a worse run keeps the old best')
  best = withBest(best, 'a', 5, 5)
  assert.deepEqual(best.a, { score: 5, total: 5 })
})

test('the history map shows events near the year, and keeps the open one', () => {
  const near = eventsNear(events, 1453).map((item) => item.id)
  assert.ok(near.includes('istanbul-1453'))
  assert.ok(!near.includes('hijra'))
  assert.ok(eventsNear(events, 1453, 'hijra').some((item) => item.id === 'hijra'))
})
