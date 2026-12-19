import { describe, expect, it } from 'vitest'
import { fillNote, glueName, noteLinks, splitNote } from '../site/figure-notes.ts'

describe('fillNote', () => {
  it('puts every value in its hole, a value can be a number', () => {
    expect(fillNote('*{years} years* at {company}, {years} again', { company: 'Acme', years: 17 })).toBe('*17 years* at Acme, 17 again')
  })

  it('fails loudly when a hole has no value', () => {
    expect(() => fillNote('Hello {name}', {})).toThrow('the note has no value for {name}')
  })
})

describe('splitNote', () => {
  it('splits a note into plain and accent runs', () => {
    expect(splitNote('Counted from *2009* up to *today*.')).toStrictEqual([
      { accent: false, text: 'Counted from ' },
      { accent: true, text: '2009' },
      { accent: false, text: ' up to ' },
      { accent: true, text: 'today' },
      { accent: false, text: '.' },
    ])
  })

  it('starts with an accent run when the note starts with one, and keeps a note without accent whole', () => {
    expect(splitNote('*17 years* of it')).toStrictEqual([
      { accent: true, text: '17 years' },
      { accent: false, text: ' of it' },
    ])
    expect(splitNote('in *2009*')).toStrictEqual([
      { accent: false, text: 'in ' },
      { accent: true, text: '2009' },
    ])
    expect(splitNote('plain')).toStrictEqual([{ accent: false, text: 'plain' }])
  })
})

describe('noteLinks', () => {
  const work = [
    { clients: [{ name: 'France Titres', url: 'https://ants.gouv.fr' }], name: 'Jouve', url: 'https://www.jouve.com' },
    { name: 'Batvoice AI', url: 'https://www.batvoice.ai' },
    { employer: { name: 'Inetum', url: 'https://www.inetum.com' }, name: 'Euro Information' },
    { name: 'No site' },
  ]

  it('gives the website of every job and client of the resume', () => {
    expect(noteLinks(work)).toMatchObject({ 'France Titres': 'https://ants.gouv.fr', Inetum: 'https://www.inetum.com', Jouve: 'https://www.jouve.com' })
  })

  it('gives a name the website of the name the resume writes differently', () => {
    expect(noteLinks(work)).toMatchObject({ ANTS: 'https://ants.gouv.fr', Batvoice: 'https://www.batvoice.ai' })
  })

  it('gives no website to a job without one, and nothing for a resume without job', () => {
    expect(noteLinks(work)).not.toHaveProperty('No site')
    expect(noteLinks(undefined)).toStrictEqual({})
  })
})

describe('glueName', () => {
  it.each([
    ['Jouve', 'Jouve'],
    ['Système U', 'Système\u00A0U'],
    ['Fédération des clubs de la Défense', 'Fédération des clubs de la\u00A0Défense'],
  ])('binds the last two words of %s', (name, expected) => {
    expect(glueName(name)).toBe(expected)
  })
})
