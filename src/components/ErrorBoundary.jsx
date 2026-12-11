import { Component } from 'preact'
import { LANGS, isRtl, t } from '../data/i18n.js'
import { readStorage } from '../storage.js'

// Last line of defence: a render error shows a way out instead of a blank page.
export class ErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    console.error(error)
  }

  render() {
    if (!this.state.failed) return this.props.children
    const stored = readStorage('pm-lang')
    const lang = LANGS.includes(stored) ? stored : 'en'
    return (
      <div
        role="alert"
        dir={isRtl(lang) ? 'rtl' : 'ltr'}
        class="grid h-dvh place-items-center bg-[var(--bg)] p-6 text-center text-[var(--ink)]"
      >
        <div class="max-w-sm space-y-3">
          <h1 class="font-display text-2xl">{t(lang, 'errorTitle')}</h1>
          <p class="text-sm">{t(lang, 'errorBody')}</p>
          <button
            type="button"
            class="chip px-4 py-2 text-sm font-semibold"
            onClick={() => window.location.reload()}
          >
            {t(lang, 'reload')}
          </button>
        </div>
      </div>
    )
  }
}
