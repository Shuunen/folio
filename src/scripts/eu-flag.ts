import { clothPath, starPosition } from '../site/flag.ts'

const still = globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches

// the flag is redrawn at every frame as a real vector shape, its cloth ripples like in the wind and the stars ride the wave
for (const flag of document.querySelectorAll('[data-flag]')) {
  const cloth = flag.querySelector('[data-cloth]')
  const stars = [...flag.querySelectorAll('[data-stars] circle')]
  const draw = (time: number) => {
    cloth?.setAttribute('d', clothPath(time))
    for (const [index, star] of stars.entries()) {
      const { cx, cy } = starPosition(index, time)
      star.setAttribute('cx', String(cx))
      star.setAttribute('cy', String(cy))
    }
  }
  let running = false
  let scheduled = false
  const frame = (time: number) => {
    scheduled = false
    draw(time)
    if (running && !scheduled) {
      scheduled = true
      globalThis.requestAnimationFrame(frame)
    }
  }
  if (still) draw(0)
  else
    // the cloth only waves while the flag is on screen
    new globalThis.IntersectionObserver(entries => {
      const visible = entries.some(entry => entry.isIntersecting)
      running = visible
      if (visible && !scheduled) {
        scheduled = true
        globalThis.requestAnimationFrame(frame)
      }
    }).observe(flag)
}
