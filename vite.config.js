import preact from '@preact/preset-vite'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { pwa } from './scripts/pwa-plugin.mjs'

export default defineConfig(({ mode }) => ({
  plugins: [
    preact(),
    tailwindcss(),
    mode === 'singlefile' && viteSingleFile({ removeViteModuleLoader: true }),
    // The single file is for Streamlit and has nowhere to keep a worker.
    mode !== 'singlefile' && pwa(),
  ].filter(Boolean),
  base: './',
  build: {
    outDir: 'dist',
    cssCodeSplit: false,
    assetsInlineLimit: mode === 'singlefile' ? 100000000 : 4096,
    // MapLibre alone is about 1 MB of the main chunk and cannot be split further.
    // The history chunk (about 2.4 MB, 220 kB compressed) is all border frames and
    // loads only when History or Story opens.
    chunkSizeWarningLimit: 2600,
  },
}))
