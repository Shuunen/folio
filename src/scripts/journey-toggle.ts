import { journeySearch, parseJourneyMode, parseJourneyView, type JourneyMode, type JourneyView } from '../site/journey.ts'
import { isPlainClick } from '../site/plain-click.ts'

// the address of the page tells what it shows, ?show=work for the jobs, ?show=perso for the side projects and ?show=education for the studies, and ?view=detail for the cards instead of the two columns, the link of the top bar that matches it is underlined, a click on the floating control or on a link of the navigation that leads to this same page changes it without leaving the page, the rows fold away and unfold with a transition
const root = document.querySelector<HTMLElement>('[data-journey]')
const toggle = document.querySelector<HTMLElement>('[data-journey-toggle]')
const quote = document.querySelector<HTMLElement>('[data-journey-quote]')
const title = document.querySelector<HTMLElement>('[data-journey-title]')
const viewButton = document.querySelector<HTMLButtonElement>('[data-journey-view]')
const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-journey-mode]')]
const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('a[data-nav-mode]')]
const switches = [...document.querySelectorAll<HTMLAnchorElement>('a[hreflang]')]

const params = new globalThis.URLSearchParams(globalThis.location.search)
type State = { mode: JourneyMode; view: JourneyView }

/**
 * Read the mode and the view the page shows right now from its root, which `apply` keeps up to date.
 * @returns the mode and the view
 */
function current(): State {
  return { mode: parseJourneyMode(root?.dataset.mode), view: parseJourneyView(root?.dataset.view) }
}

/**
 * Show a mode and a view on the page, press the matching buttons and carry them over to the link of the other language.
 * @param next - the mode and the view to show
 */
function apply(next: State) {
  const { mode, view } = next
  if (root !== null) {
    root.dataset.mode = mode
    root.dataset.view = view
  }
  if (toggle !== null) toggle.dataset.mode = mode
  if (quote !== null) quote.dataset.mode = mode
  if (title !== null) title.dataset.mode = mode
  for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.journeyMode === mode))
  viewButton?.setAttribute('aria-pressed', String(view === 'detail'))
  for (const link of switches) link.search = journeySearch(mode, view)
  // the link of the top bar that leads to what the page shows gets underlined
  for (const link of navLinks)
    if (link.dataset.navMode === mode) link.setAttribute('aria-current', 'page')
    else link.removeAttribute('aria-current')
}

/**
 * Show a mode and a view and write them in the address bar without reloading the page.
 * @param next - the mode and the view to show
 */
function show(next: State) {
  apply(next)
  globalThis.history.replaceState(undefined, '', `${globalThis.location.pathname}${journeySearch(next.mode, next.view)}`)
}

for (const state of [{ mode: parseJourneyMode(params.get('show')), view: parseJourneyView(params.get('view')) }]) apply(state)

/**
 * Measure what the top of the screen hides behind the bars that stay in place: the header and, on a narrow screen, the bar of the filters.
 * @returns the height in pixels
 */
function hiddenTop() {
  const header = document.querySelector<HTMLElement>('header')
  const bar = document.querySelector<HTMLElement>('.journey-bar')
  const sticky = bar !== null && globalThis.getComputedStyle(bar).position === 'sticky'
  return (header?.offsetHeight ?? 0) + (sticky ? bar.offsetHeight : 0)
}

/**
 * Give the part of a row that the reader looks at in the view the page shows: the card in the detailed view, the row itself in the compact one, the year over a card does not count.
 * @param row - the row of the timeline
 * @returns the part of the row
 */
function focus(row: HTMLElement) {
  return (current().view === 'detail' ? row.querySelector<HTMLElement>('.journey-detail > div') : undefined) ?? row
}

/**
 * Measure where the top of a part of a row will stand once the content that rises has settled: a view that just showed up still sits a little low, the rise has not played yet.
 * @param element - the part of the row
 * @returns the distance between the top of the screen and the top of the part, in pixels
 */
function settledTop(element: HTMLElement) {
  const risen = element.closest<HTMLElement>('.journey-detail, .journey-compact')
  const [, shift = '0'] = (risen === null ? 'none' : globalThis.getComputedStyle(risen).translate).split(' ')
  return element.getBoundingClientRect().top - (Number(shift.replace('px', '')) || 0)
}

// half of something, for finding a middle
const half = 0.5

/**
 * Measure where the middle of the screen is, between the bars that stay in place and the bottom of the screen.
 * @returns the distance between the top of the screen and that middle, in pixels
 */
function middle() {
  return (hiddenTop() + globalThis.innerHeight) * half
}

/**
 * Measure where the middle of a part of a row stands, as if the content that rises had settled.
 * @param element - the part of the row
 * @returns the distance between the top of the screen and its middle, in pixels
 */
function centerOf(element: HTMLElement) {
  return settledTop(element) + element.getBoundingClientRect().height * half
}

/**
 * Measure how far a row is from the middle of the screen.
 * @param row - the row of the timeline
 * @returns the distance in pixels
 */
function distance(row: HTMLElement) {
  return Math.abs(centerOf(focus(row)) - middle())
}

/**
 * List the rows of the timeline that show, a city band does not count.
 * @returns the rows, from the top of the timeline
 */
function shownRows() {
  return [...document.querySelectorAll<HTMLElement>('[data-journey] .journey-row:not([data-kind="city"])')].filter(row => row.getBoundingClientRect().height > 0)
}

/**
 * Find the row of the timeline the reader is on, the one whose part that matters is the closest to the middle of the screen.
 * @returns the row, none when no row shows
 */
function anchor() {
  return shownRows()
    .toSorted((first, second) => distance(first) - distance(second))
    .at(0)
}

/**
 * Find the first row of the timeline the reader sees under the bars that stay in place.
 * @returns the row, none when no row shows
 */
function firstSeen() {
  return shownRows().find(row => row.getBoundingClientRect().bottom > hiddenTop())
}

// on a wide screen the timeline fills the screen, the reader starts from its top, on a narrow one a single row is at hand, the reader is on the middle one
const wideScreen = globalThis.matchMedia('(min-width: 60rem)')

viewButton?.addEventListener('click', () => {
  // the two views are not the same height, so the row the reader was on stays where it was on a wide screen, the first one seen, and is put back in the middle of the screen on a narrow one, by its card in the detailed view
  const wide = wideScreen.matches
  const kept = wide ? firstSeen() : anchor()
  const before = kept === undefined ? 0 : focus(kept).getBoundingClientRect().top
  // from now on the content that shows up rises, the page does not play it when it merely opens on a view
  if (root !== null) root.dataset.swap = ''
  show({ ...current(), view: current().view === 'detail' ? 'compact' : 'detail' })
  if (kept !== undefined) globalThis.scrollBy({ behavior: 'instant', top: wide ? settledTop(focus(kept)) - before : centerOf(focus(kept)) - middle() })
})

/**
 * Show only what a filter asks for, and bring a reader who is further down back to the start of the timeline, the rows that change sit there.
 * @param mode - the filter to show
 */
function filter(mode: JourneyMode) {
  show({ ...current(), mode })
  const past = root === null ? 0 : root.getBoundingClientRect().top - hiddenTop()
  if (past < 0) globalThis.scrollBy({ behavior: 'instant', top: past })
}

for (const button of buttons) button.addEventListener('click', () => filter(parseJourneyMode(button.dataset.journeyMode)))

// a link of the navigation that leads to this page only changes what it shows, so the rows can animate
for (const target of [document])
  target.addEventListener('click', event => {
    const link = event.target instanceof Element ? (event.target.closest<HTMLAnchorElement>('a[href]') ?? undefined) : undefined
    if (!isPlainClick(event)) return
    if (link?.target !== '' || link.pathname !== globalThis.location.pathname || link.origin !== globalThis.location.origin || link.hash !== '') return
    event.preventDefault()
    filter(parseJourneyMode(new globalThis.URLSearchParams(link.search).get('show')))
  })

// a click on a city band turns its pill into a circle and the next click turns it back, the eye it rounds into under the pointer is only a matter of style
for (const city of document.querySelectorAll('[data-journey-city]')) city.addEventListener('click', () => city.setAttribute('aria-pressed', String(city.getAttribute('aria-pressed') !== 'true')))
