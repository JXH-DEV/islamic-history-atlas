import { readFileSync } from 'node:fs'

export function readJson(name) {
  return JSON.parse(readFileSync(new URL(`../src/data/${name}`, import.meta.url), 'utf8'))
}

// Small deterministic generator so randomised code can be tested repeatably.
export function seeded(seed = 1) {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
