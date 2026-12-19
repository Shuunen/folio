/**
 * Pick the theme the button of the top bar switches to.
 * @param current - the theme on the page now, anything but dark counts as light
 * @returns the other theme
 */
export function nextTheme(current: string | undefined) {
  return current === 'dark' ? 'light' : 'dark'
}
