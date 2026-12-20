import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { resumes } from '../site/content.ts'
import { languages } from '../site/language.ts'
import { projects } from '../site/projects.ts'
import { buildTimeline, companyKey } from '../site/timeline.ts'

const today = new Date('2026-12-12')

const projectsCount = projects.reduce((total, project) => total + project.shots.length, 0)

const countOf = (items: { kind: string }[], kind: string) => items.filter(item => item.kind === kind).length

describe('companyKey', () => {
  it.each([
    ['icons/logo-niji.svg', 'logo-niji'],
    ['logo-eu-lisa.svg', 'logo-eu-lisa'],
    ['', ''],
    [undefined, ''],
  ])('turns %s into %s', (image, expected) => {
    expect(companyKey(image)).toBe(expected)
  })
})

describe.each(languages)('buildTimeline in %s', lang => {
  const timeline = buildTimeline(lang, today)
  const middle = timeline.slice(0, -1)

  it('closes with the farewell', () => {
    expect(timeline.at(-1)?.kind).toBe('end')
  })

  it('shows the job in progress first, whatever the projects that started later', () => {
    expect([timeline[0]?.kind, timeline[0]?.year]).toStrictEqual(['pro', 2026])
  })

  it('has one pro item per job, one education item per diploma and one project item per picture', () => {
    expect([countOf(middle, 'pro'), countOf(middle, 'education'), countOf(middle, 'project')]).toStrictEqual([
      resumes[lang].work?.length,
      resumes[lang].education?.length,
      projects.reduce((total, project) => total + project.shots.length, 0),
    ])
  })

  it('goes back in time after the job in progress', () => {
    const years = middle.slice(1).map(item => item.year)
    expect(years).toStrictEqual(years.toSorted((left, right) => right - left))
  })

  it('gives every item a unique id', () => {
    expect(new Set(timeline.map(item => item.id)).size).toBe(timeline.length)
  })

  it('puts a job before a diploma of the same month', () => {
    const jouve = timeline.findIndex(item => item.id === 'logo-jouve')
    const bachelor = timeline.findIndex(item => item.kind === 'education' && item.year === 2009)
    expect(jouve).toBeLessThan(bachelor)
  })

  it('links every project to its own GitHub repository', () => {
    expect(middle.filter(item => item.kind === 'project').every(item => item.link === `https://github.com/Shuunen/${item.caption.split(' ')[0]}`)).toBe(true)
  })

  it('gives every project a readable name and its technologies', () => {
    const projectItems = middle.filter(item => item.kind === 'project')
    expect(projectItems.every(item => item.title !== undefined && item.title !== item.caption.toLowerCase() && (item.tags ?? []).length > 0)).toBe(true)
  })

  it('gives every job its logo and its note', () => {
    expect(middle.filter(item => item.kind === 'pro').every(item => item.logo?.startsWith('/cv/icons/') === true && item.note !== undefined)).toBe(true)
  })

  it('gives every id a form usable in a css selector', () => {
    expect(timeline.every(item => /^[a-z0-9-]+$/u.test(item.id))).toBe(true)
  })

  it('names the oldest year in the farewell', () => {
    expect(timeline.at(-1)?.caption).toContain('2005')
  })
})

describe('buildTimeline details', () => {
  it('labels the job in progress as ongoing and the others by their year', () => {
    const [current, second] = buildTimeline('en', today)
    expect([current?.tag, second?.tag]).toStrictEqual(['Work · ongoing', 'Project · 2026'].map(tag => tag.replace('Project', 'Side project')))
  })

  it('shows the year of the build for the job in progress', () => {
    expect(buildTimeline('fr', new Date('2030-01-01'))[0]?.year).toBe(2030)
  })

  it('shows the screenshot, the place and the contract of a job', () => {
    const jouve = buildTimeline('en', today).find(item => item.id === 'logo-jouve')
    expect([jouve?.image, jouve?.imagePosition, jouve?.location, jouve?.contract]).toStrictEqual(['/work/ants-01-w800.avif', 'center top', 'Mayenne', 'Apprenticeship · Work-study'])
  })

  it('points every job screenshot to a file of the public folder', () => {
    const shots = buildTimeline('en', today).filter(item => item.kind === 'pro' && item.image !== undefined)
    expect([shots.length > 0, shots.every(item => existsSync(`public${item.image}`))]).toStrictEqual([true, true])
  })

  it('gives every project a picture that exists in the public folder', () => {
    const items = buildTimeline('en', today).filter(item => item.kind === 'project')
    expect(items.filter(item => item.image === undefined || !existsSync(`public${item.image}`))).toStrictEqual([])
  })

  it.each([
    ['en', '/en/apps/regex-converter/'],
    ['fr', '/fr/apps/regex-converter/'],
  ] as const)('sends a tool of the site to its page in the language of the visitor in %s', (lang, expected) => {
    expect(buildTimeline(lang, today).find(item => item.id === 'regex-converter')?.app).toBe(expected)
  })

  it('keeps the address of an app hosted elsewhere as it is', () => {
    expect(buildTimeline('en', today).find(item => item.id === 'image-compare')?.app).toBe('https://image-compare.romain.cloud')
  })
})

describe('buildTimeline with a bare resume', () => {
  const bare = { basics: { name: 'Test' }, education: [{ institution: 'School', startDate: '2001-09-01' }, { institution: 'Undated' }], work: [{ startDate: '2020-01-01' }, {}] }
  const timeline = buildTimeline('en', today, bare)
  const [job] = timeline
  const diploma = timeline.find(item => item.kind === 'education')

  it('shows a job without name, role, logo or known company with empty details', () => {
    expect([job?.caption, job?.detail, job?.logo, job?.note, job?.image, job?.location, job?.contract]).toStrictEqual(['', '', undefined, undefined, undefined, undefined, undefined])
  })

  it('shows a diploma without a study type with an empty detail', () => {
    expect(diploma?.detail).toBe('')
  })

  it('shows only the projects and the farewell when there is no job and no diploma', () => {
    expect(buildTimeline('en', today, { basics: { name: 'Test' } })).toHaveLength(projectsCount + 1)
  })
})

describe('buildTimeline with ids and dates that need care', () => {
  const twice = { basics: { name: 'Test' }, work: [{ image: 'icons/logo-niji.svg', startDate: '2020-01-01' }, { image: 'icons/logo-niji.svg', startDate: '2019-01-01' }, { startDate: '2018-01-01' }, { startDate: '2017-01-01' }] }

  it('suffixes the id of an item that would repeat another one', () => {
    const ids = buildTimeline('en', today, twice).map(item => item.id)
    expect(ids.filter(id => id.startsWith('logo-niji'))).toStrictEqual(['logo-niji', 'logo-niji-2'])
  })

  it('gives a job without logo an id built from its kind, and keeps ids unique', () => {
    const ids = buildTimeline('en', today, twice).map(item => item.id)
    expect([ids.includes('pro'), ids.includes('pro-2'), new Set(ids).size === ids.length]).toStrictEqual([true, true, true])
  })

  it('treats a malformed start date as undated and does not let it become the oldest year', () => {
    const timeline = buildTimeline('en', today, { basics: { name: 'Test' }, work: [{ endDate: '2001-01-01', startDate: 'abcd-01-01' }] })
    expect([timeline.find(item => item.kind === 'pro')?.year, timeline.at(-1)?.year]).toStrictEqual([0, 2015])
  })
})
