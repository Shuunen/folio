import { journeyModes, type JourneyMode } from '../site/journey.ts'

/** the color of the name of the pressed button: everything is the strong one, the three filters take the color of what they show */
const pressedText: Record<JourneyMode, string> = { all: 'aria-pressed:text-on-ink', education: 'aria-pressed:text-study', perso: 'aria-pressed:text-project', work: 'aria-pressed:text-accent' }

type JourneyToggleProps = { current: JourneyMode; detail: { name: string; on: boolean }; label: string; names: Record<JourneyMode, string> }

/**
 * Show the floating control that switches the page between everything in solid navy and the jobs, the side projects and the studies as softer tinted filters: on the row of the title on a wide screen, under its rule on a narrow one, and it follows the page when it scrolls.
 * @param props - the mode shown, the label of the control and the name of each mode
 * @param props.current - the mode the page shows
 * @param props.detail - the name of the button of the detailed view, and whether the page opens on that view
 * @param props.label - the accessible name of the control
 * @param props.names - the visible name of each mode
 * @returns the control
 */
export function JourneyToggle({ current, detail, label, names }: JourneyToggleProps) {
  return (
    <div data-component="JourneyToggle" className="sticky top-22 z-5 h-0">
      <div className="absolute -top-2.5 right-0 flex items-center gap-1.5 max-md:top-24">
        <div aria-label={label} className="rounded-full border-2 border-ink bg-paper p-1 shadow-lg" data-journey-toggle data-mode={current} role="group">
          <div className="relative grid grid-cols-4">
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-1/4 rounded-full bg-ink transition-all duration-300 ease-out mode-work:left-1/4 mode-work:bg-accent/15 mode-perso:left-1/2 mode-perso:bg-project/15 mode-education:left-3/4 mode-education:bg-study/15"
            />
            {journeyModes.map(mode => (
              <button
                aria-pressed={mode === current}
                className={`relative min-h-11 min-w-17 cursor-pointer rounded-full px-0 text-sm font-bold transition-colors duration-300 max-md:font-semibold md:min-w-19 md:px-4.5 ${pressedText[mode]}`}
                data-journey-mode={mode}
                key={mode}
                type="button"
              >
                {names[mode]}
              </button>
            ))}
          </div>
        </div>
        <button
          aria-label={detail.name}
          aria-pressed={detail.on}
          className="flex size-13 cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-ink bg-paper text-sm font-bold shadow-lg transition-colors duration-300 aria-pressed:bg-ink aria-pressed:text-on-ink md:w-auto md:px-5"
          data-journey-view
          type="button"
        >
          <svg aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" viewBox="0 0 24 24">
            <rect height="16" rx="2" width="18" x="3" y="4" />
            <path d="M3 10h18M9 10v10" />
          </svg>
          <span className="max-md:sr-only">{detail.name}</span>
        </button>
      </div>
    </div>
  )
}
