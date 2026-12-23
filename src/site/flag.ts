/** where the cloth of the flag starts, on the pole, and how big it is, in the units of the drawing */
const cloth = { height: 16, left: 3, top: 2.5, width: 24 }

/** the circle of stars: how many, how far from the middle of the cloth, and where that middle is */
const ring = { centerX: 15, centerY: 10.5, count: 12, radius: 5 }

/** how many stars the flag has */
export const starCount = ring.count

/** how many segments the edge of the cloth is cut into to look smooth */
const steps = 24

/** how high the free end of the cloth rises, how tight the ripples are, and how fast they run */
const wave = { amplitude: 1.5, ripple: 0.5, speed: 0.004 }

/** degrees in a full turn and in a half one, to convert the angle between two stars to radians */
const fullTurn = 360
const halfTurn = 180

/** the angle between two stars of the ring, in radians */
const starAngle = (Math.PI * (fullTurn / ring.count)) / halfTurn

/**
 * Tell how far the cloth is lifted at a distance along the flag, nothing at the pole and more at the free end.
 * @param along - the distance from the pole
 * @param time - the time of the frame, in milliseconds
 * @returns the vertical shift in drawing units
 */
export function lift(along: number, time: number) {
  return wave.amplitude * (along / cloth.width) * Math.sin(along * wave.ripple - time * wave.speed)
}

/**
 * Draw the outline of the rippling cloth.
 * @param time - the time of the frame, in milliseconds
 * @returns the path of the cloth, a closed shape
 */
export function clothPath(time: number) {
  const top: string[] = []
  const bottom: string[] = []
  for (let step = 0; step <= steps; step += 1) {
    const along = (cloth.width * step) / steps
    const shift = lift(along, time)
    top.push(`${cloth.left + along} ${cloth.top + shift}`)
    bottom.unshift(`${cloth.left + along} ${cloth.top + cloth.height + shift}`)
  }
  return `M${top.join('L')}L${bottom.join('L')}Z`
}

/**
 * Place a star of the ring on the rippling cloth, it rides the wave.
 * @param index - the rank of the star in the ring
 * @param time - the time of the frame, in milliseconds
 * @returns the center of the star
 */
export function starPosition(index: number, time: number) {
  const angle = index * starAngle
  const along = ring.centerX - cloth.left + Math.sin(angle) * ring.radius
  return { cx: cloth.left + along, cy: ring.centerY - Math.cos(angle) * ring.radius + lift(along, time) }
}
