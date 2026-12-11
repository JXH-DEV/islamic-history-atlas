// Forgiving search: ignores case, accents, apostrophes, hyphens, spaces and
// Arabic vowel marks, so "shuayb", "Shu'ayb" and "شُعَيْب" all find the same
// prophet. English names used in other traditions are matched too.

const MARKS = /[̀-ͯؐ-ًؚ-ٰٟۖ-ۭـ]/g
const SKIP = /[\s'’‘ʼʻʿʾ`´\-–—_.,:;()]/g

export function normalize(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(MARKS, '')
    .replace(/[آأإٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ı/g, 'i')
    .replace(/ł/g, 'l')
    .toLowerCase()
    .replace(SKIP, '')
}

const ALIASES = {
  1: ['adam'],
  2: ['enoch', 'idrees'],
  3: ['noah', 'noh'],
  4: ['hood'],
  5: ['saleh', 'salih'],
  6: ['abraham', 'ibraheem', 'avraham', 'khalilullah'],
  7: ['lot'],
  8: ['ishmael', 'ismaeel', 'ismail'],
  9: ['isaac', 'ishaaq'],
  10: ['jacob', 'israel', 'yaaqub', 'yakub'],
  11: ['joseph', 'yousuf', 'yosef'],
  12: ['job', 'ayub', 'ayoub'],
  13: ['shuaib', 'shoaib', 'jethro', 'shuayb'],
  14: ['moses', 'moosa', 'kalimullah'],
  15: ['aaron', 'haroon'],
  16: ['zulkifl', 'zulkifli', 'dhulkifl'],
  17: ['david', 'daoud', 'dawood'],
  18: ['solomon', 'sulayman', 'suleiman', 'sulaiman'],
  19: ['elijah', 'elias'],
  20: ['elisha', 'alyasa', 'yasa'],
  21: ['jonah', 'dhunnun', 'dhulnun'],
  22: ['zechariah', 'zachariah', 'zakaria'],
  23: ['john', 'john the baptist'],
  24: ['jesus', 'eesa', 'messiah', 'masih', 'ruhullah'],
  25: ['mohammed', 'muhammed', 'ahmad', 'ahmed', 'mustafa', 'rasulullah'],
}

const FIELDS = ['name', 'nation', 'region', 'title', 'modern']
const LANGS = ['en', 'sq', 'ar', 'tr']

export function prophetHaystack(prophet) {
  const parts = []
  for (const field of FIELDS) {
    for (const lang of LANGS) parts.push(prophet[field]?.[lang])
  }
  parts.push(...(ALIASES[prophet.id] || []))
  return parts.map(normalize).filter(Boolean)
}

export function matchesProphet(prophet, query) {
  const needle = normalize(query)
  if (!needle) return true
  return prophetHaystack(prophet).some((text) => text.includes(needle))
}

export function matchesCaliph(caliph, query) {
  const needle = normalize(query)
  if (!needle) return true
  const parts = LANGS.map((lang) => caliph.name?.[lang])
  parts.push(caliph.realm, caliph.capital?.en)
  return parts.map(normalize).some((text) => text.includes(needle))
}
