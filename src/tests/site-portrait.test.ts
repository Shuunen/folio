import { describe, expect, it } from 'vitest'
import { portraitTransforms } from '../site/portrait.ts'

const box = { height: 200, left: 100, top: 50, width: 400 }

describe('portraitTransforms', () => {
  it('leaves the arch and the photo in place when the pointer is in the middle', () => {
    expect(portraitTransforms({ clientX: 300, clientY: 150 }, box)).toStrictEqual({ arch: 'translate(0px, 0px) rotate(0deg)', photo: 'translate(0px, 0px)' })
  })

  it('moves the photo toward the pointer and the arch the other way', () => {
    const { arch, photo } = portraitTransforms({ clientX: 500, clientY: 250 }, box)
    expect(photo).toBe('translate(7px, 4px)')
    expect(arch).toBe('translate(-9px, -6px) rotate(1deg)')
  })
})
