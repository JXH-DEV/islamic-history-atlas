const TILES = 'https://tiles.openfreemap.org/backup_planet'
const GLYPHS = 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf'
const RELIEF = 'https://tiles.openfreemap.org/natural_earth/ne2sr/{z}/{x}/{y}.png'

export function labelField(lang) {
  const preferred = `name:${['ar', 'sq', 'tr'].includes(lang) ? lang : 'en'}`
  return ['coalesce', ['get', preferred], ['get', 'name:en'], ['get', 'name']]
}

export function atlasStyle(dark, lang = 'en') {
  const paper = dark ? '#10131f' : '#f3ead7'
  const water = dark ? '#1a2744' : '#c5d0dc'
  const wood = dark ? '#15241c' : '#e3ead8'
  const ink = dark ? '#e7e9f2' : '#3a3228'
  const muted = dark ? '#a2a7bc' : '#6a5e50'
  const border = dark ? '#3a415f' : '#b7a892'
  const text = labelField(lang)
  const font = ['Noto Sans Regular']

  return {
    version: 8,
    glyphs: GLYPHS,
    sources: {
      relief: {
        type: 'raster',
        tiles: [RELIEF],
        tileSize: 256,
        maxzoom: 6,
        attribution: '© OpenStreetMap © OpenFreeMap',
      },
      openmaptiles: {
        type: 'vector',
        url: TILES,
      },
    },
    layers: [
      { id: 'background', type: 'background', paint: { 'background-color': paper } },
      {
        id: 'relief',
        type: 'raster',
        source: 'relief',
        paint: {
          'raster-opacity': dark ? 0.22 : 0.32,
          'raster-saturation': -0.85,
          'raster-contrast': -0.15,
        },
      },
      {
        id: 'water',
        type: 'fill',
        source: 'openmaptiles',
        'source-layer': 'water',
        paint: { 'fill-color': water },
      },
      {
        id: 'wood',
        type: 'fill',
        source: 'openmaptiles',
        'source-layer': 'landcover',
        filter: ['==', ['get', 'class'], 'wood'],
        paint: { 'fill-color': wood, 'fill-opacity': 0.55 },
      },
      {
        id: 'boundary',
        type: 'line',
        source: 'openmaptiles',
        'source-layer': 'boundary',
        filter: ['all', ['==', ['get', 'admin_level'], 2], ['!=', ['get', 'maritime'], 1]],
        paint: { 'line-color': border, 'line-width': 0.8, 'line-dasharray': [2, 1] },
      },
      {
        id: 'label-country',
        type: 'symbol',
        source: 'openmaptiles',
        'source-layer': 'place',
        filter: ['==', ['get', 'class'], 'country'],
        layout: {
          'text-field': text,
          'text-font': font,
          'text-size': 13,
          'text-letter-spacing': 0.08,
          'text-transform': 'uppercase',
        },
        paint: { 'text-color': muted, 'text-halo-color': paper, 'text-halo-width': 1.2 },
      },
      {
        id: 'label-city',
        type: 'symbol',
        source: 'openmaptiles',
        'source-layer': 'place',
        minzoom: 4,
        filter: ['==', ['get', 'class'], 'city'],
        layout: {
          'text-field': text,
          'text-font': font,
          'text-size': 12,
        },
        paint: { 'text-color': ink, 'text-halo-color': paper, 'text-halo-width': 1.1 },
      },
    ],
  }
}

export function campaignStyle(lang = 'en') {
  const land = '#1a222c'
  const water = '#0c1622'
  const ink = '#c5ced8'
  const muted = '#8b97a6'
  const text = labelField(lang)
  const font = ['Noto Sans Regular']
  return {
    version: 8,
    glyphs: GLYPHS,
    sources: {
      relief: {
        type: 'raster',
        tiles: [RELIEF],
        tileSize: 256,
        maxzoom: 6,
        attribution: '© OpenStreetMap © OpenFreeMap',
      },
      openmaptiles: {
        type: 'vector',
        url: TILES,
      },
    },
    layers: [
      { id: 'background', type: 'background', paint: { 'background-color': land } },
      {
        id: 'relief',
        type: 'raster',
        source: 'relief',
        paint: { 'raster-opacity': 0.18, 'raster-saturation': -1, 'raster-contrast': 0.05 },
      },
      {
        id: 'water',
        type: 'fill',
        source: 'openmaptiles',
        'source-layer': 'water',
        paint: { 'fill-color': water },
      },
      {
        id: 'boundary',
        type: 'line',
        source: 'openmaptiles',
        'source-layer': 'boundary',
        filter: ['all', ['==', ['get', 'admin_level'], 2], ['!=', ['get', 'maritime'], 1]],
        paint: { 'line-color': '#2c3848', 'line-width': 0.7 },
      },
      {
        id: 'label-country',
        type: 'symbol',
        source: 'openmaptiles',
        'source-layer': 'place',
        filter: ['==', ['get', 'class'], 'country'],
        layout: {
          'text-field': text,
          'text-font': font,
          'text-size': 12,
          'text-letter-spacing': 0.14,
          'text-transform': 'uppercase',
        },
        paint: { 'text-color': muted, 'text-halo-color': land, 'text-halo-width': 1.4 },
      },
      {
        id: 'label-city',
        type: 'symbol',
        source: 'openmaptiles',
        'source-layer': 'place',
        minzoom: 4.2,
        filter: ['==', ['get', 'class'], 'city'],
        layout: { 'text-field': text, 'text-font': font, 'text-size': 11 },
        paint: { 'text-color': ink, 'text-halo-color': land, 'text-halo-width': 1.2 },
      },
    ],
  }
}
