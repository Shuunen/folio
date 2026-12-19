import { describe, expect, it } from 'vitest'
import { nextTheme } from '../site/theme.ts'

describe('nextTheme', () => {
  it.each([
    ['dark', 'light'],
    ['light', 'dark'],
    [undefined, 'dark'],
    ['sepia', 'dark'],
  ])('switches %s to %s', (current, expected) => {
    expect(nextTheme(current)).toBe(expected)
  })
})
