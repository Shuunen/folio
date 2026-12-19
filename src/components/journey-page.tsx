import { labels } from '../site/content.ts'
import { journeyLabels } from '../site/journey-labels.ts'
import { buildJourney, journeyDelays } from '../site/journey.ts'
import type { Language } from '../site/language.ts'
import { BackLink } from './back-link.tsx'
import { Container } from './container.tsx'
import { JourneyCity } from './journey-city.tsx'
import { JourneyCredits } from './journey-credits.tsx'
import { JourneyProject } from './journey-project.tsx'
import { JourneyQuote } from './journey-quote.tsx'
import { JourneyStep } from './journey-step.tsx'
import { JourneyToggle } from './journey-toggle.tsx'
import { SectionHead } from './section-head.tsx'

/**
 * Show the timeline page: the years on a central rail, the employer on the left, its clients and the side projects on the right.
 * @param props - the language of the page
 * @param props.lang - the language of the page
 * @returns the page
 */
export function JourneyPage({ lang }: { lang: Language }) {
  const text = journeyLabels[lang]
  const { back } = labels[lang]
  const names = { all: text.journeyAll, education: text.journeyEducation, perso: text.journeyProjects, work: text.journeyWork }
  return (
    <Container component="JourneyPage" className="pt-12 pb-16">
      <BackLink href={`/${lang}/`}>← {back}</BackLink>
      <JourneyToggle current="all" detail={{ name: text.journeyDetail, on: false }} label={text.journeyShow} names={names} />
      <SectionHead level="h1" title={text.journeyTitle} />
      <JourneyQuote current="all" quotes={{ all: text.journeyQuote, education: text.journeyQuoteEducation, perso: text.journeyQuotePerso, work: text.journeyQuoteWork }} />
      <div data-journey data-mode="all" data-view="compact" className="relative mt-12">
        <ol className="relative before:absolute before:inset-y-0 before:left-1/2 before:w-0.75 before:-translate-x-1/2 before:bg-ink max-md:before:left-2.5">
          {journeyDelays(buildJourney(lang)).map(({ delays, row }, index) => {
            if (row.kind === 'city') return <JourneyCity city={row.city} delays={delays} has={row.has} key={`${row.city}-${index}`} />
            if (row.kind === 'project') return <JourneyProject code={text.journeyCode} delays={delays} label={text.journeySide} row={row} key={`${row.title}-${index}`} />
            return <JourneyStep delays={delays} row={row} key={`${row.name ?? row.text}-${index}`} />
          })}
        </ol>
      </div>
      <JourneyCredits note={text.journeyCreditsNote} title={text.journeyCredits} />
    </Container>
  )
}
