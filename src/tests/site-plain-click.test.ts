import { describe, expect, it } from 'vitest'
import { isPlainClick, type ClickInfo } from '../site/plain-click.ts'

const plain: ClickInfo = { altKey: false, button: 0, ctrlKey: false, defaultPrevented: false, metaKey: false, shiftKey: false }

describe('isPlainClick', () => {
  it('takes a primary click without any modifier', () => {
    expect(isPlainClick(plain)).toBe(true)
  })

  it.each([
    ['a middle click', { button: 1 }],
    ['a click with Control', { ctrlKey: true }],
    ['a click with Meta', { metaKey: true }],
    ['a click with Shift', { shiftKey: true }],
    ['a click with Alt', { altKey: true }],
    ['a click already handled', { defaultPrevented: true }],
  ])('leaves %s to the browser', (_name, change) => {
    expect(isPlainClick({ ...plain, ...change })).toBe(false)
  })
})
