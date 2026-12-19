import type { JourneyRow, RowDelays } from '../site/journey.ts'
import { JourneyDetail } from './journey-detail.tsx'
import { JourneyLink } from './journey-link.tsx'
import './journey-row.css'

type JourneyProjectProps = { code: string; delays: RowDelays; label: string; row: Extract<JourneyRow, { kind: 'project' }> }

/**
 * Show a side project of the timeline like a job: where the code lives, small, on the left, the year in teal on the rail, the label over the title and the title linked to its page on the right.
 * @param props - the project and the words around it
 * @param props.code - the caption under the name of the place where the code lives, like Source code
 * @param props.delays - the delay of the line on the page, it sets when the line rises, in each view, as the page builds itself
 * @param props.label - the label over the title, like Side project
 * @param props.row - the side project
 * @returns the line
 */
export function JourneyProject({ code, delays, label, row }: JourneyProjectProps) {
  return (
    <li data-component="JourneyProject" data-folds="education work" data-kind="project" style={delays} className="journey-row animate-rise journey-delay link-project">
      <div>
        <div className="journey-compact relative py-7 md:flex md:items-baseline max-md:flex max-md:flex-col max-md:pl-8">
          <div className="md:flex-1 md:text-right max-md:order-2">
            <p className="heading -translate-y-0.5 text-xl font-semibold text-ink-soft">
              <JourneyLink url={row.code}>GitHub</JourneyLink>
            </p>
            <p className="text-sm text-ink-soft">{code}</p>
          </div>
          <p className="heading font-bold bg-paper py-1 text-2xl text-project md:w-32 md:shrink-0 md:text-center max-md:order-1">{row.year}</p>
          <div className="relative md:flex-1 max-md:order-3 max-md:mt-8">
            <p className="absolute -top-5.5 text-xs font-bold tracking-widest text-project uppercase">{label}</p>
            <p className="heading -translate-y-0.5 font-bold text-xl">
              <JourneyLink url={row.url}>{row.title}</JourneyLink>
            </p>
            <p className="mt-0.5 text-ink-soft">{row.description}</p>
          </div>
        </div>
        <JourneyDetail card={row.card} tone="project" year={row.year} />
      </div>
    </li>
  )
}
