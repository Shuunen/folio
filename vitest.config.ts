import { defineConfig } from 'vitest/config'

// oxlint-disable-next-line import/no-default-export
export default defineConfig({
  test: {
    coverage: {
      // the scripts are the thin browser glue of the pages, their logic lives in src/site and is tested there, they are checked in a real browser
      exclude: ['src/**/*.{json,css}', 'src/scripts/**', 'src/apps/*/script.ts'],
      include: ['src'],
      reporter: ['text', 'lcov', 'html'],
      thresholds: {
        100: true,
      },
    },
    globals: true,
    include: ['src/**/*.test.ts'],
    pool: 'threads',
    reporters: ['dot'],
    silent: true,
  },
})
