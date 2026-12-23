import type { Language } from './language.ts'

/** what the controls of the player say, for the screen readers and the tooltips */
export const playerLabels: Record<Language, { pause: string; play: string; seek: string }> = {
  en: { pause: 'Pause the animation', play: 'Play the animation', seek: 'Position in the animation' },
  fr: { pause: 'Mettre l’animation en pause', play: 'Lancer l’animation', seek: 'Position dans l’animation' },
}

/** the thousand steps of the tracking bar, fine enough for the longest loop */
export const seekSteps = 1000

const millisecondsInSecond = 1000
const secondsInMinute = 60
const clockDigits = 2

/**
 * Tell whether a picture is a svg, the only kind of picture that can hold an animation the player can drive.
 * @param source - the address of the picture
 * @returns true for a svg
 */
export function isSvg(source: string) {
  return source.split(/[?#]/u)[0].toLowerCase().endsWith('.svg')
}

/**
 * Find where a loop is, from 0 at its start to 1 at its end.
 * @param time - the time of the animation in milliseconds, it keeps growing while the loop repeats
 * @param duration - the length of the loop in milliseconds
 * @returns the progress of the current turn of the loop
 */
export function progressOf(time: number, duration: number) {
  if (duration <= 0) return 0
  return (((time % duration) + duration) % duration) / duration
}

/**
 * Turn a position of the tracking bar into a time of the animation.
 * @param step - the position of the bar, from 0 to the number of steps
 * @param duration - the length of the loop in milliseconds
 * @returns the time in milliseconds
 */
export function timeOfStep(step: number, duration: number) {
  return (Math.min(Math.max(step, 0), seekSteps) / seekSteps) * duration
}

/**
 * Turn a progress into the position of the tracking bar.
 * @param progress - from 0 to 1
 * @returns the position of the bar
 */
export function stepOf(progress: number) {
  return Math.round(progress * seekSteps)
}

/**
 * Write a time like a video player does, minutes and seconds.
 * @param time - the time in milliseconds
 * @returns the clock, like 0:07
 */
export function formatClock(time: number) {
  const seconds = Math.floor(Math.max(time, 0) / millisecondsInSecond)
  return `${Math.floor(seconds / secondsInMinute)}:${String(seconds % secondsInMinute).padStart(clockDigits, '0')}`
}
