import type { Point } from './types.ts'

/** how many numbers a point, a quadratic curve and a cubic curve take */
const pair = 2
const quadratic = 4
const cubic = 6

/** how many numbers each path command takes */
const argCounts = new Map([
  ['C', cubic],
  ['H', 1],
  ['L', pair],
  ['M', pair],
  ['Q', quadratic],
  ['S', quadratic],
  ['V', 1],
  ['Z', 0],
])

/** where the third point sits in the arguments of a command */
const thirdPoint = quadratic

/** how many points a curved segment is cut in */
const stepsPerCurve = 24

const numberPattern = /-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi
const commandPattern = /(?<letter>[a-z])(?<rest>[^a-z]*)/gi
const tenth = 10

type State = { control?: Point; current: Point; start: Point }

type Command = { args: number[]; letter: string }

/**
 * Read a point in the arguments of a command.
 * @param args - the arguments
 * @param index - the index of the abscissa
 * @returns the point
 */
function pointIn(args: number[], index: number): Point {
  return { px: args[index], py: args[index + 1] }
}

/**
 * Turn the arguments of a relative command into absolute ones.
 * @param letter - the command letter, upper case
 * @param args - the arguments of the command
 * @param origin - the point the command starts from
 * @returns the absolute arguments
 */
function toAbsolute(letter: string, args: number[], origin: Point) {
  if (letter === 'H') return args.map(value => value + origin.px)
  if (letter === 'V') return args.map(value => value + origin.py)
  return args.map((value, index) => value + (index % pair === 0 ? origin.px : origin.py))
}

/**
 * Get a point of a bezier curve.
 * @param points - its control points, two for a line, three for a quadratic curve, four for a cubic one
 * @param time - how far along the curve, from 0 to 1
 * @returns the point
 */
function bezierAt(points: Point[], time: number): Point {
  if (points.length === 1) return points[0]
  const reduced = points.slice(1).map((point, index) => {
    const before = points[index]
    return { px: before.px + (point.px - before.px) * time, py: before.py + (point.py - before.py) * time }
  })
  return bezierAt(reduced, time)
}

/**
 * Cut a curve in a few points, the first one left out since the path is already there.
 * @param controls - the control points of the curve, starting with the point it leaves from
 * @returns the points along the curve
 */
function along(controls: Point[]) {
  return Array.from({ length: stepsPerCurve }, (_unused, index) => bezierAt(controls, (index + 1) / stepsPerCurve))
}

/**
 * Mirror the last control point of the previous curve around the current point, the first control point of a smooth curve.
 * @param state - where the path stands
 * @returns the mirrored point, the current point when the path has no previous curve
 */
function reflected(state: State): Point {
  const { control = state.current, current } = state
  return { px: pair * current.px - control.px, py: pair * current.py - control.py }
}

/**
 * Walk one curve command of the path.
 * @param letter - the command letter, upper case, C S or Q
 * @param args - the absolute arguments of the command
 * @param state - where the path stands
 * @returns the points the command adds, and the new state
 */
function walkCurve(letter: string, args: number[], state: State) {
  const { current, start } = state
  if (letter === 'Q') return { points: along([current, pointIn(args, 0), pointIn(args, pair)]), state: { current: pointIn(args, pair), start } }
  const smooth = letter === 'S'
  const first = smooth ? reflected(state) : pointIn(args, 0)
  const second = pointIn(args, smooth ? 0 : pair)
  const end = pointIn(args, smooth ? pair : thirdPoint)
  return { points: along([current, first, second, end]), state: { control: second, current: end, start } }
}

/**
 * Walk one command of the path.
 * @param letter - the command letter, upper case
 * @param args - the absolute arguments of the command
 * @param state - where the path stands
 * @returns the points the command adds, and the new state
 */
function walk(letter: string, args: number[], state: State) {
  const { current, start } = state
  const stay = (point: Point) => ({ points: [point], state: { current: point, start } })
  if (letter === 'M') return { points: [pointIn(args, 0)], state: { current: pointIn(args, 0), start: pointIn(args, 0) } }
  if (letter === 'L') return stay(pointIn(args, 0))
  if (letter === 'H') return stay({ px: args[0], py: current.py })
  if (letter === 'V') return stay({ px: current.px, py: args[0] })
  if (letter === 'Z') return stay(start)
  return walkCurve(letter, args, state)
}

/**
 * Read the commands of a path, a command with several sets of arguments becomes several commands.
 * @param path - the d attribute of a path
 * @returns the commands, their letter as written and their arguments
 */
function commandsOf(path: string) {
  return [...path.matchAll(commandPattern)].flatMap(match => {
    const { letter, rest } = match.groups as { letter: string; rest: string }
    const upper = letter.toUpperCase()
    const count = argCounts.get(upper)
    if (count === undefined) throw new Error(`svg path: the command ${letter} is not supported`)
    const numbers = (rest.match(numberPattern) ?? []).map(Number)
    if (count === 0) return [{ args: [], letter }]
    // after the first set, a move goes on as a line
    const follower = letter === 'M' ? 'L' : 'l'
    return Array.from({ length: Math.ceil(numbers.length / count) }, (_unused, index): Command => ({ args: numbers.slice(index * count, (index + 1) * count), letter: index > 0 && upper === 'M' ? follower : letter }))
  })
}

/**
 * Follow a path and list the points along it.
 * @param path - the d attribute of a path, with the commands M L H V C S Q Z in either case
 * @returns the points, the curved segments cut in short straight ones
 */
export function samplePath(path: string) {
  const origin = { px: 0, py: 0 }
  let state: State = { current: origin, start: origin }
  const points: Point[] = []
  for (const { args, letter } of commandsOf(path)) {
    const upper = letter.toUpperCase()
    const step = walk(upper, letter === upper ? args : toAbsolute(upper, args, state.current), state)
    points.push(...step.points)
    ;({ state } = step)
  }
  return points
}

/** the range of abscissas a curve is picked in, and how many points are picked */
export type Pick = { count: number; from: number; to: number }

/**
 * Pick evenly spaced points of a curve, from left to right: for each wanted abscissa, the sampled point that is the closest to it.
 * @param points - the points of the curve
 * @param pick - the range of abscissas and the number of points
 * @returns the picked points, rounded to a tenth
 */
export function pickByX(points: Point[], pick: Pick) {
  return Array.from({ length: pick.count }, (_unused, index) => {
    const wanted = pick.from + ((pick.to - pick.from) * index) / (pick.count - 1)
    const [closest] = points.toSorted((first, second) => Math.abs(first.px - wanted) - Math.abs(second.px - wanted))
    return { px: Math.round(closest.px * tenth) / tenth, py: Math.round(closest.py * tenth) / tenth }
  })
}
