import { describe, expect, it } from 'vitest'
import { applyLogoHeights, evenLogoHeight, logoKey, logoSize, markKnockoutLogos, parseViewBoxSize, wantedLogoHeight } from '../site/logo-size.ts'

describe('parseViewBoxSize', () => {
  it.each([
    ['<svg viewBox="0 0 120 40"></svg>', { height: 40, width: 120 }],
    ['<svg\n   viewBox = "0,0,68.6,19.4">', { height: 19, width: 69 }],
    ['<svg viewBox="-5 -5 0 0"></svg>', { height: 1, width: 1 }],
  ])('reads the size of %j', (svg, expected) => {
    expect(parseViewBoxSize(svg)).toStrictEqual(expected)
  })

  it('fails loudly when the svg has no viewBox', () => {
    expect(() => parseViewBoxSize('<svg width="10"></svg>')).toThrow('no viewBox')
  })
})

describe('logoSize', () => {
  it('reads the size of a real logo of the site', () => {
    const size = logoSize('/cv/icons/logo-amdocs.svg')
    expect(size.width).toBeGreaterThan(size.height)
  })

  it('fails loudly on a logo that does not exist', () => {
    expect(() => logoSize('/cv/icons/nope.svg')).toThrow('not in public/cv/icons')
  })
})

describe('applyLogoHeights', () => {
  const logos = [
    { name: 'Amdocs', src: '/amdocs.svg' },
    { name: 'Niji', src: '/niji.svg' },
  ]

  it('gives a logo the height asked for it and leaves the others as they are', () => {
    expect(applyLogoHeights(logos, { niji: 20 })).toStrictEqual([
      { ...logos[0], height: undefined },
      { ...logos[1], height: 20 },
    ])
  })

  it('keeps every logo as it is without any size', () => {
    expect(applyLogoHeights(logos, {})).toStrictEqual(logos.map(logo => ({ ...logo, height: undefined })))
  })
})

describe('evenLogoHeight', () => {
  it.each([
    [{ height: 100, width: 100 }, 40],
    [{ height: 100, width: 300 }, 31],
    [{ height: 100, width: 500 }, 24],
    [{ height: 100, width: 5000 }, 20],
  ])('gives %j a height of %d px, lower when the logo is wider, kept between 20 and 40', (size, expected) => {
    expect(evenLogoHeight(size)).toBe(expected)
  })
})

describe('wantedLogoHeight', () => {
  const src = '/cv/icons/logo-amdocs.svg'

  it('keeps the height asked for a logo', () => {
    expect(wantedLogoHeight({ height: 50, src })).toBe(50)
  })

  it('falls back on the even height of the logo when no height is asked', () => {
    expect(wantedLogoHeight({ src })).toBe(evenLogoHeight(logoSize(src)))
  })
})

describe('logoKey', () => {
  it.each([
    ['/cv/icons/logo-niji.svg', 'niji'],
    ['/cv/icons/logo-eu-lisa.svg', 'eu-lisa'],
    ['/niji.svg', 'niji'],
  ])('names %s %s', (src, expected) => {
    expect(logoKey(src)).toBe(expected)
  })
})

describe('markKnockoutLogos', () => {
  it('flags only the logos of the given keywords', () => {
    const logos = [{ src: '/cv/icons/logo-niji.svg' }, { src: '/cv/icons/logo-amdocs.svg' }]
    expect(markKnockoutLogos(logos, ['niji']).map(logo => logo.knockout)).toStrictEqual([true, false])
  })
})
