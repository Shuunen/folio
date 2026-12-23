import { labels } from '../site/content.ts'
import { journeyLink } from '../site/journey.ts'
import type { Language } from '../site/language.ts'
import type { TimelineItem } from '../site/timeline.ts'
import { CardGrid } from './card-grid.tsx'
import { Container } from './container.tsx'
import { MoreCard } from './more-card.tsx'
import { ProjectCard } from './project-card.tsx'
import { SectionHead } from './section-head.tsx'

/**
 * Show the latest side projects as cards.
 * @param props - the projects shown, what the pile holds and the language
 * @param props.items - the projects shown
 * @param props.lang - the language of the page
 * @param props.others - what the pile holds: how many projects are left, the first and the last of them
 * @returns the section
 */
export function ProjectsSection({ items, lang, others }: { items: TimelineItem[]; lang: Language; others: { count: number; first: string; last: string } }) {
  const text = labels[lang]
  return (
    <Container component="ProjectsSection" as="section" className="pt-28" id="projects">
      <SectionHead title={text.latestProjects} />
      <CardGrid>
        {items.map(item => (
          <ProjectCard item={item} key={item.id} lang={lang} />
        ))}
      </CardGrid>
      <MoreCard count={others.count} href={journeyLink(lang, 'perso')} link={text.seeAll} range={text.moreProjectsRange.replace('{first}', others.first).replace('{last}', others.last)} />
    </Container>
  )
}
