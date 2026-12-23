import { journeyModes, type JourneyMode } from '../site/journey.ts'

/** the look of a filter, the border and the text take the color of what it shows, the pressed one is filled: everything in solid navy, the three others in a soft tint, on a wide screen the fill is the pill that slides from one filter to the next */
const looks: Record<JourneyMode, string> = {
  all: 'border-ink text-ink aria-pressed:bg-ink aria-pressed:text-on-ink',
  education: 'border-study text-study aria-pressed:bg-study/15',
  perso: 'border-project text-project aria-pressed:bg-project/15',
  work: 'border-accent text-accent aria-pressed:bg-accent/15',
}

type JourneyToggleProps = { current: JourneyMode; label: string; longNames: Record<JourneyMode, string>; names: Record<JourneyMode, string> }

/**
 * Show the filters of the timeline, everything, the jobs, the side projects and the studies: four chips side by side on a narrow screen, a list in the column beside the timeline on a wide one.
 * @param props - the mode shown, the label of the control and the name of each mode, short and long
 * @param props.current - the mode the page shows
 * @param props.label - the accessible name of the control
 * @param props.longNames - the visible name of each mode from a tablet up, where the chips have room for longer words
 * @param props.names - the visible name of each mode
 * @returns the control
 */
export function JourneyToggle({ current, label, longNames, names }: JourneyToggleProps) {
  return (
    <div aria-label={label} className="relative flex gap-1.5 lg:flex-col lg:gap-1" data-component="JourneyToggle" data-journey-toggle data-mode={current} role="group">
      <span aria-hidden="true" className="journey-pill absolute top-0 left-0 hidden h-11 w-full rounded-xl lg:block" />
      {journeyModes.map(mode => (
        <button
          aria-pressed={mode === current}
          className={`relative min-h-11 flex-auto cursor-pointer rounded-full border-2 px-1 text-sm font-bold transition-colors duration-300 lg:flex-none lg:rounded-xl lg:border-0 lg:px-3.5 lg:text-left lg:aria-pressed:bg-transparent ${looks[mode]}`}
          data-journey-mode={mode}
          key={mode}
          type="button"
        >
          <span className="md:hidden">{names[mode]}</span>
          <span className="hidden md:inline">{longNames[mode]}</span>
        </button>
      ))}
    </div>
  )
}
