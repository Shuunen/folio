import { describe, expect, it } from 'vitest'
import { monthsBetween, roundTenure } from '../site/tenure.ts'

describe('monthsBetween', () => {
  const today = new Date('2026-12-19T00:00:00Z')

  it.each([
    ['2025-03-01', 21],
    ['2026-12-01', 0],
    ['2027-06-01', 0],
  ])('counts the whole months from %s to today', (start, expected) => {
    expect(monthsBetween(start, today)).toBe(expected)
  })

  it('counts nothing without a start date', () => {
    expect(monthsBetween(undefined, today)).toBe(0)
  })

  it('counts nothing for a malformed start date instead of NaN', () => {
    expect(monthsBetween('not a date', today)).toBe(0)
  })
})

describe('roundTenure', () => {
  it.each([
    [0, 'depuis peu'],
    [5, 'depuis 5 mois'],
    [12, 'depuis plus d’un an'],
    [14, 'depuis plus d’un an'],
    [18, 'depuis plus d’un an et demi'],
    [20, 'depuis plus d’un an et demi'],
    [21, 'depuis près de deux ans'],
    [22, 'depuis près de deux ans'],
    [26, 'depuis plus de deux ans'],
    [30, 'depuis plus de deux ans et demi'],
    [11 * 12 + 3, 'depuis plus de 11 ans et demi'],
  ])('says %i months in French as "%s"', (months, expected) => {
    expect(roundTenure('fr', months)).toBe(expected)
  })

  it.each([
    [0, 'for a short while'],
    [5, 'for 5 months'],
    [13, 'for over a year'],
    [19, 'for over a year and a half'],
    [23, 'for almost two years'],
    [26, 'for over two years'],
    [31, 'for over two and a half years'],
  ])('says %i months in English as "%s"', (months, expected) => {
    expect(roundTenure('en', months)).toBe(expected)
  })
})
