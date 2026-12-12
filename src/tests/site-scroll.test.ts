import { pickCurrent, scrollRatio, yearDigits } from '../site/scroll.ts'

describe('pickCurrent', () => {
  const spans = [
    { end: 100, start: 0 },
    { end: 300, start: 150 },
    { end: 600, start: 350 },
  ]

  it.each([
    [50, 0],
    [100, 1],
    [299, 1],
    [300, 2],
    [599, 2],
  ])('picks the item %i px in, which is index %i', (pivot, expected) => {
    expect(pickCurrent(spans, pivot)).toBe(expected)
  })

  it('picks the last item once every item has passed the pivot', () => {
    expect(pickCurrent(spans, 5000)).toBe(2)
  })

  it('picks the first item when there is none', () => {
    expect(pickCurrent([], 100)).toBe(0)
  })
})

describe('yearDigits', () => {
  it.each([
    [2026, [2, 0, 2, 6]],
    [2005, [2, 0, 0, 5]],
    [999, [0, 9, 9, 9]],
  ])('splits %i into %j', (year, expected) => {
    expect(yearDigits(year)).toStrictEqual(expected)
  })
})

describe('scrollRatio', () => {
  it.each([
    [0, 1000, 0],
    [500, 1000, 0.5],
    [1000, 1000, 1],
    [1200, 1000, 1],
    [-20, 1000, 0],
    [10, 0, 0],
    [10, -5, 0],
  ])('turns %i of %i into %d', (position, maximum, expected) => {
    expect(scrollRatio(position, maximum)).toBe(expected)
  })
})
