import { useState } from 'preact/hooks'
import { Icon } from './Icons.jsx'
import { displayName, t } from '../data/i18n.js'

// A short quiz at the end of a story chapter. Same card position as the story
// card. The parent gives it a new `key` for each run, so state starts fresh.
export function ChapterQuiz({ lang, chapter, questions, eventsById, prophets, best, onFinish, onRetry, onContinue, onClose }) {
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)

  const shell =
    'panel absolute start-2 end-2 bottom-2 z-30 flex max-h-[60%] flex-col shadow-lg md:start-3 md:end-auto md:bottom-auto md:w-[23rem] md:max-h-[min(34rem,calc(100%-var(--controls-h,4.5rem)-1.5rem))] md:top-[calc(var(--controls-h,4.5rem)+0.5rem)]'
  const label = (text) => text?.[lang] || text?.en || ''
  const title = label(chapter.title)
  const total = questions.length

  const optionLabel = (question, option) => {
    if (question.type === 'year') return String(option)
    if (question.type === 'event') return label(eventsById[option]?.name)
    return displayName(prophets.find((item) => item.id === option), lang)
  }

  const header = (
    <header class="flex items-start gap-3 px-4 pt-3 pb-1">
      <div class="min-w-0 flex-1">
        <p class="text-[10px] font-semibold tracking-[0.18em] uppercase" style={{ color: 'var(--accent)' }}>
          {title} · {t(lang, 'quizStart')}
        </p>
        {!done && total > 0 && <p class="text-xs text-[var(--muted)]">{t(lang, 'quizOf', { n: index + 1, total })}</p>}
      </div>
      <button type="button" class="p-1 text-[var(--muted)]" aria-label={t(lang, 'close')} onClick={onClose}>
        <Icon name="close" />
      </button>
    </header>
  )

  if (done || total === 0) {
    const saved = best?.[chapter.id]
    return (
      <aside class={shell} aria-label={t(lang, 'quizStart')} style={{ borderInlineStartWidth: 4, borderInlineStartColor: 'var(--accent)' }}>
        {header}
        <div class="space-y-2 px-4 pb-2 text-sm" aria-live="polite">
          <h2 class="text-2xl leading-tight font-semibold tracking-tight">{t(lang, 'quizScore', { score, total })}</h2>
          {saved && <p class="text-xs text-[var(--muted)]">{t(lang, 'quizBest', { score: saved.score, total: saved.total })}</p>}
        </div>
        <footer class="flex items-center gap-2 px-4 py-3">
          <button type="button" class="chip px-3 py-1.5 text-sm font-semibold" onClick={onRetry}>
            {t(lang, 'quizAgain')}
          </button>
          <button
            type="button"
            class="ms-auto rounded-[8px] px-3 py-1.5 text-sm font-semibold"
            style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
            onClick={onContinue}
          >
            {t(lang, 'quizContinue')}
          </button>
        </footer>
      </aside>
    )
  }

  const question = questions[index]
  const answered = picked !== null
  const prompt =
    question.type === 'year'
      ? t(lang, 'quizYear', { name: label(eventsById[question.ref]?.name) })
      : question.type === 'event'
        ? t(lang, 'quizEvent', { year: question.ref })
        : t(lang, 'quizPeople', { people: label(prophets.find((item) => item.id === question.ref)?.nation) })
  const last = index === total - 1

  function choose(option) {
    if (answered) return
    setPicked(option)
    if (option === question.answer) setScore((value) => value + 1)
  }

  function next() {
    if (last) {
      onFinish(score, total)
      setDone(true)
    } else {
      setIndex(index + 1)
      setPicked(null)
    }
  }

  return (
    <aside class={shell} aria-label={t(lang, 'quizStart')} style={{ borderInlineStartWidth: 4, borderInlineStartColor: 'var(--accent)' }}>
      {header}
      <div class="min-h-0 flex-1 space-y-2 overflow-y-auto px-4 pb-2 text-sm">
        <h2 class="text-lg leading-snug font-semibold">{prompt}</h2>
        <ul class="space-y-1.5">
          {question.options.map((option) => {
            const right = answered && option === question.answer
            const wrong = answered && option === picked && option !== question.answer
            return (
              <li key={option}>
                <button
                  type="button"
                  class="chip w-full px-3 py-2 text-start text-sm"
                  disabled={answered}
                  aria-pressed={option === picked}
                  style={
                    right
                      ? { borderColor: '#2f9e5b', background: 'rgba(47,158,91,0.18)', opacity: 1 }
                      : wrong
                        ? { borderColor: '#d64545', background: 'rgba(214,69,69,0.16)', opacity: 1 }
                        : answered
                          ? { opacity: 0.55 }
                          : undefined
                  }
                  onClick={() => choose(option)}
                >
                  {optionLabel(question, option)}
                </button>
              </li>
            )
          })}
        </ul>
        {answered && (
          <p role="status" class="text-sm font-semibold">
            {picked === question.answer
              ? t(lang, 'quizRight')
              : t(lang, 'quizWrong', { answer: optionLabel(question, question.answer) })}
          </p>
        )}
      </div>
      <footer class="flex items-center px-4 py-3">
        <button
          type="button"
          class="ms-auto rounded-[8px] px-3 py-1.5 text-sm font-semibold disabled:opacity-40"
          style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
          disabled={!answered}
          onClick={next}
        >
          {last ? t(lang, 'quizSeeResult') : t(lang, 'quizNextQuestion')}
        </button>
      </footer>
    </aside>
  )
}
