import { createElement } from 'react'
import { describe, expect, it } from 'vitest'
import { BackLink } from '../components/back-link.tsx'
import { Button } from '../components/button.tsx'
import { CardGrid } from '../components/card-grid.tsx'
import { Card } from '../components/card.tsx'
import { Chip } from '../components/chip.tsx'
import { Container } from '../components/container.tsx'
import { EuFlag } from '../components/eu-flag.tsx'
import { Eyebrow } from '../components/eyebrow.tsx'
import { Figures } from '../components/figures.tsx'
import { Hero } from '../components/hero.tsx'
import { LogoStrip } from '../components/logo-strip.tsx'
import { SectionHead } from '../components/section-head.tsx'
import { Terminal } from '../components/terminal.tsx'
import { ThemeToggle } from '../components/theme-toggle.tsx'
import type { FigureIcon } from '../site/home.ts'
import { show } from './site-render.ts'

describe('Container', () => {
  it('is a div by default and takes the tag, the classes and the anchor it is given', () => {
    expect(show(Container, { children: 'a' })).toBe('<div class="mx-auto max-w-site px-8" data-component="Container">a</div>')
    expect(show(Container, { as: 'section', children: 'a', className: 'pt-4', id: 'work' })).toBe('<section class="mx-auto max-w-site px-8 pt-4" data-component="Container" id="work">a</section>')
  })
})

describe('Eyebrow and BackLink', () => {
  it('shows the text of an eyebrow', () => {
    expect(show(Eyebrow, { children: 'Strasbourg' })).toContain('>Strasbourg</p>')
  })

  it('links the back link to its target', () => {
    expect(show(BackLink, { children: 'Back', href: '/en/' })).toContain('href="/en/"')
  })
})

describe('Button', () => {
  it('is solid by default, without a download arrow', () => {
    const html = show(Button, { children: 'Hello', href: '#contact' })
    expect(html).toContain('bg-paper bg-linear-to-t from-ink to-ink/75 text-on-ink')
    expect(html).not.toContain('<svg')
  })

  it('can be ghost with a download arrow', () => {
    const html = show(Button, { children: 'CV', download: true, href: '/cv.pdf', variant: 'ghost' })
    expect(html).toContain('from-ink/10 to-transparent')
    expect(html).toContain('<svg')
  })
})

describe('SectionHead', () => {
  it('shows only a title by default, as a second level title', () => {
    const html = show(SectionHead, { title: 'Work' })
    expect(html).toContain('>Work</h2>')
    expect(html).not.toContain('<a')
    expect(html).not.toContain('<p')
  })

  it('can show a first level title, a link and a note', () => {
    const html = show(SectionHead, { href: '/en/work/', level: 'h1', link: 'See all', note: 'a note', title: 'Work' })
    expect(html).toContain('<h1')
    expect(html).toContain('href="/en/work/"')
    expect(html).toContain('See all →')
    expect(html).toContain('a note')
  })
})

describe('Chip', () => {
  it('stays still and small in a card, and moves when it is a tool of the skills', () => {
    expect(show(Chip, { children: 'Vue', compact: true })).toContain('text-xs')
    expect(show(Chip, { children: 'Vue', compact: true })).not.toContain('hover:')
    expect(show(Chip, { children: 'Vue' })).toContain('hover:-translate-y-1')
  })

  it('carries a star only when it is a tool of every day', () => {
    expect(show(Chip, { children: 'Vitest', daily: true })).toContain('★')
    expect(show(Chip, { children: 'Jest' })).not.toContain('★')
  })
})

describe('Card', () => {
  it('shows the shot only when there is one', () => {
    const base = { href: '/en/', meta: 'meta', read: 'Read', title: 'Title' }
    expect(show(Card, { ...base, children: 'text', shot: createElement('img', { alt: '', src: '/a.png' }) })).toContain('<img')
    expect(show(Card, base)).not.toContain('<img')
  })

  it('lays the cards out in a grid', () => {
    expect(show(CardGrid, { children: 'x' })).toContain('grid-cols-3')
  })
})

describe('EuFlag', () => {
  it('draws the pole, the cloth and twelve stars with an accessible label', () => {
    const html = show(EuFlag, { label: 'European Union' })
    expect(html).toContain('aria-label="European Union"')
    expect(html.match(/<circle r="0.85"/gu)).toHaveLength(12)
  })
})

const journey = { href: '/en/timeline/', label: 'See my journey' }

describe('LogoStrip and Figures', () => {
  it('shows every logo with its name', () => {
    const html = show(LogoStrip, { label: 'Worked with', logos: [{ href: 'https://www.amdocs.com', name: 'Amdocs', src: '/cv/icons/logo-amdocs.svg' }] })
    expect(html).toContain('alt="Amdocs"')
    expect(html).toContain('aria-label="Worked with"')
  })

  it('links every logo to the site of its company', () => {
    const html = show(LogoStrip, { label: 'Worked with', logos: [{ href: 'https://www.amdocs.com', name: 'Amdocs', src: '/cv/icons/logo-amdocs.svg' }] })
    expect(html).toMatch(/<a [^>]*href="https:\/\/www\.amdocs\.com"[^>]*><img [^>]*alt="Amdocs"/u)
  })

  it('evens the height of a logo without size out from its ratio', () => {
    const html = show(LogoStrip, { label: 'Worked with', logos: [{ href: 'https://www.amdocs.com', name: 'Amdocs', src: '/cv/icons/logo-amdocs.svg' }] })
    expect(html).toMatch(/style="height:\d+px"/u)
  })

  it('enforces the height asked for a logo instead of the even one', () => {
    const html = show(LogoStrip, { label: 'Worked with', logos: [{ height: 50, href: 'https://www.amdocs.com', name: 'Amdocs', src: '/cv/icons/logo-amdocs.svg' }] })
    expect(html).toContain('style="height:50px"')
  })

  it('turns a knockout logo inside out and leaves the others alone', () => {
    const logos = [
      { href: 'https://www.niji.fr', knockout: true, name: 'Niji', src: '/cv/icons/logo-niji.svg' },
      { href: 'https://www.amdocs.com', knockout: false, name: 'Amdocs', src: '/cv/icons/logo-amdocs.svg' },
    ]
    const html = show(LogoStrip, { label: 'Worked with', logos })
    expect(html.match(/filter:url\(#logo-knockout\)/gu)).toHaveLength(2)
    expect(html).toContain('<filter')
  })

  it('shows the label as the visible title of the row', () => {
    const html = show(LogoStrip, { label: 'Worked with', logos: [{ href: 'https://www.amdocs.com', name: 'Amdocs', src: '/cv/icons/logo-amdocs.svg' }] })
    expect(html).toMatch(/<p [^>]*>Worked with<\/p>/u)
  })

  it('loops the row with a twin that assistive technologies and the keyboard skip', () => {
    const html = show(LogoStrip, { label: 'Worked with', logos: [{ href: 'https://www.amdocs.com', name: 'Amdocs', src: '/cv/icons/logo-amdocs.svg' }] })
    expect(html.match(/<ul /gu)).toHaveLength(2)
    expect(html.match(/alt="Amdocs"/gu)).toHaveLength(1)
    expect(html.match(/aria-hidden="true"/gu)?.length).toBeGreaterThanOrEqual(2)
    expect(html.match(/tabindex="-1"/gu)).toHaveLength(1)
  })

  it('wraps the row and drops the twin when the visitor wants less motion', () => {
    const html = show(LogoStrip, { label: 'Worked with', logos: [{ href: 'https://www.amdocs.com', name: 'Amdocs', src: '/cv/icons/logo-amdocs.svg' }] })
    expect(html).toContain('motion-reduce:animate-none')
    expect(html).toContain('motion-reduce:hidden')
    expect(html).toContain('motion-reduce:flex-wrap')
    expect(html).toContain('motion-reduce:flex-initial')
  })

  const hints = { Jouve: 'Now called Luminess.' }
  const links = { Jouve: 'https://www.jouve.com' }
  const figures: { icon: FigureIcon; hints: Record<string, string>; label: string; links: Record<string, string>; note: string; suffix: string; value: number }[] = [
    { hints, icon: 'clock', label: 'years', links, note: 'At *Jouve* from *2009* up to today.', suffix: '', value: 17 },
    { hints: {}, icon: 'team', label: 'leads', links, note: '*8 lead roles* in a row.', suffix: '+', value: 8 },
  ]

  it('shows every figure with what the script needs to count it up', () => {
    const html = show(Figures, { figures, journey })
    expect(html).toContain('data-count="17"')
    expect(html).toContain('data-suffix="+"')
    expect(html).toContain('8+')
  })

  it('draws a pictogram and an arrow per figure, as a button of its own', () => {
    const html = show(Figures, { figures, journey })
    expect(html.match(/<button /gu)).toHaveLength(2)
    expect(html.match(/<svg /gu)).toHaveLength(4)
  })

  it('opens the first figure from the start, so its sentence is shown and the others are hidden', () => {
    const html = show(Figures, { figures, journey })
    expect(html.match(/aria-pressed="true"/gu)).toHaveLength(1)
    expect(html.match(/aria-pressed="false"/gu)).toHaveLength(1)
    expect(html).toMatch(/<p [^>]*data-figure-note="0"/u)
    expect(html).toMatch(/<p [^>]*aria-hidden="true"[^>]*data-figure-note="1"/u)
    expect(html).not.toMatch(/<p [^>]*aria-hidden="true"[^>]*data-figure-note="0"/u)
  })

  it('puts the accent words of a sentence forward and drops the asterisks', () => {
    const html = show(Figures, { figures, journey })
    expect(html).toContain('<em class="text-accent not-italic">2009</em>')
    expect(html).toContain('<em class="text-accent not-italic">8 lead\u00A0roles</em>')
    expect(html).not.toContain('*')
  })

  it('wraps a sentence in an opening and a closing quote, hidden from the screen readers', () => {
    const html = show(Figures, { figures, journey })
    expect(html.match(/aria-hidden="true"[^>]*>“/gu)).toHaveLength(2)
    expect(html.match(/aria-hidden="true"[^>]*>”/gu)).toHaveLength(2)
  })

  it('links the accent words that have a website and leaves the others as plain accents', () => {
    const html = show(Figures, { figures, journey })
    expect(html).toMatch(/<a [^>]*href="https:\/\/www.jouve.com"[^>]*rel="noopener noreferrer"[^>]*target="_blank"[^>]*>Jouve<\/a>/u)
    expect(html).not.toContain('>2009</a>')
  })

  it('adds a popover to a link whose name is not the one of its website, and none to the others', () => {
    const html = show(Figures, { figures, journey })
    expect(html).toContain('role="tooltip"')
    expect(html).toContain('data-figure-hint')
    expect(html).toContain('Now called Luminess.')
    expect(html.match(/role="tooltip"/gu)).toHaveLength(1)
    expect(html).toMatch(/aria-describedby="[^"]+"[^>]*href="https:\/\/www.jouve.com"/u)
  })

  it('ends with a call to action that leads to the timeline', () => {
    expect(show(Figures, { figures, journey })).toMatch(/href="\/en\/timeline\/"[^>]*>See my journey →/u)
  })

  it('keeps the links of a closed sentence out of the keyboard order', () => {
    const html = show(Figures, { figures, journey })
    expect(html).toMatch(/<p [^>]*data-figure-note="1"/u)
    expect(html.match(/ inert=""/gu)).toHaveLength(1)
  })
})

describe('Hero', () => {
  const props = { at: 'at', city: 'Strasbourg', cvPdf: '/cv.pdf', cvPdfLabel: 'Resume PDF', getInTouch: 'Get in touch', is: 'is', name: 'Jane Doe', role: 'Tech Lead', specialty: 'Engineer', tagline: 'I build' }

  it('shows the company and its flag when there is a current job in a European company', () => {
    const html = show(Hero, { ...props, company: 'Eu-Lisa', flagLabel: 'European Union' })
    expect(html).toContain('Eu-Lisa')
    expect(html).toContain('data-flag')
  })

  it('shows the company without a flag when it is not European', () => {
    const html = show(Hero, { ...props, company: 'Acme' })
    expect(html).toContain('Acme')
    expect(html).not.toContain('data-flag')
  })

  it('draws the portrait as a red disc with the head rising above it, above the title on a small screen', () => {
    const html = show(Hero, props)
    expect(html).toMatch(/data-tilt="true"><div class="[^"]*rounded-full bg-linear-to-t from-accent to-accent\/75[^"]*"><\/div><div class="[^"]*overflow-hidden rounded-b-full"><img alt="Jane Doe"/u)
    expect(html).toContain('max-md:order-first')
    expect(html).toContain('max-md:grid-cols-2')
  })

  it('shows no company without a current job', () => {
    const html = show(Hero, props)
    expect(html).not.toContain('<br/>at')
    expect(html).toContain('alt="Jane Doe"')
  })
})

describe('Terminal and ThemeToggle', () => {
  it('hands its replies to the script and stays hidden without it', () => {
    const html = show(Terminal, { data: { inputLabel: 'cmd', replies: { help: 'hi' }, unknown: '?' }, label: 'Terminal' })
    expect(html).toContain('hidden=""')
    expect(html).toContain('data-terminal=')
    expect(html).toContain('aria-label="Terminal"')
  })

  it('shows the moon and the sun on a button the script listens to', () => {
    const html = show(ThemeToggle, { label: 'Toggle theme' })
    expect(html).toContain('data-theme-toggle')
    expect(html.match(/<svg/gu)).toHaveLength(2)
  })
})
