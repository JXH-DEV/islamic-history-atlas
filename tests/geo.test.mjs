import { test } from 'node:test'
import assert from 'node:assert/strict'
import { boundsOf, closeRing, displayCoord, PROPHET_HOME, PROPHET_LIMIT, pointInPoly } from '../src/data/geo.js'
import { covers, realmBounds } from '../src/data/realms.js'
import { readJson } from './helpers.mjs'

const prophets = readJson('prophets.json')
const square = [[0, 0], [4, 0], [4, 4], [0, 4]]

test('pointInPoly handles open and closed rings', () => {
  assert.ok(pointInPoly(2, 2, square))
  assert.ok(pointInPoly(2, 2, closeRing(square)))
  assert.ok(!pointInPoly(5, 2, square))
  assert.ok(!pointInPoly(-1, -1, square))
})

test('closeRing only closes a ring once', () => {
  assert.equal(closeRing(square).length, 5)
  assert.equal(closeRing(closeRing(square)).length, 5)
  assert.deepEqual(closeRing([]), [])
})

test('boundsOf returns the south-west and north-east corners', () => {
  assert.deepEqual(boundsOf(square), [[0, 0], [4, 4]])
})

test('the opening view contains every prophet and route, inside the atlas page', () => {
  const [[w, s], [e, n]] = PROPHET_HOME
  const inside = ([lng, lat]) => lng >= w && lng <= e && lat >= s && lat <= n
  for (const prophet of prophets) {
    assert.ok(inside(displayCoord(prophet)), `${prophet.name.en} marker`)
    for (const point of prophet.poly) assert.ok(inside(point), `${prophet.name.en} territory`)
    for (const stop of prophet.route || []) assert.ok(inside(stop.coords), `${prophet.name.en} route`)
  }
  assert.ok(PROPHET_LIMIT[0][0] < w && PROPHET_LIMIT[1][0] > e && PROPHET_LIMIT[0][1] < s && PROPHET_LIMIT[1][1] > n)
})

test('covers is inclusive at both ends', () => {
  assert.ok(covers({ start: 632, end: 634 }, 632))
  assert.ok(covers({ start: 632, end: 634 }, 634))
  assert.ok(!covers({ start: 632, end: 634 }, 635))
})

test('realmBounds spans geometry and falls back to a seat', () => {
  const box = realmBounds([{ geometry: { type: 'Polygon', coordinates: [[[1, 2], [5, 2], [5, 9], [1, 2]]] } }])
  assert.deepEqual(box, [[1, 2], [5, 9]])
  assert.deepEqual(realmBounds([{ seat: [44, 33] }]), [[44, 33], [44, 33]])
})
