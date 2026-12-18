import { labels } from '../site/content.ts'
import type { Language } from '../site/language.ts'
import type { TimelineItem } from '../site/timeline.ts'
import { CardGrid } from './card-grid.tsx'
import { Container } from './container.tsx'
import { ProjectCard } from './project-card.tsx'
import { SectionHead } from './section-head.tsx'

/**
 * Show the latest side projects as cards.
 * @param props - the projects shown, how many there are and the language
 * @param props.count - how many side projects there are
 * @param props.items - the projects shown
 * @param props.lang - the language of the page
 * @returns the section
 */
export function ProjectsSection({ count, items, lang }: { count: number; items: TimelineItem[]; lang: Language }) {
  const text = labels[lang]
  return (
    <Container component="ProjectsSection" as="section" className="pt-28" id="projects">
      <SectionHead href={`/${lang}/projects/`} link={text.seeAllProjects.replace('{count}', String(count))} title={text.projects} />
      <CardGrid>
        {items.map(item => (
          <ProjectCard item={item} key={item.id} lang={lang} />
        ))}
      </CardGrid>
    </Container>
  )
}
