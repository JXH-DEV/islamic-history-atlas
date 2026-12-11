import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readJson } from './helpers.mjs'

const caliphs = readJson('caliphs.json')
const byId = new Map(caliphs.map((caliph) => [caliph.id, caliph]))

function line(filter) {
  return caliphs.filter(filter).sort((a, b) => a.start - b.start || a.end - b.end)
}

test('the main line is continuous from 632 to 1924, apart from the vacancy after Baghdad fell', () => {
  const main = line((caliph) => caliph.line === 'main')
  assert.equal(main[0].start, 632)
  assert.equal(main.at(-1).end, 1924)
  for (let i = 1; i < main.length; i += 1) {
    const gap = main[i].start - main[i - 1].end
    const label = `${main[i - 1].id} → ${main[i].id}`
    if (main[i - 1].id === 'al-mustasim') assert.equal(main[i].start, 1261, label)
    else assert.ok(gap === 0, `${label} should hand over in the same year, gap ${gap}`)
  }
})

test('each realm shows one caliph at a time, with no overlaps beyond the handover year', () => {
  for (const realm of new Set(caliphs.map((caliph) => caliph.realm))) {
    const rows = line((caliph) => caliph.realm === realm && caliph.line === 'contemporary')
    for (let i = 1; i < rows.length; i += 1) {
      assert.ok(rows[i].start >= rows[i - 1].end, `${realm}: ${rows[i - 1].id} overlaps ${rows[i].id}`)
    }
  }
})

test('well-known anchor dates', () => {
  const years = (id) => [byId.get(id).start, byId.get(id).end]
  assert.deepEqual(years('abu-bakr'), [632, 634])
  assert.deepEqual(years('ali'), [656, 661])
  assert.deepEqual(years('marwan-ii'), [744, 750])
  assert.deepEqual(years('al-saffah'), [750, 754])
  assert.deepEqual(years('al-mustasim'), [1242, 1258])
  assert.deepEqual(years('al-mutawakkil-iii'), [1508, 1517])
  assert.deepEqual(years('al-adid'), [1160, 1171])
  assert.deepEqual(years('abdulmejid-ii'), [1922, 1924])
})

test('seats follow where the court really sat', () => {
  assert.equal(byId.get('marwan-ii').capital.en, 'Harran')
  assert.equal(byId.get('al-mutasim').capital.en, 'Samarra')
  assert.equal(byId.get('al-mansur').capital.en, 'Baghdad')
  assert.equal(byId.get('al-muizz').capital.en, 'Cairo')
})

test('the Fatimid line runs unbroken from 909 to 1171', () => {
  const fatimid = line((caliph) => caliph.realm === 'fatimid')
  assert.equal(fatimid.length, 14)
  assert.equal(fatimid[0].start, 909)
  assert.equal(fatimid.at(-1).end, 1171)
  for (let i = 1; i < fatimid.length; i += 1) assert.equal(fatimid[i].start, fatimid[i - 1].end, fatimid[i].id)
})

test('the Great Seljuk line runs from Dandanaqan to Sanjar without a gap', () => {
  const seljuk = line((caliph) => caliph.realm === 'seljuk')
  assert.equal(seljuk.length, 7)
  assert.equal(seljuk[0].start, 1040)
  assert.equal(seljuk.at(-1).end, 1157)
  for (let i = 1; i < seljuk.length; i += 1) assert.equal(seljuk[i].start, seljuk[i - 1].end, seljuk[i].id)
  assert.deepEqual([byId.get('alp-arslan').start, byId.get('alp-arslan').end], [1063, 1072])
  assert.equal(byId.get('sanjar').capital.en, 'Merv')
})

test('the Seljuks of Rum start in 1077, lose Nicaea, and end under the Mongols in 1308', () => {
  const rum = line((caliph) => caliph.realm === 'rum')
  assert.equal(rum[0].start, 1077)
  assert.equal(rum.at(-1).end, 1308)
  assert.equal(byId.get('suleyman-rum').capital.en, 'Nicaea (İznik)')
  assert.equal(byId.get('masud-i').capital.en, 'Konya')
  assert.ok(byId.get('kilij-arslan-i').long.en.includes('1097'))
})

test('the Ottoman state runs from 1299 to the eve of the caliphate, with Istanbul only after 1453', () => {
  const state = line((caliph) => caliph.realm === 'ottoman-state')
  assert.equal(state[0].start, 1299)
  assert.equal(state.at(-1).end, 1516)
  assert.equal(byId.get('murad-i').capital.en, 'Edirne')
  assert.equal(byId.get('bayezid-ii').capital.en, 'Istanbul')
  // The interregnum after Ankara (1402) is the one gap, and it is explained.
  const gaps = state.slice(1).filter((item, i) => item.start !== state[i].end)
  assert.deepEqual(gaps.map((item) => item.id), ['mehmed-i'])
  assert.ok(byId.get('bayezid-i').long.en.includes('Interregnum'))
  assert.ok(byId.get('osman-i').long.en.includes('approximate'))
})

test('only the caliph line is called caliph', () => {
  for (const caliph of caliphs) {
    if (caliph.line === 'main') assert.equal(caliph.role, 'caliph', caliph.id)
  }
  assert.equal(byId.get('tughril').role, 'sultan')
  assert.equal(byId.get('osman-i').role, 'bey')
  assert.match(byId.get('alp-arslan').note.tr, /sultandır\.$/)
  assert.match(byId.get('umar').note.tr, /halifedir\.$/)
  assert.match(byId.get('orhan').note.tr, /beydir\.$/)
})

test('contested or ceremonial offices carry an explanation', () => {
  for (const id of ['selim-i', 'al-mustansir-ii', 'al-mustakfi', 'hasan', 'hisham-ii']) {
    assert.ok(byId.get(id).long?.en, id)
  }
  assert.match(byId.get('selim-i').long.en, /no contemporary evidence/)
  assert.match(byId.get('al-mustansir-ii').long.en, /ceremonial/)
  assert.ok(byId.get('selim-i').contested)
  assert.ok(byId.get('al-mustansir-ii').contested)
})
