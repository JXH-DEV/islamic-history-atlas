import { test } from 'node:test'
import assert from 'node:assert/strict'
import { makeQuestion } from '../src/data/quiz.js'
import { readJson, seeded } from './helpers.mjs'

const prophets = readJson('prophets.json')
const byId = new Map(prophets.map((prophet) => [prophet.id, prophet]))

test('every generated question is well formed and has exactly one right answer', () => {
  const random = seeded(7)
  const seen = new Set()
  let previous = null
  for (let i = 0; i < 2000; i += 1) {
    const question = makeQuestion(prophets, previous, random)
    seen.add(question.type)
    assert.notEqual(question.id, previous, 'never repeats the previous prophet')
    previous = question.id
    if (question.type === 'map') continue
    assert.equal(question.options.length, 4)
    assert.equal(new Set(question.options).size, 4, 'options are distinct')
    assert.ok(question.options.includes(question.id), 'the answer is offered')
    const label = (id) => (question.type === 'nation' ? byId.get(id).nation.en : byId.get(id).refs[0].en)
    const labels = question.options.map(label)
    assert.equal(new Set(labels).size, 4, 'option labels are distinct so only one is right')
  }
  assert.deepEqual([...seen].sort(), ['map', 'nation', 'ref'])
})

test('nation questions never use the vague "His people"', () => {
  const random = seeded(11)
  for (let i = 0; i < 3000; i += 1) {
    const question = makeQuestion(prophets, null, random)
    if (question.type !== 'nation') continue
    for (const id of question.options) assert.notEqual(byId.get(id).nation.en, 'His people')
  }
})

test('works with a very short list', () => {
  const two = prophets.slice(0, 2)
  const question = makeQuestion(two, null, seeded(3))
  assert.ok(['map', 'ref'].includes(question.type))
})
