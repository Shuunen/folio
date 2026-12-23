import { num, translateTo } from './css.ts'
import { pickByX } from './curve.ts'
import { showFrames } from './tracks.ts'
import type { CssTrack, Frame, Point, Scrub } from './types.ts'

/** how long a label takes to swap for the next one */
const labelFade = 0.01

/** where the lines of a tooltip sit, from the top of its box */
const dateDrop = 19
const valueDrop = 39

/** how far under the tooltip the box ends, so it does not touch the dot */
const tipGap = 2

const half = 2

/** how fast the height of the pointer drifts from one sample to the next, in radians */
const driftSpeed = 1.7

/**
 * Place the pointer on a sample of the scrub: on the curve, or at the steady height of a hand that only slides sideways.
 * @param scrub - the scrub
 * @param point - the sample
 * @param index - the rank of the sample
 * @returns the place of the pointer
 */
function pointerAt(scrub: Scrub, point: Point, index: number) {
  if (scrub.pointer === undefined) return point
  return { px: point.px, py: scrub.pointer.py + scrub.pointer.drift * Math.sin(index * driftSpeed) }
}

/**
 * Write a date read from a position of a time axis.
 * @param date - the axis: where its first day is, how many pixels a day takes, the language of the dates
 * @param position - the position
 * @returns the date, written the way the language does
 */
function dateAt(date: Scrub['date'], position: number) {
  const day = new Date(`${date.start}T00:00:00Z`)
  day.setUTCDate(day.getUTCDate() + Math.round((position - date.px) / date.pxPerDay))
  return new Intl.DateTimeFormat(date.locale, { day: '2-digit', month: '2-digit', timeZone: 'UTC', year: 'numeric' }).format(day)
}

/** an element that follows the cursor */
type Follow = { className: string; pose: (point: Point) => string; samples: Point[] }

/**
 * Make the track of an element that follows the cursor along the curve: it appears at the first point, moves from point to point, and vanishes at the last one.
 * @param scrub - the scrub
 * @param follow - the class of the element, the points the cursor goes through, and the css that puts the element on a point
 * @returns the track
 */
function followTrack(scrub: Scrub, follow: Follow): CssTrack {
  const { className, pose, samples } = follow
  const step = (scrub.end - scrub.start) / (samples.length - 1)
  const [first] = samples
  const [last] = samples.slice(-1)
  const frames: Frame[] = [
    { at: scrub.start - scrub.fadeIn, style: `opacity:0;${pose(first)}` },
    ...samples.map((point, index) => ({ at: scrub.start + step * index, ease: 'linear', style: `opacity:1;${pose(point)}` })),
    { at: scrub.end + scrub.hold, style: `opacity:1;${pose(last)}` },
    { at: scrub.end + scrub.hold + scrub.fadeOut, style: `opacity:0;${pose(last)}` },
  ]
  return { className, frames }
}

/**
 * Make everything the scrub of a curve needs: the steps of the cursor, the tracks of the guide, the dot, the tooltip and its labels, and their markup.
 * @param scrub - the scrub
 * @param curve - the points of the curve the cursor follows
 * @param duration - the length of the loop in seconds
 * @returns the cursor frames, the tracks and the markup to draw over the page
 */
export function scrubParts(scrub: Scrub, curve: Point[], duration: number) {
  const samples = pickByX(curve, { count: scrub.count, from: scrub.from, to: scrub.to })
  const step = (scrub.end - scrub.start) / (scrub.count - 1)
  const [first] = samples
  const [last] = samples.slice(-1)
  const cursorFrames: Frame[] = [
    { at: scrub.start - scrub.lead, style: translateTo(pointerAt(scrub, first, 0)) },
    ...samples.map((point, index) => ({ at: scrub.start + step * index, ease: 'linear', style: translateTo(pointerAt(scrub, point, index)) })),
    { at: scrub.end + scrub.hold, style: translateTo(pointerAt(scrub, last, samples.length - 1)) },
  ]
  const labelTracks = [...samples.keys()].map((index): CssTrack => {
    const at = scrub.start + step * index
    return { className: `label${index}`, ease: 'linear', frames: showFrames([[at - step / half, at + step / half]], labelFade, duration) }
  })
  const tracks = [
    followTrack(scrub, { className: 'guide', pose: point => `transform:translate(${num(point.px)}px,0px)`, samples }),
    followTrack(scrub, { className: 'dot', pose: translateTo, samples }),
    followTrack(scrub, { className: 'tip', pose: point => translateTo({ px: point.px, py: point.py - scrub.tip.offset }), samples }),
    ...labelTracks,
  ]
  return { cursorFrames, markup: scrubMarkup(scrub, samples), tracks }
}

/**
 * Draw the guide, the dot and the tooltip with one label per point.
 * @param scrub - the scrub
 * @param samples - the points the cursor goes through
 * @returns the markup, every part is hidden until its track shows it
 */
function scrubMarkup(scrub: Scrub, samples: Point[]) {
  const { accent, ink, muted, rule } = scrub.style
  const { height, width } = scrub.tip
  const top = -height - tipGap
  const labels = samples
    .map((point, index) => {
      const value = scrub.value.label.replace('{value}', String(Math.round((scrub.value.py - point.py) / scrub.value.pxPerUnit)))
      return `<g class="label${index}" opacity="0"><text x="0" y="${top + dateDrop}" text-anchor="middle" font-size="14" fill="${muted}">${dateAt(scrub.date, point.px)}</text><text x="0" y="${top + valueDrop}" text-anchor="middle" font-size="18" font-weight="500" fill="${ink}">${value}</text></g>`
    })
    .join('')
  const box = (extra: string) => `<rect x="${num(-width / half)}" y="${num(top)}" width="${num(width)}" height="${num(height)}" rx="3" ${extra}/>`
  return [
    `<g class="guide" opacity="0"><line x1="0" x2="0" y1="${num(scrub.guide.top)}" y2="${num(scrub.guide.bottom)}" stroke="${rule}" stroke-width="1.6" stroke-dasharray="6 6"/></g>`,
    `<g class="dot" opacity="0"><circle r="11" fill="${accent}" opacity=".22"/><circle r="6.5" fill="#fff" stroke="${accent}" stroke-width="3.4"/></g>`,
    `<g class="tip" opacity="0">${box('fill="#000" opacity=".08" transform="translate(2 3)"')}${box('fill="#fff" stroke="#d0d0d0"')}${labels}</g>`,
  ].join('')
}
