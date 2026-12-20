import type { JourneyCard as JourneyCardData } from '../site/journey-cards.ts'
import { JourneyCard } from './journey-card.tsx'

/** the color of the year and of the dot of a row, by the kind of row */
const tones = { accent: 'bg-accent text-accent', project: 'bg-project text-project', study: 'bg-study text-study' } as const

type JourneyDetailProps = { card: JourneyCardData; tone: keyof typeof tones; year: number }

/**
 * Show a row of the detailed view: a dot on the rail that sits on the left, the year beside it and the card under the year. The compact view hides it.
 * @param props - the card, the year and the color of the row
 * @param props.card - what the card shows
 * @param props.tone - the color of the row: accent for a job, project for a side project, study for a diploma
 * @param props.year - the year of the row
 * @returns the row
 */
export function JourneyDetail({ card, tone, year }: JourneyDetailProps) {
  return (
    <div data-component="JourneyDetail" className="journey-detail relative py-7">
      <span aria-hidden="true" className={`journey-dot absolute top-9.5 size-3.5 -translate-x-1/2 rounded-full ring-4 ring-paper ${tones[tone].split(' ')[0]}`} />
      <p className={`mb-3 heading text-2xl font-bold ${tones[tone].split(' ')[1]}`}>{year}</p>
      <JourneyCard card={card} />
    </div>
  )
}
