import { describe, expect, it } from 'vitest'
import { buildContact } from '../site/contact.ts'
import { languages } from '../site/language.ts'

describe.each(languages)('buildContact in %s', lang => {
  const contact = buildContact(lang, { email: 'me@example.com', profiles: [{ network: 'GitHub', url: 'https://github.com/jane' }], years: 17 })

  it('puts the email first among the links, my profiles next and the resume last', () => {
    expect(contact.links[0]).toMatchObject({ href: 'mailto:me@example.com', primary: true })
    expect(contact.links[1]).toStrictEqual({ href: 'https://github.com/jane', label: 'GitHub' })
    expect(contact.links.at(-1)?.href.endsWith('.pdf')).toBe(true)
  })

  it('gives the terminal a reply that counts the years', () => {
    expect(contact.terminal.replies.years).toContain('17')
  })
})
