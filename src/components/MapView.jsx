import { useEffect, useRef, useState } from 'preact/hooks'
import { Map, NavigationControl, Popup, setWorkerCount, setWorkerUrl } from 'maplibre-gl'
import workerRaw from 'maplibre-gl/dist/maplibre-gl-worker.mjs?raw'
import { boundsOf, CALIPH_LIMIT, closeRing, displayCoord, PLACES, PROPHET_HOME, PROPHET_LIMIT, regionMask, STACK_ZOOM } from '../data/geo.js'
import { REALM_COLOR } from '../data/realms.js'
import { displayName, REGION_COLOR, t } from '../data/i18n.js'
import { atlasStyle, campaignStyle, labelField } from '../map/atlasStyle.js'
const EMPTY = { type: 'FeatureCollection', features: [] }
const DASH = [
  [0, 1.5, 3, 1.5],
  [0.5, 1.5, 2.5, 1.5],
  [1, 1.5, 2, 1.5],
  [1.5, 1.5, 1.5, 1.5],
  [2, 1.5, 1, 1.5],
  [2.5, 1.5, 0.5, 1.5],
  [3, 1.5, 0, 1.5],
]

const workerBlob = new Blob([workerRaw.replace(/\/\/# sourceMappingURL=.*$/m, '')], {
  type: 'text/javascript',
})
setWorkerCount(1)
setWorkerUrl(URL.createObjectURL(workerBlob))

function rasterStyle(dark) {
  const name = dark ? 'dark_all' : 'light_all'
  return {
    version: 8,
    glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
    sources: {
      carto: {
        type: 'raster',
        tiles: ['a', 'b', 'c'].map(
          (host) => `https://${host}.basemaps.cartocdn.com/${name}/{z}/{x}/{y}@2x.png`,
        ),
        tileSize: 256,
        attribution: '© OpenStreetMap © CARTO',
      },
    },
    layers: [{ id: 'carto', type: 'raster', source: 'carto' }],
  }
}

function pickFont(map) {
  const layers = map.getStyle()?.layers || []
  for (const layer of layers) {
    const fonts = layer.layout?.['text-font']
    if (Array.isArray(fonts) && fonts.length && fonts.every((font) => typeof font === 'string')) {
      return fonts
    }
  }
  return ['Noto Sans Regular']
}

function collection(prophets, lang, geometry) {
  return {
    type: 'FeatureCollection',
    features: prophets.map((prophet) => ({
      type: 'Feature',
      id: prophet.id,
      properties: {
        id: prophet.id,
        rid: prophet.rid,
        order: prophet.order,
        name: prophet.name[lang],
      },
      geometry: geometry
        ? geometry(prophet)
        : { type: 'Point', coordinates: displayCoord(prophet) },
    })),
  }
}

function territoryCollection(prophets, lang) {
  return collection(prophets, lang, (prophet) => ({
    type: 'Polygon',
    coordinates: [closeRing(prophet.poly)],
  }))
}

function pointCollection(prophets, lang, stacked) {
  if (!stacked) return collection(prophets, lang, null)
  const hidden = new Set(PLACES.flatMap((place) => place.ids))
  const features = prophets
    .filter((prophet) => !hidden.has(prophet.id))
    .map((prophet) => ({
      type: 'Feature',
      id: prophet.id,
      properties: {
        id: prophet.id,
        rid: prophet.rid,
        order: prophet.order,
        name: prophet.name[lang],
        members: '',
      },
      geometry: { type: 'Point', coordinates: displayCoord(prophet) },
    }))
  for (const place of PLACES) {
    const members = prophets.filter((prophet) => place.ids.includes(prophet.id))
    if (!members.length) continue
    const lead = members[0]
    features.push({
      type: 'Feature',
      id: lead.id,
      properties: {
        id: lead.id,
        rid: lead.rid,
        order: members.length,
        name: place.label[lang] || place.label.en,
        members: members.map((prophet) => prophet.id).join(','),
        count: members.length,
      },
      geometry: { type: 'Point', coordinates: place.at },
    })
  }
  return { type: 'FeatureCollection', features }
}

function stopsCollection(prophet, activeIndex) {
  if (!prophet?.route) return EMPTY
  return {
    type: 'FeatureCollection',
    features: prophet.route.map((stop, index) => ({
      type: 'Feature',
      properties: { active: index === activeIndex ? 1 : 0 },
      geometry: { type: 'Point', coordinates: stop.coords },
    })),
  }
}

function routeCollection(prophet) {
  if (!prophet?.route || prophet.route.length < 2) return EMPTY
  return {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: {},
        geometry: {
          type: 'LineString',
          coordinates: prophet.route.map((stop) => stop.coords),
        },
      },
    ],
  }
}

export function MapView(props) {
  const el = useRef(null)
  const mapRef = useRef(null)
  const propsRef = useRef(props)
  const dashTimer = useRef(0)
  const fallback = useRef(false)
  const [failed, setFailed] = useState(false)
  const [notice, setNotice] = useState(false)
  const placePopupRef = useRef(() => {})
  propsRef.current = props

  function stopDash() {
    if (dashTimer.current) {
      clearInterval(dashTimer.current)
      dashTimer.current = 0
    }
  }

  function sync() {
    const map = mapRef.current
    const current = propsRef.current
    if (!map?.isStyleLoaded?.()) return
    if (!map.getSource('territories')) {
      const font = pickFont(map)
      const color = [
        'match',
        ['get', 'rid'],
        'arabia',
        REGION_COLOR.arabia,
        'levant',
        REGION_COLOR.levant,
        'mesopotamia',
        REGION_COLOR.mesopotamia,
        'egypt',
        REGION_COLOR.egypt,
        '#64748b',
      ]
      map.addSource('territories', { type: 'geojson', data: EMPTY })
      map.addSource('points', { type: 'geojson', data: EMPTY })
      map.addSource('routes', { type: 'geojson', data: EMPTY })
      map.addSource('route-stops', { type: 'geojson', data: EMPTY })
      map.addSource('phases', { type: 'geojson', data: EMPTY })
      map.addSource('pins', { type: 'geojson', data: EMPTY })
      map.addSource('events', { type: 'geojson', data: EMPTY })
      map.addSource('region-mask', { type: 'geojson', data: regionMask() })
      map.addLayer({
        id: 'region-mask',
        type: 'fill',
        source: 'region-mask',
        paint: { 'fill-color': '#f3ead7', 'fill-opacity': 1 },
      })
      map.addLayer({
        id: 'phase-fill',
        type: 'fill',
        source: 'phases',
        paint: {
          'fill-color': ['get', 'color'],
          'fill-opacity': ['case', ['==', ['get', 'active'], 1], 0.62, 0],
        },
      })
      map.addLayer({
        id: 'phase-line',
        type: 'line',
        source: 'phases',
        paint: {
          'line-color': ['get', 'color'],
          'line-width': ['interpolate', ['linear'], ['zoom'], 2, 0.8, 5, 1.4, 8, 2.2],
          'line-opacity': ['case', ['==', ['get', 'active'], 1], 0.95, 0.9],
        },
      })
      map.addLayer({
        id: 'phase-label',
        type: 'symbol',
        source: 'phases',
        filter: ['!=', ['get', 'name'], ''],
        layout: {
          'text-field': ['get', 'name'],
          'text-font': font,
          'text-size': 14,
          'text-letter-spacing': 0.12,
          'text-transform': 'uppercase',
        },
        paint: {
          'text-color': '#f7f4ee',
          'text-halo-color': '#121820',
          'text-halo-width': 1.6,
        },
      })
      map.addLayer({
        id: 'territory-fill',
        type: 'fill',
        source: 'territories',
        paint: {
          'fill-color': color,
          'fill-opacity': ['case', ['boolean', ['feature-state', 'selected'], false], 0.4, 0],
        },
      })
      map.addLayer({
        id: 'territory-line',
        type: 'line',
        source: 'territories',
        paint: {
          'line-color': color,
          'line-width': ['case', ['boolean', ['feature-state', 'selected'], false], 2.5, 1.1],
          'line-opacity': ['case', ['boolean', ['feature-state', 'selected'], false], 0.95, 0.55],
        },
      })
      map.addLayer({
        id: 'route-line',
        type: 'line',
        source: 'routes',
        paint: {
          'line-color': '#a2361f',
          'line-width': 3,
          'line-opacity': 0.95,
          'line-dasharray': [2, 1.5, 1, 1.5],
        },
      })
      map.addLayer({
        id: 'route-stops',
        type: 'circle',
        source: 'route-stops',
        paint: {
          'circle-radius': ['case', ['==', ['get', 'active'], 1], 8, 4.5],
          'circle-color': '#a2361f',
          'circle-stroke-width': 2,
          'circle-stroke-color': '#f7f1e6',
        },
      })
      map.addLayer({
        id: 'prophet-circles',
        type: 'circle',
        source: 'points',
        paint: {
          'circle-radius': ['case', ['boolean', ['feature-state', 'selected'], false], 16, 12],
          'circle-color': color,
          'circle-stroke-width': 2,
          'circle-stroke-color': '#f7f1e6',
        },
      })
      map.addLayer({
        id: 'prophet-numbers',
        type: 'symbol',
        source: 'points',
        layout: {
          'text-field': ['to-string', ['coalesce', ['get', 'count'], ['get', 'order']]],
          'text-font': font,
          'text-size': 11,
          'text-allow-overlap': true,
          'text-ignore-placement': true,
        },
        paint: { 'text-color': '#ffffff' },
      })
      map.addLayer({
        id: 'prophet-names',
        type: 'symbol',
        source: 'points',
        layout: {
          'text-field': ['get', 'name'],
          'text-font': font,
          'text-size': 12,
          'text-offset': [0, 1.15],
          'text-anchor': 'top',
          'text-allow-overlap': false,
          'text-max-width': 10,
        },
        paint: {
          'text-color': '#1c1917',
          'text-halo-color': '#ffffff',
          'text-halo-width': 1.2,
        },
      })
      // Events near the chosen year on the history map (small white dots).
      map.addLayer({
        id: 'event-dot',
        type: 'circle',
        source: 'events',
        paint: {
          'circle-radius': ['case', ['==', ['get', 'active'], 1], 8, 5.5],
          'circle-color': '#ffffff',
          'circle-stroke-width': 2.5,
          'circle-stroke-color': '#e23d3d',
        },
      })
      map.addLayer({
        id: 'event-label',
        type: 'symbol',
        source: 'events',
        layout: {
          'text-field': ['get', 'name'],
          'text-font': font,
          'text-size': 11.5,
          'text-offset': [0, 1],
          'text-anchor': 'top',
          'text-max-width': 9,
        },
        paint: { 'text-color': '#f7f4ee', 'text-halo-color': '#121820', 'text-halo-width': 1.4 },
      })
      // A pinned event (story steps): drawn above everything else.
      map.addLayer({
        id: 'pin-dot',
        type: 'circle',
        source: 'pins',
        paint: {
          'circle-radius': 9,
          'circle-color': '#d9382b',
          'circle-stroke-width': 3,
          'circle-stroke-color': '#ffffff',
        },
      })
      map.addLayer({
        id: 'pin-label',
        type: 'symbol',
        source: 'pins',
        layout: {
          'text-field': ['get', 'name'],
          'text-font': font,
          'text-size': 14,
          'text-offset': [0, 1.2],
          'text-anchor': 'top',
          'text-max-width': 12,
          'text-allow-overlap': true,
        },
        paint: { 'text-color': '#1c1917', 'text-halo-color': '#ffffff', 'text-halo-width': 1.6 },
      })
    }

    if (map.getSource('events')) {
      map.getSource('events').setData({
        type: 'FeatureCollection',
        features: (current.eventDots || []).map((item) => ({
          type: 'Feature',
          properties: { id: item.id, name: item.name, active: item.id === current.eventId ? 1 : 0 },
          geometry: { type: 'Point', coordinates: item.coords },
        })),
      })
      const eventVis = current.mode === 'caliphs' ? 'visible' : 'none'
      for (const id of ['event-dot', 'event-label']) map.setLayoutProperty(id, 'visibility', eventVis)
    }

    if (map.getSource('pins')) {
      map.getSource('pins').setData({
        type: 'FeatureCollection',
        features: (current.pins || []).map((pin) => ({
          type: 'Feature',
          properties: { name: pin.name },
          geometry: { type: 'Point', coordinates: pin.coords },
        })),
      })
      const onDark = current.mode === 'caliphs' || current.theme === 'dark'
      map.setPaintProperty('pin-label', 'text-color', onDark ? '#f7f4ee' : '#1c1917')
      map.setPaintProperty('pin-label', 'text-halo-color', onDark ? '#121820' : '#ffffff')
    }

    const shown =current.prophets.filter((prophet) => current.visibleIds.includes(prophet.id))
    const stacked = map.getZoom() < STACK_ZOOM && current.mode !== 'caliphs' && !current.quizMap
    map.getSource('territories').setData(territoryCollection(current.prophets, current.lang))
    map.getSource('points').setData(pointCollection(shown, current.lang, stacked))
    const routeProphet = current.prophets.find((prophet) => prophet.id === current.routeId)
    const route = routeCollection(routeProphet)
    map.getSource('routes').setData(route)
    if (map.getSource('route-stops')) {
      map.getSource('route-stops').setData(stopsCollection(routeProphet, current.routeStop ?? -1))
    }
    const phaseFeatures = (current.mode === 'caliphs' ? current.phases || [] : []).flatMap((phase) => {
      const tone = REALM_COLOR[phase.realm]
      const active = phase.realm === current.realm ? 1 : 0
      const name = phase.name[current.lang] || phase.name.en
      const features = []
      let labelAt = phase.seat || null
      if (phase.geometry) {
        features.push({
          type: 'Feature',
          id: phase.id,
          properties: { name: '', color: tone, realm: phase.realm, active },
          geometry: phase.geometry,
        })
        const rings = phase.geometry.type === 'Polygon' ? phase.geometry.coordinates : phase.geometry.coordinates.flat()
        const largest = rings.reduce((best, ring) => (ring.length > best.length ? ring : best), rings[0])
        let minX = Infinity
        let minY = Infinity
        let maxX = -Infinity
        let maxY = -Infinity
        for (const point of largest) {
          if (point[0] < minX) minX = point[0]
          if (point[1] < minY) minY = point[1]
          if (point[0] > maxX) maxX = point[0]
          if (point[1] > maxY) maxY = point[1]
        }
        labelAt = [(minX + maxX) / 2, (minY + maxY) / 2]
      }
      if (labelAt) {
        features.push({
          type: 'Feature',
          properties: { name, color: tone, realm: phase.realm, active },
          geometry: { type: 'Point', coordinates: labelAt },
        })
      }
      return features
    })
    if (map.getSource('phases')) {
      map.getSource('phases').setData({ type: 'FeatureCollection', features: phaseFeatures })
    }
    const phaseVis = current.mode === 'caliphs' ? 'visible' : 'none'
    for (const id of ['phase-fill', 'phase-line', 'phase-label']) {
      if (map.getLayer(id)) map.setLayoutProperty(id, 'visibility', phaseVis)
    }
    if (map.getLayer('region-mask')) {
      map.setPaintProperty('region-mask', 'fill-color', current.theme === 'dark' ? '#10131f' : '#f3ead7')
      map.setLayoutProperty('region-mask', 'visibility', current.mode === 'caliphs' ? 'none' : 'visible')
    }
    map.setMaxBounds(current.mode === 'caliphs' ? CALIPH_LIMIT : PROPHET_LIMIT)
    const labelsOnMap = labelField(current.lang)
    if (map.getLayer('label-country')) map.setLayoutProperty('label-country', 'text-field', labelsOnMap)
    if (map.getLayer('label-city')) map.setLayoutProperty('label-city', 'text-field', labelsOnMap)

    const filter = ['in', ['get', 'id'], ['literal', current.visibleIds]]
    for (const id of ['territory-fill', 'territory-line', 'prophet-circles', 'prophet-numbers', 'prophet-names']) {
      map.setFilter(id, filter)
    }
    const prophetMode = current.mode !== 'caliphs'
    const land = prophetMode && current.showTerritories ? 'visible' : 'none'
    map.setLayoutProperty('territory-fill', 'visibility', land)
    map.setLayoutProperty('territory-line', 'visibility', land)
    const labels = prophetMode && !current.hideLabels ? 'visible' : 'none'
    map.setLayoutProperty('prophet-circles', 'visibility', prophetMode ? 'visible' : 'none')
    map.setLayoutProperty('prophet-numbers', 'visibility', labels)
    map.setLayoutProperty('prophet-names', 'visibility', labels)
    const dark = current.theme === 'dark'
    map.setPaintProperty('prophet-names', 'text-color', dark ? '#e7e9f2' : '#2c261c')
    map.setPaintProperty('prophet-names', 'text-halo-color', dark ? '#10131f' : '#f3ead7')
    if (map.getLayer('phase-label')) {
      map.setPaintProperty('phase-label', 'text-color', '#f7f4ee')
      map.setPaintProperty('phase-label', 'text-halo-color', '#121820')
    }

    for (const prophet of current.prophets) {
      const selected = prophet.id === current.selectedId
      const state = { selected, dim: current.selectedId != null && !selected }
      map.setFeatureState({ source: 'territories', id: prophet.id }, state)
      map.setFeatureState({ source: 'points', id: prophet.id }, { selected })
    }

    stopDash()
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (route.features.length && !reduce) {
      let frame = 0
      dashTimer.current = window.setInterval(() => {
        if (!mapRef.current?.getLayer('route-line')) return
        mapRef.current.setPaintProperty('route-line', 'line-dasharray', DASH[frame % DASH.length])
        frame += 1
      }, 140)
    }
    const selected = current.prophets.find((item) => item.id === current.selectedId)
    if (current.mode === 'caliphs') placePopupRef.current(null)
    else if (!current.quizMap) placePopupRef.current(selected)
  }

  function runCamera(fn) {
    const map = mapRef.current
    if (!map) return
    let tries = 0
    let waitingForIdle = false
    const attempt = () => {
      if (!mapRef.current) return
      map.resize()
      if (!map.isStyleLoaded()) {
        if (tries < 24) {
          tries += 1
          window.setTimeout(attempt, 100)
        } else if (!waitingForIdle) {
          // Slow connection or renderer: tiles are still loading, so try again
          // once the map goes idle instead of dropping the move.
          waitingForIdle = true
          map.once('idle', () => {
            waitingForIdle = false
            attempt()
          })
        }
        return
      }
      // The view limit follows the mode, but sync() sets it later than a camera
      // move can run; a fit outside the old limit would be clamped back.
      map.setMaxBounds(propsRef.current.mode === 'caliphs' ? CALIPH_LIMIT : PROPHET_LIMIT)
      fn(map)
    }
    attempt()
  }

  function padding() {
    const current = propsRef.current
    const wide = window.matchMedia('(min-width: 768px)').matches
    const height = el.current?.clientHeight || window.innerHeight
    // Wide screens: the prophet sheet is on the right (left in RTL) and the
    // caliph card on the start side. Phones: both sit along the bottom.
    const rtl = current.rtl
    const sheet = current.sheetOpen && wide
    const card = current.cardOpen && wide
    const left = (sheet && rtl) || (card && !rtl)
    const right = (sheet && !rtl) || (card && rtl)
    const sheetBottom = (current.sheetOpen || current.cardOpen) && !wide ? Math.round(height * 0.46) : 0
    // Keep room for the controls (measured by App).
    const top = Math.min((current.topInset || 120) + 12, height * 0.5)
    return {
      top,
      bottom: Math.max(36, sheetBottom + 12),
      left: left ? 400 : 36,
      right: right ? 400 : 36,
    }
  }

  function motion(ms) {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : ms
  }

  // The controls are measured after the first paint; once their real height is
  // known, re-frame the opening view so nothing hides underneath them.
  const framedInset = useRef(0)
  const userMoved = useRef(false)
  useEffect(() => {
    const inset = props.topInset
    if (!inset || Math.abs(inset - framedInset.current) < 24) return
    const first = framedInset.current === 0
    framedInset.current = inset
    if (userMoved.current && !first) return
    runCamera((map) => {
      // Read the props now, not when this was queued: the camera waits for the
      // style, and the view may have changed (for example into a story step).
      const current = propsRef.current
      const prophet = current.prophets.find((item) => item.id === current.selectedId)
      if (current.mode === 'caliphs') {
        const bounds = current.realmFocus?.bounds
        if (bounds) map.fitBounds(bounds, { padding: padding(), duration: 0, maxZoom: 5.4 })
      } else if (prophet) {
        map.fitBounds(boundsOf(prophet.poly), { padding: padding(), duration: 0, maxZoom: 7.4 })
      } else {
        map.fitBounds(PROPHET_HOME, { padding: padding(), duration: 0 })
      }
    })
  }, [props.topInset])

  useEffect(() => {
    const node = el.current
    let map
    try {
      map = new Map({
        container: node,
        style: propsRef.current.mode === 'caliphs'
          ? campaignStyle(propsRef.current.lang)
          : atlasStyle(propsRef.current.theme === 'dark', propsRef.current.lang),
        bounds: propsRef.current.mode === 'caliphs' ? [[24, 12], [50, 42]] : PROPHET_HOME,
        fitBoundsOptions: { padding: padding() },
        maxBounds: propsRef.current.mode === 'caliphs' ? CALIPH_LIMIT : PROPHET_LIMIT,
        minZoom: 2.2,
        maxZoom: 12,
        attributionControl: { compact: true },
        dragRotate: false,
        pitchWithRotate: false,
        touchPitch: false,
      })
    } catch {
      setFailed(true)
      return undefined
    }
    mapRef.current = map
    map.on('movestart', (event) => {
      if (event.originalEvent) userMoved.current = true
    })
    map.addControl(new NavigationControl({ showCompass: false }), 'bottom-right')
    const popup = new Popup({ closeButton: false, closeOnClick: false, offset: 18, className: 'atlas-popup' })
    const placePopup = (prophet) => {
      if (!prophet || propsRef.current.quizMap) {
        popup.remove()
        return
      }
      const body = document.createElement('div')
      const name = document.createElement('div')
      name.className = 'font-display'
      name.textContent = displayName(prophet, propsRef.current.lang)
      const people = document.createElement('div')
      people.textContent = prophet.nation[propsRef.current.lang]
      people.style.color = 'var(--muted)'
      people.style.fontSize = '0.85rem'
      body.append(name, people)
      popup.setLngLat(displayCoord(prophet)).setDOMContent(body).addTo(map)
    }
    placePopupRef.current = placePopup
    map.on('style.load', sync)
    // Backstop for slow tile loads: the layers must still appear once the map
    // goes idle, even after the short retry window in the effect below has ended.
    map.on('idle', () => {
      if (!map.getSource('phases')) sync()
    })
    if (map.isStyleLoaded()) sync()
    map.on('error', (event) => {
      if (fallback.current) return
      const message = String(event?.error?.message || '')
      const workerFailed = /worker/i.test(message)
      const styleFailed = !map.isStyleLoaded() && /style|Failed to fetch|404|403|401|AJAXError/i.test(message)
      const sourceFailed = event?.sourceId === 'openmaptiles' && !event.tile
      if (!workerFailed && !styleFailed && !sourceFailed) return
      fallback.current = true
      setNotice(true)
      map.setStyle(rasterStyle(propsRef.current.theme === 'dark'))
    })
    map.on('click', (event) => {
      const current = propsRef.current
      const layers = ['prophet-circles', 'prophet-numbers', 'prophet-names'].filter((id) => map.getLayer(id))
      const hit = layers.length ? map.queryRenderedFeatures(event.point, { layers })[0] : null
      const markerId = hit ? Number(hit.properties.id) : null
      if (current.quizMap) {
        current.onMapClick({ lng: event.lngLat.lng, lat: event.lngLat.lat, markerId })
        return
      }
      if (current.mode === 'caliphs' && map.getLayer('event-dot')) {
        const dot = map.queryRenderedFeatures(event.point, { layers: ['event-dot'] })[0]
        if (dot) {
          current.onEvent?.(dot.properties.id)
          return
        }
      }
      const phaseHit = map.queryRenderedFeatures(event.point, {
        layers: ['phase-fill'].filter((id) => map.getLayer(id)),
      })[0]
      if (current.mode === 'caliphs' && phaseHit?.properties?.realm) {
        current.onPhase?.(phaseHit.properties.realm)
        return
      }
      const members = String(hit?.properties?.members || '')
      if (members) {
        const ids = members.split(',').map(Number)
        const body = document.createElement('div')
        body.style.display = 'grid'
        body.style.gap = '4px'
        for (const id of ids) {
          const prophet = current.prophets.find((item) => item.id === id)
          if (!prophet) continue
          const button = document.createElement('button')
          button.type = 'button'
          button.textContent = displayName(prophet, current.lang)
          button.style.display = 'block'
          button.style.width = '100%'
          button.style.textAlign = 'start'
          button.style.background = 'transparent'
          button.style.border = '0'
          button.style.cursor = 'pointer'
          button.style.color = 'inherit'
          button.addEventListener('click', (click) => {
            click.stopPropagation()
            current.onSelect(id)
            popup.remove()
          })
          body.append(button)
        }
        popup.setLngLat(hit.geometry.coordinates).setDOMContent(body).addTo(map)
        return
      }
      if (markerId) current.onSelect(markerId)
    })
    let overMarker = 0
    map.on('mousemove', (event) => {
      const layers = ['prophet-circles'].filter((id) => map.getLayer(id))
      const hit = layers.length ? map.queryRenderedFeatures(event.point, { layers })[0] : null
      const phaseHit = map.getLayer('phase-fill')
        ? map.queryRenderedFeatures(event.point, { layers: ['phase-fill', 'event-dot'].filter((id) => map.getLayer(id)) })[0]
        : null
      map.getCanvas().style.cursor = hit || phaseHit || propsRef.current.quizMap ? 'pointer' : ''
      if (hit) {
        const id = Number(hit.properties.id)
        if (overMarker === id) return
        overMarker = id
        if (hit.properties.members) return
        const prophet = propsRef.current.prophets.find((item) => item.id === id)
        placePopup(prophet)
        return
      }
      if (!overMarker) return
      overMarker = 0
      const selected = propsRef.current.prophets.find((item) => item.id === propsRef.current.selectedId)
      if (selected) placePopup(selected)
      else popup.remove()
    })
    let stackedView = map.getZoom() < STACK_ZOOM
    map.on('zoom', () => {
      const next = map.getZoom() < STACK_ZOOM
      if (next === stackedView) return
      stackedView = next
      sync()
    })
    const observer = new ResizeObserver(() => map.resize())
    observer.observe(node)
    requestAnimationFrame(() => map.resize())
    return () => {
      stopDash()
      observer.disconnect()
      popup.remove()
      map.remove()
      mapRef.current = null
    }
  }, [])

  const styleKey = useRef('')
  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    const next = props.mode === 'caliphs' ? 'campaign' : props.theme
    const first = styleKey.current === ''
    styleKey.current = next
    if (first) return
    fallback.current = false
    stopDash()
    setNotice(false)
    map.setStyle(
      props.mode === 'caliphs' ? campaignStyle(props.lang) : atlasStyle(props.theme === 'dark', props.lang),
    )
  }, [props.theme, props.mode])

  const visibleKey = props.visibleIds.join(',')
  useEffect(() => {
    let stopped = false
    let tries = 0
    const attempt = () => {
      if (stopped) return
      tries += 1
      const map = mapRef.current
      if (map?.isStyleLoaded?.()) sync()
      if (tries < 40 && !mapRef.current?.getSource?.('phases')) {
        window.setTimeout(attempt, 100)
      }
    }
    attempt()
    return () => {
      stopped = true
    }
  }, [props.lang, props.theme, visibleKey, props.selectedId, props.showTerritories, props.hideLabels, props.routeId, props.routeStop, props.mode, props.phaseKey, props.realm, props.pinKey, props.eventKey])

  useEffect(() => {
    const map = mapRef.current
    const id = props.focus?.id
    if (!map || !id) return
    const prophet = props.prophets.find((item) => item.id === id)
    if (!prophet) return
    runCamera((map) => {
      map.fitBounds(boundsOf(prophet.poly), { padding: padding(), duration: motion(1100), maxZoom: 7.4 })
    })
  }, [props.focus?.token])

  useEffect(() => {
    if (props.mode === 'caliphs') {
      placePopupRef.current(null)
      return
    }
    const prophet = props.prophets.find((item) => item.id === props.selectedId)
    placePopupRef.current(prophet)
  }, [props.selectedId, props.lang, props.quizMap, props.mode])

  useEffect(() => {
    if (!props.routeFly) return
    const coords = props.routeFly.coords
    runCamera((map) => map.flyTo({ center: coords, zoom: 5.8, duration: motion(900), padding: padding() }))
  }, [props.routeFly?.token])

  useEffect(() => {
    if (!props.overviewToken) return
    runCamera((map) => map.fitBounds(PROPHET_HOME, { padding: padding(), duration: motion(800) }))
  }, [props.overviewToken])

  useEffect(() => {
    if (!props.realmFocus) return
    const bounds = props.realmFocus.bounds
    runCamera((map) => map.fitBounds(bounds, { padding: padding(), duration: motion(900), maxZoom: 5.4 }))
  }, [props.realmFocus?.token])

  if (failed) {
    return (
      <div class="absolute inset-0 grid place-items-center p-6 text-center text-sm">
        {t(props.lang, 'webgl')}
      </div>
    )
  }

  return (
    <div class="absolute inset-0">
      <div ref={el} class="h-full w-full" />
      {notice && (
        <p class="panel absolute start-3 bottom-3 z-10 max-w-xs px-3 py-2 text-sm">
          {t(props.lang, 'mapFallback')}
        </p>
      )}
    </div>
  )
}
