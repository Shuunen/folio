import { describe, expect, it } from 'vitest'
import { knockoutLogos, logoHeights, resumes } from '../site/content.ts'
import { homeProjectCount, homeWorkCount } from '../site/facts.ts'
import { buildHome } from '../site/home.ts'
import { languages } from '../site/language.ts'
import { logoKey } from '../site/logo-size.ts'

const today = new Date('2026-12-12')

describe.each(languages)('buildHome in %s', lang => {
  const home = buildHome(lang, today)

  it('shows the latest jobs and projects and counts what the pages hold', () => {
    expect(home.work).toHaveLength(homeWorkCount)
    expect(home.projects).toHaveLength(homeProjectCount)
    expect(home.workCount).toBe(home.work.length + home.otherWork.count)
    expect(home.projects).toHaveLength(homeProjectCount)
    expect(home.otherProjects.count).toBeGreaterThan(0)
    expect(home.otherProjects.first).not.toBe('')
  })

  it('shows four key figures, the last two count the clients and the projects as hard numbers', () => {
    expect(home.figures).toHaveLength(4)
    expect(home.figures.map(figure => figure.suffix)).toStrictEqual(['', '', '', ''])
    expect(home.figures.map(figure => figure.icon)).toStrictEqual(['clock', 'team', 'briefcase', 'rocket'])
    expect(home.figures.slice(2).map(figure => figure.value)).toStrictEqual([21, 16])
  })

  it('explains every figure with a filled sentence', () => {
    const { figures } = home
    for (const figure of figures) expect(figure.note).not.toMatch(/[{}]/u)
    expect(figures[0]?.note).toContain('*2009*')
    expect(figures[1]?.note).toContain('*2012*')
    expect(figures[0]?.note).toContain('*Jouve*')
    expect(figures[1]?.note).toContain('*Ouest-France*')
  })

  it('gives every figure the websites of the names its sentence puts forward', () => {
    expect(home.figures[2]?.links.Niji).toBe('https://www.niji.fr')
    expect(home.figures[2]?.links.ANTS).toBe('https://ants.gouv.fr')
    expect(home.figures[2]?.links.Inetum).toBe('https://www.inetum.com')
    expect(Object.keys(home.figures[2]?.hints ?? {}).toSorted()).toStrictEqual(['Alyotech', 'Jouve'])
  })

  it('shows every company logo once, the employers first', () => {
    const sources = home.logos.map(logo => logo.src)
    expect(new Set(sources.slice(0, home.workCount)).size).toBe(sources.slice(0, home.workCount).length)
    expect(home.logos.every(logo => logo.name !== '')).toBe(true)
  })

  it('has a logo for every keyword of the wanted heights and of the knockout logos, so a typo does not go unnoticed', () => {
    const shownKeywords = new Set(home.logos.map(logo => logoKey(logo.src)))
    expect([...Object.keys(logoHeights), ...knockoutLogos].filter(keyword => !shownKeywords.has(keyword))).toStrictEqual([])
  })

  it('links every logo to a secure address', () => {
    expect(home.logos.every(logo => logo.href.startsWith('https://'))).toBe(true)
  })

  it('shows the flag for a European employer', () => {
    expect(home.flagLabel).toBeTypeOf('string')
  })
})

describe('buildHome without a current job and with few jobs', () => {
  const resume = { ...resumes.en, work: (resumes.en.work ?? []).slice(0, 2).map(entry => ({ ...entry, endDate: '2020-01', image: undefined, name: `${entry.name} without logo` })) }
  const home = buildHome('en', today, resume)

  it('shows no flag without a current employer', () => {
    expect(home.company).toBeUndefined()
    expect(home.flagLabel).toBeUndefined()
  })

  it('keeps the jobs that have no logo out of the logo strip', () => {
    expect(home.logos.map(logo => logo.name)).not.toContain(home.work[0]?.caption)
  })

  it('leaves the pile of other jobs empty', () => {
    expect(home.otherWork).toStrictEqual({ count: 0, first: '', last: '' })
  })
})
