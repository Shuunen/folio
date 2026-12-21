import { splitNote } from '../site/figure-notes.ts'
import type { JourneyMode } from '../site/journey.ts'

const shown = { all: 'mode-all:block', education: 'mode-education:block', perso: 'mode-perso:block', work: 'mode-work:block' } as const satisfies Record<JourneyMode, string>
const modes = ['all', 'work', 'perso', 'education'] as const satisfies readonly JourneyMode[]

/**
 * Show the sentence that sums up what the timeline shows, the accent words in the accent color. There is one sentence per mode, only the one of the mode of the page is shown.
 * @param props - the sentences
 * @param props.current - the mode the page opens on
 * @param props.quotes - the sentence of each mode, with its `*accent*` words
 * @returns the sentences
 */
export function JourneyQuote({ current, quotes }: { current: JourneyMode; quotes: Record<JourneyMode, string> }) {
  return (
    <div data-component="JourneyQuote" data-journey-quote data-mode={current} className="mt-3 mb-5 lg:mt-5 lg:mb-6">
      {modes.map(mode => (
        <p className={`hidden text-base leading-relaxed font-medium text-ink-soft ${shown[mode]}`} key={mode}>
          {splitNote(quotes[mode]).map(part =>
            part.accent ? (
              <em className="text-accent not-italic" key={part.text}>
                {part.text}
              </em>
            ) : (
              part.text
            ),
          )}
        </p>
      ))}
    </div>
  )
}
