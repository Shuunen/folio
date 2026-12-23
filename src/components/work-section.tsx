import { labels } from '../site/content.ts'
import { journeyLink } from '../site/journey.ts'
import type { Language } from '../site/language.ts'
import type { TimelineItem } from '../site/timeline.ts'
import { CardGrid } from './card-grid.tsx'
import { Container } from './container.tsx'
import { MoreCard } from './more-card.tsx'
import { SectionHead } from './section-head.tsx'
import { WorkCard } from './work-card.tsx'

type WorkSectionProps = { items: TimelineItem[]; lang: Language; others: { count: number; first: string; last: string } }

/**
 * Show the latest jobs as cards, with a last pile that stands for the rest of the career.
 * @param props - the jobs shown, the language and what the pile holds
 * @returns the section
 */
export function WorkSection(props: WorkSectionProps) {
  const { items, lang, others } = props
  const text = labels[lang]
  return (
    <Container component="WorkSection" as="section" className="pt-28" id="work">
      <SectionHead title={text.latestWork} />
      <CardGrid>
        {items.map(item => (
          <WorkCard item={item} key={item.id} lang={lang} />
        ))}
      </CardGrid>
      <MoreCard count={others.count} href={journeyLink(lang, 'work')} link={text.seeAll} range={text.moreRange.replace('{first}', others.first).replace('{last}', others.last)} />
    </Container>
  )
}
