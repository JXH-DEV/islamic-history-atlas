// "His people" names no one, so it makes a meaningless nation question.
const VAGUE_NATIONS = new Set(['His people'])

function shuffle(list, random = Math.random) {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function nationDistractors(list, prophet, random) {
  const seen = new Set([prophet.nation.en])
  const picked = []
  for (const other of shuffle(list, random)) {
    if (seen.has(other.nation.en) || VAGUE_NATIONS.has(other.nation.en)) continue
    seen.add(other.nation.en)
    picked.push(other.id)
    if (picked.length === 3) break
  }
  return picked
}

export function makeQuestion(list, previousId, random = Math.random) {
  const pool = list.length > 1 ? list.filter((prophet) => prophet.id !== previousId) : list
  const prophet = pool[Math.floor(random() * pool.length)]
  const nationOptions = VAGUE_NATIONS.has(prophet.nation.en) ? [] : nationDistractors(list, prophet, random)
  const types = ['map', 'ref']
  if (nationOptions.length === 3) types.push('nation')
  const type = types[Math.floor(random() * types.length)]
  const nonce = random()
  if (type === 'map') return { type, id: prophet.id, nonce }
  if (type === 'nation') {
    return { type, id: prophet.id, options: shuffle([prophet.id, ...nationOptions], random), nonce }
  }
  const distractors = shuffle(list.filter((item) => item.id !== prophet.id), random)
    .slice(0, 3)
    .map((item) => item.id)
  return { type: 'ref', id: prophet.id, options: shuffle([prophet.id, ...distractors], random), nonce }
}
