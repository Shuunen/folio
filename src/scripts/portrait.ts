import { easeTowards, portraitTarget, portraitTransform } from '../site/portrait.ts'

// the portrait leans toward the pointer like a tilted card, the pointer is measured on the still frame so the lean never moves what it measures
const frame = document.querySelector<HTMLElement>('[data-portrait]')
const card = frame?.querySelector<HTMLElement>('[data-tilt]')
const current = { across: 0, down: 0 }
const target = { across: 0, down: 0 }
const state = { running: false }

/** move the lean a step toward the pointer and go on until it has arrived */
function step() {
  current.across = easeTowards(current.across, target.across)
  current.down = easeTowards(current.down, target.down)
  if (card) card.style.transform = portraitTransform(current)
  state.running = current.across !== target.across || current.down !== target.down
  if (state.running) globalThis.requestAnimationFrame(step)
}

/** start the animation if it is not running */
function follow() {
  if (!state.running) globalThis.requestAnimationFrame(step)
  state.running = true
}

if (!globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  frame?.addEventListener('pointermove', event => {
    Object.assign(target, portraitTarget(event, frame.getBoundingClientRect()))
    follow()
  })
  frame?.addEventListener('pointerleave', () => {
    Object.assign(target, { across: 0, down: 0 })
    follow()
  })
}
