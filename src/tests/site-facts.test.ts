import { describe, expect, it } from 'vitest'
import { resumes } from '../site/content.ts'
import { buildFacts, homeProjectCount, homeWorkCount, shownSkills, skillChips } from '../site/facts.ts'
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

  it('counts no experience when no job has a start date', () => {
    expect(buildFacts('en', today, { basics: { name: 'Nobody' }, work: [{ name: 'Acme' }] }).years).toBe(0)
  })
})

describe('skillChips', () => {
  it('splits the comma separated keywords and puts the daily tools first', () => {
    const chips = skillChips(['Angular, TypeScript', 'Vue 3, React'], 10)
    expect(chips.map(chip => chip.name)).toStrictEqual(['TypeScript', 'React', 'Angular', 'Vue 3'])
    expect(chips.map(chip => chip.daily)).toStrictEqual([true, true, false, false])
  })

  it('shows Tailwind CSS as Tailwind and still counts it as a daily tool', () => {
    expect(skillChips(['Sass, Tailwind CSS'], 10)).toStrictEqual([
      { daily: true, name: 'Tailwind' },
      { daily: false, name: 'Sass' },
    ])
  })

  it('keeps only the asked number of chips and drops the empty ones', () => {
    expect(skillChips(['a, , b, c'], 2).map(chip => chip.name)).toStrictEqual(['a', 'b'])
  })
})

describe('the figures of the home page', () => {
  const today = new Date('2026-06-15')

  it.each(languages)('counts the lead roles of the %s resume', language => {
    expect(buildFacts(language, today).leadRoles).toBe(8)
  })

  it.each(languages)('counts the companies that hired me and the clients of the service companies of the %s resume', language => {
    expect(buildFacts(language, today).clientCount).toBe(21)
  })

  it('counts a client met twice only once and counts no client in a resume without job', () => {
    const client = { name: 'Enedis', url: 'https://www.enedis.fr' }
    const work = [
      { clients: [client], name: 'Niji' },
      { clients: [client], employer: { name: 'Inetum', url: 'https://www.inetum.com' }, name: 'Acme' },
    ]
    expect(buildFacts('en', today, { basics: { name: 'Nobody' }, work }).clientCount).toBe(4)
    expect(buildFacts('en', today, { basics: { name: 'Nobody' } }).clientCount).toBe(0)
  })

  it.each(languages)('finds where the career and the lead roles started in the %s resume', language => {
    const facts = buildFacts(language, today)
    expect(facts.firstJob).toStrictEqual({ name: 'Jouve', year: 2009 })
    expect(facts.leadStart).toStrictEqual({ name: 'Ouest-France', year: 2012 })
  })

  it('falls back to the build year without dated job, and names a job that has no name with an empty text', () => {
    const facts = buildFacts('en', today, {
      basics: { name: 'Nobody' },
      work: [
        { clients: [{ name: 'Enedis', url: 'https://www.enedis.fr' }], startDate: '2020-01' },
        { position: 'Lead', startDate: '2021-01' },
      ],
    })
    expect(facts.firstJob).toStrictEqual({ name: '', year: 2020 })
    expect(facts.leadStart).toStrictEqual({ name: '', year: 2021 })
    expect(buildFacts('en', today, { basics: { name: 'Nobody' } }).firstJob.year).toBe(2026)
  })

  it('counts no lead role in a resume without job', () => {
    expect(buildFacts('en', today, { basics: { name: 'Nobody' } }).leadRoles).toBe(0)
  })

  it('counts a job without position as no lead role', () => {
    expect(buildFacts('en', today, { basics: { name: 'Nobody' }, work: [{ name: 'Acme' }] }).leadRoles).toBe(0)
  })
})

describe('shownSkills', () => {
  it.each(languages)('picks the front-end, tests and tooling groups of the %s resume', language => {
    expect(shownSkills(resumes[language]).map(group => group.chips.length > 0)).toStrictEqual([true, true, true])
  })

  it('finds the groups by name whatever their order, and leaves out the missing ones', () => {
    const skills = [{ keywords: ['Vitest'], name: 'Tests & qualité' }, { keywords: ['Vue'], name: 'Front-end' }, { name: 'Other' }]
    expect(shownSkills({ basics: { name: 'Nobody' }, skills }).map(group => group.name)).toStrictEqual(['Front-end', 'Tests & qualité'])
  })

  it('shows a group without keywords as an empty one', () => {
    expect(shownSkills({ basics: { name: 'Nobody' }, skills: [{ name: 'Front-end' }] })).toStrictEqual([{ chips: [], name: 'Front-end' }])
  })
})
