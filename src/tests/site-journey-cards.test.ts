import { describe, expect, it } from 'vitest'
import { createCards } from '../site/journey-cards.ts'
import { buildJourney } from '../site/journey.ts'
import { projects } from '../site/projects.ts'

describe(createCards, () => {
  const step = { id: 'x', label: 'client', text: 'Rebuilt the site', year: 2025 } as const

  it('leads a side project to its page, with its first picture and its description', () => {
    const card = createCards('en', projects).project({ description: 'Portfolio tracker', label: 'Side project', repo: 'invest', title: 'Invest', year: 2026 })
    expect(card).toMatchObject({ external: false, href: '/en/perso/invest/', meta: 'Side project · 2026', read: 'See the project', text: 'Portfolio tracker', title: 'Invest' })
    expect(card.image?.src).toBe('/projects/invest.jpg')
    expect(card.image?.position).toBe('left top')
  })

  it('shows no picture for a side project the list does not know', () => {
    expect(createCards('en', []).project({ description: 'x', label: 'Side project', repo: 'unknown', title: 'Unknown', year: 2020 }).image).toBeUndefined()
  })

  it('gives a job its screenshot, its logo and its figure on its first line, and only words on the next ones', () => {
    const cards = createCards('en', projects)
    const first = cards.step({ ...step, id: 'eu-lisa', name: 'Eu-Lisa', page: 'eu-lisa' }, 'Client')
    const next = cards.step({ ...step, id: 'eu-lisa-again', name: 'Eu-Lisa again', page: 'eu-lisa' }, 'Client')
    expect(first).toMatchObject({ external: false, href: '/en/experiences/eu-lisa/', read: 'Read the experience', text: 'Rebuilt the site', title: 'Eu-Lisa' })
    expect(first.image?.src).toBe('/work/eulisa.svg')
    expect(first.logo).toBe('/cv/icons/logo-eu-lisa.svg')
    expect(first.metric).toStrictEqual({ label: 'developers led', value: '8' })
    expect(first.meta).toBe('Client · 03/2025 – now')
    expect(first.chips).toHaveLength(4)
    expect(next.chips).toBeUndefined()
    expect(next.image).toBeUndefined()
    expect(next.metric).toBeUndefined()
    expect(next.meta).toBe(first.meta)
  })

  it('gives a client its own screenshot, and never shows the same picture twice', () => {
    const cards = createCards('en', projects)
    const enedis = cards.step({ ...step, id: 'enedis', name: 'Enedis', page: 'niji' }, 'Client')
    const again = cards.step({ ...step, id: 'enedis', name: 'Enedis', page: 'niji' }, 'Client')
    expect(enedis.image?.src).toBe('/work/enedis-01-w800.avif')
    expect(again.image).toBeUndefined()
  })

  it('lists the technologies of a side project as chips', () => {
    expect(createCards('en', projects).project({ description: 'x', label: 'Side project', repo: 'jozzo', title: 'Jozzo', year: 2023 }).chips).toStrictEqual(['Preact', 'TypeScript', 'Tailwind'])
  })

  it('titles a line without a client name with its sentence, and falls back on its year when its job is unknown', () => {
    const card = createCards('en', projects).step({ ...step, page: 'nowhere' }, 'Client')
    expect(card).toMatchObject({ href: '/en/experiences/nowhere/', meta: 'Client · 2025', text: undefined, title: 'Rebuilt the site' })
    expect(card.image).toBeUndefined()
    expect(card.logo).toBeUndefined()
  })

  it('leads a diploma or a certification to its page out of the site, named after its school', () => {
    const card = createCards('fr', projects).step({ ...step, employer: { meta: 'Training', name: 'Unow' }, label: 'certificate', name: 'Tuteur', url: 'https://unow.fr/tuteur' }, 'Certification')
    expect(card).toStrictEqual({ external: true, href: 'https://unow.fr/tuteur', image: { src: '/schools/unow-01-w800.avif' }, meta: 'Certification · Unow', read: 'Voir la formation', text: 'Rebuilt the site', title: 'Tuteur' })
  })

  it('leads nowhere when a diploma has no page, and shows its year when it has no school', () => {
    expect(createCards('en', projects).step({ ...step, label: 'degree' }, 'Degree')).toMatchObject({ external: true, href: undefined, meta: 'Degree · 2025' })
  })
})

describe('buildJourney cards', () => {
  const rows = buildJourney('en')

  it('gives every row but the city bands a card', () => {
    expect(rows.filter(row => row.kind !== 'city').every(row => 'card' in row)).toBe(true)
  })

  it('gives each client of Niji its own screenshot when it has one, and the tools of the job on its first line only', () => {
    const niji = rows.filter(row => row.kind === 'step' && row.card.href === '/en/experiences/niji/')
    expect(niji.map(row => row.kind === 'step' && row.card.image !== undefined)).toStrictEqual([true, true, true, true, true, true])
    expect(niji.map(row => row.kind === 'step' && row.card.chips !== undefined)).toStrictEqual([true, false, false, false, false, false])
  })
})
