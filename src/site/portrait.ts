/** how far the arch and the photo follow the pointer, in pixels, and how much the arch turns, in degrees, the arch goes the other way */
const archShift = { degrees: 2, left: -18, top: -12 }
const photoShift = { left: 14, top: 8 }

/** the middle of the portrait, the pointer is measured from there */
const half = 0.5

/**
 * Tell how the arch and the photo move when the pointer is over the portrait.
 * @param pointer - where the pointer is on the page
 * @param pointer.clientX - the horizontal position
 * @param pointer.clientY - the vertical position
 * @param box - where the portrait is on the page
 * @param box.height - its height
 * @param box.left - its left edge
 * @param box.top - its top edge
 * @param box.width - its width
 * @returns the transforms of the arch and of the photo
 */
export function portraitTransforms(pointer: { clientX: number; clientY: number }, box: { height: number; left: number; top: number; width: number }) {
  const offsetX = (pointer.clientX - box.left) / box.width - half
  const offsetY = (pointer.clientY - box.top) / box.height - half
  return {
    arch: `translate(${offsetX * archShift.left}px, ${offsetY * archShift.top}px) rotate(${offsetX * archShift.degrees}deg)`,
    photo: `translate(${offsetX * photoShift.left}px, ${offsetY * photoShift.top}px)`,
  }
}
