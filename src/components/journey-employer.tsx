import type { JourneyRow } from '../site/journey.ts'
import { JourneyLink } from './journey-link.tsx'

type Step = Extract<JourneyRow, { kind: 'step' }>

type JourneyEmployerProps = { details: string; employer: Step['employer']; meta: string | undefined; once: string }

/**
 * Show the left of a step on a wide screen: the employer or the school, then the post held and how long the step lasted, then what the employer adds.
 * @param props - the left of the step
 * @param props.details - the post and the duration, empty for a study
 * @param props.employer - the employer or the school
 * @param props.meta - what the employer adds, none when the post already says it
 * @param props.once - the classes that hide what the line above already wrote
 * @returns the column
 */
export function JourneyEmployer({ details, employer, meta, once }: JourneyEmployerProps) {
  return (
    <div data-component="JourneyEmployer" className="max-md:hidden md:flex-1 md:text-right">
      {employer !== undefined && (
        <p className={`heading text-2xl font-bold ${once}`}>
          <JourneyLink url={employer.url}>{employer.name}</JourneyLink>
        </p>
      )}
      {details !== '' && <p className="mt-1 text-ink-soft">{details}</p>}
      {meta !== undefined && <p className={`text-sm text-ink-soft ${once}`}>{meta}</p>}
    </div>
  )
}
