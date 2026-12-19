import { journeyLink } from '../site/journey.ts'
import type { Language } from '../site/language.ts'
import { ThemeToggle } from './theme-toggle.tsx'

type HeaderLabels = { contact: string; education: string; experience: string; languageSwitch: string; projects: string; toggleTheme: string }
type SiteHeaderProps = { labels: HeaderLabels; lang: Language; name: string; otherLang: Language; path: string }

const link = 'py-3 text-sm text-ink-soft no-underline hover:text-ink max-md:hidden'

/**
 * Show the top bar: my name, the sections, the other language and the theme button.
 * @param props - the texts, the language, my name, the other language and the path of the page
 * @param props.labels - the texts
 * @param props.lang - the language of the page
 * @param props.name - my name
 * @param props.otherLang - the other language
 * @param props.path - the path of the page
 * @returns the top bar
 */
export function SiteHeader({ labels: text, lang, name, otherLang, path }: SiteHeaderProps) {
  const home = `/${lang}/`
  const [firstName = '', ...familyName] = name.split(' ')
  // the end of a compound family name goes away on a really small screen, Racamier-Lafon becomes Racamier
  const [familyMain = '', ...familyMore] = familyName.join(' ').split('-')
  return (
    <header data-component="SiteHeader" className="sticky top-0 z-10 border-b border-rule bg-paper/88 backdrop-blur-md">
      <div className="mx-auto flex h-17 max-w-site items-center justify-between gap-4 px-8 max-md:px-4">
        <a className="heading inline-flex min-h-11 items-center gap-1 text-lg font-bold whitespace-nowrap no-underline" href={`${home}#top`}>
          {firstName}{' '}
          <span className="text-accent">
            {familyMain}
            {familyMore.length > 0 && <span className="max-xs:hidden">-{familyMore.join('-')}</span>}
          </span>
        </a>
        <div className="flex items-center gap-4.5 max-md:gap-2.5">
          <nav aria-label="Navigation" className="flex items-center gap-7">
            <a className={link} href={journeyLink(lang, 'work')}>
              {text.experience}
            </a>
            <a className={link} href={journeyLink(lang, 'perso')}>
              {text.projects}
            </a>
            <a className={link} href={journeyLink(lang, 'education')}>
              {text.education}
            </a>
            <a className={link} href={`${home}#contact`}>
              {text.contact}
            </a>
            <a className="rounded-full border border-ink px-4.5 py-3 text-sm text-ink no-underline transition-colors duration-200 hover:bg-ink hover:text-on-ink" href={`/${otherLang}/${path}`} hrefLang={otherLang}>
              {text.languageSwitch}
            </a>
          </nav>
          <ThemeToggle label={text.toggleTheme} />
        </div>
      </div>
    </header>
  )
}
