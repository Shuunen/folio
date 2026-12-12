import { defineConfig } from 'vitest/config'

// oxlint-disable-next-line import/no-default-export
export default defineConfig({
  test: {
    coverage: {
      include: ['src'],
      provider: 'v8',
      thresholds: { 100: true },
    },
    globals: true,
    include: ['src/**/*.test.ts'],
    reporters: ['dot'],
    silent: true,
  },
})
