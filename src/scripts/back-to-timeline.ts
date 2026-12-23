import { isPlainClick } from '../site/plain-click.ts'
import { backFromTimeline, type TimelineBack } from '../site/timeline-back.ts'

// a page of a job or of a side project opened from the timeline leads back to it, with the filter it had, and the click is a real back so the scroll position comes back too
const link = document.querySelector<HTMLAnchorElement>('[data-back-timeline]')
const raw = link?.dataset.backTimeline
const target = raw === undefined ? undefined : backFromTimeline({ back: JSON.parse(raw) as TimelineBack, origin: globalThis.location.origin, referrer: document.referrer })
if (link !== null && target !== undefined) {
  link.href = target.href
  link.textContent = target.label
  // an anchor of the page adds its own history entry, a back would then only drop the hash
  let moved = false
  const leave = () => {
    moved = true
  }
  globalThis.addEventListener('hashchange', leave)
  globalThis.addEventListener('popstate', leave)
  link.addEventListener('click', event => {
    if (!isPlainClick(event) || moved || globalThis.history.length <= 1) return
    event.preventDefault()
    globalThis.history.back()
  })
}
