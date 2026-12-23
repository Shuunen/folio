import { applyRules, maxPatternLength, decodeFromUrl, defaultRules, encodeForUrl, readRules, rulesSearch, sampleInput, type Rule } from './converter.ts'

const rule = (pattern: string, replacement: string, enabled = true): Rule => ({ enabled, id: pattern, pattern, replacement })

describe('applyRules', () => {
  it('applies the enabled rules one after the other', () => {
    expect(applyRules('a.b', [rule(String.raw`\.`, '-'), rule('-', '+')])).toBe('a+b')
  })

  it('skips a disabled rule', () => {
    expect(applyRules('abc', [rule('b', 'x', false)])).toBe('abc')
  })

  it.each([
    ['an escaped dash', String.raw`\-`, 'a-b'],
    ['a lone brace', '{', 'a{b'],
  ])('still applies %s, which unicode mode rejects', (_name, pattern, input) => {
    expect(applyRules(input, [{ enabled: true, id: '1', pattern, replacement: '_' }])).toBe('a_b')
  })

  it('skips a rule whose pattern is not a valid regex yet', () => {
    expect(applyRules('abc', [rule('(', 'x'), rule('b', 'y')])).toBe('ayc')
  })

  it('skips a rule with an empty pattern, it would match between every character', () => {
    expect(applyRules('abc', [rule('', 'x')])).toBe('abc')
  })

  it('skips a rule whose pattern is too long', () => {
    const tooLong = 'a'.repeat(maxPatternLength + 1)
    expect(applyRules('abc', [rule(tooLong, 'x')])).toBe('abc')
  })

  it('converts the sample with the default rules the way the page promises', () => {
    const converted = applyRules(sampleInput, [...defaultRules])
    expect(converted).toContain('For example, the default rule 01 replace dots with cats !')
    expect(converted).not.toContain('.')
    expect(converted).toContain('🐱')
    expect(converted).not.toContain('right')
  })
})

describe('encodeForUrl and decodeFromUrl', () => {
  it.each([['a plain text'], ['accents é à ü and emoji 🐱'], ['a/b?c=d&e']])('gives back %s', text => {
    expect(decodeFromUrl(encodeForUrl({ text }))).toStrictEqual({ text })
  })

  it('gives undefined for a string that is not packed data', () => {
    expect(decodeFromUrl('%%%')).toBeUndefined()
    const notJson = globalThis.btoa('not json')
    expect(decodeFromUrl(encodeURIComponent(notJson))).toBeUndefined()
  })
})

describe('readRules and rulesSearch', () => {
  it('gives the default rules when the link carries none', () => {
    expect(readRules('')).toStrictEqual([...defaultRules])
    expect(readRules('?other=1')).toStrictEqual([...defaultRules])
  })

  it('gives a copy of the default rules, so changing it never changes the defaults', () => {
    const rules = readRules('')
    expect(rules[0]).not.toBe(defaultRules[0])
  })

  it('reads back the rules it wrote in the link', () => {
    const rules = [rule('a', 'b'), rule('c', 'd', false)]
    expect(readRules(rulesSearch('', rules))).toStrictEqual(rules)
  })

  it.each([
    ['an empty list', []],
    ['a list of something else', [1, 2]],
    ['a rule that misses a field', [{ enabled: true }]],
    ['something that is not a list', { enabled: true }],
    ['null in the list', JSON.parse('[null]') as unknown],
  ])('falls back on the default rules for %s', (_name, data) => {
    expect(readRules(`?rules=${encodeForUrl(data)}`)).toStrictEqual([...defaultRules])
  })

  it('keeps the other parameters of the link', () => {
    expect(rulesSearch('?lang=fr', [rule('a', 'b')])).toMatch(/^\?lang=fr&rules=/u)
  })
})
