import { labels } from '../site/content.ts'
import type { Language } from '../site/language.ts'
import type { TimelineItem } from '../site/timeline.ts'
import { Container } from './container.tsx'
import { SectionHead } from './section-head.tsx'

/**
 * Show the diplomas, one line each.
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
      <ul className="mt-6 border-t border-rule">
        {items.map(item => (
          <li className="flex items-baseline gap-6 border-b border-rule py-3.5 transition-all duration-200 hover:text-accent max-md:flex-col max-md:gap-0.5 max-md:py-4 md:hover:pl-4" id={item.id} key={item.id}>
            <p className="min-w-30 flex-none font-mono text-xs text-ink-soft max-md:min-w-0">{item.period}</p>
            <h3 className="order-3 ml-auto text-right text-sm font-medium tracking-normal text-ink-soft font-stretch-normal max-md:ml-0 max-md:text-left">{item.caption}</h3>
            <p className="order-2">{item.detail}</p>
          </li>
        ))}
      </ul>
    </Container>
  )
}
