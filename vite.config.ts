import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function stampServiceWorkerVersion() {
  return {
    name: 'stamp-sw-version',
    closeBundle() {
      const swPath = resolve('dist/sw.js')
      try {
        const version = `so95-pwa-${Date.now()}`
        const content = readFileSync(swPath, 'utf8')
        writeFileSync(swPath, content.replaceAll('__SW_VERSION__', version), 'utf8')
      } catch {
        // Ignore if dist/sw.js is absent
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), stampServiceWorkerVersion()],
  base: '/',
})
