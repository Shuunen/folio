// a click on a key figure opens the sentence that tells where it comes from, and closes the one that was open, a closed sentence fades out and is skipped by the screen readers and the keyboard
const tabs = [...document.querySelectorAll<HTMLElement>('[data-figure-tab]')]
const notes = [...document.querySelectorAll<HTMLElement>('[data-figure-note]')]

for (const tab of tabs)
  tab.addEventListener('click', () => {
    for (const other of tabs) other.setAttribute('aria-pressed', String(other === tab))
    for (const note of notes)
      if (note.dataset.figureNote === tab.dataset.figureTab) {
        note.removeAttribute('aria-hidden')
        note.inert = false
      } else {
        note.setAttribute('aria-hidden', 'true')
        note.inert = true
      }
  })

// on a touch screen there is no hover, the first tap on a link with a popover opens the popover and the second one follows the link, a tap anywhere else closes it
const withoutHover = globalThis.matchMedia('(hover: none)')
const hints = [...document.querySelectorAll<HTMLElement>('[data-figure-hint]')]

for (const root of [document])
  root.addEventListener('click', event => {
    const hint = event.target instanceof Element ? (event.target.closest<HTMLElement>('[data-figure-hint]') ?? undefined) : undefined
    for (const other of hints) if (other !== hint) delete other.dataset.open
    if (hint === undefined || !withoutHover.matches || Object.hasOwn(hint.dataset, 'open')) return
    event.preventDefault()
    hint.dataset.open = ''
  })
