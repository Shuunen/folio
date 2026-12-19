import { activeSection } from '../site/header-active.ts'
import { journeyLink } from '../site/journey.ts'
import type { Language } from '../site/language.ts'
import { LanguageSwitch } from './language-switch.tsx'
import { ThemeToggle } from './theme-toggle.tsx'

type HeaderLabels = { contact: string; education: string; experience: string; languageSwitch: string; mainNavigation: string; projects: string; toggleTheme: string }
type SiteHeaderProps = { labels: HeaderLabels; lang: Language; name: string; path: string }

const link = 'nav-link py-3 text-sm text-ink-soft no-underline hover:text-ink max-md:hidden'

/**
 * Show the top bar: my name, the sections with the current one underlined, the languages and the theme button.
 * @param props - the texts, the language, my name and the path of the page
 * @param props.labels - the texts
 * @param props.lang - the language of the page
 * @param props.name - my name
 * @param props.path - the path of the page
 * @returns the top bar
 */
export function SiteHeader({ labels: text, lang, name, path }: SiteHeaderProps) {
  const home = `/${lang}/`
  const active = activeSection(path)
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
          <nav aria-label={text.mainNavigation} className="flex items-center gap-7">
            <a aria-current={active === 'work' ? 'page' : undefined} className={link} data-nav-mode="work" href={journeyLink(lang, 'work')}>
              {text.experience}
            </a>
            <a aria-current={active === 'perso' ? 'page' : undefined} className={link} data-nav-mode="perso" href={journeyLink(lang, 'perso')}>
              {text.projects}
            </a>
            <a className={link} data-nav-mode="education" href={journeyLink(lang, 'education')}>
              {text.education}
            </a>
            <a className={link} href="#contact">
              {text.contact}
            </a>
            <LanguageSwitch label={text.languageSwitch} lang={lang} path={path} />
          </nav>
          <ThemeToggle label={text.toggleTheme} />
        </div>
      </div>
    </header>
  )
}
