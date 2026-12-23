import type { CssTrack, Frame, Point } from './types.ts'

const percentFull = 100
const rounding = 1000

/**
 * Write a number the shortest way, three decimals at most.
 * @param value - the number
 * @returns the number as text
 */
export function num(value: number) {
  return String(Math.round(value * rounding) / rounding)
}

/**
 * Write the css that moves an element to a point.
 * @param point - the point
 * @returns the css declaration
 */
export function translateTo(point: Point) {
  return `transform:translate(${num(point.px)}px,${num(point.py)}px)`
}

/**
 * Write a moment of the loop as a percentage of its length.
 * @param at - the moment in seconds
 * @param duration - the length of the loop in seconds
 * @returns the percentage, as css writes it
 */
export function percentOf(at: number, duration: number) {
  return `${num((at / duration) * percentFull)}%`
}

/**
 * Make a track start at the beginning of the loop and end at its end: the first state is the rest state, so a missing first or last keyframe copies it.
 * @param frames - the keyframes of a track, in any order
 * @param duration - the length of the loop in seconds
 * @returns the keyframes in time order, with the first and last moments of the loop
 */
export function closeFrames(frames: Frame[], duration: number) {
  const sorted = frames.toSorted((first, second) => first.at - second.at)
  const [rest] = sorted
  if (rest === undefined) return []
  const opening: Frame[] = rest.at > 0 ? [{ at: 0, style: rest.style }] : []
  const closing: Frame[] = Math.max(...sorted.map(frame => frame.at)) < duration ? [{ at: duration, style: rest.style }] : []
  return [...opening, ...sorted, ...closing]
}

/**
 * Write the keyframes of a track.
 * @param track - the track
 * @param duration - the length of the loop in seconds
 * @returns the at-rule
 */
export function keyframesCss(track: CssTrack, duration: number) {
  const steps = closeFrames(track.frames, duration).map(frame => `${percentOf(frame.at, duration)}{${frame.style}${frame.ease === undefined ? '' : `;animation-timing-function:${frame.ease}`}}`)
  return `@keyframes ${track.className}{${steps.join('')}}\n`
}

/**
 * Write the css of every track: the keyframes, then the rule of each class that plays them in an endless loop.
 * @param tracks - the tracks
 * @param duration - the length of the loop in seconds
 * @param ease - the easing of the tracks that have none of their own
 * @returns the css
 */
export function tracksCss(tracks: CssTrack[], duration: number, ease: string) {
  return tracks
    .map(track => {
      const rule = `animation:${track.className} ${num(duration)}s infinite ${track.ease ?? ease}${track.extra === undefined ? '' : `;${track.extra}`}`
      return `${keyframesCss(track, duration)}.${track.className}{${rule}}\n`
    })
    .join('')
}

/**
 * Find the tracks that do not close the loop: their last keyframe, at the end of the loop, is not the state they started from.
 * @param tracks - the tracks
 * @param duration - the length of the loop in seconds
 * @returns the class names of the tracks that break the loop
 */
export function loopBreaks(tracks: CssTrack[], duration: number) {
  return tracks
    .filter(track => {
      const frames = closeFrames(track.frames, duration)
      const styles = frames.map(frame => frame.style)
      return styles[0] !== styles.at(-1)
    })
    .map(track => track.className)
}
