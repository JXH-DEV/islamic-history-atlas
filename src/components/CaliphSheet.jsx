import { Icon } from './Icons.jsx'
import { HistoriansPanel } from './HistoriansPanel.jsx'
import { t } from '../data/i18n.js'

const ROLE_KEY = { caliph: 'roleCaliph', sultan: 'roleSultan', bey: 'roleBey' }

export function CaliphSheet({ caliph, others, color, lang, event, nearEvents = [], onEvent, onCloseEvent, onClose, onPick }) {
  const tone = color || '#e23d3d'
  const pick = (text) => text?.[lang] || text?.en || ''
  if (event) {
    return (
      <aside
        role="dialog"
        aria-label={pick(event.name)}
        class="kg-card absolute start-2 end-2 bottom-2 z-30 flex max-h-[46%] flex-col md:start-3 md:end-auto md:bottom-auto md:w-[22rem] md:max-h-[min(30rem,calc(100%-var(--controls-h,4.5rem)-1.5rem))] md:top-[calc(var(--controls-h,4.5rem)+0.5rem)]"
        style={{ borderInlineStartColor: '#e23d3d' }}
      >
        <header class="flex items-start gap-3 px-3 pt-3 pb-2">
          <div class="min-w-0 flex-1">
            <p class="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#e23d3d]">{event.year}</p>
            <h2 class="text-2xl leading-tight font-semibold tracking-tight">{pick(event.name)}</h2>
          </div>
          <button type="button" class="p-1 text-[#b7c0cc]" aria-label={t(lang, 'close')} onClick={onCloseEvent}>
            <Icon name="close" />
          </button>
        </header>
        <div class="min-h-0 flex-1 space-y-3 overflow-y-auto px-3 pb-3 text-sm leading-relaxed">
          <p>{pick(event.note)}</p>
          <HistoriansPanel key={event.id} views={event.views} sources={event.sources} lang={lang} open tone="#e23d3d" />
        </div>
      </aside>
    )
  }
  return (
    <aside
      role="dialog"
      aria-label={caliph ? caliph.name[lang] : t(lang, 'caliphsTitle')}
      class="kg-card absolute start-2 end-2 bottom-2 z-30 flex max-h-[46%] flex-col md:start-3 md:end-auto md:bottom-auto md:w-[22rem] md:max-h-[min(30rem,calc(100%-var(--controls-h,4.5rem)-1.5rem))] md:top-[calc(var(--controls-h,4.5rem)+0.5rem)]"
      style={{ borderInlineStartColor: tone }}
    >
      <header class="flex items-start gap-3 px-3 pt-3 pb-2">
        <div class="min-w-0 flex-1">
          {caliph ? (
            <>
              <p class="text-[10px] font-semibold tracking-[0.18em] uppercase" style={{ color: tone }}>
                {caliph.start}–{caliph.end} · {t(lang, ROLE_KEY[caliph.role] || 'roleCaliph')}
              </p>
              <h2 class="text-2xl leading-tight font-semibold tracking-tight">{caliph.name[lang]}</h2>
              <p class="text-xs text-[#b7c0cc]">{caliph.capital[lang]}</p>
            </>
          ) : (
            <h2 class="text-xl font-semibold">{t(lang, 'seatVacant')}</h2>
          )}
        </div>
        <button type="button" class="p-1 text-[#b7c0cc]" aria-label={t(lang, 'close')} onClick={onClose}>
          <Icon name="close" />
        </button>
      </header>
      <div class="min-h-0 flex-1 space-y-3 overflow-y-auto px-3 pb-3 text-sm leading-relaxed">
        <p class="text-xs text-[#8b97a6]">{t(lang, 'borders')}</p>
        {caliph && <p>{caliph.note[lang]}</p>}
        {caliph?.long && (
          <details key={`more-${caliph.id}`} open={Boolean(caliph.contested)}>
            <summary class="cursor-pointer font-semibold" style={{ color: tone }}>{t(lang, 'more')}</summary>
            <p class="mt-2">{caliph.long[lang]}</p>
          </details>
        )}
        {caliph && (
          <HistoriansPanel
            key={`views-${caliph.id}`}
            views={caliph.views}
            sources={caliph.sources}
            lang={lang}
            open={Boolean(caliph.contested)}
            tone={tone}
          />
        )}
        {nearEvents.length > 0 && (
          <div>
            <p class="mb-1 text-xs font-semibold" style={{ color: tone }}>{t(lang, 'eventsTitle')}</p>
            <div class="flex flex-wrap gap-1.5">
              {nearEvents.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  class="border border-[#2c3848] px-2 py-1 text-start text-xs"
                  onClick={() => onEvent(item.id)}
                >
                  {item.year} · {pick(item.name)}
                </button>
              ))}
            </div>
          </div>
        )}
        {others.length > 0 && (
          <div class="flex flex-wrap gap-1.5">
            {others.map((item) => (
              <button
                key={item.id}
                type="button"
                class="border border-[#2c3848] px-2 py-1 text-start text-xs"
                onClick={() => onPick(item)}
              >
                {item.name[lang]}
              </button>
            ))}
          </div>
        )}
      </div>
    </aside>
  )
}
