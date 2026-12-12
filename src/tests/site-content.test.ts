import { describe, expect, it } from 'vitest'
import { cvFiles, formatDate, labels, otherProjects, resumes } from '../site/content.ts'
import { languages, pickLanguage, redirectToLanguage } from '../site/language.ts'

describe('pickLanguage', () => {
  it.each([
    [['fr-FR', 'en'], 'fr'],
    [['en-US'], 'en'],
    [['de', 'FR'], 'fr'],
    [['de', 'es'], 'en'],
    [[], 'en'],
  ])('picks the language of %j', (browserLanguages, expected) => {
    expect(pickLanguage(browserLanguages)).toBe(expected)
  })
})

describe('redirectToLanguage', () => {
  it.each([
    [{ language: 'fr-FR', languages: ['fr-FR', 'en'] }, '/fr/'],
    [{ language: 'de', languages: undefined }, '/en/'],
    [{ language: 'fr' }, '/fr/'],
  ])('sends %j to %s', (navigatorLike, expected) => {
    const replace = vi.fn<(url: string) => void>()
    redirectToLanguage(navigatorLike, { replace })
    expect(replace).toHaveBeenCalledWith(expected)
  })
})

describe('formatDate', () => {
  it.each([
    ['2025-03-01', 'now', '03/2025'],
    ['2011', 'now', '2011'],
    [undefined, 'now', 'now'],
  ])('formats %s', (date, present, expected) => {
    expect(formatDate(date, present)).toBe(expected)
  })
})

describe('resumes', () => {
  it.each(languages)('holds the real %s resume of the repository, tagged with its own language', language => {
    expect([resumes[language].basics.name, resumes[language].meta?.language]).toStrictEqual(['Romain Racamier-Lafon', language])
  })
})

describe('site data', () => {
  it('has the same label keys in every language', () => {
    expect(Object.keys(labels.fr)).toStrictEqual(Object.keys(labels.en))
  })

  it('links every other project to its GitHub repository', () => {
    expect(otherProjects.every(project => project.url === `https://github.com/Shuunen/${project.name}`)).toBe(true)
  })

  it('publishes one html and one pdf resume per language', () => {
    expect(Object.keys(cvFiles)).toStrictEqual([...languages])
  })
})
