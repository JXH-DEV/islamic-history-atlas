import { useEffect, useRef } from 'preact/hooks'
import { REALM_COLOR } from '../data/realms.js'
import { t } from '../data/i18n.js'

const MARKS = [632, 661, 750, 1258, 1517, 1924]

export function YearRail({ year, minYear, maxYear, caliphs, reigning, openId, lang, playing, onYear, onPlay, onPick }) {
  const scroller = useRef(null)

  useEffect(() => {
    const node = scroller.current?.querySelector('[data-active="true"]')
    node?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [year, lang])

  return (
    <div class="kg-rail z-20">
      <div class="flex items-center gap-3 px-3 pt-2">
        <button
          type="button"
          class="kg-play"
          data-on={playing}
          aria-pressed={playing}
          aria-label={playing ? t(lang, 'pause') : t(lang, 'play')}
          onClick={onPlay}
        >
          {playing ? <span class="kg-pause" /> : <span class="kg-triangle" />}
        </button>
        <div class="w-[4.6rem] shrink-0 text-[2rem] leading-none font-semibold tabular-nums tracking-tight">{year}</div>
        <div class="flex min-w-0 flex-1 flex-col">
          <input
            type="range"
            min={minYear}
            max={maxYear}
            value={year}
            aria-label={t(lang, 'yearWord')}
            class="kg-range"
            onInput={(event) => onYear(Number(event.currentTarget.value))}
          />
          <div class="mt-1 flex justify-between text-[10px] tracking-[0.14em] text-[#8b97a6]">
            {MARKS.map((mark) => (
              <button key={mark} type="button" class="compact px-1 hover:text-white" onClick={() => onYear(mark)}>
                {mark}
              </button>
            ))}
          </div>
        </div>
      </div>
      {reigning.length > 0 && (
        <div class="flex gap-2 overflow-x-auto px-3 pt-1">
          {reigning.map((caliph) => {
            const tone = REALM_COLOR[caliph.realm] || '#e23d3d'
            const open = caliph.id === openId
            return (
              <button
                key={caliph.id}
                type="button"
                class="shrink-0 border px-2.5 py-1 text-xs font-semibold tracking-wide"
                style={open
                  ? { background: tone, color: '#0c1118', borderColor: tone }
                  : { background: 'transparent', color: tone, borderColor: tone }}
                onClick={() => onPick(caliph)}
              >
                {caliph.name[lang]}
              </button>
            )
          })}
        </div>
      )}
      <div
        ref={scroller}
        class="flex gap-1.5 overflow-x-auto px-3 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
        aria-label={t(lang, 'timeline')}
      >
        {caliphs.map((caliph) => {
          const inYear = year >= caliph.start && year <= caliph.end
          const open = caliph.id === openId
          const tone = REALM_COLOR[caliph.realm] || '#e23d3d'
          return (
            <button
              key={caliph.id}
              type="button"
              data-active={open}
              class="shrink-0 border px-2.5 py-1 text-xs"
              style={open
                ? { background: tone, color: '#0c1118', borderColor: tone }
                : inYear
                  ? { background: 'transparent', color: tone, borderColor: tone }
                  : { background: 'transparent', color: '#c5ced8', borderColor: '#2c3848' }}
              onClick={() => onPick(caliph)}
            >
              <span class="me-1 opacity-70">{caliph.start}</span>
              {caliph.name[lang]}
            </button>
          )
        })}
      </div>
    </div>
  )
}
