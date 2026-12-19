/** how long the key figures take to count up, in milliseconds */
export const countDuration = 1400

/** the power of the ease-out curve, the count slows down as it nears its target */
const easePower = 3

/**
 * Tell how far a count has come.
 * @param now - the current time, in milliseconds
 * @param start - when the count started, in milliseconds
 * @returns the progress, from 0 to 1
 */
export function countProgress(now: number, start: number) {
  return Math.min(1, (now - start) / countDuration)
}

/**
 * Write the figure at a point of its count, the suffix only shows once the count is over.
 * @param target - the figure to reach
 * @param progress - how far the count has come, from 0 to 1
 * @param suffix - what follows the figure when it is reached
 * @returns the text to show
 */
export function countText(target: number, progress: number, suffix: string) {
  return `${Math.round(target * (1 - (1 - progress) ** easePower))}${progress < 1 ? '' : suffix}`
}
