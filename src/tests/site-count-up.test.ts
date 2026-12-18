import { describe, expect, it } from 'vitest'
import { countDuration, countProgress, countText } from '../site/count-up.ts'

describe('countProgress', () => {
  it.each([
    [0, 0],
    [countDuration / 2, 0.5],
    [countDuration, 1],
    [countDuration * 3, 1],
  ])('is at %d ms after the start, %d of the way', (now, expected) => {
    expect(countProgress(now + 100, 100)).toBeCloseTo(expected)
  })
})

describe('countText', () => {
  it.each([
    [{ progress: 0, suffix: '+', target: 20 }, '0'],
    [{ progress: 0.5, suffix: '+', target: 20 }, '18'],
    [{ progress: 0.99, suffix: '+', target: 20 }, '20'],
    [{ progress: 1, suffix: '+', target: 20 }, '20+'],
    [{ progress: 1, suffix: '', target: 8 }, '8'],
  ])('writes the count %j as %s', ({ progress, suffix, target }, expected) => {
    expect(countText(target, progress, suffix)).toBe(expected)
  })
})
