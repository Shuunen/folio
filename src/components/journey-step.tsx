import type { JourneyRow, RowDelays } from '../site/journey.ts'
import { JourneyDetail } from './journey-detail.tsx'
import { JourneyLink } from './journey-link.tsx'
import './journey-row.css'

type JourneyStepProps = { delays: RowDelays; row: Extract<JourneyRow, { kind: 'step' }> }

/**
 * Show a step of the career, a job or a diploma: the employer on the left, the year on the rail, the client or the diploma on the right.
 * @param props - the step
 * @param props.delays - the delay of the line on the page, it sets when the line rises, in each view, as the page builds itself
 * @param props.row - the step
 * @returns the line
 */
export function JourneyStep({ delays, row }: JourneyStepProps) {
  const { employer, label, name, text, url, year } = row
  return (
    <li data-component="JourneyStep" data-folds={row.study ? 'perso work' : 'education perso'} data-kind={row.study ? 'study' : 'step'} style={delays} className={`journey-row journey-delay animate-rise ${row.study ? 'link-study' : ''}`}>
      <div>
        <div className="journey-compact relative py-7 max-md:flex max-md:flex-col max-md:pl-8 md:flex md:items-baseline">
          <div className="max-md:order-2 md:flex-1 md:text-right">
            {employer !== undefined && (
              <>
                <p className="heading text-3xl font-bold">
                  <JourneyLink url={employer.url}>{employer.name}</JourneyLink>
                </p>
                <p className="mt-1 text-ink-soft">{employer.meta}</p>
              </>
            )}
          </div>
          <p className={`bg-paper py-1 heading text-2xl font-bold ${row.study ? 'text-study' : 'text-accent'} max-md:order-1 md:w-32 md:shrink-0 md:text-center`}>{year}</p>
          <div className="relative max-md:order-3 max-md:mt-8 md:flex-1">
            <p className={`absolute -top-5.5 text-xs font-bold tracking-widest uppercase ${row.study ? 'text-study' : 'text-ink-soft'}`}>{label}</p>
            {name === undefined ? (
              <p className="font-semibold">
                <JourneyLink url={url}>{text}</JourneyLink>
              </p>
            ) : (
              <>
                <p className="heading text-xl font-bold">
                  <JourneyLink url={url}>{name}</JourneyLink>
                </p>
                <p className="mt-0.5 text-ink-soft">{text}</p>
              </>
            )}
          </div>
        </div>
        <JourneyDetail card={row.card} tone={row.study ? 'study' : 'accent'} year={year} />
      </div>
    </li>
  )
}
