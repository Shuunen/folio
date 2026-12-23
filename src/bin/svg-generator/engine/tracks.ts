import { num } from './css.ts'
import type { Click, CssTrack, DemoTrack, Frame, Ripple } from './types.ts'

const shown = 'opacity:1'
const hidden = 'opacity:0'

/** how long the jump takes when a line is wiped to be drawn again, short enough to look instant */
const wipe = 0.01

/**
 * Make the keyframes that show an element during some windows of the loop, and hide it the rest of the time.
 * @param windows - the windows, a start and an end in seconds
 * @param fade - how long the element takes to appear or to vanish
 * @param duration - the length of the loop in seconds
 * @returns the keyframes
 */
export function showFrames(windows: [number, number][], fade: number, duration: number) {
  const frames = windows.flatMap(([from, to]): Frame[] => [...(from > 0 ? [{ at: from - fade, style: hidden }] : []), { at: from, style: shown }, { at: to, style: shown }, ...(to < duration ? [{ at: to + fade, style: hidden }] : [])])
  // an element shown from the start that ends hidden would fade back in along the whole end of the loop: make it appear just before the end
  const reappears = Math.min(...windows.map(([from]) => from)) <= 0 && Math.max(...windows.map(([, to]) => to)) < duration
  return reappears ? [...frames, { at: duration - fade, style: hidden }, { at: duration, style: shown }] : frames
}

/** how long before and after its click a hover lasts, when it has no window of its own */
const hoverLead = 0.55
const hoverTrail = 0.08

/** how long before and after its click the pointer is a hand */
const handLead = 0.5
const handTrail = 0.45

/** how long a hover takes to light up */
const hoverFade = 0.08

/**
 * Join the windows that touch or overlap.
 * @param windows - the windows, a start and an end in seconds, in any order
 * @param gap - two windows closer than this are one
 * @returns the windows in order, none overlapping
 */
export function mergeWindows(windows: [number, number][], gap: number) {
  const merged: [number, number][] = []
  for (const [from, to] of windows.toSorted(([first], [second]) => first - second)) {
    const last = merged.at(-1)
    if (last !== undefined && from <= last[1] + gap) last[1] = Math.max(last[1], to)
    else merged.push([from, to])
  }
  return merged
}

/**
 * Make what lights up under the pointer before each click that has a hover.
 * @param clicks - the clicks
 * @param duration - the length of the loop in seconds
 * @returns the tracks, the rectangles to draw over the page, and the windows where the pointer is a hand
 */
export function hoverParts(clicks: Click[], duration: number) {
  const hovered = clicks.flatMap(({ at, hover }) => (hover === undefined ? [] : [{ at, hover }]))
  const tracks = hovered.map(({ at, hover }, index): CssTrack => {
    const window: [number, number] = hover.window ?? [Math.max(0, at - hoverLead), Math.min(duration, at + hoverTrail)]
    return { className: `hover${index}`, ease: 'linear', frames: showFrames([window], hoverFade, duration) }
  })
  const rects = hovered
    .map(
      ({ hover }, index) =>
        `<rect class="hover${index}" x="${num(hover.px)}" y="${num(hover.py)}" width="${num(hover.width)}" height="${num(hover.height)}" rx="${num(hover.radius ?? 0)}" fill="${hover.fill}" fill-opacity="${num(hover.opacity)}" opacity="0"/>`,
    )
    .join('')
  const hand = hovered.map(({ at }): [number, number] => [Math.max(0, at - handLead), Math.min(duration, at + handTrail)])
  return { hand, rects, tracks }
}

/**
 * Turn a track of the description into a track of css.
 * @param track - the track of the description
 * @param duration - the length of the loop in seconds
 * @returns the track of css
 */
export function toCssTrack(track: DemoTrack, duration: number): CssTrack {
  const { className } = track
  if (track.kind === 'show') return { className, ease: 'linear', frames: showFrames(track.windows, track.fade, duration) }
  if (track.kind === 'scale')
    return { className, ease: track.ease, extra: `transform-box:fill-box;transform-origin:${track.origin}`, frames: track.frames.map(([at, value]) => ({ at, style: `transform:scale${track.axis.toUpperCase()}(${num(value)})` })) }
  if (track.kind === 'paint') return { className, ease: 'linear', frames: track.frames.map(([at, color]) => ({ at, style: `${track.property ?? 'fill'}:${color}` })) }
  if (track.kind === 'draw') {
    const frames = track.redraws.flatMap(([from, to]) => [
      { at: from, style: 'stroke-dashoffset:0' },
      { at: from + wipe, style: 'stroke-dashoffset:1010' },
      { at: to, style: 'stroke-dashoffset:0' },
    ])
    return { className, extra: 'stroke-dasharray:1000 1010', frames: [{ at: 0, style: 'stroke-dashoffset:0' }, ...frames] }
  }
  if (track.kind === 'rotate') return { className, frames: track.frames.map(([at, degrees]) => ({ at, style: `transform:rotate(${num(degrees)}deg)` })) }
  return { className, ease: track.ease, frames: track.frames.map(({ at, ease, opacity, px, py }) => ({ at, ease, style: `${opacity === undefined ? '' : `opacity:${num(opacity)};`}transform:translate(${num(px)}px,${num(py)}px)` })) }
}

/**
 * Make the track and the markup of the ripples that spread where the cursor clicks.
 * @param clicks - the clicks
 * @param ripple - how a ripple looks
 * @returns the tracks, and the circles to draw over the page
 */
export function rippleTracks(clicks: Click[], ripple: Ripple) {
  const resting = 'opacity:0;transform:scale(.2)'
  const tracks = clicks.map((click, index): CssTrack => ({
    className: `click${index}`,
    ease: 'ease-out',
    extra: 'transform-box:fill-box;transform-origin:center',
    frames: [
      { at: 0, style: resting },
      { at: click.at - wipe, style: resting },
      { at: click.at, style: `opacity:${num(ripple.opacity)};transform:scale(.3)` },
      { at: click.at + ripple.grow, style: 'opacity:0;transform:scale(1.5)' },
    ],
  }))
  const circles = clicks.map((click, index) => `<circle class="click${index}" cx="${num(click.px)}" cy="${num(click.py)}" r="${num(ripple.radius)}" fill="${ripple.color}" opacity="0"/>`).join('')
  return { circles, tracks }
}
