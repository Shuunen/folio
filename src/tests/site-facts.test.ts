import { describe, expect, it } from 'vitest'
import { buildFacts, homeProjectCount, homeWorkCount } from '../site/facts.ts'
import { languages } from '../site/language.ts'

describe('buildFacts', () => {
  const today = new Date('2026-06-15')

  it.each(languages)('splits the %s timeline into jobs, projects and diplomas', language => {
    const facts = buildFacts(language, today)
    expect(facts.work.every(item => item.kind === 'pro')).toBe(true)
    expect(facts.sideProjects.every(item => item.kind === 'project')).toBe(true)
    expect(facts.education.every(item => item.kind === 'education')).toBe(true)
  })

  it('has more jobs and projects than the home page shows, so the full pages are worth a link', () => {
    const facts = buildFacts('en', today)
    expect(facts.work.length).toBeGreaterThan(homeWorkCount)
    expect(facts.sideProjects.length).toBeGreaterThan(homeProjectCount)
  })

  it.each([
    ['en', 'fr'],
    ['fr', 'en'],
  ] as const)('points the %s page to the %s one', (language, expected) => {
    expect(buildFacts(language, today).otherLang).toBe(expected)
  })

  it('counts the years from the oldest job up to the build date', () => {
    const { work, years } = buildFacts('en', today)
    expect(years).toBe(2026 - Math.min(...work.map(item => item.year).filter(year => year > 0)))
  })

  it('names the employer of the job in progress and keeps the hidden profile out', () => {
    const facts = buildFacts('en', today)
    expect(facts.company).toBeTypeOf('string')
    expect(facts.profiles.map(profile => profile.network)).not.toContain('HumaCode')
  })

  it('copes with a resume that has no job, no email and no profile', () => {
    const facts = buildFacts('en', today, { basics: { name: 'Nobody' } })
    expect(facts.company).toBeUndefined()
    expect(facts.email).toBe('')
    expect(facts.profiles).toStrictEqual([])
  })
})
