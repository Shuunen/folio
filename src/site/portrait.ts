/** how far the portrait leans toward the pointer, in degrees, when the pointer is on an edge of it */
const maxDegrees = 12

/** the middle of the portrait, the pointer is measured from there */
const half = 0.5

/** how much of the remaining way the portrait covers at each frame, the lower the softer */
const ease = 0.12

/** under this distance the portrait is considered arrived and the animation stops */
const arrived = 0.001

/**
 * Tell where the pointer is on the portrait, from -0.5 on its left and top edges to 0.5 on its right and bottom ones.
 * @param pointer - where the pointer is on the page
 * @param pointer.clientX - the horizontal position
 * @param pointer.clientY - the vertical position
 * @param box - where the portrait is on the page
 * @param box.height - its height
 * @param box.left - its left edge
 * @param box.top - its top edge
 * @param box.width - its width
 * @returns the position on both axes
 */
export function portraitTarget(pointer: { clientX: number; clientY: number }, box: { height: number; left: number; top: number; width: number }) {
  return { across: (pointer.clientX - box.left) / box.width - half, down: (pointer.clientY - box.top) / box.height - half }
}

/**
 * Move a position a part of the way toward its target, called at each frame it makes the lean follow the pointer smoothly.
 * @param current - the position now
 * @param target - the position to reach
 * @returns the next position, the target itself when it is close enough
 */
export function easeTowards(current: number, target: number) {
  return Math.abs(target - current) < arrived ? target : current + (target - current) * ease
}

/**
 * Turn a position into the 3D lean of the portrait: it raises the side the pointer is near, as a tilted card would.
 * @param position - the position on both axes, from -0.5 to 0.5
 * @param position.across - the horizontal position
 * @param position.down - the vertical position
 * @returns the transform
 */
export function portraitTransform({ across, down }: { across: number; down: number }) {
  const degrees = maxDegrees / half
  return `rotateX(${-down * degrees}deg) rotateY(${across * degrees}deg)`
}
