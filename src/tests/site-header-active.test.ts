import { describe, expect, it } from 'vitest'
import { activeSection } from '../site/header-active.ts'

describe('activeSection', () => {
  it.each([
    ['perso/', 'perso'],
    ['perso/jozzo/', 'perso'],
    ['work/', 'work'],
    ['experiences/acme/', 'work'],
  ])('puts %s under the %s link of the header', (path, section) => {
    expect(activeSection(path)).toBe(section)
  })

  it.each(['', 'timeline/'])('underlines nothing on %j, it holds every section', path => {
    expect(activeSection(path)).toBeUndefined()
  })
})
