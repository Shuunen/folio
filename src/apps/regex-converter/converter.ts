import type { Language } from '../../site/language.ts'

/** one substitution of the converter */
export type Rule = {
  /** true when the rule is applied */
  enabled: boolean
  /** unique identifier of the rule in the page */
  id: string
  /** the regex pattern to match */
  pattern: string
  /** the replacement string */
  replacement: string
}

/** the text shown in the input before the visitor pastes their own */
export const sampleInput = `This text will be processed & converted to the one on the right side.
The rules below will be used to successively replace regular expressions.
For example, the default rule 01 replace dots with cats !
The second rule delete the word "right" by replacing him with nothing.
The last sample rule prefix each lines with dashes :) but you'll have to enable it.

Pretty neat right ?

Tutorial is over, paste your own text, customize the rules, you can have more rules by adding them with the (+) button below :)`

/** the rules shown until the visitor changes them, or opens a link that carries their own */
export const defaultRules: readonly Rule[] = [
  { enabled: true, id: 'rule-1', pattern: String.raw`\.`, replacement: '🐱' },
  { enabled: true, id: 'rule-2', pattern: 'right', replacement: '' },
  { enabled: false, id: 'rule-3', pattern: '([A-Z])', replacement: '- $1' },
  { enabled: false, id: 'rule-4', pattern: '', replacement: '' },
]

/** the words of the page, in each language */
export const regexLabels: Record<
  Language,
  { add: string; delete: string; input: string; inputPlaceholder: string; output: string; patternPlaceholder: string; replacementPlaceholder: string; rules: string; title: string; titleAccent: string; toggle: string }
> = {
  en: {
    add: 'Add a rule',
    delete: 'Delete the rule',
    input: 'input',
    inputPlaceholder: 'Paste your text here...',
    output: 'output',
    patternPlaceholder: 'replace in',
    replacementPlaceholder: 'replace out',
    rules: 'rules',
    title: 'Regex',
    titleAccent: 'Converter',
    toggle: 'Enable the rule',
  },
  fr: {
    add: 'Ajouter une règle',
    delete: 'Supprimer la règle',
    input: 'entrée',
    inputPlaceholder: 'Colle ton texte ici...',
    output: 'sortie',
    patternPlaceholder: 'remplacer',
    replacementPlaceholder: 'par',
    rules: 'règles',
    title: 'Regex',
    titleAccent: 'Converter',
    toggle: 'Activer la règle',
  },
}

/** a pattern longer than this is skipped, a link can carry any rule and a huge pattern would freeze the page */
export const maxPatternLength = 200

const hexRadix = 16
const hexLength = 2

/**
 * Compile a pattern in unicode mode, or without it for the escapes and lone braces only the old mode accepts.
 * @param source - the pattern as typed
 * @returns the global expression, undefined when the pattern is invalid, the visitor is still typing it
 */
function compile(source: string) {
  for (const flags of ['gu', 'g'])
    try {
      return new RegExp(source, flags)
    } catch {
      // try the next mode
    }
  return undefined
}

/**
 * Apply the enabled rules one after the other, a rule with an empty, too long or invalid pattern is skipped.
 * @param text - the text to convert
 * @param rules - the rules, applied in order
 * @returns the converted text
 */
export function applyRules(text: string, rules: readonly Rule[]) {
  let result = text
  for (const rule of rules) {
    if (!rule.enabled || rule.pattern === '' || rule.pattern.length > maxPatternLength) continue
    const pattern = compile(rule.pattern)
    if (pattern !== undefined) result = result.replaceAll(pattern, rule.replacement)
  }
  return result
}

/**
 * Pack some data in a string safe to put in a url.
 * @param data - the data, anything JSON can hold
 * @returns the url-safe string
 */
export function encodeForUrl(data: unknown) {
  const binary = encodeURIComponent(JSON.stringify(data)).replaceAll(/%(?<hex>[0-9A-F]{2})/gu, (_match, hex: string) => String.fromCodePoint(Number.parseInt(hex, hexRadix)))
  return encodeURIComponent(globalThis.btoa(binary))
}

/**
 * Unpack some data packed by `encodeForUrl`.
 * @param packed - the url-safe string
 * @returns the data, or undefined when the string is not valid
 */
export function decodeFromUrl(packed: string): unknown {
  try {
    const binary = globalThis.atob(decodeURIComponent(packed))
    const escaped = Array.from(binary, char => `%${Number(char.codePointAt(0)).toString(hexRadix).padStart(hexLength, '0')}`).join('')
    return JSON.parse(decodeURIComponent(escaped)) as unknown
  } catch {
    return undefined
  }
}

/**
 * Tell if some parsed data looks like a rule.
 * @param value - the data to check
 * @returns true when it holds the fields of a rule
 */
function isRule(value: unknown): value is Rule {
  if (typeof value !== 'object' || value === null) return false
  const rule = value as Record<string, unknown>
  return typeof rule.enabled === 'boolean' && typeof rule.id === 'string' && typeof rule.pattern === 'string' && typeof rule.replacement === 'string'
}

/**
 * Read the rules a link carries, or the default ones when it carries none that are valid.
 * @param search - the query string of the page, like `?rules=...`
 * @returns the rules to show
 */
export function readRules(search: string): Rule[] {
  const packed = new globalThis.URLSearchParams(search).get('rules')
  const loaded = packed === null ? undefined : decodeFromUrl(packed)
  if (Array.isArray(loaded) && loaded.length > 0 && loaded.every(item => isRule(item))) return loaded
  return defaultRules.map(rule => ({ ...rule }))
}

/**
 * Build the query string that keeps the rules in the link of the page.
 * @param search - the current query string, its other parameters are kept
 * @param rules - the rules to carry
 * @returns the new query string, starting with `?`
 */
export function rulesSearch(search: string, rules: readonly Rule[]) {
  const params = new globalThis.URLSearchParams(search)
  params.set('rules', encodeForUrl(rules))
  return `?${params.toString()}`
}
