import { Icon } from './Icons.jsx'
import { t } from '../data/i18n.js'

// The guided-story card. It sits where the caliph card sits (start side on a
// wide screen, a bottom sheet on a phone) so the camera padding already works.
export function StoryView({
  lang,
  chapters,
  chapter,
  index,
  title,
  sources,
  year,
  loading,
  hasNext,
  hasPrev,
  lastStep,
  best,
  onQuiz,
  onGo,
  onPrev,
  onNext,
  onExplore,
  onSkip,
}) {
  const shell =
    'panel absolute start-2 end-2 bottom-2 z-30 flex max-h-[46%] flex-col shadow-lg md:start-3 md:end-auto md:bottom-auto md:w-[23rem] md:max-h-[min(32rem,calc(100%-var(--controls-h,4.5rem)-1.5rem))] md:top-[calc(var(--controls-h,4.5rem)+0.5rem)]'

  if (loading || !chapter) {
    return (
      <aside class={shell} role="status">
        <p class="px-4 py-5 text-sm">{t(lang, 'storyLoading')}</p>
      </aside>
    )
  }

  const step = chapter.steps[index]
  const total = chapter.steps.length
  const label = (text) => text?.[lang] || text?.en || ''
  return (
    <aside class={shell} aria-label={t(lang, 'storyLabel')} style={{ borderInlineStartWidth: 4, borderInlineStartColor: 'var(--accent)' }}>
      <header class="flex items-start gap-3 px-4 pt-3 pb-1">
        <div class="min-w-0 flex-1">
          <p class="text-[10px] font-semibold tracking-[0.18em] uppercase" style={{ color: 'var(--accent)' }}>
            {label(chapter.title)}
            {year ? ` · ${year}` : ''}
          </p>
          <p class="text-xs text-[var(--muted)]">{t(lang, 'storyStep', { n: index + 1, total })}</p>
        </div>
        <button type="button" class="p-1 text-[var(--muted)]" aria-label={t(lang, 'storySkip')} title={t(lang, 'storySkip')} onClick={onSkip}>
          <Icon name="close" />
        </button>
      </header>
      <div class="min-h-0 flex-1 space-y-2 overflow-y-auto px-4 pb-2 text-sm leading-relaxed" aria-live="polite">
        <h2 class="text-2xl leading-tight font-semibold tracking-tight">{title}</h2>
        {index === 0 && <p class="text-xs text-[var(--muted)] italic">{label(chapter.intro)}</p>}
        <p>{label(step.text)}</p>
        {sources.length > 0 && (
          <p class="text-xs text-[var(--muted)]">
            <span class="font-semibold">{t(lang, 'storySources')}:</span> {sources.join(' · ')}
          </p>
        )}
        <div class="flex flex-wrap gap-2">
          <button type="button" class="chip px-2.5 py-1 text-xs font-semibold" onClick={onExplore}>
            {t(lang, 'storyExplore')}
          </button>
          {lastStep && (
            <button type="button" class="chip px-2.5 py-1 text-xs font-semibold" style={{ borderColor: 'var(--accent)' }} onClick={onQuiz}>
              {t(lang, 'quizStart')}
              {best?.[chapter.id] ? ` · ${best[chapter.id].score}/${best[chapter.id].total}` : ''}
            </button>
          )}
        </div>
      </div>
      <div
        class="flex gap-1 px-4 pt-1"
        role="progressbar"
        aria-label={t(lang, 'storyStep', { n: index + 1, total })}
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={index + 1}
      >
        {chapter.steps.map((item, i) => (
          <span
            key={item.id}
            class="h-1.5 min-w-0 flex-1 rounded-full"
            style={{ background: i <= index ? 'var(--accent)' : 'var(--line)' }}
          />
        ))}
      </div>
      <footer class="flex items-center gap-2 px-4 py-3">
        <button type="button" class="chip px-3 py-1.5 text-sm font-semibold disabled:opacity-40" disabled={!hasPrev} onClick={onPrev}>
          {t(lang, 'storyPrev')}
        </button>
        <details class="relative ms-auto">
          <summary class="chip cursor-pointer list-none px-3 py-1.5 text-sm font-semibold">{t(lang, 'storyChapters')}</summary>
          <ol class="panel absolute end-0 bottom-full z-40 mb-1 max-h-64 w-64 overflow-y-auto p-1 shadow-lg">
            {chapters.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  class="w-full px-2 py-1.5 text-start text-sm"
                  style={item.id === chapter.id ? { color: 'var(--accent)', fontWeight: 700 } : undefined}
                  onClick={(event) => {
                    event.currentTarget.closest('details')?.removeAttribute('open')
                    onGo({ chapterId: item.id, step: 0 })
                  }}
                >
                  {item.order}. {label(item.title)}
                  {best?.[item.id] ? ` · ${best[item.id].score}/${best[item.id].total}` : ''}
                </button>
              </li>
            ))}
          </ol>
        </details>
        <button
          type="button"
          class="rounded-[8px] px-3 py-1.5 text-sm font-semibold"
          style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
          onClick={hasNext ? onNext : onSkip}
        >
          {hasNext ? (lastStep ? t(lang, 'storyNextChapter') : t(lang, 'storyNext')) : t(lang, 'storyFinish')}
        </button>
      </footer>
    </aside>
  )
}
