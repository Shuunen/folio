import { journeyLabels } from '../site/journey-labels.ts'
import { buildJourney, journeyDelays } from '../site/journey.ts'
import type { Language } from '../site/language.ts'
import { Container } from './container.tsx'
import { JourneyCity } from './journey-city.tsx'
import { JourneyCredits } from './journey-credits.tsx'
import { JourneyProject } from './journey-project.tsx'
import { JourneyQuote } from './journey-quote.tsx'
import { JourneyStep } from './journey-step.tsx'
import { JourneyTitle } from './journey-title.tsx'
import { JourneyToggle } from './journey-toggle.tsx'
import { JourneyViewSwitch } from './journey-view-switch.tsx'

/**
 * Show the timeline page: a column with the title, the sentence, the filters and the switch of the detailed view, beside the years on a central rail, the employer on the left, its clients and the side projects on the right. Under a wide screen the column folds into the title and the sentence, the filters stick under the top bar and the switch floats at the bottom right.
 * @param props - the language of the page
 * @param props.lang - the language of the page
 * @returns the page
 */
export function JourneyPage({ lang }: { lang: Language }) {
  const text = journeyLabels[lang]
  const names = { all: text.journeyAll, education: text.journeyEducation, perso: text.journeyProjects, work: text.journeyWork }
  const longNames = { ...names, perso: text.journeyProjectsLong, work: text.journeyWorkLong }
  return (
    <Container component="JourneyPage" className="pt-12 pb-16 max-lg:px-5 max-md:px-4 lg:flex lg:items-start lg:gap-12">
      <aside className="max-lg:contents lg:sticky lg:top-28 lg:w-70 lg:shrink-0">
        <JourneyTitle current="all" titles={{ all: text.journeyTitle, education: text.journeyTitleEducation, perso: text.journeyTitlePerso, work: text.journeyTitleWork }} />
        <JourneyQuote current="all" quotes={{ all: text.journeyQuote, education: text.journeyQuoteEducation, perso: text.journeyQuotePerso, work: text.journeyQuoteWork }} />
        <div className="journey-bar sticky top-17 z-5 -mx-4 border-b border-rule bg-paper px-4 md:-mx-5 md:px-5 lg:static lg:mx-0 lg:border-t-2 lg:border-b-0 lg:border-ink lg:px-0">
          <div className="journey-bar-inner py-2 max-lg:pb-4 lg:pt-8 lg:pb-0">
            <JourneyToggle current="all" label={text.journeyShow} longNames={longNames} names={names} />
          </div>
        </div>
        <div className="lg:mt-3 lg:border-t lg:border-rule lg:pt-5">
          <JourneyViewSwitch activeName={text.journeyCompact} hint={text.journeyDetailHint} name={text.journeyDetail} on={false} />
        </div>
      </aside>
      <div className="min-w-0 flex-1 lg:-mt-9">
        <div data-journey data-mode="all" data-view="compact" className="relative">
          <ol className="relative before:absolute before:inset-y-0 before:left-1/2 before:w-0.75 before:-translate-x-1/2 before:bg-ink max-md:before:left-7">
            {journeyDelays(buildJourney(lang)).map(({ delays, row }, index) => {
              if (row.kind === 'city') return <JourneyCity city={row.city} delays={delays} has={row.has} key={`${row.city}-${index}`} />
              if (row.kind === 'project') return <JourneyProject code={text.journeyCode} delays={delays} label={text.journeySide} row={row} key={`${row.title}-${index}`} />
              return <JourneyStep delays={delays} row={row} key={`${row.text}-${index}`} />
            })}
          </ol>
        </div>
        <JourneyCredits note={text.journeyCreditsNote} title={text.journeyCredits} />
      </div>
    </Container>
  )
}
