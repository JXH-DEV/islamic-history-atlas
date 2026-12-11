export const REALM_COLOR = {
  rashidun: '#e07a3d',
  umayyad: '#3b82f6',
  abbasid: '#1fa971',
  cairo: '#e6b325',
  ottoman: '#e23d3d',
  cordoba: '#5eb1e0',
  fatimid: '#b07be0',
  almohad: '#e09a3d',
  vacant: '#8b939e',
  seljuk: '#14a3a3',
  rum: '#7da02b',
  'ottoman-state': '#f06a5c',
}

export function covers(item, year) {
  return item.start <= year && item.end >= year
}

function walkCoords(coords, visit) {
  if (typeof coords?.[0] === 'number') {
    visit(coords[0], coords[1])
    return
  }
  if (Array.isArray(coords)) {
    for (const item of coords) walkCoords(item, visit)
  }
}

export function realmBounds(active) {
  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity
  const visit = (x, y) => {
    minX = Math.min(minX, x)
    minY = Math.min(minY, y)
    maxX = Math.max(maxX, x)
    maxY = Math.max(maxY, y)
  }
  for (const phase of active) {
    if (phase.geometry) walkCoords(phase.geometry.coordinates, visit)
    else if (phase.seat) visit(phase.seat[0], phase.seat[1])
  }
  if (!Number.isFinite(minX)) return [[28.4, 40.7], [29.6, 41.4]]
  return [[minX, minY], [maxX, maxY]]
}
