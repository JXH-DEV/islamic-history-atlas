import { render } from 'preact'
import 'maplibre-gl/dist/maplibre-gl.css'
import './index.css'
import { App } from './App.jsx'
import { ErrorBoundary } from './components/ErrorBoundary.jsx'

// Offline support for the hosted web app. Not for the Streamlit single file,
// and not inside the Android app, which already ships its files.
if (
  'serviceWorker' in navigator &&
  import.meta.env.PROD &&
  import.meta.env.MODE !== 'singlefile' &&
  window.isSecureContext &&
  !window.Capacitor
) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {})
  })
}

render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>,
  document.getElementById('app'),
)
