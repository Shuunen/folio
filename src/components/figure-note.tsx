import { glueName, splitNote } from '../site/figure-notes.ts'
import { FigureLink } from './figure-link.tsx'

/**
 * Show the sentence that tells where a key figure comes from, the accent words in the accent color, a big opening quote and a closing one around it so it reads as a quote from me, the closed ones fade out and leave the flow, so the page grows only for the open one.
 * @param props - the sentence and its place
 * @param props.hints - what to know about a name whose website bears another name, shown in a popover on its link
 * @param props.index - the place of the figure in the row, the first sentence is open from the start
 * @param props.links - the website of the names, an accent word with a website is a link
 * @param props.note - the sentence, with its `*accent*` words
 * @returns the sentence
 */
export function FigureNote({ hints, index, links, note }: { hints: Readonly<Record<string, string>>; index: number; links: Readonly<Record<string, string>>; note: string }) {
  return (
    <p
      data-component="FigureNote"
      aria-hidden={index === 0 ? undefined : 'true'}
      inert={index !== 0}
      className="relative w-full pl-9 heading text-quote leading-snug font-bold transition duration-500 aria-hidden:pointer-events-none aria-hidden:absolute aria-hidden:top-0 aria-hidden:left-0 aria-hidden:translate-y-3 aria-hidden:opacity-0 md:pl-20 lg:text-quote-row"
      data-figure-note={index}
    >
      <span aria-hidden="true" className="absolute -top-1 left-0 text-6xl leading-none text-accent md:-top-2.5 md:text-9xl">
        “
      </span>
      {splitNote(note).map(part => {
        if (!part.accent) return part.text
        const href = links[part.text]
        if (href === undefined)
          return (
            <em className="text-accent not-italic" key={part.text}>
              {glueName(part.text)}
            </em>
          )
        return (
          <FigureLink hint={hints[part.text]} href={href} key={part.text}>
            {glueName(part.text)}
          </FigureLink>
        )
      })}
      <span aria-hidden="true" className="relative top-5 ml-1.5 text-5xl leading-3 text-accent md:top-7 md:ml-2 md:text-7xl">
        ”
      </span>
    </p>
  )
}
