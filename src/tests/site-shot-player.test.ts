import { formatClock, isSvg, progressOf, seekSteps, stepOf, timeOfStep } from '../site/shot-player.ts'

describe('isSvg', () => {
  it.each([
    ['/projects/jozzo.svg', true],
    ['/projects/jozzo.SVG?v=2', true],
    ['/projects/jozzo.svg#top', true],
    ['/projects/flood-it.gif', false],
    ['/work/ants-01-w800.avif', false],
  ])('tells if %s is a svg', (source, expected) => {
    expect(isSvg(source)).toBe(expected)
  })
})

describe('progressOf', () => {
  it.each([
    [0, 10_000, 0],
    [2500, 10_000, 0.25],
    [10_000, 10_000, 0],
    [12_500, 10_000, 0.25],
    [-2500, 10_000, 0.75],
    [500, 0, 0],
  ])('finds the progress of %ims in a loop of %ims', (time, duration, expected) => {
    expect(progressOf(time, duration)).toBeCloseTo(expected)
  })
})

describe('tracking bar', () => {
  it.each([
    [0, 20_000, 0],
    [500, 20_000, 10_000],
    [seekSteps, 20_000, 20_000],
    [-5, 20_000, 0],
    [seekSteps + 50, 20_000, 20_000],
  ])('turns the step %i of a loop of %ims into %ims', (step, duration, expected) => {
    expect(timeOfStep(step, duration)).toBe(expected)
  })

  it('turns a progress back into a step', () => {
    expect(stepOf(0.25)).toBe(250)
    expect(stepOf(timeOfStep(333, 8000) / 8000)).toBe(333)
  })
})

describe('formatClock', () => {
  it.each([
    [0, '0:00'],
    [7400, '0:07'],
    [61_000, '1:01'],
    [-300, '0:00'],
  ])('writes %ims as %s', (time, expected) => {
    expect(formatClock(time)).toBe(expected)
  })
})
