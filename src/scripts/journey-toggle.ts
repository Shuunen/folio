import { journeySearch, parseJourneyMode, type JourneyMode } from '../site/journey.ts'

// the address of the page tells what it shows, ?show=work for the jobs, ?show=perso for the side projects and ?show=education for the studies, a click on the floating control or on a link of the navigation that leads to this same page changes it without leaving the page, the rows fold away and unfold with a transition
const root = document.querySelector<HTMLElement>('[data-journey]')
const toggle = document.querySelector<HTMLElement>('[data-journey-toggle]')
const quote = document.querySelector<HTMLElement>('[data-journey-quote]')
const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-journey-mode]')]
const switches = [...document.querySelectorAll<HTMLAnchorElement>('a[hreflang]')]

/**
 * Show a mode on the page, press the matching button and carry the mode over to the link of the other language.
 * @param mode - the mode to show
 */
function apply(mode: JourneyMode) {
  if (root !== null) root.dataset.mode = mode
  if (toggle !== null) toggle.dataset.mode = mode
  if (quote !== null) quote.dataset.mode = mode
  for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.journeyMode === mode))
  for (const link of switches) link.search = journeySearch(mode)
}

/**
 * Show a mode and write it in the address bar without reloading the page.
 * @param mode - the mode to show
 */
function show(mode: JourneyMode) {
  apply(mode)
  globalThis.history.replaceState(undefined, '', `${globalThis.location.pathname}${journeySearch(mode)}`)
}

for (const mode of [parseJourneyMode(new globalThis.URLSearchParams(globalThis.location.search).get('show'))]) apply(mode)

for (const button of buttons) button.addEventListener('click', () => show(parseJourneyMode(button.dataset.journeyMode)))

// a link of the navigation that leads to this page only changes what it shows, so the rows can animate
for (const target of [document])
  target.addEventListener('click', event => {
    const link = event.target instanceof Element ? (event.target.closest<HTMLAnchorElement>('a[href]') ?? undefined) : undefined
    if (link === undefined || link.pathname !== globalThis.location.pathname || link.origin !== globalThis.location.origin || link.hash !== '') return
    event.preventDefault()
    show(parseJourneyMode(new globalThis.URLSearchParams(link.search).get('show')))
  })

// a click on a city band turns its pill into a circle and the next click turns it back, the eye it rounds into under the pointer is only a matter of style
for (const city of document.querySelectorAll('[data-journey-city]')) city.addEventListener('click', () => city.setAttribute('aria-pressed', String(city.getAttribute('aria-pressed') !== 'true')))
