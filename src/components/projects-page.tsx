import { labels, otherProjects } from '../site/content.ts'
import { buildFacts } from '../site/facts.ts'
import type { Language } from '../site/language.ts'
import { BackLink } from './back-link.tsx'
import { CardGrid } from './card-grid.tsx'
import { Container } from './container.tsx'
import { ProjectCard } from './project-card.tsx'
import { SectionHead } from './section-head.tsx'

/**
 * Show the page that holds the full list of side projects.
 * @param props - the language of the page and the date the site is built
 * @param props.lang - the language of the page
 * @param props.today - the date the site is built
 * @returns the page
 */
export function ProjectsPage({ lang, today }: { lang: Language; today: Date }) {
  const text = labels[lang]
  const { sideProjects } = buildFacts(lang, today)
  return (
    <Container component="ProjectsPage" className="pt-12">
      <BackLink href={`/${lang}/#projects`}>← {text.back}</BackLink>
      <SectionHead level="h1" title={text.projects} />
      <CardGrid>
        {sideProjects.map(item => (
          <ProjectCard item={item} key={item.id} lang={lang} />
        ))}
      </CardGrid>
      <p className="mt-12 max-w-2xl text-sm text-ink-soft">
        {text.otherProjects} :{' '}
        {otherProjects.map((project, index) => (
          <span key={project.url}>
            {index > 0 && ', '}
            <a className="link-line" href={project.url}>
              {project.name}
            </a>
          </span>
        ))}
      </p>
    </Container>
  )
}
