import { splitNote } from '../site/figure-notes.ts'
import type { JourneyMode } from '../site/journey.ts'

const shown = { all: 'mode-all:block', education: 'mode-education:block', perso: 'mode-perso:block', work: 'mode-work:block' } as const satisfies Record<JourneyMode, string>
const modes = ['all', 'work', 'perso', 'education'] as const satisfies readonly JourneyMode[]

/**
 * Show a sentence under the title of the timeline like the ones of the key figures of the home page: a big opening quote and a closing one around it, the accent words in the accent color. There is one sentence per mode, only the one of the mode of the page is shown.
 * @param props - the sentences
 * @param props.current - the mode the page opens on
 * @param props.quotes - the sentence of each mode, with its `*accent*` words
 * @returns the sentences
 */
export function JourneyQuote({ current, quotes }: { current: JourneyMode; quotes: Record<JourneyMode, string> }) {
  return (
    <div data-component="JourneyQuote" data-journey-quote data-mode={current} className="mt-10 max-md:mt-28">
      {modes.map(mode => (
        <p className={`heading relative hidden w-full pl-9 text-xl leading-snug font-bold md:pl-20 md:text-2xl ${shown[mode]}`} key={mode}>
          <span aria-hidden="true" className="absolute -top-2 left-0 text-6xl leading-none text-accent md:-top-5 md:text-9xl">
            “
          </span>
          {splitNote(quotes[mode]).map(part =>
            part.accent ? (
              <em className="text-accent not-italic" key={part.text}>
                {part.text}
              </em>
            ) : (
              part.text
            ),
          )}
          <span aria-hidden="true" className="ml-1 inline-block h-3 -translate-y-1 align-top text-4xl leading-none text-accent md:h-5 md:text-6xl">
            ”
          </span>
        </p>
      ))}
    </div>
  )
}
