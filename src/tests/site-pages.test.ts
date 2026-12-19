import { describe, expect, it } from 'vitest'
import { ExperiencePage } from '../components/experience-page.tsx'
import { HomePage } from '../components/home-page.tsx'
import { ProjectCard } from '../components/project-card.tsx'
import { ProjectsPage } from '../components/projects-page.tsx'
import { SiteFooter } from '../components/site-footer.tsx'
import { SiteHeader } from '../components/site-header.tsx'
import { WorkCard } from '../components/work-card.tsx'
import { WorkPage } from '../components/work-page.tsx'
import { labels, resumes } from '../site/content.ts'
import { buildExperiences, type Experience } from '../site/experience.ts'
import { languages } from '../site/language.ts'
import type { TimelineItem } from '../site/timeline.ts'
import { show } from './site-render.ts'

const today = new Date('2026-12-12')

const item: TimelineItem = { caption: 'Acme', detail: 'what I did', id: 'acme', kind: 'pro', period: '2020 - 2021', year: 2020 } as TimelineItem

describe('WorkCard', () => {
  it('links to the page of the job and shows only what the job has', () => {
    const html = show(WorkCard, { item, lang: 'en' })
    expect(html).toContain('href="/en/experiences/acme/"')
    expect(html).toContain('what I did')
    expect(html).not.toContain('<img')
    expect(html).not.toContain(labels.en.experienceWebsite)
    expect(html).not.toContain('rounded-full bg-paper-deep')
  })

  it('shows the shot, the logo, the note, the metric and the headline of a full job', () => {
    const full = { ...item, headline: 'A headline', image: '/cv/shot.png', imagePosition: 'center', logo: '/cv/icons/logo-amdocs.svg', metric: { label: 'people', value: '8' }, note: 'a note' }
    const html = show(WorkCard, { item: full, lang: 'fr' })
    expect(html).toContain('A headline')
    expect(html).toContain('/cv/shot.png')
    expect(html).toContain('object-position:center')
    expect(html).toContain('logo-amdocs')
    expect(html).toContain('a note')
    expect(html).toContain('<b')
  })
})

describe('ProjectCard', () => {
  const project = { ...item, id: 'jozzo', kind: 'project', tag: 'Side project · 2023' } as TimelineItem

  it('shows a project without a shot', () => {
    const html = show(ProjectCard, { item: project, lang: 'en' })
    expect(html).toContain('href="/en/perso/jozzo/"')
    expect(html).not.toContain('<img')
  })

  it('covers the whole frame with a shot, vector or bitmap, down to its edges', () => {
    for (const image of ['/p/logo.svg', '/p/shot.png']) {
      const html = show(ProjectCard, { item: { ...project, image, imagePosition: 'center', surface: '#fff' }, lang: 'en' })
      expect(html).toContain('object-cover')
      expect(html).not.toContain('object-contain')
    }
  })

  it('falls back to the deep paper behind a shot without a surface', () => {
    expect(show(ProjectCard, { item: { ...project, image: '/p/shot.png' }, lang: 'en' })).toContain('background:var(--paper-deep)')
  })
})

describe('SiteHeader', () => {
  const props = { labels: labels.en, lang: 'en' as const, otherLang: 'fr' as const, path: 'work/' }

  it('cuts a compound family name so a small screen can drop its end', () => {
    const html = show(SiteHeader, { ...props, name: 'Romain Racamier-Lafon' })
    expect(html).toContain('Racamier')
    expect(html).toContain('max-xs:hidden')
    expect(html).toContain('href="/fr/work/"')
  })

  it('sends the experiences, the projects and the studies to their own view of the timeline', () => {
    const html = show(SiteHeader, { ...props, name: 'Jane Doe' })
    expect(html).toContain('href="/en/timeline/?show=work"')
    expect(html).toContain('href="/en/timeline/?show=perso"')
    expect(html).toContain('href="/en/timeline/?show=education"')
    expect(html).not.toContain('#education')
  })

  it('keeps a simple name whole', () => {
    const html = show(SiteHeader, { ...props, name: 'Jane Doe' })
    expect(html).toContain('Jane')
    expect(html).not.toContain('max-xs:hidden')
  })
})

describe('SiteFooter', () => {
  const props = { email: 'me@example.com', lang: 'en' as const, name: 'Jane Doe', otherLang: 'fr' as const, path: '', profiles: [{ network: 'GitHub', url: 'https://github.com/jane' }], year: 2030 }

  it('shows my company when I have one, with the legal mentions and the year', () => {
    const html = show(SiteFooter, { ...props, company: 'Acme' })
    expect(html).toContain('at Acme')
    expect(html).toContain('© 2030 Jane Doe')
    expect(html).toContain('SIREN')
    expect(html).toContain('href="https://github.com/jane"')
    expect(html).toContain('mailto:me@example.com')
  })

  it('sends the experiences, the projects and the studies to their own view of the timeline', () => {
    const html = show(SiteFooter, props)
    expect(html).toContain('href="/en/timeline/?show=work"')
    expect(html).toContain('href="/en/timeline/?show=perso"')
    expect(html).toContain('href="/en/timeline/?show=education"')
    expect(html).not.toContain('#education')
  })

  it('shows no company when I have none', () => {
    expect(show(SiteFooter, props)).not.toContain(' at ')
  })
})

describe.each(languages)('the pages in %s', lang => {
  it('shows the home page with every section', () => {
    const html = show(HomePage, { lang, today })
    for (const id of ['work', 'projects', 'skills', 'education', 'contact', 'about']) expect(html).toContain(`id="${id}"`)
    expect(html).toContain('data-portrait')
    for (const name of ['HomePage', 'Hero', 'LogoStrip', 'Figures', 'WorkSection', 'WorkCard', 'ProjectsSection', 'ProjectCard', 'SkillsSection', 'EducationSection', 'Contact', 'Terminal']) expect(html).toContain(`data-component="${name}"`)
  })

  it('shows the full list of jobs and the full list of projects', () => {
    expect(show(WorkPage, { lang, today })).toContain(`href="/${lang}/#work"`)
    const projects = show(ProjectsPage, { lang, today })
    expect(projects).toContain(`href="/${lang}/#projects"`)
  })

  it('shows the page of every job', () => {
    for (const experience of buildExperiences(lang, today)) expect(show(ExperiencePage, { experience, lang })).toContain(experience.headline.replaceAll('&', '&amp;').replaceAll("'", '&#x27;').slice(0, 10))
  })
})

describe('ExperiencePage', () => {
  const bare: Experience = { achievements: ['did a thing'], caption: 'Acme', environment: [], headline: 'A job', period: '2020', position: 'Dev', slug: 'acme' }

  it('shows only what the job has', () => {
    const html = show(ExperiencePage, { experience: bare, lang: 'en' })
    expect(html).toContain('did a thing')
    expect(html).not.toContain('<img')
    expect(html).not.toContain(labels.en.results)
    expect(html).not.toContain(labels.en.environment)
    expect(html).not.toContain('Next')
  })

  it('shows the logo, the summary, the cover, the results, the tools and the way to the neighbours of a full job', () => {
    const full = {
      ...bare,
      contract: 'Freelance',
      environment: ['Vue'],
      image: '/cv/shot.png',
      imagePosition: 'center',
      impact: 'it went well',
      location: 'Paris',
      logo: '/cv/icons/logo-amdocs.svg',
      next: { caption: 'Next job', slug: 'next' },
      previous: { caption: 'Old job', slug: 'old' },
      summary: 'a summary',
      website: 'https://www.acme.example',
    }
    const html = show(ExperiencePage, { experience: full, lang: 'en' })
    for (const expected of [
      'logo-amdocs',
      'a summary',
      '/cv/shot.png',
      'it went well',
      '>Vue<',
      'Paris',
      'Freelance',
      'href="/en/experiences/next/"',
      'href="/en/experiences/old/"',
      'href="https://www.acme.example"',
      '>acme.example<',
      labels.en.experienceWebsite,
    ])
      expect(html).toContain(expected)
  })

  it('has a resume for the test to lean on', () => {
    expect(resumes.en.work).not.toHaveLength(0)
  })
})
