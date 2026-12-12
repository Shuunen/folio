import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { defineConfig } from 'vitest/config'
import { cspNonce } from './csp-nonce.ts'
import { uniqueMark } from './unique-mark.ts'

type AppConfigOptions = {
  /** dedicated port of the preview server, so apps never collide when running together */
  previewPort: number
  /** dedicated port of the dev server, so apps never collide when running together */
  serverPort: number
}

/**
 * Build the Vite and Vitest config shared by every React PWA app.
 * @param options - the ports that are specific to the app
 * @param options.previewPort - port of the preview server
 * @param options.serverPort - port of the dev server
 * @returns the config to export from the app vite.config.ts
 */
export function defineAppConfig({ previewPort, serverPort }: Readonly<AppConfigOptions>) {
  return defineConfig({
    build: {
      emptyOutDir: true,
      reportCompressedSize: false,
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [{ name: 'react-dom', test: /react-dom/ }],
          },
        },
      },
    },
    plugins: [
      react(),
      tailwindcss(),
      uniqueMark(),
      cspNonce(),
      // oxlint-disable-next-line new-cap
      VitePWA({
        // the manifest is public/manifest.webmanifest, linked from index.html
        manifest: false,
        registerType: 'autoUpdate',
        workbox: { globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'] },
      }),
    ],
    preview: { port: previewPort, strictPort: true },
    server: { port: serverPort, strictPort: true },
    test: {
      coverage: {
        provider: 'v8' as const,
        thresholds: { 100: true },
      },
      environment: 'happy-dom',
      globals: true,
      include: ['src/**/*.test.{ts,tsx}'],
      reporters: ['dot'],
      silent: true,
    },
  })
}
