import { displayName, t } from '../data/i18n.js'

export function QuizOverlay({ lang, question, prophets, stats, picked, mapResult, onChoose, onNext, onShowMap }) {
  if (!question) return null
  const prophet = prophets.find((item) => item.id === question.id)
  const answered = question.type === 'map' ? mapResult !== null : picked != null
  const correct = question.type === 'map' ? mapResult === true : picked === question.id
  const prompt =
    question.type === 'map'
      ? t(lang, 'tapTerritory', { name: displayName(prophet, lang) })
      : question.type === 'nation'
        ? t(lang, 'whichNation', { name: displayName(prophet, lang) })
        : t(lang, 'whichRef', { name: displayName(prophet, lang) })
  const answer =
    question.type === 'ref'
      ? prophet.refs[0][lang]
      : question.type === 'nation'
        ? prophet.nation[lang]
        : `${displayName(prophet, lang)} · ${prophet.nation[lang]}`

  return (
    <div
      class="pointer-events-none absolute inset-x-0 z-30 flex justify-center px-3"
      style={{ top: 'calc(var(--controls-h, 7rem) + 0.5rem)' }}
    >
      <section
        class="panel pointer-events-auto max-h-[46dvh] w-full max-w-lg overflow-y-auto p-3"
        aria-live="polite"
      >
        <div class="mb-2 flex items-baseline justify-between gap-3 text-xs font-semibold tracking-wide" style={{ color: 'var(--muted)' }}>
          <span>{t(lang, 'quizTitle')}</span>
          <span>
            {t(lang, 'score')} {stats.score} · {t(lang, 'streak')} {stats.streak} · {t(lang, 'best')} {stats.best}
          </span>
        </div>
        <p class="text-base font-semibold">{prompt}</p>
        {question.type === 'map' && !answered && (
          <p class="mt-1 text-sm" style={{ color: 'var(--muted)' }}>{t(lang, 'labelsHidden')}</p>
        )}
        {question.type !== 'map' && (
          <div class="mt-3 grid gap-2">
            {question.options.map((id) => {
              const option = prophets.find((item) => item.id === id)
              const label = question.type === 'nation' ? option.nation[lang] : option.refs[0][lang]
              const showCorrect = answered && id === question.id
              const showWrong = answered && id === picked && id !== question.id
              const tone = showCorrect
                ? { background: 'var(--ok-soft)', borderColor: 'var(--ok)' }
                : showWrong
                  ? { background: 'var(--warn-soft)', borderColor: 'var(--warn)' }
                  : undefined
              return (
                <button
                  key={id}
                  type="button"
                  disabled={answered}
                  class="chip px-3 py-2 text-start text-sm disabled:cursor-default"
                  style={tone}
                  onClick={() => onChoose(id)}
                >
                  {label}
                </button>
              )
            })}
          </div>
        )}
        {answered && (
          <div class="mt-3 space-y-3">
            <p class="text-sm font-semibold" style={{ color: correct ? 'var(--ok)' : 'var(--rubric)' }}>
              {correct ? t(lang, 'correct') : t(lang, 'answerIs', { answer })}
            </p>
            {prophet.ayah && (
              <blockquote class="border-s-2 ps-3" style={{ borderColor: 'var(--rubric)' }}>
                <p class="ayah" dir="rtl">{prophet.ayah.ar}</p>
                {lang !== 'ar' && <p class="text-sm" style={{ color: 'var(--muted)' }}>{prophet.ayah.gloss[lang]}</p>}
              </blockquote>
            )}
            <div class="sticky bottom-0 -mx-3 -mb-3 flex items-center justify-end gap-2 bg-[var(--surface)] px-3 py-2">
              <button type="button" class="chip px-3 py-1.5 text-sm font-semibold" onClick={onShowMap}>
                {t(lang, 'showOnMap')}
              </button>
              <button
                type="button"
                class="px-3 py-1.5 text-sm font-semibold"
                style={{ background: 'var(--accent)', color: 'var(--accent-ink)', borderRadius: '8px' }}
                onClick={onNext}
              >
                {t(lang, 'next')}
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
