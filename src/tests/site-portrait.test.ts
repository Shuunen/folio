import { describe, expect, it } from 'vitest'
import { easeTowards, portraitTarget, portraitTransform } from '../site/portrait.ts'

const box = { height: 200, left: 100, top: 50, width: 400 }

describe('portraitTarget', () => {
  it.each([
    [
      { clientX: 300, clientY: 150 },
      { across: 0, down: 0 },
    ],
    [
      { clientX: 100, clientY: 50 },
      { across: -0.5, down: -0.5 },
    ],
    [
      { clientX: 500, clientY: 250 },
      { across: 0.5, down: 0.5 },
    ],
  ])('tells where the pointer %j is on the portrait', (pointer, expected) => {
    expect(portraitTarget(pointer, box)).toStrictEqual(expected)
  })
})

describe('easeTowards', () => {
  it('covers a part of the way to the target', () => {
    expect(easeTowards(0, 1)).toBeCloseTo(0.12, 5)
  })

  it('lands on the target when it is close enough, so the animation can stop', () => {
    expect(easeTowards(0.9995, 1)).toBe(1)
  })
})

describe('portraitTransform', () => {
  it('leaves the portrait flat when the pointer is in the middle', () => {
    expect(portraitTransform({ across: 0, down: 0 })).toBe('rotateX(0deg) rotateY(0deg)')
  })

  it('raises the side the pointer is near', () => {
    expect(portraitTransform({ across: 0.5, down: 0.5 })).toBe('rotateX(-12deg) rotateY(12deg)')
  })
})
