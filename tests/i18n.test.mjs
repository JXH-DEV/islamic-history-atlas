import { test } from 'node:test'
import assert from 'node:assert/strict'
import { displayName, isRtl, LANGS, messageKeys, pickLang, t } from '../src/data/i18n.js'
import { labelField } from '../src/map/atlasStyle.js'
import { readJson } from './helpers.mjs'

test('every language has exactly the same interface strings as English', () => {
  const english = messageKeys('en').sort()
  for (const lang of LANGS) {
    assert.deepEqual(messageKeys(lang).sort(), english, lang)
    for (const key of english) assert.ok(t(lang, key).trim(), `${lang}.${key}`)
  }
})

test('t fills placeholders and falls back to English, then the key', () => {
  assert.equal(t('en', 'tapTerritory', { name: 'Nuh' }), 'Tap the territory of Nuh')
  assert.equal(t('xx', 'next'), 'Next')
  assert.equal(t('en', 'no-such-key'), 'no-such-key')
})

test('start language: link, then saved choice, then browser, then English', () => {
  assert.equal(pickLang({ browser: ['tr-TR', 'en-US'] }), 'tr')
  assert.equal(pickLang({ browser: ['de-DE', 'ar-EG'] }), 'ar')
  assert.equal(pickLang({ browser: ['de-DE'] }), 'en')
  assert.equal(pickLang({ stored: 'sq', browser: ['tr-TR'] }), 'sq')
  assert.equal(pickLang({ url: 'en', stored: 'sq', browser: ['tr-TR'] }), 'en')
  assert.equal(pickLang({ url: 'xx', stored: 'yy', browser: [undefined] }), 'en')
  assert.equal(pickLang(), 'en')
})

test('only Arabic is right-to-left', () => {
  assert.deepEqual(LANGS.filter(isRtl), ['ar'])
})

test('honorifics: peace upon him for the prophets, the salutation for Muhammad', () => {
  const [adam] = readJson('prophets.json')
  assert.match(displayName(adam, 'en'), /عليه السلام/)
  assert.match(displayName({ id: 25, name: { en: 'Muhammad' } }, 'en'), /ﷺ/)
})

test('map labels prefer the reader language', () => {
  assert.deepEqual(labelField('tr')[1], ['get', 'name:tr'])
  assert.deepEqual(labelField('ar')[1], ['get', 'name:ar'])
  assert.deepEqual(labelField('fr')[1], ['get', 'name:en'])
})
