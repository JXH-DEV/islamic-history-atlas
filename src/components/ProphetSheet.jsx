import { useEffect, useRef, useState } from 'preact/hooks'
import { Icon } from './Icons.jsx'
import { displayName, t } from '../data/i18n.js'

export function ProphetSheet({ prophet, lang, rtl, onClose, onRouteStep }) {
  const panel = useRef(null)
  const [step, setStep] = useState(-1)

  useEffect(() => {
    setStep(-1)
  }, [prophet?.id])

  if (!prophet) return null

  function onPointerDown(event) {
    if (!window.matchMedia('(max-width: 767px)').matches) return
    const start = event.clientY
    const handle = event.currentTarget
    handle.setPointerCapture?.(event.pointerId)
    const move = (ev) => {
      const dy = Math.max(0, ev.clientY - start)
      if (panel.current) panel.current.style.transform = `translateY(${dy}px)`
    }
    const end = (ev) => {
      handle.removeEventListener('pointermove', move)
      handle.removeEventListener('pointerup', end)
      handle.removeEventListener('pointercancel', end)
      if (panel.current) panel.current.style.transform = ''
      if (ev.type === 'pointerup' && ev.clientY - start > 90) onClose()
    }
    handle.addEventListener('pointermove', move)
    handle.addEventListener('pointerup', end)
    handle.addEventListener('pointercancel', end)
  }

  function go(index) {
    setStep(index)
    const stop = prophet.route[index]
    onRouteStep({ coords: stop.coords, index, token: Date.now() })
  }

  const side = rtl ? 'md:left-0 md:border-e-0 md:border-s' : 'md:right-0 md:border-s-0 md:border-e'

  return (
    <aside
      ref={panel}
      role="dialog"
      aria-label={displayName(prophet, lang)}
      class={`absolute z-40 flex flex-col bg-[var(--paper)] text-[var(--ink)] max-md:inset-x-0 max-md:bottom-0 max-md:max-h-[46%] max-md:rounded-t-[8px] md:inset-y-0 md:w-96 md:border ${side}`}
      style={{ borderColor: 'var(--line)' }}
    >
      <div
        class="flex justify-center py-2.5 md:hidden"
        onPointerDown={onPointerDown}
        style={{ touchAction: 'none' }}
        aria-hidden="true"
      >
        <span class="h-1 w-10 rounded-[8px]" style={{ background: 'var(--line)' }} />
      </div>
      <header class="flex items-start gap-3 border-b px-4 pt-3 pb-3" style={{ borderColor: 'var(--line)' }}>
        <div class="min-w-0 flex-1">
          <p class="rubric text-xs font-semibold tracking-wide">
            {prophet.order} · {prophet.region[lang]}
          </p>
          <h2 class="font-display text-3xl leading-tight">{displayName(prophet, lang)}</h2>
          <p class="text-sm" style={{ color: 'var(--muted)' }}>{prophet.title[lang]}</p>
        </div>
        <button
          type="button"
          class="chip p-2"
          aria-label={t(lang, 'close')}
          onClick={onClose}
        >
          <Icon name="close" />
        </button>
      </header>
      <div class="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <p class="text-sm" style={{ color: 'var(--muted)' }}>
          {prophet.place === 'quran' ? t(lang, 'namedInQuran') : t(lang, 'traditionalPlace')}
        </p>
        <dl class="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 border-b pb-4 text-sm" style={{ borderColor: 'var(--line)' }}>
          <dt style={{ color: 'var(--muted)' }}>{t(lang, 'nation')}</dt>
          <dd>{prophet.nation[lang]}</dd>
          <dt style={{ color: 'var(--muted)' }}>{t(lang, 'region')}</dt>
          <dd>{prophet.region[lang]}</dd>
          <dt style={{ color: 'var(--muted)' }}>{t(lang, 'today')}</dt>
          <dd>{prophet.modern[lang]}</dd>
        </dl>
        <p class="text-[15px] leading-relaxed">{prophet.bio[lang]}</p>
        {prophet.ayah && (
          <blockquote class="border-s-2 ps-3" style={{ borderColor: 'var(--rubric)' }}>
            <p class="rubric mb-1 text-xs font-semibold tracking-wide">{t(lang, 'ayah')}</p>
            <p class="ayah" dir="rtl">{prophet.ayah.ar}</p>
            {lang !== 'ar' && <p class="text-sm" style={{ color: 'var(--muted)' }}>{prophet.ayah.gloss[lang]}</p>}
            <p class="mt-1 text-xs" style={{ color: 'var(--muted)' }}>{prophet.refs[0]?.[lang]}</p>
          </blockquote>
        )}
        <section>
          <h3 class="mb-1 flex items-center gap-1.5 text-sm font-semibold">
            <Icon name="book" size={16} />
            {t(lang, 'references')}
          </h3>
          <ul class="space-y-1 text-sm">
            {prophet.refs.map((ref) => (
              <li key={ref.en}>{ref[lang]}</li>
            ))}
          </ul>
        </section>
        {prophet.route && (
          <section>
            <div class="mb-2 flex items-center justify-between gap-2">
              <h3 class="flex items-center gap-1.5 text-sm font-semibold">
                <Icon name="route" size={16} />
                {t(lang, 'route')}
              </h3>
              <button
                type="button"
                class="chip px-2 py-1 text-sm"
                onClick={() => go(step < 0 || step >= prophet.route.length - 1 ? 0 : step + 1)}
              >
                {t(lang, 'followRoute')}
              </button>
            </div>
            <ol class="space-y-1 text-sm">
              {prophet.route.map((stop, index) => (
                <li key={stop.name.en}>
                  <button
                    type="button"
                    class="chip w-full px-2 py-1 text-start"
                    style={index === step ? { background: 'var(--accent)', color: 'var(--accent-ink)', borderColor: 'var(--accent)' } : undefined}
                    aria-pressed={index === step}
                    onClick={() => go(index)}
                  >
                    {index + 1}. {stop.name[lang]}
                  </button>
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </aside>
  )
}
