import { journeySearch, parseJourneyMode, parseJourneyView, type JourneyMode, type JourneyView } from '../site/journey.ts'
import { isPlainClick } from '../site/plain-click.ts'

// the address of the page tells what it shows, ?show=work for the jobs, ?show=perso for the side projects and ?show=education for the studies, and ?view=detail for the cards instead of the two columns, the link of the top bar that matches it is underlined, a click on the floating control or on a link of the navigation that leads to this same page changes it without leaving the page, the rows fold away and unfold with a transition
const root = document.querySelector<HTMLElement>('[data-journey]')
const toggle = document.querySelector<HTMLElement>('[data-journey-toggle]')
const quote = document.querySelector<HTMLElement>('[data-journey-quote]')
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

viewButton?.addEventListener('click', () => {
  // from now on the content that shows up rises, the page does not play it when it merely opens on a view
  if (root !== null) root.dataset.swap = ''
  show({ ...current(), view: current().view === 'detail' ? 'compact' : 'detail' })
})

for (const button of buttons) button.addEventListener('click', () => show({ ...current(), mode: parseJourneyMode(button.dataset.journeyMode) }))

// a link of the navigation that leads to this page only changes what it shows, so the rows can animate
for (const target of [document])
  target.addEventListener('click', event => {
    const link = event.target instanceof Element ? (event.target.closest<HTMLAnchorElement>('a[href]') ?? undefined) : undefined
    if (!isPlainClick(event)) return
    if (link?.target !== '' || link.pathname !== globalThis.location.pathname || link.origin !== globalThis.location.origin || link.hash !== '') return
    event.preventDefault()
    show({ ...current(), mode: parseJourneyMode(new globalThis.URLSearchParams(link.search).get('show')) })
  })

// a click on a city band turns its pill into a circle and the next click turns it back, the eye it rounds into under the pointer is only a matter of style
for (const city of document.querySelectorAll('[data-journey-city]')) city.addEventListener('click', () => city.setAttribute('aria-pressed', String(city.getAttribute('aria-pressed') !== 'true')))
