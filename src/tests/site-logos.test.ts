import { describe, expect, it } from 'vitest'
import { resumes } from '../site/content.ts'
import { languages } from '../site/language.ts'
import { companyLogos } from '../site/logos.ts'

describe.each(languages)('companyLogos in %s', lang => {
  const logos = companyLogos(resumes[lang])
  const names = logos.map(logo => logo.name)

  it('lists the employers first, then their clients, then the associations', () => {
    expect(names.indexOf('Eu-Lisa')).toBeLessThan(names.indexOf('Enedis'))
    expect(names.indexOf('France Titres')).toBeLessThan(names.indexOf('Dema1n.org'))
  })

  it('gives every logo once and the official site of its company', () => {
    expect(new Set(logos.map(logo => logo.src)).size).toBe(logos.length)
    expect(logos.every(logo => logo.href.startsWith('https://'))).toBe(true)
  })
})

describe('companyLogos on a small resume', () => {
  it('keeps the first of two companies sharing a logo and skips the entries without logo', () => {
    const resume = { basics: { name: 'Jane' }, work: [{ image: 'icons/a.svg', name: 'A', url: 'https://a.example' }, { name: 'No logo' }, { image: 'icons/a.svg', name: 'Again', url: 'https://again.example' }] }
    expect(companyLogos(resume)).toStrictEqual([{ href: 'https://a.example', name: 'A', src: '/cv/icons/a.svg' }])
  })

  it('names a logo of an association after its organization and gives it an empty name when it has none', () => {
    const resume = {
      basics: { name: 'Jane' },
      volunteer: [
        { image: 'icons/b.svg', organization: 'B', url: 'https://b.example' },
        { image: 'icons/c.svg', url: 'https://c.example' },
      ],
    }
    expect(companyLogos(resume).map(logo => logo.name)).toStrictEqual(['B', ''])
  })

  it('fails loudly on a logo whose company has no site', () => {
    expect(() => companyLogos({ basics: { name: 'Jane' }, work: [{ image: 'icons/a.svg', name: 'A' }] })).toThrow('icons/a.svg has no url')
  })
})
