import type { Language } from './language.ts'

/** the visual eras of the gallery, from the most recent one to the oldest one */
export const eras = ['e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7'] as const

export type Era = (typeof eras)[number]

/** converts a ratio to a percentage */
const percent = 100

const e1Start = 2023
const e2Start = 2018
const e3Start = 2015
const e4Start = 2012
const e5Start = 2010
const e6Start = 2007

/** the first year of each era except the oldest one, from the most recent to the oldest */
const eraStarts: readonly (readonly [Era, number])[] = [
  ['e1', e1Start],
  ['e2', e2Start],
  ['e3', e3Start],
  ['e4', e4Start],
  ['e5', e5Start],
  ['e6', e6Start],
]

/** what each era is called, shown beside the year */
export const eraNames = {
  en: { e1: 'Today', e2: 'Flat years', e3: 'Material design', e4: 'iOS 7 & Windows 8', e5: 'Windows Vista', e6: 'Windows XP', e7: 'Minitel' },
  fr: { e1: 'Aujourd’hui', e2: 'Années flat', e3: 'Material design', e4: 'iOS 7 & Windows 8', e5: 'Windows Vista', e6: 'Windows XP', e7: 'Minitel' },
} as const satisfies Record<Language, Record<Era, string>>

/** the devices, the ones with a frame are real mockups, the others are drawn in css */
type DeviceName = 'imac21' | 'imacal' | 'imacg5' | 'iphI' | 'iphone7' | 'iphoneX' | 'macAir' | 'macPro16' | 'macProTouchBar' | 'minitel' | 'winVista' | 'winXp'

/** where the screen sits in a mockup, as a percentage of the mockup */
type ScreenArea = { height: number; left: number; top: number; width: number }

/** the picture of a mockup, laid over the screen content */
type Frame = { screen: ScreenArea; src: string }

/** the size of a device in css pixels, and how much it shrinks on a phone screen */
export type Device = { frame?: Frame; height: number; mobileScale: number; name: DeviceName; width: number }

export type Shape = 'laptop' | 'phone'

/** the mockups of Pomme Plate (CC0), with the size of their picture and the position of their screen, both in the units of the svg */
type MockupSpec = { mobileScale: number; name: DeviceName; picture: { height: number; width: number }; screen: ScreenArea; src: string; width: number }

/**
 * Turn the measures of a mockup picture into a device.
 * @param spec - the measures of the picture and the width the device is shown at
 * @returns the device, its height follows the ratio of the picture and its screen is given in percent
 */
function mockup(spec: MockupSpec): Device {
  const { picture, screen } = spec
  return {
    frame: { screen: { height: (screen.height / picture.height) * percent, left: (screen.left / picture.width) * percent, top: (screen.top / picture.height) * percent, width: (screen.width / picture.width) * percent }, src: spec.src },
    height: Math.round((spec.width * picture.height) / picture.width),
    mobileScale: spec.mobileScale,
    name: spec.name,
    width: spec.width,
  }
}

const macPro16 = mockup({ mobileScale: 0.52, name: 'macPro16', picture: { height: 2236, width: 3910 }, screen: { height: 1920, left: 419, top: 95, width: 3072 }, src: '/mockups/macbook-pro-16.svg', width: 600 })
const macProTouchBar = mockup({ mobileScale: 0.52, name: 'macProTouchBar', picture: { height: 1621, width: 2764 }, screen: { height: 1350, left: 302, top: 96, width: 2160 }, src: '/mockups/macbook-pro-touchbar.svg', width: 600 })
const macAir = mockup({ mobileScale: 0.52, name: 'macAir', picture: { height: 848, width: 1473 }, screen: { height: 675, left: 196.125, top: 59.75, width: 1079.98 }, src: '/mockups/macbook-air.svg', width: 600 })
const imac21 = mockup({ mobileScale: 0.52, name: 'imac21', picture: { height: 238, width: 273 }, screen: { height: 138.38, left: 13.644, top: 13.428, width: 245.652 }, src: '/mockups/imac-21.svg', width: 520 })
const iphoneX = mockup({ mobileScale: 0.9, name: 'iphoneX', picture: { height: 2592, width: 1296 }, screen: { height: 2436, left: 86.29, top: 78.376, width: 1125 }, src: '/mockups/iphone-x.svg', width: 200 })
const iphone7 = mockup({ mobileScale: 0.9, name: 'iphone7', picture: { height: 1764, width: 866 }, screen: { height: 1334, left: 57.005, top: 215.071, width: 750 }, src: '/mockups/iphone-7.svg', width: 200 })

const imacAl = mockup({ mobileScale: 0.52, name: 'imacal', picture: { height: 1000, width: 1200 }, screen: { height: 665, left: 68, top: 64, width: 1064 }, src: '/mockups/imac-aluminum.svg', width: 520 })
const imacG5 = mockup({ mobileScale: 0.52, name: 'imacg5', picture: { height: 1080, width: 1200 }, screen: { height: 660, left: 72, top: 68, width: 1056 }, src: '/mockups/imac-g5.svg', width: 520 })
const minitel = mockup({ mobileScale: 0.8, name: 'minitel', picture: { height: 1000, width: 1000 }, screen: { height: 534, left: 116, top: 120, width: 768 }, src: '/mockups/minitel.svg', width: 420 })

const iphoneIsland = mockup({ mobileScale: 0.9, name: 'iphI', picture: { height: 1640, width: 800 }, screen: { height: 1576, left: 38, top: 32, width: 724 }, src: '/mockups/iphone-island.svg', width: 200 })
const winXp = mockup({ mobileScale: 0.7, name: 'winXp', picture: { height: 440, width: 760 }, screen: { height: 360, left: 8, top: 72, width: 744 }, src: '/mockups/window-xp.svg', width: 520 })
const winVista = mockup({ mobileScale: 0.7, name: 'winVista', picture: { height: 440, width: 760 }, screen: { height: 348, left: 10, top: 82, width: 740 }, src: '/mockups/window-vista.svg', width: 520 })

const laptops: Partial<Record<Era, Device>> = {
  e1: macPro16,
  e2: macProTouchBar,
  e3: macAir,
  e4: imac21,
  e5: imacAl,
  e6: imacG5,
}

const phones: Partial<Record<Era, Device>> = {
  e1: iphoneIsland,
  e2: iphoneX,
  e3: iphone7,
}

/**
 * Find the era a year belongs to.
 * @param year - the year of an item of the timeline
 * @returns the era, the oldest one for any year before the first era
 */
export function eraOf(year: number): Era {
  return eraStarts.find(([, start]) => year >= start)?.[0] ?? 'e7'
}

/**
 * Pick the device a screenshot or a company is shown on in a given era.
 * @param era - the era of the item
 * @param shape - the shape of what is shown, a phone app falls back to the laptop of the era when phones did not exist yet
 * @returns the device, the minitel for the oldest era where nothing else exists
 */
export function deviceFor(era: Era, shape: Shape): Device {
  return (shape === 'phone' ? phones[era] : undefined) ?? laptops[era] ?? minitel
}

/**
 * Pick the device a diploma is shown on.
 * @param era - the era of the diploma
 * @returns the minitel in the oldest era, an XP window in the XP era, a Vista window everywhere else
 */
export function educationDeviceFor(era: Era): Device {
  if (era === 'e7') return minitel
  return era === 'e6' ? winXp : winVista
}

/** the minitel, also used to close the gallery */
export const minitelDevice = minitel
