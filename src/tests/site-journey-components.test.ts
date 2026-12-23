import { JourneyCard } from '../components/journey-card.tsx'
import { JourneyCity } from '../components/journey-city.tsx'
import { JourneyCredits } from '../components/journey-credits.tsx'
import { JourneyDetail } from '../components/journey-detail.tsx'
import { JourneyMeta } from '../components/journey-meta.tsx'
import { JourneyPage } from '../components/journey-page.tsx'
import { JourneyProject } from '../components/journey-project.tsx'
import { JourneyQuote } from '../components/journey-quote.tsx'
import { JourneyStep } from '../components/journey-step.tsx'
import { JourneyTitle } from '../components/journey-title.tsx'
import { JourneyToggle } from '../components/journey-toggle.tsx'
import { JourneyViewSwitch } from '../components/journey-view-switch.tsx'
import { journeyLabels } from '../site/journey-labels.ts'
import { show } from './site-render.ts'

const card = { external: false, href: '/en/experiences/x/', meta: 'Client · 2025', read: 'Read the experience', title: 'Title' }
const names = { all: 'All', education: 'Education', perso: 'Personal', work: 'Work' }
const longNames = { ...names, perso: 'Side projects', work: 'Work experience' }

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
  const row = { card, code: 'https://github.com/Shuunen/jozzo', description: 'A puzzle', host: 'GitHub', kind: 'project', title: 'Jozzo', url: '/en/perso/jozzo/', year: 2023 } as const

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

describe('JourneyMeta', () => {
  it.each([
    ['accent', 'text-accent'],
    ['project', 'text-project'],
    ['study', 'text-study'],
  ] as const)('shows the type of a %s row in its color, then the rest of the line, and only below the wide layout', (tone, color) => {
    const html = show(JourneyMeta, { children: ' · HumaCode', label: 'Client', tone })
    expect(html).toContain('data-component="JourneyMeta"')
    expect(html).toContain(color)
    expect(html).toContain('Client')
    expect(html).toContain('HumaCode')
    expect(html).toContain('md:hidden')
    expect(html).toContain('truncate')
  })
})

describe('JourneyStep', () => {
  const base = { card, employerName: 'HumaCode', kind: 'step', label: 'Client', study: false, text: 'What I did', year: 2025 } as const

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

  it.each([
    ['hides', true],
    ['keeps', false],
  ])('%s the employer in the view of the jobs when it repeats the line above: %s', (_name, repeated) => {
    const html = show(JourneyStep, { delays: {}, row: { ...base, employer: { meta: 'Freelance', name: 'HumaCode' }, repeated } })
    expect(html.includes('mode-work:hidden')).toBe(repeated)
  })

  it('tells the post and the duration, and does not repeat a post the employer already adds', () => {
    const html = show(JourneyStep, { delays: {}, row: { ...base, duration: '2 mois', employer: { meta: 'Lead tech', name: 'Niji' }, role: 'Lead Tech' } })
    expect(html).toContain('Lead Tech · 2 mois')
    expect(html).not.toContain('Lead tech')
  })

  it('puts the employer in place of the type on the line of a narrow screen, so it is not read as the client', () => {
    const html = show(JourneyStep, { delays: {}, row: { ...base, employer: { meta: 'Freelance', name: 'HumaCode' }, employerLabel: 'Employer', name: 'Eu-Lisa' } })
    expect(html).toContain('data-component="JourneyMeta"')
    expect(html).toContain('>Employer</span>')
    expect(html).toContain('· HumaCode · Freelance')
    expect(html).not.toContain('>Client</span>')
  })

  it('names the employer on the line of a step that does not show it on its left, like the second client of a run', () => {
    const html = show(JourneyStep, { delays: {}, row: { ...base, employerLabel: 'Employer', employerName: 'Niji', name: 'Auchan' } })
    expect(html).toContain('>Employer</span>')
    expect(html).toContain('· Niji')
    expect(html).not.toContain('>Client</span>')
  })

  it('gives a diploma without a name the same line under its title as a certification', () => {
    const html = show(JourneyStep, { delays: {}, row: { ...base, employer: { meta: 'Higher education', name: 'IIA Laval' }, employerName: 'IIA Laval', label: 'Degree', study: true, text: 'A master' } })
    expect(html).toContain('data-component="JourneyMeta"')
    expect(html).toContain('>Degree</span>')
    expect(html).toContain('· IIA Laval · Higher education')
  })

  it('does not call a school or an issuer an employer', () => {
    const html = show(JourneyStep, { delays: {}, row: { ...base, employer: { meta: 'Training', name: 'Institut Astree' }, employerName: 'Institut Astree', label: 'Certification', name: 'Active listening', study: true } })
    expect(html).toContain('· Institut Astree · Training')
    expect(html).not.toContain('>Employer<')
    expect(html).toContain('>Certification</span>')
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
  it('slides one pill behind the chips on a wide screen instead of filling each chip', () => {
    const html = show(JourneyToggle, { current: 'work', label: 'Show', longNames, names })
    expect(html).toContain('class="journey-pill')
    expect(html.match(/journey-pill/gu)).toHaveLength(1)
    expect(html).toContain('lg:aria-pressed:bg-transparent')
  })

  it('gives each chip a longer name on a tablet only', () => {
    const html = show(JourneyToggle, { current: 'all', label: 'Show', longNames, names })
    expect(html).toContain('<span class="md:hidden">Work</span>')
    expect(html).toContain('<span class="hidden md:inline">Work experience</span>')
    expect(html).toContain('<span class="hidden md:inline">Side projects</span>')
  })

  it('presses the current mode and gives every mode its button', () => {
    const html = show(JourneyToggle, { current: 'work', label: 'Show', longNames, names })
    expect(html).toContain('aria-label="Show"')
    expect(html.match(/aria-pressed="true"/gu)).toHaveLength(1)
    for (const mode of ['all', 'work', 'perso', 'education']) expect(html).toContain(`data-journey-mode="${mode}"`)
  })

  it('starts on the mode of the page and does not carry the detailed view, which has its own switch', () => {
    const html = show(JourneyToggle, { current: 'education', label: 'Show', longNames, names })
    expect(html).toContain('data-mode="education"')
    expect(html).not.toContain('data-journey-view')
  })

  it('gives every filter the color of what it shows, navy for everything and a soft tint for the three others once pressed', () => {
    const html = show(JourneyToggle, { current: 'all', label: 'Show', longNames, names })
    for (const variant of ['border-ink', 'aria-pressed:bg-ink', 'aria-pressed:bg-accent/15', 'aria-pressed:bg-project/15', 'aria-pressed:bg-study/15']) expect(html).toContain(variant)
  })
})

describe('JourneyViewSwitch', () => {
  it('names the detailed view, says what it adds and is pressed when the page opens on it', () => {
    const off = show(JourneyViewSwitch, { activeName: 'Compact view', hint: 'Screenshots', name: 'Detailed view', on: false })
    expect(off).toContain('data-journey-view')
    expect(off).toContain('Detailed view')
    expect(off).toContain('Screenshots')
    expect(off).toContain('aria-pressed="false"')
    expect(show(JourneyViewSwitch, { activeName: 'Compact view', hint: 'Screenshots', name: 'Detailed view', on: true })).toContain('aria-pressed="true"')
  })

  it('names the compact view instead of the detailed one while the detailed view is on, on a narrow screen only', () => {
    const html = show(JourneyViewSwitch, { activeName: 'Compact view', hint: 'Screenshots', name: 'Detailed view', on: false })
    expect(html).toContain('Compact view')
    expect(html.match(/<svg/gu)).toHaveLength(2)
    expect(html).toContain('group-aria-pressed:hidden lg:hidden')
    expect(html).toContain('hidden size-5 max-lg:group-aria-pressed:block')
    expect(html).toContain('max-lg:group-aria-pressed:hidden')
    expect(html).toContain('max-lg:group-aria-pressed:inline lg:hidden')
  })

  it('floats at the bottom right on a narrow screen and sits in its column on a wide one', () => {
    const html = show(JourneyViewSwitch, { activeName: 'a', hint: 'h', name: 'n', on: false })
    for (const variant of ['fixed', 'bottom-4', 'right-4', 'lg:static']) expect(html).toContain(variant)
    expect(html).toContain('lg:px-3.5')
  })
})

describe('JourneyTitle', () => {
  const titles = { all: 'My journey', education: 'My education', perso: 'My projects', work: 'My missions' }

  it('holds a single heading with one wording per mode and shows only the one of the mode of the page', () => {
    const html = show(JourneyTitle, { current: 'work', titles })
    expect(html.match(/<h1/gu)).toHaveLength(1)
    expect(html).toContain('data-mode="work"')
    for (const [mode, title] of Object.entries(titles)) {
      const [first = '', ...rest] = title.split(' ')
      expect(html).toContain(`mode-${mode}:block`)
      expect(html).toContain(`<span class="block">${first}</span> ${rest.join(' ')}</span>`)
    }
  })
})

describe('JourneyQuote', () => {
  const quotes = { all: 'From *work-study* to *tech lead*.', education: 'All *learned*.', perso: 'Code *for fun*.', work: 'Missions *for clients*.' }

  it('puts the accent words of the sentence in the accent color', () => {
    const html = show(JourneyQuote, { current: 'all', quotes })
    expect(html.match(/<em class="text-accent not-italic">/gu)).toHaveLength(5)
    expect(html).toContain('work-study')
    expect(html).not.toContain('*')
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
  it('opens on everything and holds the column with the filters and the detail switch, the rows and the credits', () => {
    const html = show(JourneyPage, { lang: 'fr' })
    expect(html).toContain('data-mode="all"')
    expect(html).toContain('<span class="block">Mon</span> parcours</span>')
    expect(html).toContain('data-component="JourneyQuote"')
    expect(html).toContain('data-journey-toggle')
    expect(html).toContain('data-journey-view')
    expect(html).not.toContain('data-component="BackLink"')
    expect(html).toContain('au même endroit')
    expect(html).toContain('travaillé')
    expect(html).toContain('pour le plaisir')
    expect(html).toContain('toujours en formation')
    expect(html).toContain('data-kind="city"')
    expect(html).toContain('data-kind="project"')
    expect(html).toContain('data-kind="step"')
    expect(html).toContain(journeyLabels.fr.journeyCredits)
  })
})

describe('JourneyCard', () => {
  const full = { ...card, image: { position: 'left top', src: '/work/a.avif' }, text: 'Some words' }

  it('puts the picture beside the words, with a link that stays on the site, and no logo, figure or tool', () => {
    const html = show(JourneyCard, { card: full })
    expect(html).toContain('href="/en/experiences/x/"')
    expect(html).not.toContain('_blank')
    expect(html).toContain('src="/work/a.avif"')
    expect(html).toContain('object-position:left top')
    expect(html).toContain('Some words')
    expect(html).toContain('Client · 2025')
    expect(html).toContain('Read the experience →')
    expect(html).not.toContain('<li')
    expect(html).not.toContain('<b ')
  })

  it('fills the width without a picture, and opens a link out of the site in a new tab', () => {
    const html = show(JourneyCard, { card: { ...card, external: true, href: 'https://acme.tld' } })
    expect(html).not.toContain('<img')
    expect(html).toContain('md:col-span-2')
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
    ['accent', 'text-accent'],
    ['project', 'text-project'],
    ['study', 'text-study'],
  ] as const)('shows the year of a %s row on the rail, in its own color, over the card', (tone, year) => {
    const html = show(JourneyDetail, { card, tone, year: 2024 })
    expect(html).toContain('journey-detail')
    expect(html).toContain(year)
    expect(html).toContain('2024')
    expect(html).toContain('mx-auto')
    expect(html).toContain('data-component="JourneyCard"')
  })

  it('has no dot beside the rail any more, the year sits on it', () => {
    expect(show(JourneyDetail, { card, tone: 'accent', year: 2024 })).not.toContain('journey-dot')
  })
})
