import { countProgress, countText } from '../site/count-up.ts'

// the key figures count up when they come into view
const countUp = new globalThis.IntersectionObserver(
  entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      const element = entry.target as HTMLElement
      countUp.unobserve(element)
      const target = Number(element.dataset.count)
      const suffix = element.dataset.suffix ?? ''
      const start = performance.now()
      const step = (now: number) => {
        const progress = countProgress(now, start)
        element.textContent = countText(target, progress, suffix)
        if (progress < 1) globalThis.requestAnimationFrame(step)
      }
      globalThis.requestAnimationFrame(step)
    }
  },
  { threshold: 0.4 },
)
if (!globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches)
  for (const element of document.querySelectorAll<HTMLElement>('[data-count]')) {
    element.textContent = '0'
    countUp.observe(element)
  }
