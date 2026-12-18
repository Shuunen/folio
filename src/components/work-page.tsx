import { labels } from '../site/content.ts'
import { buildFacts } from '../site/facts.ts'
import type { Language } from '../site/language.ts'
import { BackLink } from './back-link.tsx'
import { CardGrid } from './card-grid.tsx'
import { Container } from './container.tsx'
import { SectionHead } from './section-head.tsx'
import { WorkCard } from './work-card.tsx'

/**
 * Show the page that holds the full list of jobs.
 * @param props - the language of the page and the date the site is built
 * @param props.lang - the language of the page
 * @param props.today - the date the site is built
 * @returns the page
 */
export function WorkPage({ lang, today }: { lang: Language; today: Date }) {
  const text = labels[lang]
  const { work } = buildFacts(lang, today)
  return (
    <Container component="WorkPage" className="pt-12">
      <BackLink href={`/${lang}/#work`}>← {text.back}</BackLink>
      <SectionHead level="h1" title={text.experience} />
      <CardGrid>
        {work.map(item => (
          <WorkCard item={item} key={item.id} lang={lang} />
        ))}
      </CardGrid>
    </Container>
  )
}
