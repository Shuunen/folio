import { labels } from '../site/content.ts'
import type { Language } from '../site/language.ts'
import type { TimelineItem } from '../site/timeline.ts'
import { Container } from './container.tsx'
import { SectionHead } from './section-head.tsx'

/**
 * Show the diplomas as a timeline: a dot per diploma on a line, the years in accent, the school under the diploma.
 * @param props - the diplomas and the language
 * @param props.items - the diplomas
 * @param props.lang - the language of the page
 * @returns the section
 */
export function EducationSection({ items, lang }: { items: TimelineItem[]; lang: Language }) {
  const text = labels[lang]
  return (
    <Container component="EducationSection" as="section" className="pt-28" id="education">
      <SectionHead title={text.education} />
      <ul className="mt-10 ml-2 border-l-2 border-rule pl-8">
        {items.map(item => (
          <li className="relative pb-8 last:pb-0" id={item.id} key={item.id}>
            <span aria-hidden="true" className="absolute top-1 -left-10 size-3.5 rounded-full bg-accent" />
            <p className="font-mono text-sm font-semibold text-accent">{item.period}</p>
            <h3 className="mt-1 text-lg font-bold tracking-normal font-stretch-normal">{item.detail}</h3>
            <p className="text-sm text-ink-soft">{item.caption}</p>
          </li>
        ))}
      </ul>
    </Container>
  )
}
