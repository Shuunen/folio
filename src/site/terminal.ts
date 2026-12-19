/** what the terminal of the contact area shows and says */
export type TerminalData = { inputLabel: string; replies: Record<string, string>; unknown: string }

/**
 * Answer what was typed in the terminal.
 * @param data - the replies of the terminal
 * @param input - what the visitor typed
 * @returns the reply, or undefined when nothing was typed
 */
export function terminalReply(data: TerminalData, input: string) {
  const command = input.trim().toLowerCase()
  if (command === '') return undefined
  return Object.hasOwn(data.replies, command) ? (data.replies[command] ?? '') : data.unknown.replace('{command}', () => command)
}

/** a key press, as far as the terminal cares */
export type KeyPress = { alt: boolean; ctrl: boolean; key: string; meta: boolean; onControl: boolean; terminalShown: boolean }

/**
 * Decide whether a key typed on the page lands in the terminal: a printable key, never Space which scrolls and activates controls, unless the visitor is typing somewhere else or on a control.
 * @param press - the key press
 * @returns true when the terminal takes the key
 */
export function terminalTakesKey(press: KeyPress) {
  return !press.onControl && press.key.length === 1 && press.key !== ' ' && !press.ctrl && !press.meta && !press.alt && press.terminalShown
}
