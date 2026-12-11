import test from 'node:test'
import assert from 'node:assert/strict'
import { readJson } from './helpers.mjs'

const { frames, source } = readJson('realm-frames.json')
const phases = readJson('phases.json')
const geometry = Object.fromEntries(frames.map((frame) => [frame.id, frame.geometry]))

// Years each realm has borders for; the rest are seat markers (see the extractor).
const WINDOWS = {
  rashidun: [[633, 661]],
  umayyad: [[661, 750]],
  abbasid: [[750, 969], [1202, 1258]],
  cairo: [[1261, 1517]],
  ottoman: [[1517, 1921]],
  cordoba: [[929, 1031]],
  fatimid: [[911, 1171]],
  almohad: [[1147, 1259]],
  seljuk: [[1040, 1157]],
  rum: [[1094, 1259]],
  'ottoman-state': [[1305, 1516]],
}

const at = (realm, year) => phases.filter((phase) => phase.realm === realm && phase.start <= year && phase.end >= year)

function inside(frame, x, y) {
  return frame.geometry.coordinates.some((poly) => {
    const hit = (ring) => {
      let c = false
      for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const [xi, yi] = ring[i]
        const [xj, yj] = ring[j]
        if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c
      }
      return c
    }
    return hit(poly[0]) && !poly.slice(1).some(hit)
  })
}
const frameAt = (realm, year) => frames.find((frame) => frame.realm === realm && frame.start <= year && frame.end >= year)

test('the frames name their source and licence', () => {
  assert.match(source, /Cliopatria/)
  assert.match(source, /CC BY 4\.0/)
})

test('every window has frames that follow each other with no gap or overlap', () => {
  for (const [realm, windows] of Object.entries(WINDOWS)) {
    for (const [from, to] of windows) {
      const own = frames.filter((frame) => frame.realm === realm && frame.end >= from && frame.start <= to)
      assert.ok(own.length >= 1, `${realm} ${from}-${to} has frames`)
      let year = from
      for (const frame of own) {
        assert.equal(frame.start, year, `${realm} frame ${frame.id}`)
        assert.ok(frame.end >= frame.start)
        year = frame.end + 1
      }
      assert.equal(year, to + 1, `${realm} reaches ${to}`)
    }
  }
})

test('every frame is a phase with its own outline, and no realm has two phases in one year', () => {
  for (const frame of frames) {
    const phase = phases.find((item) => item.id === frame.id)
    assert.ok(phase, `${frame.id} is a phase`)
    assert.equal(phase.start, frame.start)
    assert.equal(phase.end, frame.end)
    assert.equal(phase.realm, frame.realm)
    assert.equal(geometry[frame.id].type, 'MultiPolygon')
    assert.ok(geometry[frame.id].coordinates.length >= 1)
  }
  for (let year = 632; year <= 1924; year += 1) {
    const realms = new Map()
    for (const phase of phases.filter((item) => item.start <= year && item.end >= year)) {
      realms.set(phase.realm, (realms.get(phase.realm) || 0) + 1)
    }
    for (const [realm, count] of realms) assert.equal(count, 1, `${realm} in ${year}`)
  }
})

test('where Cliopatria draws no shape the app shows a seat, not an invented border', () => {
  const seatOnly = [
    ['rashidun', 632],
    ['abbasid', 970], ['abbasid', 1100], ['abbasid', 1201],
    ['fatimid', 909], ['fatimid', 910],
    ['almohad', 1260], ['almohad', 1269],
    ['rum', 1077], ['rum', 1260], ['rum', 1308],
    ['ottoman-state', 1299], ['ottoman-state', 1304],
    ['ottoman', 1922], ['ottoman', 1924],
  ]
  for (const [realm, year] of seatOnly) {
    const hit = at(realm, year)
    assert.equal(hit.length, 1, `${realm} ${year}`)
    assert.ok(hit[0].seat && !geometry[hit[0].id], `${realm} ${year} is a seat only`)
  }
})

test('the first Ottoman outline is a small frontier principality near Söğüt, not an empire', () => {
  const first = frames.find((frame) => frame.realm === 'ottoman-state')
  assert.equal(first.start, 1305)
  const points = first.geometry.coordinates.flat(2)
  const lng = points.map((p) => p[0])
  const lat = points.map((p) => p[1])
  assert.ok(Math.max(...lng) - Math.min(...lng) < 4, 'under 4 degrees wide')
  assert.ok(Math.max(...lat) - Math.min(...lat) < 2, 'under 2 degrees tall')
  assert.ok(inside(first, 30.18, 40.02) || points.some(([x, y]) => Math.abs(x - 30.18) < 1 && Math.abs(y - 40.02) < 1), 'covers the Söğüt area')
})

// Anchor points: a place that was certainly inside (or outside) a realm in a year.
test('anchor places fall inside the right realm in the right year', () => {
  const checks = [
    ['rashidun', 645, 31.24, 30.04, true, 'Egypt, conquered 639-642'],
    ['rashidun', 636, 31.24, 30.04, false, 'Egypt was still Byzantine in 636'],
    ['rashidun', 640, 44.4, 33.3, true, 'Iraq under Umar'],
    ['umayyad', 720, -4.78, 37.88, true, 'Córdoba under the Umayyads'],
    ['umayyad', 720, 35.5, 33.5, true, 'Syria'],
    ['abbasid', 800, 44.36, 33.32, true, 'Baghdad under Harun'],
    ['abbasid', 800, -4.78, 37.88, false, 'Córdoba was not Abbasid'],
    ['abbasid', 1220, 44.36, 33.32, true, 'Baghdad under al-Nasir'],
    ['abbasid', 1220, 31.24, 30.04, false, 'Cairo was not Abbasid then'],
    ['cairo', 1400, 31.24, 30.04, true, 'Cairo'],
    ['cairo', 1400, 36.3, 33.5, true, 'Damascus under the Mamluks'],
    ['cordoba', 1000, -4.78, 37.88, true, 'Córdoba'],
    ['fatimid', 1000, 31.24, 30.04, true, 'Fatimid Egypt'],
    ['fatimid', 930, 10.1, 35.7, true, 'Fatimid Ifriqiya'],
    ['almohad', 1180, -8.0, 31.63, true, 'Marrakesh under the Almohads'],
    ['seljuk', 1090, 51.67, 32.65, true, 'Isfahan under Malik-Shah'],
    ['rum', 1150, 32.49, 37.87, true, 'Konya'],
    ['rum', 1150, 29.06, 40.18, false, 'Bursa was Byzantine'],
    ['ottoman-state', 1330, 29.06, 40.18, true, 'Bursa'],
    ['ottoman-state', 1330, 41.0, 39.9, false, 'Erzurum was not Ottoman'],
    ['ottoman', 1600, 26.56, 41.68, true, 'Edirne (Istanbul itself sits just off the hand-drawn coast)'],
    ['ottoman', 1600, 19.04, 47.5, true, 'Buda under the Ottomans'],
    ['ottoman', 1850, 44.36, 33.32, true, 'Baghdad'],
    ['ottoman', 1850, 31.24, 30.04, false, 'Cliopatria draws Egypt as Muhammad Ali’s own state'],
    ['ottoman', 1900, 19.04, 47.5, false, 'Budapest was not Ottoman by 1900'],
  ]
  const failures = []
  for (const [realm, year, x, y, expected, why] of checks) {
    const frame = frameAt(realm, year)
    if (!frame) { failures.push(`${realm} ${year}: no frame`); continue }
    if (inside(frame, x, y) !== expected) failures.push(`${realm} ${year}: ${why} expected ${expected}`)
  }
  assert.deepEqual(failures, [])
})
