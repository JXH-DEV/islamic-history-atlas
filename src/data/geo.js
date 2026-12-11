// Every prophet territory and route lies inside 29.7–52.6°E, 15.9–37.9°N.
// HOME is the opening view; LIMIT is the atlas page: panning stops there and
// everything outside it is masked.
export const PROPHET_HOME = [
  [28.5, 14.5],
  [54, 39],
]

export const PROPHET_LIMIT = [
  [10, 0],
  [70, 48],
]

// Roomy enough that a tall phone can frame a wide region without the limit
// silently shifting the camera.
export const CALIPH_LIMIT = [
  [-24, -6],
  [84, 62],
]

export const PLACES = [
  {
    id: 'jerusalem',
    ids: [17, 18, 22, 23, 24],
    at: [35.235, 31.778],
    label: { en: 'Jerusalem', sq: 'Kudusi', ar: 'القدس', tr: 'Kudüs' },
  },
  {
    id: 'makkah',
    ids: [8, 25],
    at: [39.826, 21.423],
    label: { en: 'Makkah', sq: 'Meka', ar: 'مكة', tr: 'Mekke' },
  },
]

export const STACK_ZOOM = 5.8

export const OFFSETS = {
  8: [0, 0],
  25: [0.06, 0.04],
  17: [0, 0],
  18: [0.045, 0.03],
  22: [-0.045, 0.02],
  23: [0.03, -0.035],
  24: [-0.03, -0.03],
}

export function displayCoord(prophet) {
  const [dx, dy] = OFFSETS[prophet.id] || [0, 0]
  return [prophet.coords[0] + dx, prophet.coords[1] + dy]
}

export function regionMask() {
  const [sw, ne] = PROPHET_LIMIT
  return {
    type: 'Feature',
    properties: {},
    geometry: {
      type: 'Polygon',
      coordinates: [
        [[-180, -85], [180, -85], [180, 85], [-180, 85], [-180, -85]],
        [[sw[0], ne[1]], [ne[0], ne[1]], [ne[0], sw[1]], [sw[0], sw[1]], [sw[0], ne[1]]],
      ],
    },
  }
}

export function closeRing(poly) {
  if (!poly.length) return poly
  const a = poly[0]
  const b = poly[poly.length - 1]
  if (a[0] === b[0] && a[1] === b[1]) return poly
  return [...poly, a]
}

export function pointInPoly(lng, lat, poly) {
  const ring = closeRing(poly)
  let inside = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0]
    const yi = ring[i][1]
    const xj = ring[j][0]
    const yj = ring[j][1]
    const crosses = yi > lat !== yj > lat
    if (crosses && lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside
  }
  return inside
}

export function boundsOf(poly) {
  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity
  for (const [x, y] of poly) {
    if (x < minX) minX = x
    if (y < minY) minY = y
    if (x > maxX) maxX = x
    if (y > maxY) maxY = y
  }
  return [
    [minX, minY],
    [maxX, maxY],
  ]
}
