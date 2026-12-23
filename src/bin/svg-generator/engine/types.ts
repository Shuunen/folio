/** one keyframe of a track: when it happens in seconds, the css it sets, and the easing toward the next keyframe when it differs from the one of the track */
export type Frame = { at: number; ease?: string; style: string }

/** what the engine animates: a class of the svg, its keyframes and the css it needs on the class besides the animation */
export type CssTrack = { className: string; ease?: string; extra?: string; frames: Frame[] }

export type Point = { px: number; py: number }

export type Size = { height: number; width: number }

/** the part of the page cut away on each side, in page pixels */
export type Crop = { left: number; right: number }

/** where the camera looks: the page point at the middle of the scene and the scene pixels per page pixel */
export type View = { scale: number; px: number; py: number }

/** a change made to the markup of the real page, the element is found by a piece of its own markup */
export type Edit = { find: string; keep?: string; op: 'cut' } | { attrs: string; find: string; op: 'mark' } | { dx: number; find: string; op: 'shift' } | { dx: number; from: string; op: 'wrap'; to: string }

/** how the clicked element reacts to the pointer: a tint over its box, in page pixels, from a moment before the click */
type Hover = { fill: string; height: number; opacity: number; px: number; py: number; radius?: number; width: number; window?: [number, number] }

/** a click: when, where on the page, and what lights up under the pointer */
export type Click = { at: number; hover?: Hover } & Point

export type Ripple = { color: string; grow: number; opacity: number; radius: number }

/** a step of the cursor, or the place where the scrub of a chart goes */
type CursorStep = ({ at: number } & Point) | { scrub: true }

type Cursor = {
  /** the name of the part cut from the page that draws the pointer, when the pointer is part of the page */
  part?: string
  /** the windows, in seconds, where the pointer turns into the hand of a link, on top of the ones of the clicks that have a hover */
  hand?: [number, number][]
  /** the name of a pointer of the generator, arrow or hand, used when there is no part */
  pointer?: string
  scale: number
  steps: CursorStep[]
  /** the page point of the part that touches what the cursor points at, the origin of the pointers of the generator by default */
  tip?: Point
}

/** the cursor walks a curve of the page while a guide, a dot and a tooltip follow it */
export type Scrub = {
  count: number
  /** the beginning of the path attribute of the curve to follow */
  curve: string
  date: { locale: string; pxPerDay: number; start: string; px: number }
  end: number
  fadeIn: number
  fadeOut: number
  from: number
  guide: { bottom: number; top: number }
  hold: number
  lead: number
  /** how the pointer moves over the chart: at a steady height with a small drift, like a hand, while the guide, the dot and the tooltip follow the curve. Without it, the pointer sticks to the curve */
  pointer?: { drift: number; py: number }
  start: number
  style: { accent: string; ink: string; muted: string; rule: string }
  tip: { height: number; offset: number; width: number }
  to: number
  value: { label: string; pxPerUnit: number; py: number }
}

/** the pieces that make a page alive, each one is a class of the page or of the overlays */
export type DemoTrack =
  | { className: string; kind: 'show'; fade: number; windows: [number, number][] }
  | { axis: 'x' | 'y'; className: string; ease?: string; frames: [number, number][]; kind: 'scale'; origin: string }
  | { className: string; kind: 'draw'; redraws: [number, number][] }
  | { className: string; frames: [number, string][]; kind: 'paint'; property?: 'fill' | 'stroke' }
  | { className: string; ease?: string; frames: { at: number; ease?: string; opacity?: number; px: number; py: number }[]; kind: 'move' }
  | { className: string; frames: [number, number][]; kind: 'rotate' }

/** everything needed to make one animated svg again */
export type Demo = {
  background: string
  /** the camera, one view name per moment, overview being the whole scene */
  camera: { at: number; view: string }[]
  clicks: Click[]
  /** the margins cut away from the page, none by default */
  crop?: Crop
  /** the pointer, a demo of something that is not clicked has none */
  cursor?: Cursor
  /** the length of the loop in seconds */
  duration: number
  /** the changes made to the page, none by default */
  edits?: Edit[]
  label: string
  output: string
  /** the size of the picture, needed when the source is a screenshot and not a svg */
  page?: Size
  /** svg markup drawn over the page, in page coordinates */
  overlays: string[]
  ripple: Ripple
  /** the size of the picture, 800 by 600 by default */
  scene?: Size
  scrub?: Scrub
  /** the real static svg of the project, relative to the root of the repository */
  source: string
  title: string
  /** the tracks that jump back on purpose when the loop restarts, so they are not warned about */
  cuts?: string[]
  tracks: DemoTrack[]
  views: Record<string, View>
}
