import { useEffect, useMemo, useRef, useState } from 'preact/hooks'
import prophets from './data/prophets.json'
import { isRtl, pickLang, t } from './data/i18n.js'
import { pointInPoly } from './data/geo.js'
import { covers, REALM_COLOR, realmBounds } from './data/realms.js'
import { matchesCaliph, matchesProphet } from './data/search.js'
import { makeQuestion } from './data/quiz.js'
import { eventBounds, eventsNear, neighbour, parseSaved, resolvePosition, stepBounds, stepPin, stepSources, stepTitle } from './data/story.js'
import { makeChapterQuiz, parseBest, withBest } from './data/chapterQuiz.js'
import { CHAPTER_QUIZ_KEY, loadStats, QUIZ_KEY, readStorage, writeStorage } from './storage.js'
import { ChapterQuiz } from './components/ChapterQuiz.jsx'
import { Controls } from './components/Controls.jsx'
import { Timeline } from './components/Timeline.jsx'
import { YearRail } from './components/YearRail.jsx'
import { ProphetSheet } from './components/ProphetSheet.jsx'
import { CaliphSheet } from './components/CaliphSheet.jsx'
import { MapView } from './components/MapView.jsx'
import { QuizOverlay } from './components/QuizOverlay.jsx'
import { StoryView } from './components/StoryView.jsx'

const FIRST_YEAR = 632
const LAST_YEAR = 1924
const NONE = []
const NO_EVENTS = {}

function readParam(name) {
  try {
    return new URLSearchParams(window.location.search).get(name)
  } catch {
    return null
  }
}

function reducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// The history data is about 400 kB and the story a little more, so each loads
// only when a view that needs it opens.
function useLazy(load, enabled) {
  const [state, setState] = useState({ data: null, failed: false })
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    if (!enabled || state.data) return undefined
    let live = true
    setState({ data: null, failed: false })
    load().then(
      (data) => live && setState({ data, failed: false }),
      () => live && setState({ data: null, failed: true }),
    )
    return () => {
      live = false
    }
  }, [enabled, attempt])
  return { data: state.data, failed: state.failed, retry: () => setAttempt((value) => value + 1) }
}

const loadCaliphs = () => import('./data/caliphate.js')
const loadStory = () => import('./data/storyData.js')

const MODES = ['story', 'prophets', 'caliphs']
const SEEN_KEY = 'pm-seen'
const STORY_KEY = 'pm-story'

// Where to open: an explicit link wins; first-time visitors get the story and
// everyone else the prophets map, as before.
function startMode() {
  const asked = readParam('mode')
  if (MODES.includes(asked)) return asked
  if (readParam('p')) return 'prophets'
  return readStorage(SEEN_KEY) === null ? 'story' : 'prophets'
}

export function App() {
  const urlLang = readParam('lang')
  const storedLang = readStorage('pm-lang')
  const urlMode = useMemo(startMode, [])
  const urlYear = Number(readParam('y'))
  const urlProphet = Number(readParam('p'))
  const startId = urlMode !== 'prophets' || !Number.isInteger(urlProphet) || urlProphet < 1 || urlProphet > prophets.length
    ? null
    : urlProphet
  const [lang, setLang] = useState(() => pickLang({
    url: urlLang,
    stored: storedLang,
    browser: navigator.languages?.length ? navigator.languages : [navigator.language],
  }))
  const [theme, setTheme] = useState(readStorage('pm-theme') === 'dark' ? 'dark' : 'light')
  const [query, setQuery] = useState('')
  const [rid, setRid] = useState('all')
  const [showTerritories, setShowTerritories] = useState(true)
  const [quranOnly, setQuranOnly] = useState(false)
  const [mode, setMode] = useState(urlMode)
  // Story position: a link, else where the reader stopped, else the start.
  const [story, setStory] = useState(() => {
    const step = Number(readParam('s')) - 1
    const linked = readParam('c')
    if (linked) return { chapterId: linked, step: Number.isInteger(step) ? step : 0 }
    return parseSaved(readStorage(STORY_KEY)) || { chapterId: null, step: 0 }
  })
  const [year, setYear] = useState(urlYear >= FIRST_YEAR && urlYear <= LAST_YEAR ? Math.floor(urlYear) : FIRST_YEAR)
  const [playing, setPlaying] = useState(false)
  const [pickedCaliph, setPickedCaliph] = useState(null)
  const [caliphSheet, setCaliphSheet] = useState(true)
  const [eventId, setEventId] = useState(null)
  const [chapterQuiz, setChapterQuiz] = useState(null)
  const [bestScores, setBestScores] = useState(() => parseBest(readStorage(CHAPTER_QUIZ_KEY)))
  const [realmFocus, setRealmFocus] = useState(null)
  const modeRef = useRef(urlMode)
  const [selectedId, setSelectedId] = useState(startId)
  const [quizOn, setQuizOn] = useState(false)
  const [question, setQuestion] = useState(null)
  const [picked, setPicked] = useState(null)
  const [mapResult, setMapResult] = useState(null)
  const [stats, setStats] = useState(loadStats)
  const [focus, setFocus] = useState(startId ? { id: startId, token: 1 } : null)
  const [overviewToken, setOverviewToken] = useState(0)
  const [routeFly, setRouteFly] = useState(null)
  const [routeStop, setRouteStop] = useState(-1)
  const [topInset, setTopInset] = useState(() => (window.innerWidth < 640 ? 160 : 120))
  const graded = useRef(null)
  const controlsRef = useRef(null)
  const storyOn = mode === 'story'
  const storyData = useLazy(loadStory, storyOn)
  const chapters = storyData.data?.chapters || NONE
  const eventsById = storyData.data?.eventsById || NO_EVENTS
  const position = resolvePosition(chapters, story)
  const step = storyOn ? position.chapter?.steps[position.index] ?? null : null
  // Story steps on the prophets map show prophets; every other step shows history.
  const mapMode = storyOn ? (step && !step.prophet ? 'caliphs' : 'prophets') : mode
  const caliphData = useLazy(loadCaliphs, mapMode === 'caliphs' || storyOn)
  const caliphs = caliphData.data?.caliphs || NONE
  const phases = caliphData.data?.phases || NONE
  const allEvents = caliphData.data?.events || NONE
  const caliphsReady = caliphData.data !== null

  // Language and theme: reflect on the document and remember between visits.
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = isRtl(lang) ? 'rtl' : 'ltr'
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.title = t(lang, 'appTitle')
    document.querySelector('meta[name="description"]')?.setAttribute('content', t(lang, 'appDescription'))
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#171b2b' : '#ffffff')
    writeStorage('pm-lang', lang)
    writeStorage('pm-theme', theme)
  }, [lang, theme])

  useEffect(() => {
    writeStorage(QUIZ_KEY, JSON.stringify(stats))
  }, [stats])

  // Keep the address bar shareable: language, view, prophet or year.
  useEffect(() => {
    const next = new URLSearchParams(window.location.search)
    next.set('lang', lang)
    next.delete('c')
    next.delete('s')
    if (mode === 'caliphs') {
      next.set('mode', 'caliphs')
      next.set('y', String(year))
      next.delete('p')
    } else if (mode === 'story') {
      next.set('mode', 'story')
      next.delete('y')
      next.delete('p')
      if (position.chapter) {
        next.set('c', position.chapter.id)
        next.set('s', String(position.index + 1))
      }
    } else {
      next.delete('mode')
      next.delete('y')
      if (selectedId) next.set('p', String(selectedId))
      else next.delete('p')
    }
    const search = next.toString()
    if (search !== window.location.search.replace(/^\?/, '')) {
      history.replaceState(null, '', `${window.location.pathname}${search ? `?${search}` : ''}${window.location.hash}`)
    }
  }, [selectedId, lang, mode, year, position.chapter?.id, position.index])

  // Remember that the visitor has been here, and where they stopped in the story.
  useEffect(() => {
    writeStorage(SEEN_KEY, '1')
  }, [])
  useEffect(() => {
    if (storyOn && position.chapter) writeStorage(STORY_KEY, `${position.chapter.id}:${position.index}`)
  }, [storyOn, position.chapter?.id, position.index])

  // Measure the floating controls so sheets and camera moves clear them.
  useEffect(() => {
    const node = controlsRef.current
    if (!node) return undefined
    const measure = () => setTopInset(Math.ceil(node.getBoundingClientRect().height))
    measure()
    if (typeof ResizeObserver === 'undefined') return undefined
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    setRouteStop(-1)
  }, [selectedId])

  useEffect(() => {
    if (!playing || mode !== 'caliphs') return undefined
    const reduce = reducedMotion()
    const timer = window.setInterval(
      () => setYear((value) => Math.min(LAST_YEAR, value + (reduce ? 4 : 1))),
      reduce ? 400 : 55,
    )
    return () => window.clearInterval(timer)
  }, [playing, mode])

  useEffect(() => {
    if (playing && year >= LAST_YEAR) setPlaying(false)
  }, [playing, year])

  const needle = query.trim()
  const visible = useMemo(
    () =>
      prophets.filter((prophet) => {
        if (quizOn) return true
        if (quranOnly && prophet.place !== 'quran') return false
        if (rid !== 'all' && prophet.rid !== rid) return false
        return matchesProphet(prophet, needle)
      }),
    [quizOn, quranOnly, rid, needle],
  )
  const visibleIds = useMemo(() => visible.map((prophet) => prophet.id), [visible])
  const allIds = useMemo(() => prophets.map((prophet) => prophet.id), [])

  useEffect(() => {
    const onKey = (event) => {
      const target = event.target
      const tag = target?.tagName
      const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable
      if (event.key === 'Escape') {
        if (chapterQuiz) {
          setChapterQuiz(null)
        } else if (quizOn) {
          setQuizOn(false)
          setQuestion(null)
        } else if (mode === 'caliphs') {
          setCaliphSheet(false)
          setPlaying(false)
        } else {
          setSelectedId(null)
        }
        return
      }
      if (quizOn || chapterQuiz || typing || event.altKey || event.ctrlKey || event.metaKey) return
      if (mode === 'story') {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          const forward = (event.key === 'ArrowRight') !== isRtl(lang)
          const next = neighbour(chapters, position.chapter?.id, position.index, forward ? 1 : -1)
          if (next) setStory(next)
        }
        return
      }
      if (mode === 'caliphs') {
        // A focused button already handles Space itself.
        if (event.key === ' ' && tag !== 'BUTTON') {
          event.preventDefault()
          setPlaying((value) => !value)
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          const delta = event.key === 'ArrowRight' ? 1 : -1
          setYear((value) => Math.min(LAST_YEAR, Math.max(FIRST_YEAR, value + delta)))
          setPlaying(false)
        }
        return
      }
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      if (!visibleIds.length) return
      event.preventDefault()
      const index = visibleIds.indexOf(selectedId)
      const delta = event.key === 'ArrowRight' ? 1 : -1
      const next = index === -1
        ? (delta > 0 ? visibleIds[0] : visibleIds[visibleIds.length - 1])
        : visibleIds[(index + delta + visibleIds.length) % visibleIds.length]
      setSelectedId(next)
      setFocus({ id: next, token: Date.now() })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [quizOn, chapterQuiz, selectedId, visibleIds, mode, chapters, position.chapter?.id, position.index, lang])

  function record(correct, nonce) {
    if (graded.current === nonce) return
    graded.current = nonce
    setStats((prev) => {
      const streak = correct ? prev.streak + 1 : 0
      return { score: prev.score + (correct ? 1 : 0), streak, best: Math.max(prev.best, streak) }
    })
  }

  function openQuestion(next) {
    setQuestion(next)
    setPicked(null)
    setMapResult(null)
    if (next.type === 'map') setOverviewToken(next.nonce)
  }

  function onQuiz() {
    if (quizOn) {
      setQuizOn(false)
      setQuestion(null)
      return
    }
    setQuizOn(true)
    setSelectedId(null)
    openQuestion(makeQuestion(prophets, null))
  }

  function onShowMap() {
    const id = question?.id
    setQuizOn(false)
    setQuestion(null)
    setPicked(null)
    setMapResult(null)
    if (!id) return
    setSelectedId(id)
    setFocus({ id, token: Date.now() })
  }

  function onSelect(id) {
    if (quizOn || storyOn) return
    setSelectedId(id)
    setFocus({ id, token: Date.now() })
  }

  function onMapClick({ lng, lat, markerId }) {
    if (!quizOn || !question || question.type !== 'map' || mapResult !== null) return
    const target = prophets.find((prophet) => prophet.id === question.id)
    const correct = markerId === target.id || pointInPoly(lng, lat, target.poly)
    setMapResult(correct)
    record(correct, question.nonce)
    setFocus({ id: target.id, token: question.nonce })
  }

  function onChoose(optionId) {
    if (!question || picked != null) return
    setPicked(optionId)
    record(optionId === question.id, question.nonce)
  }

  function pickCaliph(caliph) {
    setPickedCaliph(caliph.id)
    setEventId(null)
    setYear(caliph.start)
    setPlaying(false)
    setCaliphSheet(true)
  }

  function togglePlay() {
    if (!playing && year >= LAST_YEAR) setYear(FIRST_YEAR)
    setPlaying(!playing)
  }

  // In the story the step, not the year slider, says what the map shows.
  const historyStep = storyOn && step && !step.prophet ? step : null
  const viewYear = historyStep ? historyStep.year : year
  const pickedId = storyOn ? step?.caliph ?? null : pickedCaliph
  const activePhases = useMemo(() => phases.filter((phase) => covers(phase, viewYear)), [phases, viewYear])
  const phaseKey = activePhases.map((phase) => phase.id).join('|')
  const activeCaliphs = useMemo(() => caliphs.filter((caliph) => covers(caliph, viewYear)), [caliphs, viewYear])
  const railCaliphs = useMemo(
    () => (needle ? caliphs.filter((caliph) => matchesCaliph(caliph, needle)) : caliphs.filter((caliph) => caliph.line === 'main')),
    [caliphs, needle],
  )
  const shownCaliph =
    activeCaliphs.find((caliph) => caliph.id === pickedId) ||
    activeCaliphs.find((caliph) => caliph.line === 'main') ||
    null
  const nearEvents = useMemo(
    () => (storyOn ? NONE : eventsNear(allEvents, year, eventId)),
    [allEvents, year, eventId, storyOn],
  )
  const openEvent = nearEvents.find((item) => item.id === eventId) || null
  const eventDots = useMemo(
    () => nearEvents.map((item) => ({ id: item.id, coords: item.coords, name: item.name[lang] || item.name.en })),
    [nearEvents, lang],
  )
  const eventKey = `${eventDots.map((item) => item.id).join('|')}|${lang}|${eventId || ''}`

  function pickEvent(id) {
    const item = allEvents.find((entry) => entry.id === id)
    if (!item) return
    setEventId(id)
    setCaliphSheet(true)
    setPlaying(false)
    setRealmFocus({ bounds: eventBounds(item.coords), token: Date.now() })
  }

  useEffect(() => {
    if (mode === 'caliphs') {
      modeRef.current = mode
      if (caliphsReady) setRealmFocus({ bounds: realmBounds(activePhases), token: Date.now() })
      return
    }
    // Back to the prophets map from history: show the whole region again,
    // unless a prophet is already selected and will be framed instead.
    if (mode === 'prophets' && modeRef.current !== 'prophets' && !selectedId) setOverviewToken(Date.now())
    modeRef.current = mode
  }, [mode, phaseKey, caliphsReady])

  // Story steps move the camera: to the prophet, or to the event or realm.
  const stepKey = step?.id || ''
  useEffect(() => {
    if (!step) return
    setQuizOn(false)
    setQuestion(null)
    setPlaying(false)
    if (step.prophet) {
      setFocus({ id: step.prophet, token: Date.now() })
      setRouteFly(null)
      setRouteStop(-1)
    }
  }, [stepKey])
  useEffect(() => {
    if (!historyStep || !caliphsReady) return
    const bounds = stepBounds(historyStep, eventsById) || realmBounds(activePhases)
    setRealmFocus({ bounds, token: Date.now() })
  }, [stepKey, caliphsReady, storyData.data])

  const storySelected = storyOn ? step?.prophet ?? null : selectedId
  const pin = useMemo(() => (step ? stepPin(step, eventsById, lang) : null), [stepKey, lang, storyData.data])
  const pins = useMemo(() => (pin ? [pin] : NONE), [pin])
  const pinKey = pin ? `${pin.coords.join(',')}|${pin.name}` : ''
  const storyContext = { prophets, eventsById, caliphs }
  const selected = prophets.find((prophet) => prophet.id === selectedId) || null
  const hideLabels = quizOn && question?.type === 'map' && mapResult === null
  const routeId = quizOn ? (mapResult !== null ? question?.id : null) : storySelected
  const caliphView = mapMode === 'caliphs'
  const exploring = !storyOn
  const sheetOpen = exploring && !caliphView && Boolean(selected) && !quizOn

  function startChapterQuiz() {
    if (!position.chapter) return
    setChapterQuiz({
      chapterId: position.chapter.id,
      nonce: Date.now(),
      questions: makeChapterQuiz(position.chapter, { eventsById, prophets }),
    })
  }

  function finishChapterQuiz(score, total) {
    if (!chapterQuiz) return
    const next = withBest(bestScores, chapterQuiz.chapterId, score, total)
    if (next !== bestScores) {
      setBestScores(next)
      writeStorage(CHAPTER_QUIZ_KEY, JSON.stringify(next))
    }
  }

  function goExplore() {
    if (!step) return
    setPlaying(false)
    if (step.prophet) {
      setMode('prophets')
      setSelectedId(step.prophet)
      setFocus({ id: step.prophet, token: Date.now() })
    } else {
      setMode('caliphs')
      setYear(step.year)
      setPickedCaliph(step.caliph || null)
      setCaliphSheet(true)
    }
  }

  return (
    <div class={`${caliphView ? 'kg ' : ''}flex h-dvh flex-col overflow-hidden bg-[var(--bg)] text-[var(--ink)]`}>
      <div class="relative min-h-0 flex-1" style={{ '--controls-h': `${topInset}px` }}>
        <MapView
          prophets={prophets}
          visibleIds={storyOn ? allIds : visibleIds}
          lang={lang}
          theme={theme}
          selectedId={quizOn ? (mapResult !== null ? question?.id ?? null : null) : storySelected}
          pins={pins}
          pinKey={pinKey}
          eventDots={eventDots}
          eventId={eventId}
          eventKey={eventKey}
          onEvent={pickEvent}
          showTerritories={showTerritories}
          hideLabels={hideLabels}
          routeId={routeId}
          routeStop={routeStop}
          routeFly={routeFly}
          mode={mapMode}
          phases={activePhases}
          phaseKey={phaseKey}
          realm={(storyOn && step?.realm) || shownCaliph?.realm || ''}
          realmFocus={realmFocus}
          focus={focus}
          overviewToken={overviewToken}
          quizMap={hideLabels}
          sheetOpen={sheetOpen}
          cardOpen={storyOn || (caliphView && caliphsReady && caliphSheet)}
          topInset={topInset}
          rtl={isRtl(lang)}
          onSelect={onSelect}
          onPhase={(realm) => {
            if (storyOn) return
            const match = activeCaliphs.find((caliph) => caliph.realm === realm && caliph.line === 'main')
              || activeCaliphs.find((caliph) => caliph.realm === realm)
            if (!match) return
            setEventId(null)
            setPickedCaliph(match.id)
            setCaliphSheet(true)
          }}
          onMapClick={onMapClick}
        />
        <div
          ref={controlsRef}
          class={`pointer-events-none absolute inset-x-0 top-0 z-20 p-3 pt-[max(0.75rem,env(safe-area-inset-top))]${sheetOpen ? ' md:pe-[25rem]' : ''}`}
        >
          <div class="pointer-events-auto">
            <Controls
              lang={lang}
              mode={mode}
              query={query}
              rid={rid}
              theme={theme}
              showTerritories={showTerritories}
              quranOnly={quranOnly}
              quizOn={quizOn}
              empty={!caliphView && !quizOn && visible.length === 0}
              onQuery={setQuery}
              onMode={(next) => {
                setMode(next)
                setPlaying(false)
                if (next !== 'prophets') setQuizOn(false)
              }}
              onRid={setRid}
              onLang={setLang}
              onTheme={() => setTheme((value) => (value === 'dark' ? 'light' : 'dark'))}
              onTerritories={() => setShowTerritories((value) => !value)}
              onQuranOnly={() => setQuranOnly((value) => !value)}
              onQuiz={onQuiz}
            />
          </div>
        </div>
        {exploring && !caliphView && quizOn && (
          <QuizOverlay
            lang={lang}
            question={question}
            prophets={prophets}
            stats={stats}
            picked={picked}
            mapResult={mapResult}
            onChoose={onChoose}
            onNext={() => openQuestion(makeQuestion(prophets, question.id))}
            onShowMap={onShowMap}
          />
        )}
        {exploring && !caliphView && !quizOn && (
          <ProphetSheet
            prophet={selected}
            lang={lang}
            rtl={isRtl(lang)}
            onClose={() => setSelectedId(null)}
            onRouteStep={(step) => {
              setRouteStop(step.index)
              setRouteFly(step)
            }}
          />
        )}
        {storyOn && chapterQuiz && position.chapter?.id === chapterQuiz.chapterId && (
          <ChapterQuiz
            key={chapterQuiz.nonce}
            lang={lang}
            chapter={position.chapter}
            questions={chapterQuiz.questions}
            eventsById={eventsById}
            prophets={prophets}
            best={bestScores}
            onFinish={finishChapterQuiz}
            onRetry={startChapterQuiz}
            onClose={() => setChapterQuiz(null)}
            onContinue={() => {
              const target = neighbour(chapters, position.chapter?.id, position.index, 1)
              setChapterQuiz(null)
              if (target) setStory(target)
              else setMode('prophets')
            }}
          />
        )}
        {storyOn && !(chapterQuiz && position.chapter?.id === chapterQuiz.chapterId) && (
          <StoryView
            best={bestScores}
            onQuiz={startChapterQuiz}
            lang={lang}
            chapters={chapters}
            chapter={position.chapter}
            index={position.index}
            title={step ? stepTitle(step, lang, storyContext) : ''}
            sources={step ? stepSources(step, lang, storyContext) : NONE}
            year={step?.year}
            loading={storyData.data === null}
            hasPrev={Boolean(neighbour(chapters, position.chapter?.id, position.index, -1))}
            hasNext={Boolean(neighbour(chapters, position.chapter?.id, position.index, 1))}
            lastStep={position.chapter ? position.index === position.chapter.steps.length - 1 : false}
            onGo={setStory}
            onPrev={() => {
              const target = neighbour(chapters, position.chapter?.id, position.index, -1)
              if (target) setStory(target)
            }}
            onNext={() => {
              const target = neighbour(chapters, position.chapter?.id, position.index, 1)
              if (target) setStory(target)
            }}
            onExplore={goExplore}
            onSkip={() => setMode('prophets')}
          />
        )}
        {exploring && caliphView && caliphsReady && caliphSheet && (
          <CaliphSheet
            caliph={shownCaliph}
            others={activeCaliphs.filter((caliph) => caliph.id !== shownCaliph?.id)}
            color={REALM_COLOR[shownCaliph?.realm] || '#e23d3d'}
            lang={lang}
            event={openEvent}
            nearEvents={nearEvents}
            onEvent={pickEvent}
            onCloseEvent={() => setEventId(null)}
            onClose={() => setCaliphSheet(false)}
            onPick={pickCaliph}
          />
        )}
      </div>
      {storyOn ? null : caliphView ? (
        caliphsReady ? (
          <YearRail
            year={year}
            minYear={FIRST_YEAR}
            maxYear={LAST_YEAR}
            caliphs={railCaliphs}
            reigning={activeCaliphs}
            openId={shownCaliph?.id || ''}
            lang={lang}
            playing={playing}
            onYear={(value) => {
              setEventId(null)
              setYear(value)
              setPlaying(false)
            }}
            onPlay={togglePlay}
            onPick={pickCaliph}
          />
        ) : (
          <div class="kg-rail z-20 flex items-center justify-center gap-3 px-3 py-5 text-sm" role="status">
            <span>{t(lang, caliphData.failed ? 'loadError' : 'loading')}</span>
            {caliphData.failed && (
              <button type="button" class="chip px-3 py-1.5 font-semibold" onClick={caliphData.retry}>
                {t(lang, 'retry')}
              </button>
            )}
          </div>
        )
      ) : (
        <Timeline
          prophets={quizOn ? prophets : visible}
          lang={lang}
          selectedId={selectedId}
          disabled={quizOn}
          onSelect={onSelect}
        />
      )}
    </div>
  )
}
