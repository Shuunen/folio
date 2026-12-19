import type { Language } from './language.ts'

const numberWords: Record<Language, readonly string[]> = {
  en: ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'],
  fr: ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix'],
}

/** the months a year has, and how many of them a tenure rounds down: under a quarter it is "over N years", up to three quarters "N years and a half", past it "almost N+1 years" */
const monthsInYear = 12
const roundDown = 3
const roundHalf = 9

/**
 * Count the whole months between a start date and today.
 * @param start - the start date of the job, as written in the resume
 * @param today - the date the site is built
 * @returns the whole months, never below zero
 */
export function monthsBetween(start: string | undefined, today: Date) {
  if (start === undefined) return 0
  const date = new Date(start)
  // a malformed date counts for nothing instead of NaN
  if (Number.isNaN(date.getTime())) return 0
  return Math.max(0, (today.getUTCFullYear() - date.getUTCFullYear()) * monthsInYear + today.getUTCMonth() - date.getUTCMonth())
}

/**
 * Say how long something lasts in a round way, as a person would, so the sentence stays true for months without a manual update.
 * @param lang - the language of the sentence
 * @param months - the whole months it lasts
 * @returns the duration with its preposition, like "depuis plus d’un an et demi" or "for almost two years"
 */
export function roundTenure(lang: Language, months: number) {
  const years = Math.floor(months / monthsInYear)
  const rest = months % monthsInYear
  const word = (count: number) => numberWords[lang][count] ?? String(count)
  if (lang === 'fr') {
    if (months < 1) return 'depuis peu'
    if (years < 1) return `depuis ${months} mois`
    const unit = (count: number) => `${word(count)} an${count > 1 ? 's' : ''}`
    const over = (text: string) => `depuis plus ${years === 1 ? 'd’' : 'de '}${text}`
    if (rest < roundDown) return over(unit(years))
    if (rest < roundHalf) return over(`${unit(years)} et demi`)
    return `depuis près de ${unit(years + 1)}`
  }
  if (months < 1) return 'for a short while'
  if (years < 1) return `for ${months} months`
  const unit = (count: number) => (count === 1 ? 'a year' : `${word(count)} years`)
  if (rest < roundDown) return `for over ${unit(years)}`
  if (rest < roundHalf) return `for over ${years === 1 ? 'a year and a half' : `${word(years)} and a half years`}`
  return `for almost ${unit(years + 1)}`
}
