import { cvFiles, formatDate, labels, legalEntity, resumes } from '../site/content.ts'
import { languages, locales, pickLanguage, redirectToLanguage } from '../site/language.ts'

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

  it('sends the visitor to a page of their language and keeps the query string of the link', () => {
    const replace = vi.fn<(url: string) => void>()
    redirectToLanguage({ language: 'fr' }, { replace, search: '?rules=abc' }, 'apps/tool/')
    expect(replace).toHaveBeenCalledWith('/fr/apps/tool/?rules=abc')
  })

  it('keeps the hash of the link', () => {
    const replace = vi.fn<(url: string) => void>()
    redirectToLanguage({ language: 'fr' }, { hash: '#rules', replace, search: '?a=1' }, 'apps/tool/')
    expect(replace).toHaveBeenCalledWith('/fr/apps/tool/?a=1#rules')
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

  it('publishes one html and one pdf resume per language', () => {
    expect(Object.keys(cvFiles)).toStrictEqual([...languages])
  })
})

describe('legalEntity', () => {
  const siren = legalEntity.siren.replaceAll(' ', '')

  it('has a SIREN that passes the Luhn check of the public register', () => {
    let sum = 0
    for (const [index, digit] of siren.split('').toReversed().entries()) {
      const value = Number(digit) * (index % 2 === 0 ? 1 : 2)
      sum += value > 9 ? value - 9 : value
    }
    expect(sum % 10).toBe(0)
  })

  it('has a SIRET that starts with the SIREN and a VAT number built from it', () => {
    const key = (12 + 3 * (Number(siren) % 97)) % 97
    expect(legalEntity.siret.replaceAll(' ', '')).toMatch(new RegExp(`^${siren}\\d{5}$`, 'u'))
    expect(legalEntity.vat.replaceAll(' ', '')).toBe(`FR${key}${siren}`)
  })

  it('is registered at the commercial court of Paris, where the head office is', () => {
    expect(legalEntity.registryCity).toBe('Paris')
    expect(legalEntity.address.endsWith('Paris')).toBe(true)
  })

  it('links to the public record of the same SIREN', () => {
    expect(legalEntity.recordUrl.endsWith(siren)).toBe(true)
  })

  it('opens each company line with the name of the company, which carries the link to its record', () => {
    expect(labels.en.companyLine.startsWith(legalEntity.name)).toBe(true)
    expect(labels.fr.companyLine.startsWith(legalEntity.name)).toBe(true)
  })

  it('names the host with a postal address and a secure link', () => {
    expect(legalEntity.host.name).toBe('Netlify, Inc.')
    expect(legalEntity.host.address).toMatch(/^\d+ .+, USA$/u)
    expect(legalEntity.host.url.startsWith('https://')).toBe(true)
  })
})

describe('locales', () => {
  it.each(languages)('gives the %s page an Open Graph locale with a territory', language => {
    expect(locales[language]).toMatch(new RegExp(`^${language}_[A-Z]{2}$`, 'u'))
  })
})
