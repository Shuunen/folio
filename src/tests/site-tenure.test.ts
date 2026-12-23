import { durationLabel, monthsBetween, roundTenure } from '../site/tenure.ts'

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

describe(durationLabel, () => {
  const today = new Date('2026-12-19T00:00:00Z')

  it.each([
    ['one month', { months: 1 }, '1 mois'],
    ['months, which win over the dates', { months: 12, start: '2025-03-01' }, '1 an'],
    ['the dates of a job that ended', { end: '2025-02-01', start: '2024-11-01' }, '3 mois'],
    ['a job in progress, until today', { start: '2025-03-01' }, '1 an 9 mois'],
    ['several years', { months: 48 }, '4 ans'],
  ])('tells %s', (_name, span, expected) => {
    expect(durationLabel('fr', span, today)).toBe(expected)
  })

  it('speaks english too', () => {
    expect(durationLabel('en', { months: 29 }, today)).toBe('2 years 5 months')
  })

  it.each([
    ['nothing is known', {}],
    ['zero months', { months: 0 }],
  ])('says nothing when %s', (_name, span) => {
    expect(durationLabel('en', span, today)).toBeUndefined()
  })
})
