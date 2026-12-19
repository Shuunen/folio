import { describe, expect, it } from 'vitest'
import { clothPath, lift, starCount, starPosition } from '../site/flag.ts'

// the highest the cloth gets at a distance along the flag, over a long time
const peakAt = (along: number) => Math.max(...Array.from({ length: 2000 }, (_unused, step) => Math.abs(lift(along, step * 10))))

describe('lift', () => {
  it('leaves the cloth still at the pole', () => {
    expect(lift(0, 1234)).toBe(0)
  })

  it('lifts the free end of the cloth more than the middle of it', () => {
    expect(peakAt(24)).toBeGreaterThan(peakAt(12))
  })
})

describe('clothPath', () => {
  it('draws a closed shape that starts on the pole', () => {
    const path = clothPath(0)
    expect(path.startsWith('M3 2.5L')).toBe(true)
    expect(path.endsWith('Z')).toBe(true)
  })

  it('draws a different cloth as time goes by', () => {
    expect(clothPath(0)).not.toBe(clothPath(500))
  })
})

describe('starPosition', () => {
  it('puts twelve stars in a ring', () => {
    expect(starCount).toBe(12)
  })

  it('puts the first star on top of the ring, in the middle of the cloth', () => {
    const { cx, cy } = starPosition(0, 0)
    expect(cx).toBe(15)
    expect(cy).toBeCloseTo(5.5 + lift(12, 0))
  })

  it('puts the third star level with the middle on the right, riding the wave', () => {
    const still = starPosition(3, 0)
    const moving = starPosition(3, 500)
    expect(still.cx).toBeCloseTo(20)
    expect(moving.cy).not.toBe(still.cy)
  })
})
