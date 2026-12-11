import { useEffect, useRef } from 'preact/hooks'
import { REGION_COLOR, t } from '../data/i18n.js'

export function Timeline({ prophets, lang, selectedId, disabled, onSelect }) {
  const scroller = useRef(null)

  useEffect(() => {
    const node = scroller.current?.querySelector('[data-active="true"]')
    node?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [selectedId, lang])

  return (
    <nav
      aria-label={t(lang, 'timeline')}
      class="z-20 border-t bg-[var(--surface)]"
      style={{ borderColor: 'var(--line)' }}
    >
      <div
        ref={scroller}
        class="flex gap-2 overflow-x-auto px-3 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
      >
        {prophets.map((prophet) => {
          const active = prophet.id === selectedId
          return (
            <button
              key={prophet.id}
              type="button"
              data-active={active}
              disabled={disabled}
              class="chip snap-center shrink-0 px-3 py-1.5 text-sm disabled:opacity-70"
              style={active ? { background: 'var(--accent)', color: 'var(--accent-ink)', borderColor: 'var(--accent)' } : undefined}
              onClick={() => onSelect(prophet.id)}
            >
              <span class="me-1 inline-block h-2 w-2 rounded-full align-middle" style={{ background: active ? 'var(--accent-ink)' : REGION_COLOR[prophet.rid] }} />
              <span class="me-1 opacity-70">{prophet.order}</span>
              {prophet.name[lang]}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
