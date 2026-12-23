import type { JourneyCard as JourneyCardData } from '../site/journey-cards.ts'
import { JourneyCard } from './journey-card.tsx'

/** the color of the year of a row, by the kind of row */
const tones = { accent: 'text-accent', project: 'text-project', study: 'text-study' } as const

type JourneyDetailProps = { card: JourneyCardData; tone: keyof typeof tones; year: number }

/**
 * Show a row of the detailed view: the year on the rail, which stays in the middle of the page, and the card under it, in front of the rail so the rail shows again between two cards. The compact view hides it.
 * @param props - the card, the year and the color of the row
 * @param props.card - what the card shows
 * @param props.tone - the color of the row: accent for a job, project for a side project, study for a diploma
 * @param props.year - the year of the row
 * @returns the row
 */
export function JourneyDetail({ card, tone, year }: JourneyDetailProps) {
  return (
    <div data-component="JourneyDetail" className="journey-detail relative py-7">
      <p className={`relative mx-auto mb-3 w-fit bg-paper px-3 py-1 heading text-2xl font-bold ${tones[tone]}`}>{year}</p>
      <div className="relative mx-auto max-w-2xl">
        <JourneyCard card={card} />
      </div>
    </div>
  )
}
