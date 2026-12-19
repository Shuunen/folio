import { Fragment } from 'react'
import { languages, type Language } from '../site/language.ts'

type LanguageSwitchProps = { label: string; lang: Language; path: string }

/**
 * Show the languages as plain text, the current one in bold and the other one as a link to the same page.
 * @param props - the language of the page, the path of the page and the accessible name of the other language
 * @param props.label - the name of the other language, like Français
 * @param props.lang - the language of the page
 * @param props.path - the path of the page
 * @returns the switch
 */
export function LanguageSwitch({ label, lang, path }: LanguageSwitchProps) {
  return (
    <p data-component="LanguageSwitch" className="flex items-center gap-1 text-sm text-ink-soft">
      {languages.map((code, index) => (
        <Fragment key={code}>
          {index > 0 && <span aria-hidden="true">/</span>}
          {code === lang ? (
            <b aria-current="true" className="text-ink">
              {code.toUpperCase()}
            </b>
          ) : (
            <a aria-label={label} className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 text-ink-soft no-underline hover:text-ink" href={`/${code}/${path}`} hrefLang={code}>
              {code.toUpperCase()}
            </a>
          )}
        </Fragment>
      ))}
    </p>
  )
}
