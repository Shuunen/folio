import type { Language } from './language.ts'

/** the visual eras of the gallery, from the most recent one to the oldest one */
export const eras = ['e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7'] as const

export type Era = (typeof eras)[number]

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

/** the drawn devices, each one has its own css class */
type DeviceName = 'iph7' | 'iphI' | 'iphN' | 'imac12' | 'imacal' | 'imacg5' | 'mac' | 'mba' | 'mbp' | 'minitel' | 'window'

/** the size of a device in css pixels, and how much it shrinks on a phone screen */
export type Device = { height: number; mobileScale: number; name: DeviceName; width: number }

export type Shape = 'laptop' | 'phone'

const laptops: Partial<Record<Era, Device>> = {
  e1: { height: 366, mobileScale: 0.52, name: 'mac', width: 600 },
  e2: { height: 366, mobileScale: 0.52, name: 'mbp', width: 600 },
  e3: { height: 366, mobileScale: 0.52, name: 'mba', width: 600 },
  e4: { height: 420, mobileScale: 0.52, name: 'imac12', width: 600 },
  e5: { height: 430, mobileScale: 0.52, name: 'imacal', width: 600 },
  e6: { height: 424, mobileScale: 0.52, name: 'imacg5', width: 600 },
}

const phones: Partial<Record<Era, Device>> = {
  e1: { height: 396, mobileScale: 0.9, name: 'iphI', width: 200 },
  e2: { height: 396, mobileScale: 0.9, name: 'iphN', width: 200 },
  e3: { height: 396, mobileScale: 0.9, name: 'iph7', width: 200 },
}

const minitel: Device = { height: 380, mobileScale: 0.8, name: 'minitel', width: 420 }

const window: Device = { height: 220, mobileScale: 0.9, name: 'window', width: 380 }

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
 * @returns the minitel in the oldest era, a window everywhere else
 */
export function educationDeviceFor(era: Era): Device {
  return era === 'e7' ? minitel : window
}

/** the minitel, also used to close the gallery */
export const minitelDevice = minitel
