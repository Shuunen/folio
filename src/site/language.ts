/** the languages the portfolio is published in, the first one is the fallback */
export const languages = ['en', 'fr'] as const

export type Language = (typeof languages)[number]

/** the Open Graph locale of each language, which wants a territory too */
export const locales: Record<Language, string> = { en: 'en_US', fr: 'fr_FR' }

/**
 * Pick the language matching a browser language list.
 * @param browserLanguages - the languages of the browser, most preferred first
 * @returns the first supported language, english when none matches
 */
export function pickLanguage(browserLanguages: readonly string[]): Language {
  for (const browserLanguage of browserLanguages) {
    const found = languages.find(language => browserLanguage.toLowerCase().startsWith(language))
    if (found !== undefined) return found
  }
  return languages[0]
}

/**
 * Send the visitor to the page of their language.
 * @param navigatorLike - the navigator of the browser, or anything with the same language fields
 * @param navigatorLike.language - the main language of the browser
 * @param navigatorLike.languages - the languages of the browser, most preferred first
 * @param location - where to send the visitor
 * @param location.replace - replaces the current page without leaving a history entry
 * @param location.search - the query string of the current page, kept so a shared link still works
 * @param location.hash - the hash of the current page, kept so an anchor still works
 * @param path - the page to reach in that language, none for the home page, like `apps/regex-converter/`
 */
export function redirectToLanguage(navigatorLike: { language: string; languages?: readonly string[] }, location: { replace: (url: string) => void; hash?: string; search?: string }, path = '') {
  location.replace(`/${pickLanguage(navigatorLike.languages ?? [navigatorLike.language])}/${path}${location.search ?? ''}${location.hash ?? ''}`)
}
