# Prophets of the Quran

An interactive atlas of the 25 prophets named in the Quran, in English, Albanian,
Arabic (right-to-left) and Turkish.

- **Prophets view** – a territory and marker for each prophet, the verse that
  names them, references, and animated routes for those who migrated (Ibrahim,
  Lut, Musa, Yunus, Muhammad). Search by name in any language or in the familiar
  English forms (`moses`, `jesus`), filter by region or by places the Quran itself
  names, and step through the chronology with the arrow keys.
- **Quiz** – three question types (tap the territory, which people, which
  reference). Score and best streak are kept in the browser.
- **Story** – a guided tour in eight chapters (the prophets, the Rightly-Guided
  Caliphs, Umayyads, Abbasids, Seljuks, the Ottoman rise, peak and end). Each
  step moves the map, pins the event and cites its source. First-time visitors
  start here; `?mode=story&c=seljuk&s=2` links to a step, and the arrow keys
  move between steps. Chapters live in `src/data/story/` and are built from
  `scripts/story/` with `node scripts/seed-story.mjs`. At the end of each
  chapter, **Test yourself** asks five questions built from that chapter
  (the year of an event, which event happened in a year, which prophet was sent
  to a people); the best score per chapter is kept in the browser.
- **Events and sources** – in the History view, white dots mark events within
  12 years of the chosen year (`src/data/events.json`, 39 events); click one for
  its note and source. Where historians disagree (the 1517 caliphate, Osman's
  line) a "What historians say" panel lists each position with its source.
- **Offline** – the hosted web app installs as a PWA and its pages, data and
  fonts work offline after the first visit. Map tiles need a connection. A new
  version takes over once old tabs are closed.
- **History view** – a play-able timeline from 632 to 1924 with historical
  borders and a card for every caliph, plus the Great Seljuks (1040–1157), the
  Seljuks of Rum (1077–1308) and the Ottoman state before the caliphate
  (1299–1516) beside them. Sultans and beys are labelled as such, never as
  caliphs. It loads on demand (about 2.4 MB, 220 kB compressed).
- Shareable links: `?p=14` opens Musa, `?mode=caliphs&y=900` opens the year 900,
  `lang=ar|sq|tr|en` sets the language.

## Run it

Requires Node 20.19 or newer.

```powershell
npm install
npm run dev          # http://localhost:5173
npm run check        # verify data, run tests, build
```

| Script                | What it does                                              |
| --------------------- | --------------------------------------------------------- |
| `npm run dev`         | Vite dev server with hot reload                           |
| `npm run build`       | Production build into `dist/`                             |
| `npm run build:single`| One self-contained `dist/index.html` (Streamlit, offline) |
| `npm run verify`      | Validates `src/data` (all four languages, geometry, years)|
| `npm test`            | Unit tests for search, quiz, geometry and translations    |

## Deploy

- **Netlify** – `netlify.toml` is ready: it builds, serves `dist/` (with the
  service worker and manifest, re-checked on every visit), and sets
  security headers (including a Content-Security-Policy that allows only the
  tile servers listed below) and long-lived caching for hashed assets.
  If you add another map or tile host, add it to `img-src` and `connect-src`.
- **Streamlit** – `npm run build:single`, then
  `pip install -r requirements.txt` and `streamlit run streamlit_app.py`.
- **Android (Capacitor)** – `npm run build`, then `npx cap add android` and
  `npx cap sync` (the `android/` folder is generated and git-ignored).

## Project layout

```
src/App.jsx              state, URL sync, keyboard shortcuts
src/components/          Controls, MapView (MapLibre), sheets, quiz, timeline
src/data/prophets.json   the 25 prophets – edit here, then `npm run verify`
src/data/caliphs.json    caliphs and phases (lazy-loaded with realm-frames.json)
src/data/search.js       forgiving multilingual search
src/data/quiz.js         question generator (prophets quiz)
src/data/chapterQuiz.js  chapter quiz generator and saved best scores
scripts/pwa-plugin.mjs   writes dist/sw.js; `node scripts/make-icons.mjs` redraws the icons
src/data/i18n.js         interface strings (every key needs all four languages)
scripts/                 data builders and the verifier
tests/                   `node --test` suites
```

When you edit a prophet, the verse in `ayah` must come from the *first* entry in
`refs`; that reference is also the answer to the quiz's reference question, so
first references must be unique (`npm run verify` checks this).

## Historical accuracy

- Caliph dates, seats and successions follow standard references (the main line
  is checked for continuity from 632 to 1924 in `tests/chronology.test.mjs`).
  The Fatimid, Córdoba and Almohad lines run beside it, with the Umayyad
  Córdoba interregnum (1009–1027) left as a gap rather than invented. The
  Ottoman interregnum after Ankara (1402–1413) is a gap too, explained on
  Bayezid I's card.
- Every border on the History map is a Cliopatria frame: polity outlines drawn
  by hand for a new year every few years (274 frames, 632 to 1921). Where
  Cliopatria draws no separate shape the map shows the seat only: 632 (before its
  first Rashidun frame), the Abbasid caliph under Buyid and Seljuk control
  (970–1201), the first Fatimid years (909–910), the last Almohad caliphs
  (1260–1269), Rum from 1260 to 1308 (a Mongol protectorate since 1243, drawn as
  Mongol land in the source), the Ottoman state at Söğüt in 1299–1304 (its first
  frame is 1305) and the caliph in Istanbul (1922–1924). The source's coasts are
  hand-drawn and coarse (Istanbul itself lies just off the Ottoman outline), and
  it draws Egypt under Muhammad Ali as his own state, not as Ottoman.
- `src/data/events.json` (built by `scripts/seed-events.mjs`) lists dated events;
  every event, and every caliph, names a source. Citations marked TDV are
  article titles in the TDV İslâm Ansiklopedisi and still need a reviewer to
  confirm them.
- Where the record is contested the card says so: the Ottoman claim to the
  caliphate from 1517, the ceremonial Abbasid caliphs of Cairo, the Abbasids
  under Buyid and Seljuk control after 945, and Hasan ibn Ali's months in 661.
- Prophet locations are labelled as Quranic or traditional. Bios say when a
  place comes from tradition or earlier scriptures rather than the Quran
  (Ur, Harran and Hebron for Ibrahim; Bethlehem for Isa; Al-Ahqaf for Hud).
- `scripts/seed-caliphs.mjs` generates `caliphs.json` and `phases.json`; edit
  the generator, then run `node scripts/seed-caliphs.mjs` and `npm run check`.

## Data, tiles and licences

- **Borders** (`src/data/realm-frames.json`) come from
  [Cliopatria](https://github.com/Seshat-Global-History-Databank/cliopatria)
  (Seshat Global History Databank), licensed **CC BY 4.0**; paper:
  <https://doi.org/10.1038/s41597-025-04516-9>. Changes made: cut to the years
  used, simplified (2 to 4.5 km) and rounded. The 177 MB source is not in the repo;
  `scripts/extract-cliopatria.mjs` explains how to rebuild the frames. See
  `src/data/CLIOPATRIA.txt`. The app no longer uses any GPL data.
- **Base map** tiles and fonts: [OpenFreeMap](https://openfreemap.org) with
  OpenStreetMap data. If those fail to load, a raster fallback from CARTO is used;
  check CARTO's terms before using the fallback commercially.
- **Prophet locations** are traditional or approximate; the app says so wherever
  the Quran does not name the place. Review the religious content with a qualified
  reader before publishing widely.
