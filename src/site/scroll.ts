/** the number of digits of the odometer */
const yearLength = 4

/** where an item starts and ends along the scrolling axis, in pixels from the start of the viewport */
export type Span = { end: number; start: number }

/**
 * Find the item the visitor is looking at, the first one that has not fully passed the pivot.
 * @param spans - the position of every visible item along the scrolling axis
 * @param pivot - the position beyond which an item is considered current
 * @returns the index of the current item, the last one when all have passed, 0 when there is none
 */
export function pickCurrent(spans: readonly Span[], pivot: number) {
  const found = spans.findIndex(span => span.end > pivot)
  if (found !== -1) return found
  return Math.max(0, spans.length - 1)
}

/**
 * Split a year into the digit of each odometer column.
 * @param year - the year to show
 * @returns the four digits, from the thousands to the units
 */
export function yearDigits(year: number) {
  return String(year).padStart(yearLength, '0').slice(-yearLength).split('').map(Number)
}

/**
 * Tell how far the visitor has scrolled.
 * @param position - the current scroll position
 * @param maximum - the biggest possible scroll position
 * @returns a ratio between 0 and 1, 0 when nothing can scroll
 */
export function scrollRatio(position: number, maximum: number) {
  if (maximum <= 0) return 0
  return Math.min(1, Math.max(0, position / maximum))
}
