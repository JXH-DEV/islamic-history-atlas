// Pulls the year-by-year borders of every realm on the map (Rashidun to Ottoman)
// out of Cliopatria and writes src/data/realm-frames.json.
//
// Cliopatria: Seshat Global History Databank, CC BY 4.0
// https://github.com/Seshat-Global-History-Databank/cliopatria
// https://doi.org/10.1038/s41597-025-04516-9
//
// The data file is large (about 177 MB unzipped), so it is not kept in the
// project. Download cliopatria.geojson.zip, unzip it, then run:
//   node scripts/extract-cliopatria.mjs path/to/cliopatria.geojson
//
// Changes made to the source shapes: cut to the years below, simplified (2 to
// 4.5 km tolerance, by size) and rounded to three decimals, and neighbouring years with an
// identical outline merged into one frame.
import { readFileSync, writeFileSync } from 'node:fs'

const path = process.argv[2]
if (!path) {
  console.error('usage: node scripts/extract-cliopatria.mjs path/to/cliopatria.geojson')
  process.exit(1)
}

// What to take, for which years. Outside these windows the app shows a seat
// only: where the caliph had no territory of his own (the Abbasids under Buyid
// and Seljuk control, 970-1201), where Cliopatria itself draws no separate shape
// (Rum after 1259, when it is Mongol land; the Ottomans before 1305), or where
// the dataset has no frame yet (the first year of the caliphate, 632).
const WANTED = [
  { realm: 'rashidun', names: ['Rashidun Caliphate'], from: 633, to: 661 },
  { realm: 'umayyad', names: ['Umayyad Caliphate'], from: 661, to: 750 },
  { realm: 'abbasid', names: ['Abbasid Caliphate'], from: 750, to: 969 },
  { realm: 'abbasid', names: ['Abbasid Caliphate'], from: 1202, to: 1258 },
  { realm: 'cairo', names: ['Mamluk Sultanate'], from: 1261, to: 1517 },
  { realm: 'ottoman', names: ['Ottoman Empire'], from: 1517, to: 1921 },
  { realm: 'cordoba', names: ['Emirate of Córdoba'], from: 929, to: 935 },
  { realm: 'cordoba', names: ['Caliphate of Córdoba'], from: 936, to: 1031 },
  { realm: 'fatimid', names: ['Fatimid Caliphate'], from: 911, to: 1171 },
  { realm: 'almohad', names: ['Almohad Caliphate'], from: 1147, to: 1259 },
  { realm: 'seljuk', names: ['Great Seljuk Empire'], from: 1040, to: 1157 },
  { realm: 'rum', names: ['Sultanate of Rum'], from: 1094, to: 1259 },
  { realm: 'ottoman-state', names: ['Ottoman Empire'], from: 1305, to: 1516 },
]
// Small states keep about 2 km of detail; very large ones (over 1.5 million km2)
// are simplified to about 4.5 km, under one pixel at the default zoom.
const toleranceFor = (area) => (area > 1.5e6 ? 0.045 : 0.02)

const data = JSON.parse(readFileSync(path, 'utf8'))

function perpendicular(p, a, b) {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  if (dx === 0 && dy === 0) return Math.hypot(p[0] - a[0], p[1] - a[1])
  const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy)))
  return Math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy))
}

// Douglas-Peucker, iterative so very long rings cannot overflow the stack.
function simplify(points, tolerance) {
  const keep = new Uint8Array(points.length)
  keep[0] = 1
  keep[points.length - 1] = 1
  const stack = [[0, points.length - 1]]
  while (stack.length) {
    const [first, last] = stack.pop()
    let worst = 0
    let index = -1
    for (let i = first + 1; i < last; i += 1) {
      const d = perpendicular(points[i], points[first], points[last])
      if (d > worst) {
        worst = d
        index = i
      }
    }
    if (worst > tolerance && index > 0) {
      keep[index] = 1
      stack.push([first, index], [index, last])
    }
  }
  return points.filter((_, i) => keep[i])
}

const round = (n) => Math.round(n * 1000) / 1000

function ringOut(ring, tolerance) {
  const open = ring.slice(0, -1)
  let simple = simplify(open, tolerance).map(([x, y]) => [round(x), round(y)])
  // Drop repeated points created by rounding.
  simple = simple.filter((p, i) => i === 0 || p[0] !== simple[i - 1][0] || p[1] !== simple[i - 1][1])
  if (simple.length < 3) return null
  return [...simple, simple[0]]
}

function geometryOut(geometry, tolerance) {
  const polys = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates
  const out = []
  for (const poly of polys) {
    const rings = poly.map((ring) => ringOut(ring, tolerance))
    if (!rings[0]) continue
    out.push(rings.filter(Boolean))
  }
  return { type: 'MultiPolygon', coordinates: out }
}

const countPoints = (geometry) => geometry.coordinates.flat(2).length
const frames = []

for (const { realm, names, from, to } of WANTED) {
  const rows = data.features
    .filter((f) => names.includes(f.properties.Name) && f.properties.Type === 'POLITY' && f.geometry)
    .filter((f) => f.properties.ToYear >= from && f.properties.FromYear <= to)
    .sort((a, b) => a.properties.FromYear - b.properties.FromYear)
  let year = from
  for (const feature of rows) {
    const start = Math.max(from, feature.properties.FromYear)
    const end = Math.min(to, feature.properties.ToYear)
    // Frames of one window must follow each other without gaps or overlaps.
    if (start !== year) throw new Error(`${realm} ${names[0]}: gap or overlap at ${year} (next frame starts ${start})`)
    year = end + 1
    const geometry = geometryOut(feature.geometry, toleranceFor(feature.properties.Area))
    const last = frames[frames.length - 1]
    if (last && last.realm === realm && last.end + 1 === start && JSON.stringify(last.geometry) === JSON.stringify(geometry)) {
      last.end = end
      continue
    }
    frames.push({ id: `${realm}-${start}`, realm, start, end, geometry })
  }
  if (year !== to + 1) throw new Error(`${realm} ${names[0]}: frames stop at ${year - 1}, wanted ${to}`)
}

const output = {
  source: 'Cliopatria (Seshat Global History Databank), CC BY 4.0, https://github.com/Seshat-Global-History-Databank/cliopatria',
  frames,
}
writeFileSync(new URL('../src/data/realm-frames.json', import.meta.url), JSON.stringify(output))

for (const frame of frames) {
  const xs = frame.geometry.coordinates.flat(2).map((p) => p[0])
  const ys = frame.geometry.coordinates.flat(2).map((p) => p[1])
  console.log(
    frame.id.padEnd(22),
    `${frame.start}-${frame.end}`.padEnd(10),
    `${frame.geometry.coordinates.length} parts ${countPoints(frame.geometry)} pts`,
    `lon ${Math.min(...xs).toFixed(1)}..${Math.max(...xs).toFixed(1)} lat ${Math.min(...ys).toFixed(1)}..${Math.max(...ys).toFixed(1)}`,
  )
}
console.log(frames.length, 'frames written')
