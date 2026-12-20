import { describe, expect, it } from 'vitest'
import { JourneyCard } from '../components/journey-card.tsx'
import { JourneyCity } from '../components/journey-city.tsx'
import { JourneyCredits } from '../components/journey-credits.tsx'
import { JourneyDetail } from '../components/journey-detail.tsx'
import { JourneyPage } from '../components/journey-page.tsx'
import { JourneyProject } from '../components/journey-project.tsx'
import { JourneyQuote } from '../components/journey-quote.tsx'
import { JourneyStep } from '../components/journey-step.tsx'
import { JourneyToggle } from '../components/journey-toggle.tsx'
import { journeyLabels } from '../site/journey-labels.ts'
import { show } from './site-render.ts'

const card = { external: false, href: '/en/experiences/x/', meta: 'Client · 2025', read: 'Read the experience', title: 'Title' }
const names = { all: 'All', education: 'Studies', perso: 'Personal', work: 'Work' }

describe('JourneyCity', () => {
  it('shows the name of the city over its photo', () => {
    const html = show(JourneyCity, { city: 'Nantes', delays: {}, has: { education: true, perso: true, work: true } })
    expect(html).toContain('animate-rise')
    expect(html).toContain('journey-delay')
    expect(html).toContain('Nantes')
    expect(html).toContain('src="/cities/nantes.webp"')
    expect(html).toContain('alt=""')
    expect(html).toContain('data-journey-city')
    expect(html).toContain('aria-pressed="false"')
    expect(html).toContain('data-folds=""')
  })

  it('folds away in each view where nothing happens in the city', () => {
    const html = show(JourneyCity, { city: 'Rennes', delays: {}, has: { education: false, perso: false, work: false } })
    expect(html).toContain('data-folds="education perso work"')
  })
})

describe('JourneyProject', () => {
  const row = { card, code: 'https://github.com/Shuunen/jozzo', description: 'A puzzle', kind: 'project', title: 'Jozzo', url: '/en/perso/jozzo/', year: 2023 } as const

  it('links the title to its page, in the same tab, and hides itself when only the jobs are shown', () => {
    const html = show(JourneyProject, { code: 'Source code', delays: {}, label: 'Side project', row })
    expect(html).toContain('href="/en/perso/jozzo/"')
    expect(html).toContain('2023')
    expect(html).toContain('Side project')
    expect(html).toContain('GitHub')
    expect(html).toContain('href="https://github.com/Shuunen/jozzo"')
    expect(html).toContain('Source code')
    expect(html).toContain('link-project')
    expect(html.match(/_blank/gu)).toHaveLength(1)
    expect(html).toContain('data-folds="education work"')
  })
})

describe('JourneyStep', () => {
  const base = { card, kind: 'step', label: 'Client', study: false, text: 'What I did', year: 2025 } as const

  it('shows the employer on the left with its link, and the client linked on the right', () => {
    const html = show(JourneyStep, { delays: {}, row: { ...base, employer: { meta: 'Freelance', name: 'HumaCode', url: 'https://humacode.fr' }, name: 'Eu-Lisa', url: '/en/experiences/eu-lisa/' } })
    expect(html).toContain('href="https://humacode.fr"')
    expect(html).toContain('Freelance')
    expect(html).toContain('href="/en/experiences/eu-lisa/"')
    expect(html.match(/_blank/gu)).toHaveLength(1)
    expect(html).toContain('data-kind="step"')
    expect(html).toContain('text-accent')
    expect(html).not.toContain('text-study')
    expect(html).not.toContain('link-study')
    expect(html).toContain('data-folds="education perso"')
  })

  it('folds a study away in every mode but everything and the studies', () => {
    const html = show(JourneyStep, { delays: {}, row: { ...base, label: 'Degree', study: true } })
    expect(html).toContain('data-kind="study"')
    expect(html).toContain('text-study')
    expect(html).toContain('link-study')
    expect(html).not.toContain('py-1 text-2xl text-accent')
    expect(html).toContain('data-folds="perso work"')
  })

  it('shows an employer or a client without a link as plain text', () => {
    const html = show(JourneyStep, { delays: {}, row: { ...base, employer: { meta: 'Higher education', name: 'IIA Laval' }, name: 'Someone' } })
    expect(html).not.toContain('<a class="link-line')
    expect(html).toContain('IIA Laval')
    expect(html).toContain('Someone')
  })

  it('shows a line without a name, like a diploma, as one sentence and nothing on the left', () => {
    const html = show(JourneyStep, { delays: {}, row: { ...base, label: 'Degree', text: 'A master' } })
    expect(html).toContain('A master')
    expect(html).not.toContain('<a class="link-line')
  })

  it('rises after the lines above it, each line a little later', () => {
    const html = show(JourneyStep, { delays: { '--delay-all': '360ms', '--delay-work': '120ms' }, row: base })
    expect(html).toContain('--delay-all:360ms')
    expect(html).toContain('--delay-work:120ms')
    expect(html).toContain('animate-rise')
    expect(html).toContain('journey-delay')
  })

  it('links the sentence of a diploma to its page when it has one', () => {
    const html = show(JourneyStep, { delays: {}, row: { ...base, label: 'Degree', text: 'A master', url: 'https://example.com/master' } })
    expect(html).toContain('href="https://example.com/master"')
    expect(html).toContain('A master</a>')
  })
})

describe('JourneyToggle', () => {
  it('presses the current mode and gives every mode the address it puts in the bar', () => {
    const html = show(JourneyToggle, { current: 'work', detail: { name: 'Detailed', on: false }, label: 'Show', names })
    expect(html).toContain('aria-label="Show"')
    expect(html.match(/aria-pressed="true"/gu)).toHaveLength(1)
    for (const mode of ['all', 'work', 'perso', 'education']) expect(html).toContain(`data-journey-mode="${mode}"`)
  })

  it('adds a button for the detailed view, pressed when the page opens on it', () => {
    expect(show(JourneyToggle, { current: 'all', detail: { name: 'Detailed', on: false }, label: 'Show', names })).toContain('data-journey-view')
    const html = show(JourneyToggle, { current: 'all', detail: { name: 'Detailed', on: true }, label: 'Show', names })
    expect(html).toContain('aria-label="Detailed"')
    expect(html.match(/aria-pressed="true"/gu)).toHaveLength(2)
  })

  it('slides one highlight under the pressed button, navy on everything, a soft tint of the color of each filter, and starts on the mode of the page', () => {
    const html = show(JourneyToggle, { current: 'education', detail: { name: 'Detailed', on: true }, label: 'Show', names })
    expect(html).toContain('data-mode="education"')
    expect(html.match(/aria-hidden="true"/gu)).toHaveLength(2)
    for (const variant of ['mode-work:left-1/4', 'mode-work:bg-accent/15', 'mode-perso:left-1/2', 'mode-perso:bg-project/15', 'mode-education:bg-study/15', 'mode-education:left-3/4']) expect(html).toContain(variant)
  })
})

describe('JourneyQuote', () => {
  const quotes = { all: 'From *work-study* to *tech lead*.', education: 'All *learned*.', perso: 'Code *for fun*.', work: 'Missions *for clients*.' }

  it('puts the accent words of the sentence in the accent color between a big opening quote and a closing one', () => {
    const html = show(JourneyQuote, { current: 'all', quotes })
    expect(html.match(/<em class="text-accent not-italic">/gu)).toHaveLength(5)
    expect(html).toContain('work-study')
    expect(html).not.toContain('*')
    expect(html).toContain('“')
    expect(html).toContain('”')
  })

  it('holds one sentence per mode and shows only the one of the mode of the page', () => {
    const html = show(JourneyQuote, { current: 'perso', quotes })
    expect(html).toContain('data-mode="perso"')
    for (const variant of ['mode-all:block', 'mode-work:block', 'mode-perso:block', 'mode-education:block']) expect(html).toContain(variant)
    expect(html.match(/<p /gu)).toHaveLength(4)
  })
})

describe('JourneyCredits', () => {
  it('credits every photo with its author, its source and the licence of the one that has one', () => {
    const html = show(JourneyCredits, { note: 'Cropped', title: 'Photo credits' })
    for (const author of ['Konevi', 'christels', 'Thanh Ly', 'Mayenne communauté']) expect(html).toContain(author)
    expect(html).toContain('CC BY-SA 4.0')
    expect(html).toContain('Cropped')
  })
})

describe('JourneyPage', () => {
  it('opens on everything and holds the rows, the toggle and the credits', () => {
    const html = show(JourneyPage, { lang: 'fr' })
    expect(html).toContain('data-mode="all"')
    expect(html).toContain(journeyLabels.fr.journeyTitle)
    expect(html).toContain('data-component="JourneyQuote"')
    expect(html).toContain('au même endroit')
    expect(html).toContain('de client en client')
    expect(html).toContain('pour le plaisir')
    expect(html).toContain('tout ce que j’ai appris')
    expect(html).toContain('data-kind="city"')
    expect(html).toContain('data-kind="project"')
    expect(html).toContain('data-kind="step"')
    expect(html).toContain(journeyLabels.fr.journeyCredits)
  })
})

describe('JourneyCard', () => {
  const full = { ...card, chips: ['React', 'PWA'], image: { position: 'left top', src: '/work/a.avif' }, logo: '/cv/icons/logo-niji.svg', metric: { label: 'people', value: '4' }, text: 'Some words' }

  it('puts the picture beside the words, with the logo, the figure and a link that stays on the site', () => {
    const html = show(JourneyCard, { card: full })
    expect(html).toContain('href="/en/experiences/x/"')
    expect(html).not.toContain('_blank')
    expect(html).toContain('src="/work/a.avif"')
    expect(html).toContain('object-position:left top')
    expect(html).toContain('logo-niji.svg')
    expect(html).toContain('Some words')
    expect(html).toContain('>PWA</li>')
    expect(html).toContain('Client · 2025')
    expect(html).toContain('Read the experience →')
    expect(html).toContain('<b class="mr-1 font-display text-base font-extrabold">4</b>')
  })

  it('fills the width without a picture, and opens a link out of the site in a new tab', () => {
    const html = show(JourneyCard, { card: { ...card, external: true, href: 'https://acme.tld' } })
    expect(html).not.toContain('<img')
    expect(html).toContain('md:col-span-5')
    expect(html).toContain('target="_blank"')
    expect(html).toContain('Read the experience ↗')
  })

  it('is not a link when it leads nowhere', () => {
    const html = show(JourneyCard, { card: { ...card, href: undefined } })
    expect(html).not.toContain('<a class="link-line')
    expect(html).not.toContain('Read the experience')
  })
})

describe('JourneyDetail', () => {
  it.each([
    ['accent', 'bg-accent', 'text-accent'],
    ['project', 'bg-project', 'text-project'],
    ['study', 'bg-study', 'text-study'],
  ] as const)('shows the year and the card of a %s row with its own color', (tone, dot, year) => {
    const html = show(JourneyDetail, { card, tone, year: 2024 })
    expect(html).toContain('journey-detail')
    expect(html).toContain(dot)
    expect(html).toContain(year)
    expect(html).toContain('2024')
    expect(html).toContain('data-component="JourneyCard"')
  })
})
