import { readdirSync, readFileSync } from 'node:fs'
import { displayCoord, pointInPoly } from '../src/data/geo.js'

const prophets = JSON.parse(readFileSync(new URL('../src/data/prophets.json', import.meta.url), 'utf8'))
// Borders: Cliopatria frames, keyed by phase id.
const realmGeometry = Object.fromEntries(
  JSON.parse(readFileSync(new URL('../src/data/realm-frames.json', import.meta.url), 'utf8')).frames.map((frame) => [frame.id, frame.geometry]),
)
const seatOnly = new Set(['abbasid-iraq', 'vacant', 'ottoman-seat'])
const fields = ['name', 'title', 'nation', 'region', 'modern', 'bio']
const regions = {
  arabia: 'Arabian Peninsula',
  levant: 'Levant & Palestine',
  mesopotamia: 'Mesopotamia & Iraq',
  egypt: 'Egypt & Sinai',
}
const migrants = new Set([6, 7, 14, 21, 25])
const tradition = new Set([1, 2, 12, 16, 19, 20])
const errors = []
const LANGS = ['en', 'sq', 'ar', 'tr']

function checkText(label, text) {
  for (const lang of LANGS) {
    if (typeof text?.[lang] !== 'string' || !text[lang].trim()) errors.push(`${label}.${lang}`)
  }
  if (text?.ar && !/[؀-ۿ]/.test(text.ar)) errors.push(`${label}.ar is not Arabic`)
}

// A source names a work and either an encyclopedia entry or an author.
function checkSource(label, source) {
  if (!source?.work?.trim()) errors.push(`${label} source without work`)
  else if (!source.entry?.trim() && !source.author?.trim()) errors.push(`${label} source needs entry or author`)
  if (source?.year !== undefined && !Number.isInteger(source.year)) errors.push(`${label} source year`)
  if (source?.url !== undefined && !/^https:\/\//.test(source.url)) errors.push(`${label} source url must be https`)
}

function checkSources(label, sources, required) {
  if (sources === undefined) {
    if (required) errors.push(`${label} has no sources`)
    return
  }
  if (!Array.isArray(sources) || !sources.length) errors.push(`${label} sources must be a non-empty list`)
  else sources.forEach((source) => checkSource(label, source))
}

// Views put historians' positions side by side; each must say whose it is.
function checkViews(label, views) {
  if (views === undefined) return
  if (!Array.isArray(views) || views.length < 2) {
    errors.push(`${label} views need at least two positions`)
    return
  }
  views.forEach((view, index) => {
    checkText(`${label} view ${index} perspective`, view.perspective)
    checkText(`${label} view ${index} text`, view.text)
    checkSource(`${label} view ${index}`, view.source)
  })
}

if (!Array.isArray(prophets) || prophets.length !== 25) {
  errors.push(`expected 25 prophets, found ${prophets?.length}`)
}

const ids = new Set()
const firstRefs = new Set()
for (const prophet of prophets) {
  const label = `id ${prophet.id}`
  if (prophet.id !== prophet.order || prophet.id < 1 || prophet.id > 25 || ids.has(prophet.id)) {
    errors.push(`${label} id/order`)
  }
  ids.add(prophet.id)
  if (regions[prophet.rid] !== prophet.region?.en) errors.push(`${label} region`)
  const expectedPlace = tradition.has(prophet.id) ? 'tradition' : 'quran'
  if (prophet.place !== expectedPlace) errors.push(`${label} place`)
  if (!prophet.ayah?.ar || !/[\u0600-\u06FF]/.test(prophet.ayah.ar)) errors.push(`${label} ayah.ar`)
  if (!prophet.ayah?.gloss?.en || !prophet.ayah?.gloss?.sq || !prophet.ayah?.gloss?.tr) errors.push(`${label} ayah.gloss`)
  if (/ﷺ/.test(prophet.name?.en || '') || /ﷺ/.test(prophet.name?.ar || '')) errors.push(`${label} stored honorific`)
  if (!Array.isArray(prophet.coords) || prophet.coords.length !== 2) errors.push(`${label} coords`)
  else if (Math.abs(prophet.coords[0]) > 180 || Math.abs(prophet.coords[1]) > 90) errors.push(`${label} coord range`)
  if (!Array.isArray(prophet.poly) || prophet.poly.length < 4) errors.push(`${label} poly`)
  else if (!pointInPoly(prophet.coords[0], prophet.coords[1], prophet.poly)) errors.push(`${label} marker outside poly`)
  else {
    const [lng, lat] = displayCoord(prophet)
    if (!pointInPoly(lng, lat, prophet.poly)) errors.push(`${label} display marker outside poly`)
  }
  for (const field of fields) {
    for (const lang of ['en', 'sq', 'ar', 'tr']) {
      if (typeof prophet[field]?.[lang] !== 'string' || !prophet[field][lang].trim()) {
        errors.push(`${label} ${field}.${lang}`)
      }
    }
  }
  if (!/[\u0600-\u06FF]/.test(prophet.name?.ar || '')) errors.push(`${label} arabic name`)
  if (!Array.isArray(prophet.refs) || !prophet.refs.length) errors.push(`${label} refs`)
  else {
    // The first reference is the verse shown beside the quotation and the
    // answer to the "which reference" quiz question, so it must be unique.
    if (firstRefs.has(prophet.refs[0].en)) errors.push(`${label} duplicate first reference ${prophet.refs[0].en}`)
    firstRefs.add(prophet.refs[0].en)
    for (const ref of prophet.refs) {
      for (const lang of ['en', 'sq', 'ar', 'tr']) {
        if (!ref[lang]?.trim()) errors.push(`${label} ref.${lang}`)
      }
    }
  }
  checkSources(label, prophet.sources, false)
  checkViews(label, prophet.views)
  const hasRoute = Array.isArray(prophet.route) && prophet.route.length >= 2
  if (migrants.has(prophet.id) !== hasRoute) errors.push(`${label} route`)
  if (hasRoute) {
    for (const stop of prophet.route) {
      if (!stop.name?.en || !stop.name?.sq || !stop.name?.ar || !stop.name?.tr || stop.coords?.length !== 2) {
        errors.push(`${label} route stop`)
      }
    }
  }
}

const caliphs = JSON.parse(readFileSync(new URL('../src/data/caliphs.json', import.meta.url), 'utf8'))
const phases = JSON.parse(readFileSync(new URL('../src/data/phases.json', import.meta.url), 'utf8'))
const langs = ['en', 'sq', 'ar', 'tr']
const caliphIds = new Set()
const main = []

for (const caliph of caliphs) {
  if (!caliph.id || caliphIds.has(caliph.id)) errors.push(`caliph id ${caliph.id}`)
  caliphIds.add(caliph.id)
  if (caliph.line !== 'main' && caliph.line !== 'contemporary') errors.push(`${caliph.id} line`)
  if (!['caliph', 'sultan', 'bey'].includes(caliph.role)) errors.push(`${caliph.id} role`)
  if (caliph.line === 'main' && caliph.role !== 'caliph') errors.push(`${caliph.id} main line must be caliphs`)
  if (!Number.isInteger(caliph.start) || !Number.isInteger(caliph.end) || caliph.end < caliph.start) {
    errors.push(`${caliph.id} years`)
  }
  for (const field of ['name', 'capital', 'note']) {
    for (const lang of langs) {
      if (!caliph[field]?.[lang]?.trim()) errors.push(`${caliph.id} ${field}.${lang}`)
    }
  }
  if (caliph.long) {
    for (const lang of langs) {
      if (!caliph.long[lang]?.trim()) errors.push(`${caliph.id} long.${lang}`)
    }
  }
  checkSources(caliph.id, caliph.sources, true)
  checkViews(caliph.id, caliph.views)
  if (caliph.views && !caliph.contested) errors.push(`${caliph.id} has views but is not marked contested`)
  let covered = true
  for (let year = caliph.start; year <= caliph.end; year += 1) {
    const hit = phases.some((phase) => phase.realm === caliph.realm && phase.start <= year && phase.end >= year)
    if (!hit) covered = false
  }
  if (!covered) errors.push(`${caliph.id} outside ${caliph.realm} phases`)
  if (caliph.line === 'main') main.push(caliph)
}

const phaseIds = new Set()
for (const phase of phases) {
  if (!phase.id || phaseIds.has(phase.id)) errors.push(`phase id ${phase.id}`)
  phaseIds.add(phase.id)
  if (!Number.isInteger(phase.start) || phase.end < phase.start) errors.push(`${phase.id} years`)
  for (const lang of langs) {
    if (!phase.name?.[lang]?.trim()) errors.push(`${phase.id} name.${lang}`)
  }
  const geom = realmGeometry[phase.id]
  // A phase is either a territory or, where no usable border exists, just a seat.
  if (phase.seat || seatOnly.has(phase.id)) {
    if (!Array.isArray(phase.seat) || phase.seat.length !== 2) errors.push(`${phase.id} seat`)
    if (geom) errors.push(`${phase.id} should have no territory`)
  } else if (!geom || (geom.type !== 'Polygon' && geom.type !== 'MultiPolygon')) {
    errors.push(`${phase.id} geometry`)
  } else {
    const walk = (coords) => {
      if (typeof coords?.[0] === 'number') {
        if (coords.length !== 2 || !Number.isFinite(coords[0]) || !Number.isFinite(coords[1])) {
          errors.push(`${phase.id} point`)
        }
        return
      }
      if (!Array.isArray(coords) || !coords.length) errors.push(`${phase.id} ring`)
      else for (const item of coords) walk(item)
    }
    walk(geom.coordinates)
    // Every ring must be closed and have at least three distinct corners.
    for (const poly of geom.coordinates) {
      for (const ring of poly) {
        const first = ring[0]
        const last = ring[ring.length - 1]
        if (ring.length < 4 || first[0] !== last[0] || first[1] !== last[1]) errors.push(`${phase.id} ring not closed`)
      }
    }
  }
}

// One realm shows at most one phase in any year, and every border belongs to a phase.
const byRealm = new Map()
for (const phase of phases) byRealm.set(phase.realm, [...(byRealm.get(phase.realm) || []), phase])
for (const [realm, list] of byRealm) {
  list.sort((a, b) => a.start - b.start)
  for (let i = 1; i < list.length; i += 1) {
    if (list[i].start <= list[i - 1].end) errors.push(`${realm}: ${list[i - 1].id} and ${list[i].id} overlap`)
  }
}
for (const id of Object.keys(realmGeometry)) if (!phaseIds.has(id)) errors.push(`border ${id} has no phase`)

for (let year = 632; year <= 1924; year += 1) {
  const seated = main.some((caliph) => caliph.start <= year && caliph.end >= year)
  const vacant = year === 1259 || year === 1260
  if (vacant && seated) errors.push(`${year} should be vacant`)
  if (!vacant && !seated) errors.push(`${year} has no main caliph`)
}

const events = JSON.parse(readFileSync(new URL('../src/data/events.json', import.meta.url), 'utf8'))
const EVENT_TYPES = new Set(['battle', 'conquest', 'founding', 'fall', 'treaty', 'reform'])
const eventIds = new Set()
let previousYear = -Infinity

for (const item of events) {
  const label = `event ${item.id}`
  if (!item.id || !/^[a-z0-9-]+$/.test(item.id) || eventIds.has(item.id)) errors.push(`${label} id`)
  eventIds.add(item.id)
  if (!Number.isInteger(item.year) || item.year < 570 || item.year > 1924) errors.push(`${label} year`)
  if (item.year < previousYear) errors.push(`${label} out of year order`)
  previousYear = item.year
  if (!EVENT_TYPES.has(item.type)) errors.push(`${label} type ${item.type}`)
  const [lng, lat] = item.coords || []
  if (item.coords?.length !== 2 || !Number.isFinite(lng) || !Number.isFinite(lat) || Math.abs(lng) > 180 || Math.abs(lat) > 90) {
    errors.push(`${label} coords`)
  }
  checkText(`${label} name`, item.name)
  checkText(`${label} note`, item.note)
  checkSources(label, item.sources, true)
  checkViews(label, item.views)
}

// Story chapters: every step must point at something that exists, and at the
// right time, or carry its own title and sources.
const storyFolder = new URL('../src/data/story/', import.meta.url)
const chapterFiles = readdirSync(storyFolder).filter((name) => name.endsWith('.json')).sort()
const realmNames = new Set(phases.map((phase) => phase.realm))
const caliphById = new Map(caliphs.map((caliph) => [caliph.id, caliph]))
const eventById = new Map(events.map((item) => [item.id, item]))
const chapterIds = new Set()
let storySteps = 0

chapterFiles.forEach((file, index) => {
  const chapter = JSON.parse(readFileSync(new URL(file, storyFolder), 'utf8'))
  const where = `story ${chapter.id}`
  if (!chapter.id || chapterIds.has(chapter.id)) errors.push(`${where} id`)
  chapterIds.add(chapter.id)
  if (chapter.order !== index + 1) errors.push(`${where} order ${chapter.order}, expected ${index + 1}`)
  if (file !== `${String(chapter.order).padStart(2, '0')}-${chapter.id}.json`) errors.push(`${where} file name ${file}`)
  checkText(`${where} title`, chapter.title)
  checkText(`${where} intro`, chapter.intro)
  if (!Array.isArray(chapter.steps) || chapter.steps.length < 3) errors.push(`${where} needs at least three steps`)
  const stepIds = new Set()
  for (const item of chapter.steps || []) {
    storySteps += 1
    const label = `${where} ${item.id}`
    if (!item.id || stepIds.has(item.id)) errors.push(`${label} id`)
    stepIds.add(item.id)
    checkText(`${label} text`, item.text)
    if (item.title) checkText(`${label} title`, item.title)
    const isProphet = Number.isInteger(item.prophet)
    if (isProphet === Number.isInteger(item.year)) errors.push(`${label} needs exactly one of prophet or year`)
    if (isProphet && !prophets.some((prophet) => prophet.id === item.prophet)) errors.push(`${label} unknown prophet`)
    if (!isProphet && (item.year < 632 || item.year > 1924)) errors.push(`${label} year ${item.year} outside the history map`)
    const event = item.event ? eventById.get(item.event) : null
    if (item.event && !event) errors.push(`${label} unknown event ${item.event}`)
    if (event && !isProphet && event.year !== item.year) errors.push(`${label} year ${item.year} differs from event ${event.year}`)
    const caliph = item.caliph ? caliphById.get(item.caliph) : null
    if (item.caliph && !caliph) errors.push(`${label} unknown ruler ${item.caliph}`)
    if (caliph && isProphet) errors.push(`${label} a prophet step cannot show a ruler`)
    if (caliph && !isProphet && !(caliph.start <= item.year && caliph.end >= item.year)) {
      errors.push(`${label} ${item.caliph} did not rule in ${item.year}`)
    }
    if (item.realm && (isProphet || !realmNames.has(item.realm))) errors.push(`${label} realm ${item.realm}`)
    if (item.bounds) {
      const [[w, s], [e, n]] = item.bounds
      if (![w, s, e, n].every(Number.isFinite) || w >= e || s >= n) errors.push(`${label} bounds`)
    }
    if (!isProphet && !item.bounds && !event && !item.realm) errors.push(`${label} history step needs bounds, an event or a realm`)
    if (!item.event && !isProphet && !caliph) {
      if (!item.title) errors.push(`${label} needs a title`)
    }
    if (!item.event && !isProphet && !item.sources?.length && !caliph) errors.push(`${label} has no source`)
    checkSources(label, item.sources, false)
  }
})
if (chapterFiles.length < 1) errors.push('no story chapters')

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}

console.log(
  `ok: ${prophets.length} prophets, ${caliphs.length} caliphs, ${phases.length} phases, ${events.length} events, ` +
    `${chapterFiles.length} story chapters (${storySteps} steps), en/sq/ar/tr`,
)
