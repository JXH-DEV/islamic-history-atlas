import { Icon } from './Icons.jsx'
import { LANGS, REGION_COLOR, REGIONS, t } from '../data/i18n.js'

const LANG_NAMES = { en: 'English', sq: 'Shqip', ar: 'العربية', tr: 'Türkçe' }
const ON = { background: 'var(--accent)', color: 'var(--accent-ink)', borderColor: 'var(--accent)' }

const MODE_LABELS = [
  ['story', 'storyMode'],
  ['prophets', 'prophetsMode'],
  ['caliphs', 'caliphsMode'],
]

function Segment({ active, children, ...rest }) {
  return (
    <button
      type="button"
      class={`rounded-[8px] px-2.5 py-1 text-sm font-semibold ${active ? 'bg-[var(--accent)] text-[var(--accent-ink)]' : ''}`}
      aria-pressed={active}
      {...rest}
    >
      {children}
    </button>
  )
}

export function Controls({
  lang,
  mode,
  query,
  rid,
  theme,
  showTerritories,
  quranOnly,
  quizOn,
  empty,
  onQuery,
  onMode,
  onRid,
  onLang,
  onTheme,
  onTerritories,
  onQuranOnly,
  onQuiz,
}) {
  const prophets = mode === 'prophets'
  const story = mode === 'story'
  const territoriesButton = (
    <button
      type="button"
      class="panel flex items-center gap-1.5 p-2 text-sm font-semibold sm:px-2.5"
      style={showTerritories ? ON : undefined}
      aria-pressed={showTerritories}
      title={t(lang, 'territories')}
      onClick={onTerritories}
    >
      <Icon name="layers" />
      <span class="sm:sr-only">{t(lang, 'territories')}</span>
    </button>
  )
  const placesButton = (
    <button
      type="button"
      class="panel px-3 py-2 text-sm font-semibold whitespace-nowrap"
      style={quranOnly ? ON : undefined}
      aria-pressed={quranOnly}
      onClick={onQuranOnly}
    >
      {t(lang, 'quranicPlaces')}
    </button>
  )

  return (
    <div class="flex flex-col gap-2">
      <h1 class="sr-only">{t(lang, 'appTitle')}</h1>
      <div class="flex flex-wrap items-center gap-2">
        <div class="panel order-1 flex p-1" role="group" aria-label={t(lang, 'modeLabel')}>
          {MODE_LABELS.map(([item, key]) => (
            <Segment key={item} active={mode === item} onClick={() => onMode(item)}>
              {t(lang, key)}
            </Segment>
          ))}
        </div>
        {!story && (
        <label class="panel order-5 flex w-full items-center gap-2 px-3 py-2 sm:order-2 sm:w-auto sm:min-w-[12rem] sm:flex-1">
          <Icon name="search" />
          <span class="sr-only">{t(lang, 'search')}</span>
          <input
            type="search"
            value={query}
            enterKeyHint="search"
            autocomplete="off"
            placeholder={t(lang, mode === 'caliphs' ? 'searchCaliphs' : 'searchPlaceholder')}
            class="compact min-w-0 flex-1 bg-transparent outline-none placeholder:text-[var(--muted)]"
            onInput={(event) => onQuery(event.currentTarget.value)}
          />
        </label>
        )}
        <div class={`panel order-2 hidden p-1 sm:flex${story ? ' sm:ms-auto' : ''}`} role="group" aria-label={t(lang, 'languageLabel')}>
          {LANGS.map((code) => (
            <Segment key={code} active={lang === code} lang={code} onClick={() => onLang(code)}>
              {code === 'ar' ? 'عربي' : code.toUpperCase()}
            </Segment>
          ))}
        </div>
        <select
          class="panel order-2 ms-auto px-2 py-2 text-sm font-semibold sm:hidden"
          aria-label={t(lang, 'languageLabel')}
          value={lang}
          onChange={(event) => onLang(event.currentTarget.value)}
        >
          {LANGS.map((code) => (
            <option key={code} value={code}>
              {LANG_NAMES[code]}
            </option>
          ))}
        </select>
        {(prophets || story) && (
          <button
            type="button"
            class="panel order-3 p-2"
            aria-label={theme === 'dark' ? t(lang, 'themeLight') : t(lang, 'themeDark')}
            onClick={onTheme}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
        )}
        {prophets && (
          <>
            <div class="order-4 hidden gap-2 sm:flex">
              {territoriesButton}
              {placesButton}
            </div>
            <button
              type="button"
              class="panel order-4 flex items-center gap-1.5 p-2 text-sm font-semibold sm:px-3"
              style={quizOn ? { background: 'var(--rubric)', color: '#fff', borderColor: 'var(--rubric)' } : undefined}
              aria-pressed={quizOn}
              onClick={onQuiz}
            >
              <Icon name="quiz" size={18} />
              <span class="max-sm:sr-only">{quizOn ? t(lang, 'exitQuiz') : t(lang, 'quiz')}</span>
            </button>
          </>
        )}
      </div>
      {prophets && (
        <div class="-mx-3 flex gap-2 overflow-x-auto px-3 pb-1 [scrollbar-width:none]">
          <div class="flex shrink-0 gap-2 sm:hidden">
            {territoriesButton}
            {placesButton}
          </div>
          {REGIONS.map((region) => {
            const active = rid === region.id
            return (
              <button
                key={region.id}
                type="button"
                class="chip flex shrink-0 items-center gap-1.5 px-3 py-1.5 text-sm whitespace-nowrap"
                style={active ? { background: 'var(--ink)', color: 'var(--bg)', borderColor: 'var(--ink)' } : undefined}
                aria-pressed={active}
                onClick={() => onRid(region.id)}
              >
                {region.id !== 'all' && (
                  <span class="h-2 w-2 rounded-full" style={{ background: REGION_COLOR[region.id] }} />
                )}
                {region[lang]}
              </button>
            )
          })}
        </div>
      )}
      {empty && (
        <p class="panel self-start px-3 py-1.5 text-sm" role="status">
          {t(lang, 'noResults')}
        </p>
      )}
    </div>
  )
}
