import { existsSync } from 'node:fs'
import path from 'node:path'
import { buildJourney, cityPhotos, journeyLink, journeySearch, journeyDelays, parseJourneyMode, parseJourneyView, type JourneyRow } from '../site/journey.ts'
import { languages } from '../site/language.ts'
import { projects } from '../site/projects.ts'

const publicFolder = path.join(import.meta.dirname, '../../public')

const years = (rows: JourneyRow[]) => rows.flatMap(row => (row.kind === 'city' ? [] : [row.year]))

describe.each(languages)('buildJourney in %s', lang => {
  const rows = buildJourney(lang)

  it('starts with the city I live in now and opens each earlier city with a band', () => {
    expect(rows[0]).toMatchObject({ city: 'Strasbourg', kind: 'city' })
    expect(rows.flatMap(row => (row.kind === 'city' ? [row.city] : []))).toStrictEqual(['Strasbourg', 'Nantes', 'Rennes', 'Mayenne'])
  })

  it('keeps a city band in a view only when something of that view happens there', () => {
    const bands = rows.filter(row => row.kind === 'city')
    expect(bands.map(band => band.has)).toStrictEqual([
      { education: true, perso: true, work: true },
      { education: false, perso: true, work: true },
      { education: true, perso: true, work: true },
      { education: true, perso: true, work: true },
    ])
  })

  it('goes back in time, the newest year first', () => {
    const all = years(rows)
    expect(all).toStrictEqual(all.toSorted((left, right) => right - left))
  })

  it('never puts two side projects in a row', () => {
    const kinds = rows.map(row => row.kind).filter(kind => kind !== 'city')
    for (const [index, kind] of kinds.entries()) expect(kind === 'project' && kinds[index + 1] === 'project').toBe(false)
  })

  it('links every side project to its page and describes it without a final period', () => {
    const projectRows = rows.filter(row => row.kind === 'project')
    expect(projectRows).toHaveLength(projects.length)
    for (const row of projectRows) {
      expect(row.url).toBe(`/${lang}/perso/${row.url.split('/').at(-2)}/`)
      expect(row.code).toBe(`https://github.com/Shuunen/${row.url.split('/').at(-2)}`)
      expect(row.description).not.toMatch(/\.$/u)
    }
  })

  it('gives the employer to every client of the freelance run and links every client to the page of its job', () => {
    const steps = rows.filter(row => row.kind === 'step')
    for (const step of steps.slice(0, 3)) expect(step.employer?.name).toBe('HumaCode')
    expect(steps[3]?.employer?.name).not.toBe('HumaCode')
    const clients = steps.filter(step => step.label === 'Client')
    for (const step of clients) expect(step.url).toMatch(new RegExp(`^/${lang}/experiences/[a-z-]+/$`, 'u'))
    expect(clients.find(step => step.name === 'Auchan')?.url).toBe(`/${lang}/experiences/niji/`)
    expect(steps.find(step => step.employer?.name === 'WeSave')?.url).toBe(`/${lang}/experiences/amundi-wesave/`)
  })

  it('flags the jobs that come right after another job of the same employer, to write it once', () => {
    const jobs = rows.flatMap(row => (row.kind === 'step' && !row.study ? [row] : []))
    expect(jobs.slice(0, 4).map(job => job.repeated)).toStrictEqual([false, true, true, false])
  })

  it('names the employer on every client of a run, not only on the first one', () => {
    const run = rows.flatMap(row => (row.kind === 'step' && !row.study ? [row] : [])).slice(5, 10)
    expect(run.map(job => job.employer?.name)).toStrictEqual(['Niji', 'Niji', 'Niji', 'Niji', 'Niji'])
    expect(run.map(job => job.repeated)).toStrictEqual([false, true, true, true, true])
  })

  it('marks the diplomas and the certifications as studies, and only them', () => {
    const steps = rows.filter(row => row.kind === 'step')
    expect(steps.filter(step => step.study)).toHaveLength(7)
    expect(steps.filter(step => step.study).every(step => step.employer !== undefined)).toBe(true)
    expect(steps.filter(step => step.label === 'Certification').map(step => step.name)).toStrictEqual(lang === 'fr' ? ['Écoute active', 'Tuteur en entreprise', 'Technicien PNL'] : ['Active listening', 'Business tutor', 'NLP Practitioner'])
  })

  it('links every school to its site', () => {
    const schools = rows.flatMap(row => (row.kind === 'step' && row.label === (lang === 'fr' ? 'Diplôme' : 'Degree') ? [row.employer?.url] : []))
    expect(schools).toHaveLength(4)
    expect(schools.every(url => url?.startsWith('http'))).toBe(true)
  })

  it('links the certifications and the diplomas that have a page, and the organisation of each certification', () => {
    const steps = rows.filter(row => row.kind === 'step')
    const certifications = steps.filter(step => step.label === 'Certification')
    expect(certifications.every(step => step.url?.startsWith('https://') === true && step.employer?.url?.startsWith('https://') === true)).toBe(true)
    const diplomas = steps.filter(step => step.study && step.label !== 'Certification')
    expect(diplomas.filter(step => step.url !== undefined)).toHaveLength(3)
    expect(diplomas.map(step => step.name)).toStrictEqual(['Master 2', 'Master 1', lang === 'fr' ? 'Licence' : 'Bachelor', lang === 'fr' ? 'DUT' : 'Associate degree'])
  })

  it('names the kind of each step in the language of the page', () => {
    const labels = new Set(rows.flatMap(row => (row.kind === 'step' ? [row.label] : [])))
    expect([...labels].toSorted()).toStrictEqual(lang === 'fr' ? ['Certification', 'Client', 'Diplôme', 'Projet'] : ['Certification', 'Client', 'Degree', 'Project'])
  })

  it('fails loudly when a side project is missing from the list of projects', () => {
    expect(() => buildJourney(lang, [])).toThrow('journey: the side project invest is not in the list of projects')
    expect(() => buildJourney(lang, undefined, { basics: { name: 'Ada' } })).toThrow('journey: the step eu-lisa is not written in the resume')
  })
})

describe('cityPhotos', () => {
  it.each(Object.entries(cityPhotos))('has the picture of %s on disk and a credit to show', (_city, photo) => {
    expect(existsSync(path.join(publicFolder, photo.image))).toBe(true)
    expect(photo.author).not.toBe('')
    expect(photo.url).toMatch(/^https:\/\//u)
  })

  it('names the licence of the only photo that asks for a credit', () => {
    expect(cityPhotos.Mayenne.licence?.name).toBe('CC BY-SA 4.0')
  })
})

describe('parseJourneyMode', () => {
  it.each([
    ['work', 'work'],
    ['perso', 'perso'],
    ['education', 'education'],
    ['all', 'all'],
    ['nonsense', 'all'],
    [undefined, 'all'],
  ] as const)('reads %s as %s', (value, expected) => {
    expect(parseJourneyMode(value)).toBe(expected)
  })
})

describe('parseJourneyView', () => {
  it.each([
    ['detail', 'detail'],
    ['compact', 'compact'],
    ['nonsense', 'compact'],
    [undefined, 'compact'],
  ] as const)('reads %s as %s', (value, expected) => {
    expect(parseJourneyView(value)).toBe(expected)
  })
})

describe('journeySearch', () => {
  it.each([
    ['all', ''],
    ['work', '?show=work'],
    ['perso', '?show=perso'],
    ['education', '?show=education'],
  ] as const)('writes %s as %s', (mode, expected) => {
    expect(journeySearch(mode)).toBe(expected)
  })

  it.each([
    ['all', '?view=detail'],
    ['perso', '?show=perso&view=detail'],
  ] as const)('adds the detailed view to %s as %s', (mode, expected) => {
    expect(journeySearch(mode, 'detail')).toBe(expected)
  })
})

describe('journeyLink', () => {
  it.each([
    ['en', 'all', '/en/timeline/'],
    ['fr', 'education', '/fr/timeline/?show=education'],
  ] as const)('puts %s %s at %s', (lang, mode, expected) => {
    expect(journeyLink(lang, mode)).toBe(expected)
  })
})

describe('journeyDelays', () => {
  const rows = buildJourney('en')
  const delays = journeyDelays(rows)

  it('keeps the rows in order and gives every one a delay in every view', () => {
    expect(delays.map(entry => entry.row)).toStrictEqual(rows)
    for (const { delays: row } of delays) expect(Object.keys(row).toSorted()).toStrictEqual(['--delay-all', '--delay-education', '--delay-perso', '--delay-work'])
  })

  it('starts the rows one after the other, the ones far down all together', () => {
    expect(delays.slice(0, 3).map(entry => entry.delays['--delay-all'])).toStrictEqual(['0ms', '120ms', '240ms'])
    expect(delays.at(-1)?.delays['--delay-all']).toBe('1200ms')
  })

  it('counts only the rows a view shows, so the studies start at once instead of waiting for the folded rows', () => {
    const studyDelays = delays.flatMap(({ delays: row, row: line }) => (line.kind === 'step' && line.study ? [row['--delay-education']] : []))
    expect(studyDelays.slice(0, 3)).toStrictEqual(['120ms', '240ms', '480ms'])
    expect(delays[1]?.delays['--delay-education']).toBe('0ms')
  })
})
