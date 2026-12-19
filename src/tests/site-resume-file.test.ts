import { readdirSync } from 'node:fs'
import { cvFiles, deliveredProjects, findResume, resumes, topProjectsJob } from '../site/content.ts'
import { languages } from '../site/language.ts'
import { projectFigures } from '../site/project-figures.ts'
import { publishedFiles, resumeSlug } from '../site/resume-file.ts'

describe(resumeSlug, () => {
  it.each([
    ['data/Romain Racamier-Lafon - CV - Développeur Web Lead Tech (2026) (JsonResume).json', 'Romain Racamier-Lafon - CV - Développeur Web Lead Tech (2026)'],
    [String.raw`C:\resumes\Ada (JsonResume).json`, 'Ada'],
    ['plain.json', 'plain'],
    ['no-extension', 'no-extension'],
  ])('names %s after its file, %s', (file, expected) => {
    expect(resumeSlug(file)).toBe(expected)
  })
})

describe(publishedFiles, () => {
  it('puts the html as the index of the language and names the pdf after the resume', () => {
    expect(publishedFiles('fr', 'Ada (2026)')).toStrictEqual({ html: 'fr/cv/index.html', pdf: 'fr/cv/Ada (2026).pdf' })
  })
})

describe('cvFiles', () => {
  it.each(languages)('links the %s pdf to a name taken from the resume file of the data folder', lang => {
    const names = readdirSync('data')
      .filter(file => file.endsWith('(JsonResume).json'))
      .map(file => resumeSlug(file))
    expect(names).toContain(
      decodeURIComponent(cvFiles[lang].pdf)
        .replace(`/${lang}/cv/`, '')
        .replace(/\.pdf$/u, ''),
    )
    expect(cvFiles[lang].html).toBe(`/${lang}/cv/index.html`)
  })
})

describe(findResume, () => {
  it('finds the resume of a language by its meta language', () => {
    const french = { basics: { name: 'Ada' }, meta: { language: 'fr' } }
    expect(findResume('fr', { 'a.json': { basics: { name: 'Bob' }, meta: { language: 'en' } }, 'b.json': french })).toStrictEqual({ file: 'b.json', resume: french })
  })

  it('stops with a clear message when no resume has the language', () => {
    expect(() => findResume('fr', { 'a.json': { basics: { name: 'Bob' } } })).toThrow('no resume with "meta.language": "fr" in the data folder')
  })
})

describe(projectFigures, () => {
  const basics = { name: 'Bob' }

  it('adds up the projects of the jobs and names the job that delivered the most', () => {
    const work = [{ deliveredProjects: 2, name: 'Acme' }, { deliveredProjects: 5, name: 'Niji' }, { name: 'Unknown' }]
    expect(projectFigures({ basics, work })).toStrictEqual({ top: { company: 'Niji', count: 5 }, total: 8 })
  })

  it('counts a client for each project of a job that has some, and one project for a job that has none', () => {
    const client = { name: 'Auchan', url: 'https://auchan.fr' }
    expect(
      projectFigures({
        basics,
        work: [
          { clients: [client, client, client], name: 'Niji' },
          { clients: [], name: 'Acme' },
        ],
      }),
    ).toStrictEqual({ top: { company: 'Niji', count: 3 }, total: 4 })
  })

  it('names every job of a tie', () => {
    const work = [
      { deliveredProjects: 3, name: 'Acme' },
      { deliveredProjects: 3, name: 'Niji' },
    ]
    expect(projectFigures({ basics, work }).top).toStrictEqual({ company: 'Acme, Niji', count: 3 })
  })

  it('counts nothing for a resume without jobs or a job without name', () => {
    expect(projectFigures({ basics })).toStrictEqual({ top: { company: '', count: 0 }, total: 0 })
    expect(projectFigures({ basics, work: [{ deliveredProjects: 1 }] }).top.company).toBe('')
  })

  it('reads the figures of the home page from the resume of the data folder', () => {
    expect(projectFigures(resumes.fr)).toStrictEqual({ top: topProjectsJob, total: deliveredProjects })
    expect(topProjectsJob).toStrictEqual({ company: 'Niji', count: 5 })
    expect(deliveredProjects).toBe(16)
  })
})
