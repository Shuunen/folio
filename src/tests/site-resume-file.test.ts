import { readdirSync } from 'node:fs'
import { cvFiles, findResume } from '../site/content.ts'
import { languages } from '../site/language.ts'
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
