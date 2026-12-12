import { deviceFor, educationDeviceFor, eraNames, eraOf, eras, minitelDevice } from '../site/eras.ts'
import { languages } from '../site/language.ts'

describe('eraOf', () => {
  it.each([
    [2026, 'e1'],
    [2023, 'e1'],
    [2022, 'e2'],
    [2018, 'e2'],
    [2017, 'e3'],
    [2015, 'e3'],
    [2014, 'e4'],
    [2012, 'e4'],
    [2011, 'e5'],
    [2010, 'e5'],
    [2009, 'e6'],
    [2007, 'e6'],
    [2006, 'e7'],
    [2005, 'e7'],
    [1990, 'e7'],
  ])('puts %i in %s', (year, expected) => {
    expect(eraOf(year)).toBe(expected)
  })
})

describe('deviceFor', () => {
  it.each([
    ['e1', 'laptop', 'mac'],
    ['e2', 'laptop', 'mbp'],
    ['e3', 'laptop', 'mba'],
    ['e4', 'laptop', 'imac12'],
    ['e5', 'laptop', 'imacal'],
    ['e6', 'laptop', 'imacg5'],
    ['e7', 'laptop', 'minitel'],
    ['e1', 'phone', 'iphI'],
    ['e2', 'phone', 'iphN'],
    ['e3', 'phone', 'iph7'],
  ] as const)('shows a %s %s on the %s', (era, shape, expected) => {
    expect(deviceFor(era, shape).name).toBe(expected)
  })

  it.each(['e4', 'e5', 'e6'] as const)('falls back to the laptop of %s for a phone app, phones did not exist for this look yet', era => {
    expect(deviceFor(era, 'phone')).toStrictEqual(deviceFor(era, 'laptop'))
  })

  it('never makes a device wider than the 600 pixels the css is drawn for', () => {
    expect(eras.every(era => deviceFor(era, 'laptop').width <= 600)).toBe(true)
  })
})

describe('educationDeviceFor', () => {
  it('shows a diploma on a minitel in the oldest era', () => {
    expect(educationDeviceFor('e7')).toStrictEqual(minitelDevice)
  })

  it.each(['e1', 'e5', 'e6'] as const)('shows a diploma of %s in a window', era => {
    expect(educationDeviceFor(era).name).toBe('window')
  })
})

describe('eraNames', () => {
  it.each(languages)('names every era in %s', language => {
    expect(Object.keys(eraNames[language])).toStrictEqual([...eras])
  })
})
