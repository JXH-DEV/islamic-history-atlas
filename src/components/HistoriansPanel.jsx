import { t } from '../data/i18n.js'
import { sourceLabel } from '../data/story.js'

// Sources for an item, and, where historians disagree, each position with whose
// it is. Open by default when the item is contested.
export function HistoriansPanel({ views, sources, lang, open, tone }) {
  const pick = (text) => text?.[lang] || text?.en || ''
  return (
    <>
      {views?.length > 0 && (
        <details key={views[0].source.work} open={open}>
          <summary class="cursor-pointer font-semibold" style={{ color: tone }}>
            {t(lang, 'viewsTitle')}
          </summary>
          <ul class="mt-2 space-y-2">
            {views.map((view) => (
              <li key={view.source.work} class="border-s-2 ps-2" style={{ borderColor: tone }}>
                <p class="text-xs font-semibold tracking-wide uppercase" style={{ color: tone }}>
                  {pick(view.perspective)}
                </p>
                <p>{pick(view.text)}</p>
                <p class="text-xs text-[var(--muted)]">{sourceLabel(view.source)}</p>
              </li>
            ))}
          </ul>
        </details>
      )}
      {sources?.length > 0 && (
        <p class="text-xs text-[var(--muted)]">
          <span class="font-semibold">{t(lang, 'storySources')}:</span> {sources.map(sourceLabel).join(' · ')}
        </p>
      )}
    </>
  )
}
