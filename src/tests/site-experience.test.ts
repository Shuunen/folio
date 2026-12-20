import { describe, expect, it } from 'vitest'
import { resumes } from '../site/content.ts'
import { appAddress, buildExperiences, experienceSlug, websiteHost } from '../site/experience.ts'
import { languages } from '../site/language.ts'

const today = new Date('2026-12-12')

describe.each(languages)('buildExperiences in %s', lang => {
  const experiences = buildExperiences(lang, today)

  it('has one page per job of the resume, with its own url', () => {
    expect(experiences).toHaveLength(resumes[lang].work?.length ?? 0)
    expect(new Set(experiences.map(experience => experience.slug)).size).toBe(experiences.length)
  })

  it('links every job to the one before and the one after, none past the ends', () => {
    expect([experiences[0]?.previous, experiences.at(-1)?.next]).toStrictEqual([undefined, undefined])
    expect(experiences[0]?.next?.slug).toBe(experiences[1]?.slug)
    expect(experiences[1]?.previous?.slug).toBe(experiences[0]?.slug)
  })

  it('gives every job the official site of its company', () => {
    expect(experiences.every(experience => experience.website?.startsWith('https://'))).toBe(true)
    expect(experiences.find(experience => experience.slug === 'eu-lisa')?.website).toBe('https://www.eulisa.europa.eu')
  })

  it('keeps the tech stack line out of the achievements and splits it into tools', () => {
    const euLisa = experiences.find(experience => experience.slug === 'eu-lisa')
    expect(euLisa?.environment).toContain('TypeScript')
    expect(euLisa?.achievements.some(line => /^environ/iu.test(line))).toBe(false)
  })

  it('gives the impact apart from the achievements, without its label', () => {
    const batvoice = experiences.find(experience => experience.slug === 'batvoice-ai')
    expect(batvoice?.impact).toBeTypeOf('string')
    expect(batvoice?.impact).not.toMatch(/^impact/iu)
    expect(batvoice?.achievements.some(line => /^impact/iu.test(line))).toBe(false)
  })

  it('removes the links from the achievements', () => {
    expect(experiences.flatMap(experience => experience.achievements).some(line => line.includes('http'))).toBe(false)
  })

  it('shows a headline on every card, the one written for the company or else its note', () => {
    expect(experiences.every(experience => experience.headline !== '')).toBe(true)
  })
})

describe('buildExperiences with a small resume', () => {
  it('copes with a job without highlights, without summary and without company note', () => {
    const [job] = buildExperiences('en', today, { basics: { name: 'Nobody' }, work: [{ name: 'Acme', position: 'Developer', startDate: '2020-01-01' }] })
    expect(job).toMatchObject({ achievements: [], environment: [], headline: 'Developer', slug: 'acme' })
    expect([job?.impact, job?.summary, job?.next, job?.previous]).toStrictEqual([undefined, undefined, undefined, undefined])
  })

  it('gives a second stint at the same company its own page and its own highlights', () => {
    const work = [
      { endDate: '2019-01-01', highlights: ['First stint'], name: 'Acme', startDate: '2018-01-01' },
      { highlights: ['Second stint'], name: 'Acme', startDate: '2021-01-01' },
    ]
    const jobs = buildExperiences('en', today, { basics: { name: 'Nobody' }, work })
    expect(jobs.map(job => [job.slug, job.achievements])).toStrictEqual([
      ['acme', ['Second stint']],
      ['acme-2', ['First stint']],
    ])
  })

  it('refuses a job without a name, it has no url', () => {
    expect(() => buildExperiences('en', today, { basics: { name: 'Nobody' }, work: [{ startDate: '2020-01-01' }] })).toThrow('has no name')
  })

  it('copes with a resume without job', () => {
    expect(buildExperiences('en', today, { basics: { name: 'Nobody' } })).toStrictEqual([])
  })
})

describe('experienceSlug', () => {
  it.each([
    ['Eu-Lisa', 'eu-lisa'],
    ['Batvoice AI', 'batvoice-ai'],
    ['Amundi WeSave', 'amundi-wesave'],
  ])('turns %s into %s', (caption, expected) => {
    expect(experienceSlug(caption)).toBe(expected)
  })
})

describe('appAddress', () => {
  it.each([
    ['https://image-compare.romain.cloud', 'image-compare.romain.cloud'],
    ['/fr/apps/regex-converter/', '/fr/apps/regex-converter/'],
  ])('shows %s as %s', (app, expected) => {
    expect(appAddress(app)).toBe(expected)
  })
})

describe('websiteHost', () => {
  it.each([
    ['https://www.eulisa.europa.eu', 'eulisa.europa.eu'],
    ['https://ants.gouv.fr/accueil', 'ants.gouv.fr'],
  ])('shortens %s to %s', (url, expected) => {
    expect(websiteHost(url)).toBe(expected)
  })
})
