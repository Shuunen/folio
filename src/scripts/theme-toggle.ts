import { nextTheme } from '../site/theme.ts'

const root = document.documentElement
document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
  const next = nextTheme(root.dataset.theme)
  root.dataset.theme = next
  try {
    localStorage.setItem('theme', next)
  } catch {
    // the storage is blocked, the choice lasts until the page closes
  }
})
