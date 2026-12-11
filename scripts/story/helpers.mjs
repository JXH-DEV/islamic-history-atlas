// Shared helpers for the story chapters (see scripts/seed-story.mjs).
//
// A step either follows a prophet on the Quranic map ({ prophet }) or sits at a
// year on the history map ({ year }). Either kind may point at an event (a pin
// on the map and its sources), a ruler card (`caliph`, the id of any entry in
// caliphs.json) and a realm to highlight. Steps that name none of event,
// prophet or caliph must give their own `title` and `sources`.
export const L = (en, tr, ar, sq) => ({ en, tr, ar, sq })

export const prophet = (id, text, extra = {}) => ({ prophet: id, text, ...extra })
export const at = (year, text, extra = {}) => ({ year, text, ...extra })

export function chapter(id, order, title, intro, steps) {
  return {
    id,
    order,
    title,
    intro,
    steps: steps.map((step, index) => ({ id: `${id}-${index + 1}`, ...step })),
  }
}

// Standard reference used when a step carries its own sources.
export const TDV = (entry) => ({ work: 'TDV İslâm Ansiklopedisi', entry })
