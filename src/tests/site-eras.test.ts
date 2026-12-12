import { describe, expect, it } from 'vitest'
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
    ['e1', 'laptop', 'macPro16'],
    ['e2', 'laptop', 'macProTouchBar'],
    ['e3', 'laptop', 'macAir'],
    ['e4', 'laptop', 'imac21'],
    ['e5', 'laptop', 'imacal'],
    ['e6', 'laptop', 'imacg5'],
    ['e7', 'laptop', 'minitel'],
    ['e1', 'phone', 'iphI'],
    ['e2', 'phone', 'iphoneX'],
    ['e3', 'phone', 'iphone7'],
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

  it.each([
    ['e6', 'winXp'],
    ['e5', 'winVista'],
    ['e1', 'winVista'],
  ] as const)('shows a diploma of %s in the window %s', (era, expected) => {
    expect(educationDeviceFor(era).name).toBe(expected)
  })
})

describe('eraNames', () => {
  it.each(languages)('names every era in %s', language => {
    expect(Object.keys(eraNames[language])).toStrictEqual([...eras])
  })
})

describe('mockup frames', () => {
  const devices = eras.flatMap(era => [deviceFor(era, 'laptop'), deviceFor(era, 'phone')])
  const framed = [...new Map(devices.filter(device => device.frame !== undefined).map(device => [device.name, device])).values()]

  it('uses a mockup picture for every device', () => {
    expect(framed.map(device => device.name)).toStrictEqual(['macPro16', 'iphI', 'macProTouchBar', 'iphoneX', 'macAir', 'iphone7', 'imac21', 'imacal', 'imacg5', 'minitel'])
  })

  it.each(framed)('keeps the screen of $name inside its picture', device => {
    const screen = device.frame?.screen
    expect(screen !== undefined && screen.left + screen.width <= 100 && screen.top + screen.height <= 100).toBe(true)
  })

  it('gives the 16 inch macbook the height of its picture ratio at 600 pixels wide', () => {
    expect(framed.find(device => device.name === 'macPro16')?.height).toBe(343)
  })

  it('has a frame for every device of every era', () => {
    expect(devices.every(device => device.frame !== undefined)).toBe(true)
  })
})
