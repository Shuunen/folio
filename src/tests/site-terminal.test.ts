import { describe, expect, it } from 'vitest'
import { terminalReply, terminalTakesKey, type KeyPress } from '../site/terminal.ts'

const data = { inputLabel: 'command', replies: { help: 'try: whoami' }, unknown: 'unknown command: {command}' }

describe('terminalReply', () => {
  it.each([
    ['help', 'try: whoami'],
    ['  HELP  ', 'try: whoami'],
    ['sudo', 'unknown command: sudo'],
    ['toString', 'unknown command: tostring'],
    ["$&'", "unknown command: $&'"],
    ['', undefined],
    ['   ', undefined],
  ])('answers %j with %j', (input, expected) => {
    expect(terminalReply(data, input)).toBe(expected)
  })

  it('answers an empty string when a known command has no text', () => {
    expect(terminalReply({ ...data, replies: { help: undefined as unknown as string } }, 'help')).toBe('')
  })
})

const press: KeyPress = { alt: false, ctrl: false, key: 'a', meta: false, onControl: false, terminalShown: true }

describe('terminalTakesKey', () => {
  it('takes a printable key typed on the page', () => {
    expect(terminalTakesKey(press)).toBe(true)
  })

  it.each([
    ['Space, which scrolls and activates controls', { key: ' ' }],
    ['Enter, which is not printable', { key: 'Enter' }],
    ['a key typed on a control', { onControl: true }],
    ['a key with Control', { ctrl: true }],
    ['a key with Meta', { meta: true }],
    ['a key with Alt', { alt: true }],
    ['a key when the terminal is hidden', { terminalShown: false }],
  ])('leaves %s alone', (_name, change) => {
    expect(terminalTakesKey({ ...press, ...change })).toBe(false)
  })
})
