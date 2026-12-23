/**
 * Pick the theme the button of the top bar switches to.
 * @param current - the theme on the page now, anything but dark counts as light
 * @returns the other theme
 */
export function nextTheme(current: string | undefined) {
  return current === 'dark' ? 'light' : 'dark'
}

/** the width of the soft edge of the light, the circle grows that much past the screen so it leaves it */
const edgeWidth = 320
// half of something, for finding a middle
const half = 0.5

/**
 * Find where the light of the new theme starts and how far it has to spread to cover the whole screen.
 * @param click - the click on the theme button, `detail` is 0 when it comes from the keyboard and then holds no position
 * @param button - the box of the button, the light starts in its middle for a keyboard click
 * @param screen - the size of the screen
 * @returns the point it starts from and the radius to reach, in pixels
 */
export function themeSpread(click: { clientX: number; clientY: number; detail: number }, button: { height: number; left: number; top: number; width: number }, screen: { height: number; width: number }) {
  const left = click.detail === 0 ? button.left + button.width * half : click.clientX
  const top = click.detail === 0 ? button.top + button.height * half : click.clientY
  const farthest = Math.hypot(Math.max(left, screen.width - left), Math.max(top, screen.height - top))
  return { left, reach: Math.ceil(farthest) + edgeWidth, top }
}
