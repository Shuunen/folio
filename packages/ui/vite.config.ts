import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// oxlint-disable-next-line import/no-default-export
export default defineConfig({
  plugins: [react(), tailwindcss()],
  root: 'demo',
  server: { port: 5100, strictPort: true },
  test: {
    coverage: { include: ['src'], provider: 'v8', thresholds: { 100: true } },
    environment: 'happy-dom',
    globals: true,
    include: ['src/**/*.test.tsx'],
    reporters: ['dot'],
    root: '.',
    silent: true,
  },
})
