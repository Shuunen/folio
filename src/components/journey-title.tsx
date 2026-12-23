import type { JourneyMode } from '../site/journey.ts'

const shown = { all: 'mode-all:block', education: 'mode-education:block', perso: 'mode-perso:block', work: 'mode-work:block' } as const satisfies Record<JourneyMode, string>
const modes = ['all', 'work', 'perso', 'education'] as const satisfies readonly JourneyMode[]

/**
 * Show the title of the page, it follows the filter: one wording per mode, only the one of the mode of the page is shown, there is always a single heading. The first word has a line of its own, so the title is always on two lines, whatever its wording.
 * @param props - the titles
 * @param props.current - the mode the page opens on
 * @param props.titles - the title of each mode
 * @returns the heading
 */
export function JourneyTitle({ current, titles }: { current: JourneyMode; titles: Record<JourneyMode, string> }) {
  return (
    <div data-component="JourneyTitle" data-journey-title data-mode={current}>
      <h1 className="text-4xl leading-none lg:text-5xl">
        {modes.map(mode => {
          const [first = '', ...rest] = titles[mode].split(' ')
          return (
            <span className={`hidden ${shown[mode]}`} key={mode}>
              <span className="block">{first}</span> {rest.join(' ')}
            </span>
          )
        })}
      </h1>
    </div>
  )
}
