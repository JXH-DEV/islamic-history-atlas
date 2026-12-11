// Draws the app icon (the favicon's map pin) as PNGs, with no image library:
// shapes are tested per sub-pixel and the PNG is written with node's zlib.
// Run: node scripts/make-icons.mjs   (writes public/icon-*.png)
import { deflateSync } from 'node:zlib'
import { writeFileSync } from 'node:fs'

const BG = [0x27, 0x44, 0x9c]
const FG = [0xff, 0xff, 0xff]

// Pin shape in the favicon's 32-unit space.
function inPin(x, y) {
  const ring = Math.hypot(x - 16, y - 15)
  if (ring >= 5 && ring <= 7) return true
  // Stem: a line from (16,21) to (16,26), 2 wide, round caps.
  const cy = Math.min(26, Math.max(21, y))
  return Math.hypot(x - 16, y - cy) <= 1
}

function inRoundRect(x, y, size, radius) {
  const dx = Math.max(radius - x, 0, x - (size - radius))
  const dy = Math.max(radius - y, 0, y - (size - radius))
  return dx * dx + dy * dy <= radius * radius
}

// maskable: full-bleed background, pin shrunk into the central safe zone.
function render(size, { maskable = false, rounded = true } = {}) {
  const scale = maskable ? 0.62 : 0.86
  const sub = 3
  const pixels = Buffer.alloc(size * size * 4)
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      let bg = 0
      let fg = 0
      for (let sy = 0; sy < sub; sy++) {
        for (let sx = 0; sx < sub; sx++) {
          const x = px + (sx + 0.5) / sub
          const y = py + (sy + 0.5) / sub
          if (maskable || !rounded || inRoundRect(x, y, size, size * 0.25)) bg++
          // Map the pixel to the 32-unit pin space around the centre.
          const u = (x / size - 0.5) / scale * 32 * (1 / 1) + 16
          const v = (y / size - 0.5) / scale * 32 + 15.5
          if (inPin(u, v)) fg++
        }
      }
      const total = sub * sub
      const alpha = bg / total
      const mix = bg ? fg / bg : 0
      const i = (py * size + px) * 4
      for (let c = 0; c < 3; c++) pixels[i + c] = Math.round(BG[c] * (1 - mix) + FG[c] * mix)
      pixels[i + 3] = Math.round(alpha * 255)
    }
  }
  return pixels
}

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  return c >>> 0
})
function crc(buffer) {
  let c = 0xffffffff
  for (const byte of buffer) c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}
function chunk(type, data) {
  const body = Buffer.concat([Buffer.from(type), data])
  const out = Buffer.alloc(body.length + 8)
  out.writeUInt32BE(data.length, 0)
  body.copy(out, 4)
  out.writeUInt32BE(crc(body), body.length + 4)
  return out
}
function png(size, pixels) {
  const header = Buffer.alloc(13)
  header.writeUInt32BE(size, 0)
  header.writeUInt32BE(size, 4)
  header[8] = 8
  header[9] = 6 // RGBA
  const rows = Buffer.alloc((size * 4 + 1) * size)
  for (let y = 0; y < size; y++) {
    rows[y * (size * 4 + 1)] = 0
    pixels.copy(rows, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4)
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(rows, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

const out = new URL('../public/', import.meta.url)
const files = [
  ['icon-192.png', 192, {}],
  ['icon-512.png', 512, {}],
  ['icon-maskable-512.png', 512, { maskable: true }],
  // iOS rounds the corners itself, so it gets a square image.
  ['apple-touch-icon.png', 180, { rounded: false }],
]
for (const [name, size, options] of files) {
  writeFileSync(new URL(name, out), png(size, render(size, options)))
  console.log('wrote public/' + name)
}
