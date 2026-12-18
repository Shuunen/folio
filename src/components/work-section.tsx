import { labels } from '../site/content.ts'
import type { Language } from '../site/language.ts'
import type { TimelineItem } from '../site/timeline.ts'
import { CardGrid } from './card-grid.tsx'
import { Container } from './container.tsx'
import { SectionHead } from './section-head.tsx'
import { WorkCard } from './work-card.tsx'

type WorkSectionProps = { count: number; items: TimelineItem[]; lang: Language; others: { count: number; first: string; last: string } }

/**
 * Show the latest jobs as cards, with a last pile that stands for the rest of the career.
 * @param props - the jobs shown, how many there are, the language and what the pile holds
 * @returns the section
 */
export function WorkSection(props: WorkSectionProps) {
  const { count, items, lang, others } = props
  const text = labels[lang]
  return (
    <Container component="WorkSection" as="section" className="pt-28" id="work">
      <SectionHead href={`/${lang}/work/`} link={text.seeAllWork.replace('{count}', String(count))} title={text.experience} />
      <CardGrid>
        {items.map(item => (
          <WorkCard item={item} key={item.id} lang={lang} />
        ))}
      </CardGrid>
      <a className="group mt-12 mr-3.5 mb-3.5 block text-inherit no-underline" href={`/${lang}/work/`}>
        <div className="stack flex items-center gap-6 bg-paper-deep p-6">
          <strong className="heading text-5xl leading-none font-black text-accent">+{others.count}</strong>
          <span className="flex-1 text-lg">
            {text.moreRange.replace('{first}', others.first).replace('{last}', others.last)} <i className="font-bold whitespace-nowrap not-italic">{text.seeAll} →</i>
          </span>
        </div>
      </a>
    </Container>
  )
}
