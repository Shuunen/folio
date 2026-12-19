import { describe, expect, it } from 'vitest'
import { backFromTimeline, timelineBack } from '../site/timeline-back.ts'

const origin = 'https://folio.test'

describe('timelineBack', () => {
  it.each([
    ['fr', { label: '← Mon parcours', path: '/fr/timeline/', work: 'Pro' }],
    ['en', { label: '← My journey', path: '/en/timeline/', work: 'Work' }],
  ] as const)('gives the words and the address of the timeline in %s', (lang, expected) => {
    const back = timelineBack(lang)
    expect({ label: back.label, path: back.path, work: back.modes.work }).toStrictEqual(expected)
  })
})

describe('backFromTimeline', () => {
  const back = timelineBack('fr')

  it('leads back to the timeline with nothing more when everything was shown', () => {
    expect(backFromTimeline({ back, origin, referrer: `${origin}/fr/timeline/` })).toStrictEqual({ href: '/fr/timeline/', label: '← Mon parcours' })
  })

  it.each([
    ['work', 'Pro'],
    ['perso', 'Perso'],
    ['education', 'Études'],
  ])('leads back to the timeline filtered on %s and says so', (mode, name) => {
    expect(backFromTimeline({ back, origin, referrer: `${origin}/fr/timeline/?show=${mode}` })).toStrictEqual({ href: `/fr/timeline/?show=${mode}`, label: `← Mon parcours · ${name}` })
  })

  it.each([
    ['', 'a visitor with no previous page'],
    [`${origin}/fr/work/`, 'a visitor from the list of jobs'],
    ['https://elsewhere.test/fr/timeline/', 'a visitor from another site'],
    [`${origin}/en/timeline/`, 'a visitor from the timeline in the other language'],
  ])('leaves the link alone for %#, %s', referrer => {
    expect(backFromTimeline({ back, origin, referrer })).toBeUndefined()
  })
})
