import type { JourneyRow, RowDelays } from '../site/journey.ts'
import { JourneyDetail } from './journey-detail.tsx'
import { JourneyLink } from './journey-link.tsx'
import { JourneyMeta } from './journey-meta.tsx'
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
  const { employer, employerLabel, employerName, label, name, repeated, text, url, year } = row
  // the view of the jobs does not write again the employer of the line above
  const once = repeated === true ? 'mode-work:invisible' : ''
  return (
    <li data-component="JourneyStep" data-folds={row.study ? 'perso work' : 'education perso'} data-kind={row.study ? 'study' : 'step'} style={delays} className={`journey-row journey-delay animate-rise ${row.study ? 'link-study' : ''}`}>
      <div>
        <div className="journey-compact relative py-7 max-md:flex max-md:flex-wrap max-md:items-start max-md:gap-x-3 max-md:py-5 max-md:pl-12 md:flex md:items-baseline">
          <span aria-hidden="true" className={`absolute top-7.75 left-7 size-3.5 -translate-x-1/2 rounded-full ring-4 ring-paper md:hidden ${row.study ? 'bg-study' : 'bg-accent'}`} />
          <div className={`max-md:hidden md:flex-1 md:text-right ${once}`}>
            {employer !== undefined && (
              <>
                <p className="heading text-2xl font-bold">
                  <JourneyLink url={employer.url}>{employer.name}</JourneyLink>
                </p>
                <p className="mt-1 text-ink-soft">{employer.meta}</p>
              </>
            )}
          </div>
          <p className={`bg-paper py-1 heading text-2xl font-bold ${row.study ? 'text-study' : 'text-accent'} max-md:order-1 max-md:text-xl md:w-32 md:shrink-0 md:text-center`}>{year}</p>
          <div className="relative max-md:contents md:flex-1">
            <p className={`absolute -top-5.5 text-xs font-bold tracking-widest uppercase max-md:hidden ${row.study ? 'text-study' : 'text-accent'}`}>{label}</p>
            {name === undefined ? (
              <p className="font-semibold max-md:order-2 max-md:min-w-0 max-md:flex-1 max-md:heading max-md:text-xl max-md:font-bold">
                <JourneyLink url={url}>{text}</JourneyLink>
              </p>
            ) : (
              <p className="journey-clip heading text-2xl font-bold max-md:order-2 max-md:min-w-0 max-md:flex-1">
                <JourneyLink url={url}>{name}</JourneyLink>
              </p>
            )}
            <JourneyMeta className={repeated === true ? 'mode-work:hidden' : ''} label={employerLabel ?? label} tone={row.study ? 'study' : 'accent'}>
              {' '}
              · {employer?.name ?? employerName}
              {employer === undefined ? '' : ` · ${employer.meta}`}
            </JourneyMeta>
            {name !== undefined && <p className="mt-0.5 text-ink-soft max-md:order-4 max-md:basis-full">{text}</p>}
          </div>
        </div>
        <JourneyDetail card={row.card} tone={row.study ? 'study' : 'accent'} year={year} />
      </div>
    </li>
  )
}
