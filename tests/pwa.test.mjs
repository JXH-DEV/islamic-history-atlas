import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'

const root = new URL('../', import.meta.url)
const manifest = JSON.parse(readFileSync(new URL('public/manifest.webmanifest', root), 'utf8'))

test('the manifest is installable: name, start page, and 192 and 512 icons that exist', () => {
  assert.ok(manifest.name && manifest.short_name)
  assert.equal(manifest.display, 'standalone')
  assert.equal(manifest.start_url, './')
  const sizes = manifest.icons.map((icon) => icon.sizes)
  assert.ok(sizes.includes('192x192') && sizes.includes('512x512'))
  for (const icon of manifest.icons) {
    assert.ok(existsSync(new URL(`public/${icon.src}`, root)), `${icon.src} is missing`)
  }
  assert.ok(manifest.icons.some((icon) => icon.purpose === 'maskable'))
})

test('the page links the manifest and an iOS icon', () => {
  const html = readFileSync(new URL('index.html', root), 'utf8')
  assert.match(html, /rel="manifest" href="\.\/manifest\.webmanifest"/)
  assert.match(html, /rel="apple-touch-icon"/)
  assert.ok(existsSync(new URL('public/apple-touch-icon.png', root)))
})
