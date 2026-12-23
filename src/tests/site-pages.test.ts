import { DetailShot } from '../components/detail-shot.tsx'
import { EducationSection } from '../components/education-section.tsx'
import { ExperiencePage } from '../components/experience-page.tsx'
import { HomePage } from '../components/home-page.tsx'
import { ProjectCard } from '../components/project-card.tsx'
import { ProjectPage } from '../components/project-page.tsx'
import { SiteFooter } from '../components/site-footer.tsx'
import { SiteHeader } from '../components/site-header.tsx'
import { SkillsSection } from '../components/skills-section.tsx'
import { WorkCard } from '../components/work-card.tsx'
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

  it('shows the readable name, the year over the shot and the two first technologies', () => {
    const html = show(ProjectCard, { item: { ...project, caption: 'logo-tester', image: '/p/shot.png', tags: ['React', 'TypeScript', 'Tailwind'], title: 'Logo Tester', year: 2026 }, lang: 'en' })
    expect(html).toContain('>Logo Tester</h3>')
    expect(html).not.toContain('logo-tester</h3>')
    expect(html).toContain('>2026</span>')
    expect(html).toContain('React')
    expect(html).toContain('TypeScript')
    expect(html).not.toContain('Tailwind')
  })

  it('falls back to the caption and shows no technologies when there are none', () => {
    const html = show(ProjectCard, { item: { ...project, caption: 'jozzo' }, lang: 'en' })
    expect(html).toContain('>jozzo</h3>')
    expect(html).not.toContain('<ul')
  })

  it('falls back to the deep paper behind a shot without a surface', () => {
    expect(show(ProjectCard, { item: { ...project, image: '/p/shot.png' }, lang: 'en' })).toContain('background:var(--paper-deep)')
  })
})

describe('SiteHeader', () => {
  const props = { labels: labels.en, lang: 'en' as const, path: 'experiences/acme/' }

  it('cuts a compound family name so a small screen can drop its end', () => {
    const html = show(SiteHeader, { ...props, name: 'Romain Racamier-Lafon' })
    expect(html).toContain('Racamier')
    expect(html).toContain('max-xs:hidden')
    expect(html).toContain('href="/fr/experiences/acme/"')
  })

  it('sends the experiences, the projects and the studies to their own view of the timeline', () => {
    const html = show(SiteHeader, { ...props, name: 'Jane Doe' })
    expect(html).toContain('href="/en/timeline/?show=work"')
    expect(html).toContain('href="/en/timeline/?show=perso"')
    expect(html).toContain('href="/en/timeline/?show=education"')
    expect(html).not.toContain('#education')
  })

  it('writes work experience in full from a wide screen up and shortens it where the bar is tight', () => {
    const html = show(SiteHeader, { ...props, name: 'Jane Doe' })
    expect(html).toContain('<span class="lg:hidden">Work</span>')
    expect(html).toContain('<span class="hidden lg:inline">Work experience</span>')
  })

  it('underlines no link by itself, the timeline does it from the filter', () => {
    for (const path of ['', 'experiences/acme/', 'perso/jozzo/']) expect(show(SiteHeader, { ...props, name: 'Jane Doe', path })).not.toContain('aria-current="page"')
  })

  it('shows the languages as text, the current one in bold and the other one as a link to the same page', () => {
    const html = show(SiteHeader, { ...props, name: 'Jane Doe' })
    expect(html).toContain('<b aria-current="true" class="text-ink">EN</b>')
    expect(html).toMatch(/<a aria-label="Français"[^>]*href="\/fr\/experiences\/acme\/" hrefLang="fr">FR<\/a>/u)
    expect(show(SiteHeader, { ...props, labels: labels.fr, lang: 'fr', name: 'Jane Doe' })).toContain('<b aria-current="true" class="text-ink">FR</b>')
  })

  it('sends the contact link to the contact area of the page itself, every page has one', () => {
    for (const path of ['', 'experiences/acme/']) expect(show(SiteHeader, { ...props, name: 'Jane Doe', path })).toContain('href="#contact"')
  })

  it('keeps a simple name whole', () => {
    const html = show(SiteHeader, { ...props, name: 'Jane Doe' })
    expect(html).toContain('Jane')
    expect(html).not.toContain('max-xs:hidden')
  })
})

describe('SiteFooter', () => {
  const props = {
    contact: {
      links: [
        { href: 'mailto:me@example.com', label: 'Write me', primary: true },
        { href: 'https://github.com/jane', label: 'GitHub' },
      ],
      terminal: { inputLabel: 'cmd', replies: { help: 'hi' }, unknown: '?' },
    },
    email: 'me@example.com',
    lang: 'en' as const,
    name: 'Jane Doe',
    otherLang: 'fr' as const,
    path: '',
    profiles: [{ network: 'GitHub', url: 'https://github.com/jane' }],
    year: 2030,
  }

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

  it('opens the links to other sites in a new tab, not the email nor the pages of the site', () => {
    const anchors = show(SiteFooter, props).match(/<a [^>]*>/gu) ?? []
    const outside = anchors.filter(anchor => /href="https?:/u.test(anchor))
    expect(outside.length).toBeGreaterThan(0)
    for (const anchor of anchors) expect(anchor.includes('target="_blank"')).toBe(outside.includes(anchor))
  })

  it('starts with the contact area, its buttons and its terminal, whatever the page', () => {
    const html = show(SiteFooter, props)
    expect(html.indexOf('data-component="Contact"')).toBeLessThan(html.indexOf('data-component="FooterAbout"'))
    expect(html).toContain('id="contact"')
    expect(html).toContain('Write me')
    expect(html).toContain('data-component="Terminal"')
  })

  it('shows no company when I have none', () => {
    expect(show(SiteFooter, props)).not.toContain(' at ')
  })
})

describe.each(languages)('the pages in %s', lang => {
  it('shows the home page with every section', () => {
    const html = show(HomePage, { lang, today })
    for (const id of ['work', 'projects', 'skills', 'education', 'about']) expect(html).toContain(`id="${id}"`)
    expect(html).toContain('data-portrait')
    for (const title of [labels[lang].latestWork, labels[lang].latestProjects, labels[lang].journeyCta]) expect(html).toContain(title)
    expect(html).toContain(`href="/${lang}/timeline/"`)
    for (const name of ['HomePage', 'Hero', 'LogoStrip', 'Figures', 'WorkSection', 'WorkCard', 'ProjectsSection', 'ProjectCard', 'MoreCard', 'SkillsSection', 'EducationSection']) expect(html).toContain(`data-component="${name}"`)
  })

  it('leads the more cards of the home page to the timeline, filtered on what they hold', () => {
    const html = show(HomePage, { lang, today })
    expect(html).toContain(`href="/${lang}/timeline/?show=work"`)
    expect(html).toContain(`href="/${lang}/timeline/?show=perso"`)
    expect(html).not.toContain(`href="/${lang}/work/"`)
    expect(html).not.toContain(`href="/${lang}/perso/"`)
  })

  it('keeps h3 for the cards of the home page', () => {
    expect(show(HomePage, { lang, today })).toContain('<h3 class="text-2xl')
  })

  it('shows the page of every job', () => {
    for (const experience of buildExperiences(lang, today)) expect(show(ExperiencePage, { experience, lang })).toContain(experience.headline.replaceAll('&', '&amp;').replaceAll("'", '&#x27;').slice(0, 10))
  })
})

describe('DetailShot', () => {
  it('gives a svg the bar of a player, hidden until the script knows the svg moves', () => {
    const html = show(DetailShot, { alt: 'A demo', className: 'rounded', lang: 'en', source: '/projects/demo.svg' })
    expect(html).toContain('<object')
    expect(html).toContain('data-shot-bar')
    expect(html).toContain('Play the animation')
    expect(show(DetailShot, { alt: 'Une démo', className: 'rounded', lang: 'fr', source: '/projects/demo.svg' })).toContain('Lancer l’animation')
  })

  it('keeps a picture that is not a svg a plain 4:3 image', () => {
    const html = show(DetailShot, { alt: 'A shot', className: 'rounded', lang: 'en', source: '/projects/shot.avif' })
    expect(html).toContain('<img')
    expect(html).toContain('aspect-4/3')
    expect(html).not.toContain('data-shot-bar')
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

describe('ProjectPage', () => {
  const bare: TimelineItem = { caption: 'tool', detail: 'Does a thing', id: 'tool', kind: 'project', period: '2024', tag: 'Side project', year: 2024 }

  it('shows only what the project has', () => {
    const html = show(ProjectPage, { item: bare, lang: 'en' })
    expect(html).toContain('Does a thing')
    expect(html).not.toContain('<img')
    expect(html).not.toContain('GitHub')
    expect(html).not.toContain('<li')
    expect(html).not.toContain(labels.en.projectLive)
  })

  it('titles the page with the readable name of the project when it has one', () => {
    expect(show(ProjectPage, { item: { ...bare, title: 'The Tool' }, lang: 'en' })).toContain('>The Tool</h1>')
    expect(show(ProjectPage, { item: bare, lang: 'en' })).toContain('>tool</h1>')
  })

  it('shows the technologies, the links and the picture in a browser window of a full project', () => {
    const full = { ...bare, app: 'https://www.tool.app/', image: '/projects/tool.avif', link: 'https://github.com/me/tool' }
    const html = show(ProjectPage, { item: full, lang: 'fr', tags: ['React', 'PWA'] })
    expect(html).toContain('>PWA</li>')
    expect(html).toContain('href="https://github.com/me/tool"')
    expect(html).toContain(labels.fr.projectLive)
    expect(html).toContain('>tool.app</a>')
    expect(show(ProjectPage, { item: { ...full, app: '/fr/apps/tool/' }, lang: 'fr' })).toContain('href="/fr/apps/tool/">/fr/apps/tool/</a>')
    expect(html).toContain('data-component="BrowserFrame"')
    expect(html).toContain('src="/projects/tool.avif"')
  })

  it('reads the repository in the window of a project without an app', () => {
    const html = show(ProjectPage, { item: { ...bare, image: '/projects/tool.avif', link: 'https://github.com/me/tool' }, lang: 'en' })
    expect(html).toContain('https://github.com/me/tool</span>')
  })

  it('reads the name in the window of a project without an app nor a repository', () => {
    expect(show(ProjectPage, { item: { ...bare, image: '/projects/tool.avif' }, lang: 'en' })).toContain('>tool</span>')
  })
})

describe('SkillsSection', () => {
  const groups = [
    {
      chips: [
        { daily: true, name: 'React' },
        { daily: false, name: 'Vue' },
      ],
      name: 'Front-end',
    },
    {
      chips: [
        { daily: true, name: 'Vitest' },
        { daily: false, name: 'Jest' },
      ],
      name: 'Tests',
    },
  ]

  it('shows the tools of every day as chips with a star, whatever their group, and the others as one line of text', () => {
    const html = show(SkillsSection, { groups, lang: 'en' })
    expect(html).toContain(labels.en.skillsEveryDay)
    expect(html).toContain(labels.en.skillsAlsoUsed)
    expect(html.match(/<li/gu)).toHaveLength(2)
    expect(html.match(/★/gu)).toHaveLength(2)
    expect(html).toContain('Vue · Jest')
  })
})

describe('EducationSection', () => {
  it('draws a dot per diploma on a line, with the years, the diploma and the school', () => {
    const diplomas = [{ ...item, caption: 'IUT Laval', detail: 'DUT Networks', id: 'iut-2007', kind: 'education', period: '2007 - 2009' }] as TimelineItem[]
    const html = show(EducationSection, { items: diplomas, lang: 'en' })
    expect(html).toContain('id="iut-2007"')
    expect(html).toContain('2007 - 2009')
    expect(html).toContain('>DUT Networks</h3>')
    expect(html).toContain('IUT Laval')
    expect(html).toContain('rounded-full bg-accent')
  })
})
