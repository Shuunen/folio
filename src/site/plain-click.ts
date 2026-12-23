/** a click, as far as the links of the page care */
export type ClickInfo = { altKey: boolean; button: number; ctrlKey: boolean; defaultPrevented: boolean; metaKey: boolean; shiftKey: boolean }

/**
 * Tell a plain click on a link from one that asks for something else, like a new tab.
 * @param click - the click event
 * @returns true when the page may handle the click itself
 */
export function isPlainClick(click: ClickInfo) {
  return !click.defaultPrevented && click.button === 0 && !click.altKey && !click.ctrlKey && !click.metaKey && !click.shiftKey
}
