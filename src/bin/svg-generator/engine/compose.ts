import { pageFit, viewOverflow, viewStyle, type Fit } from './camera.ts'
import { loopBreaks, num, tracksCss, translateTo } from './css.ts'
import { samplePath } from './curve.ts'
import { applyEdits, fillHoles, readPage } from './page.ts'
import { pointers } from './pointers.ts'
import { scrubParts } from './scrub.ts'
import { hoverParts, mergeWindows, rippleTracks, showFrames, toCssTrack } from './tracks.ts'
import type { CssTrack, Demo, Frame, Size } from './types.ts'

/** the easing of the tracks that have none of their own, a calm start and a soft landing */
const defaultEase = 'cubic-bezier(.45,0,.25,1)'

const overview = 'overview'

const defaultScene: Size = { height: 600, width: 800 }
const noCrop = { left: 0, right: 0 }
const origin = { px: 0, py: 0 }

/** how long the pointer takes to turn into the hand and back, short enough to look instant */
const handFade = 0.04
/** two windows of the hand closer than this are one, the fade out and back in would flicker */
const handGap = 0.08

/**
 * Get the windows of the loop that are not in the given ones.
 * @param windows - the windows, a start and an end in seconds, in order
 * @param duration - the length of the loop in seconds
 * @returns the windows in between
 */
function restOf(windows: [number, number][], duration: number) {
  const starts = [0, ...windows.map(([, to]) => to)]
  const ends = [...windows.map(([from]) => from), duration]
  return starts.flatMap((start, index): [number, number][] => (ends[index] > start ? [[start, ends[index]]] : []))
}

/**
 * Write a text safe to put in an attribute or in a title.
 * @param text - the text
 * @returns the text, escaped
 */
function escapeXml(text: string) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
}

/**
 * Read the whole path attribute of the curve a scrub follows.
 * @param markup - the markup of the page
 * @param start - the beginning of the attribute
 * @returns the path
 */
function curveOf(markup: string, start: string) {
  const at = markup.indexOf(`d="${start}`)
  if (at === -1) throw new Error(`svg: the curve ${start} is not in the page`)
  const from = at + 'd="'.length
  return markup.slice(from, markup.indexOf('"', from))
}

/**
 * Make the track of the camera.
 * @param demo - the description
 * @param fit - how the page sits in the scene
 * @returns the track
 */
function cameraTrack(demo: Demo, fit: Fit): CssTrack {
  const scene = demo.scene ?? defaultScene
  const frames = demo.camera.map(({ at, view }): Frame => {
    const target = view === overview ? undefined : demo.views[view]
    if (view !== overview && target === undefined) throw new Error(`svg: the camera looks at ${view}, which is not one of the views`)
    return { at, style: viewStyle(target, fit, scene) }
  })
  return { className: 'camera', extra: 'transform-origin:0 0', frames }
}

/**
 * Tell which views look past the cropped page, which tracks leave the loop open, and which ones animate nothing.
 * @param built - the description, its tracks of css, the size of the page and the animated svg
 * @returns the warnings
 */
function warningsOf(built: { demo: Demo; size: Size; svg: string; tracks: CssTrack[] }) {
  const { demo, size, svg, tracks } = built
  const overflows = Object.entries(demo.views).flatMap(([name, view]) => {
    const sides = viewOverflow({ crop: demo.crop ?? noCrop, page: size, scene: demo.scene ?? defaultScene, view })
    return sides.length === 0 ? [] : [`the view ${name} looks past the ${sides.join(' and ')} of the page`]
  })
  const classes = new Set([...svg.matchAll(/class="(?<names>[^"]*)"/g)].flatMap(match => (match.groups as { names: string }).names.split(' ')))
  const orphans = demo.tracks.filter(track => !classes.has(track.className)).map(track => `the track ${track.className} animates nothing, no element has this class`)
  const seams = loopBreaks(tracks, demo.duration).filter(name => !demo.cuts?.includes(name))
  return [...seams.map(name => `the track ${name} does not end where it started, the loop has a seam`), ...orphans, ...overflows]
}

/**
 * Make the pointer of a demo: its track and its markup, nothing when the demo has no pointer.
 * @param demo - the description
 * @param made - the elements cut out of the page by the edits, the frames the pointer follows along the curve of a scrub, and the windows where a hover turns it into a hand
 * @returns the tracks and the markup
 */
function cursorParts(demo: Demo, made: { hoverHand: [number, number][]; parts: Record<string, string>; scrubFrames: Frame[] }) {
  const { hoverHand, parts, scrubFrames } = made
  const { cursor } = demo
  if (cursor === undefined) return { markup: '', tracks: [] }
  const steps = cursor.steps.flatMap((step): Frame[] => ('scrub' in step ? scrubFrames : [{ at: step.at, style: translateTo(step) }]))
  const shape = pointers.get(cursor.pointer ?? '') ?? parts[cursor.part ?? '']
  if (shape === undefined) throw new Error(`svg: the cursor asks for the part ${cursor.part}, which no edit keeps`)
  const windows = mergeWindows([...(cursor.hand ?? []), ...hoverHand], handGap)
  const hand = windows.length === 0 ? undefined : pointers.get('hand')
  const tip = cursor.tip ?? origin
  const pose = `transform="scale(${num(cursor.scale)}) translate(${num(-tip.px)} ${num(-tip.py)})"`
  const drawn = hand === undefined ? shape : `<g class="cursorBase">${shape}</g><g class="cursorHand" opacity="0">${hand}</g>`
  const markup = `<g class="cursor" style="${steps[0].style}"><g ${pose}>${drawn}</g></g>`
  const swap =
    windows.length === 0
      ? []
      : [
          { className: 'cursorHand', ease: 'linear', frames: showFrames(windows, handFade, demo.duration) },
          { className: 'cursorBase', ease: 'linear', frames: showFrames(restOf(windows, demo.duration), handFade, demo.duration) },
        ]
  return { markup, tracks: [{ className: 'cursor', frames: steps }, ...swap] }
}

/**
 * Make one animated svg from its description and from the real static svg of the project.
 * @param demo - the description
 * @param source - the content of the static svg
 * @returns the animated svg, and what looks wrong in it
 */
export function buildDemo(demo: Demo, source: string) {
  const page = readPage(source)
  const { markup, parts } = applyEdits(page.inner, demo.edits ?? [])
  const scene = demo.scene ?? defaultScene
  const fit = pageFit(scene, page.size, demo.crop ?? noCrop)
  const scrub = demo.scrub === undefined ? undefined : scrubParts(demo.scrub, samplePath(curveOf(markup, demo.scrub.curve)), demo.duration)
  const ripples = rippleTracks(demo.clicks, demo.ripple)
  const hovers = hoverParts(demo.clicks, demo.duration)
  const cursor = cursorParts(demo, { hoverHand: hovers.hand, parts, scrubFrames: scrub?.cursorFrames ?? [] })
  const tracks = [cameraTrack(demo, fit), ...cursor.tracks, ...(scrub?.tracks ?? []), ...ripples.tracks, ...hovers.tracks, ...demo.tracks.map(track => toCssTrack(track, demo.duration))]
  const overlays = demo.overlays.map(overlay => fillHoles(overlay, { ...parts, clicks: hovers.rects + ripples.circles, scrub: scrub?.markup ?? '' })).join('\n')
  const { height, width } = scene
  const css = tracksCss(tracks, demo.duration, defaultEase)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${escapeXml(demo.label)}">
<title>${escapeXml(demo.title)}</title>
<style>
${css}@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<rect width="${width}" height="${height}" fill="${demo.background}"/>
<clipPath id="window"><rect width="${width}" height="${height}"/></clipPath><g clip-path="url(#window)"><g class="camera"><g transform="translate(${num(fit.offsetX)} ${num(fit.offsetY)}) scale(${num(fit.scale)})"><g font-family="${page.fontFamily}">
${markup}
${overlays}
${cursor.markup}
</g></g></g></g>
</svg>
`
  return { svg, warnings: warningsOf({ demo, size: page.size, svg, tracks }) }
}
