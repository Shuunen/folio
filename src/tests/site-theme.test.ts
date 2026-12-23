import { nextTheme, themeSpread } from '../site/theme.ts'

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

describe(themeSpread, () => {
  const button = { height: 40, left: 280, top: 10, width: 40 }
  const screen = { height: 400, width: 600 }

  it('starts where the pointer clicked and reaches past the farthest corner', () => {
    expect(themeSpread({ clientX: 600, clientY: 0, detail: 1 }, button, screen)).toStrictEqual({ left: 600, reach: 1042, top: 0 })
  })

  it('starts in the middle of the button for a keyboard click', () => {
    expect(themeSpread({ clientX: 0, clientY: 0, detail: 0 }, button, screen)).toStrictEqual({ left: 300, reach: 797, top: 30 })
  })
})
