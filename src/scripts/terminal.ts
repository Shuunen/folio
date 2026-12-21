import { terminalReply, terminalTakesKey, type TerminalData } from '../site/terminal.ts'

const outClass = 'whitespace-pre-wrap text-term-out'
const lineClass = 'flex gap-2.5'
const inputClass = 'min-w-0 flex-1 py-1.5 text-white caret-term-green caret-block outline-none placeholder:text-term-green placeholder:opacity-100 placeholder:animate-blink motion-reduce:placeholder:animate-none'
const promptHtml = '<span class="text-term-green">➜</span><span class="text-coral">~</span>'

// the terminal answers a few commands, it needs this script so it stays hidden without it
const terminalBox = document.querySelector<HTMLElement>('[data-terminal]')
if (terminalBox !== null) {
  const data = JSON.parse(terminalBox.dataset.terminal ?? '{}') as TerminalData
  const body = terminalBox.querySelector<HTMLElement>('[data-terminal-body]')
  terminalBox.hidden = false
  const print = (content: string) => {
    const out = document.createElement('div')
    out.className = outClass
    out.textContent = content
    body?.append(out)
  }
  const prompt = (focus: boolean) => {
    const line = document.createElement('div')
    line.className = lineClass
    const input = document.createElement('input')
    input.className = inputClass
    input.autocomplete = 'off'
    input.spellcheck = false
    input.placeholder = '█'
    input.setAttribute('aria-label', data.inputLabel)
    line.innerHTML = promptHtml
    line.append(input)
    body?.append(line)
    input.addEventListener('keydown', event => {
      // the Enter that confirms an IME composition is not a command
      if (event.key !== 'Enter' || event.isComposing) return
      const typed = document.createElement('span')
      typed.textContent = input.value
      const reply = terminalReply(data, input.value)
      input.replaceWith(typed)
      if (reply !== undefined) print(reply)
      prompt(true)
    })
    if (focus) input.focus({ preventScroll: true })
  }
  // every printable key typed on the page lands in the terminal
  document.addEventListener('keydown', event => {
    const target = event.target as HTMLElement
    const press = {
      alt: event.altKey,
      ctrl: event.ctrlKey,
      key: event.key,
      meta: event.metaKey,
      onControl: target.closest('input, textarea, select, button, a, summary, [contenteditable]') !== null,
      terminalShown: terminalBox.offsetParent !== null,
    }
    if (terminalTakesKey(press)) body?.querySelector('input')?.focus({ preventScroll: true })
  })
  terminalBox.addEventListener('click', () => body?.querySelector('input')?.focus())
  prompt(false)
}
