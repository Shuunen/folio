import { describe, expect, it } from 'vitest'
import { resumes } from '../site/content.ts'
import { eras } from '../site/eras.ts'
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
  const middle = timeline.slice(1, -1)

  it('opens with the intro and closes with the farewell', () => {
    expect([timeline[0]?.kind, timeline.at(-1)?.kind]).toStrictEqual(['intro', 'end'])
  })

  it('shows the job in progress right after the intro, whatever the projects that started later', () => {
    expect([timeline[1]?.kind, timeline[1]?.displayYear, timeline[1]?.era]).toStrictEqual(['pro', 2026, 'e1'])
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

  it('keeps an item next to the ones of its era so that no era is a single step', () => {
    const counts = eras.map(era => timeline.filter(item => item.era === era).length)
    expect(counts.every(count => count >= 2)).toBe(true)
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
    const [, current, second] = buildTimeline('en', today)
    expect([current?.tag, second?.tag]).toStrictEqual(['Work · ongoing', 'Project · 2026'].map(tag => tag.replace('Project', 'Side project')))
  })

  it('shows the year of the build for the job in progress', () => {
    expect(buildTimeline('fr', new Date('2030-01-01'))[1]?.displayYear).toBe(2030)
  })

  it('adds the mobile picture of a project as its own item', () => {
    const ids = buildTimeline('en', today).map(item => item.id)
    expect(ids).toContain('stuff-finder-mobile')
  })

  it('keeps the hosted app url of a project that has one', () => {
    expect(buildTimeline('en', today).find(item => item.id === 'regex-converter')?.app).toBe('https://regex-converter.romain.cloud')
  })
})

describe('buildTimeline with a bare resume', () => {
  const bare = { basics: { name: 'Test' }, education: [{ institution: 'School', startDate: '2001-09-01' }, { institution: 'Undated' }], work: [{ startDate: '2020-01-01' }, {}] }
  const timeline = buildTimeline('en', today, bare)
  const [intro, job] = timeline
  const diploma = timeline.find(item => item.kind === 'education')

  it('shows a job without name, role, logo or known company on the neutral palette', () => {
    expect([job?.caption, job?.detail, job?.logo, job?.note, job?.palette.bg]).toStrictEqual(['', '', undefined, undefined, '#071a31'])
  })

  it('shows a diploma without a study type with an empty detail', () => {
    expect([diploma?.detail, diploma?.era]).toStrictEqual(['', 'e7'])
  })

  it('still opens with the intro and shows only the projects when there is no job and no diploma', () => {
    expect([intro?.kind, buildTimeline('en', today, { basics: { name: 'Test' } }).length]).toStrictEqual(['intro', projectsCount + 2])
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

  it('marks the intro and the job in progress as following today, and nothing else', () => {
    const followers = buildTimeline('en', today)
      .filter(item => item.followsToday === true)
      .map(item => item.kind)
    expect(followers).toStrictEqual(['intro', 'pro'])
  })
})
