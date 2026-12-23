import { nextTheme, themeSpread } from '../site/theme.ts'

// the new theme spreads over the whole page like a light from the click, with the transitions of the elements held still, else each one changes color at its own pace
const root = document.documentElement
const reducedMotion = globalThis.matchMedia('(prefers-reduced-motion: reduce)')
document.querySelector('[data-theme-toggle]')?.addEventListener('click', async event => {
  const next = nextTheme(root.dataset.theme)
  const swap = () => {
    root.dataset.theme = next
  }
  try {
    localStorage.setItem('theme', next)
  } catch {
    // the storage is blocked, the choice lasts until the page closes
  }
  if (!('startViewTransition' in document) || reducedMotion.matches) {
    swap()
    return
  }
  const { clientX, clientY, detail, currentTarget } = event as MouseEvent
  const spread = themeSpread({ clientX, clientY, detail }, (currentTarget as Element).getBoundingClientRect(), { height: globalThis.innerHeight, width: globalThis.innerWidth })
  root.style.setProperty('--spread-left', `${spread.left}px`)
  root.style.setProperty('--spread-top', `${spread.top}px`)
  root.style.setProperty('--spread-reach', `${spread.reach}px`)
  root.dataset.themeSwap = ''
  try {
    await document.startViewTransition(swap).finished
  } finally {
    delete root.dataset.themeSwap
  }
})
