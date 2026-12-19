import { labels } from '../site/content.ts'
import { journeyLink } from '../site/journey.ts'
import { link, title } from './footer-styles.ts'
import type { FooterProps } from './footer-types.ts'

/**
 * Show the links to the sections of the home page and to the other language.
 * @param props - the language, the other language and the path of the page
 * @param props.lang - the language of the page
 * @param props.otherLang - the other language
 * @param props.path - the path of the page
 * @returns the navigation
 */
export function FooterNavigation({ lang, otherLang, path }: Pick<FooterProps, 'lang' | 'otherLang' | 'path'>) {
  const text = labels[lang]
  const home = `/${lang}/`
  const links = [
    { href: journeyLink(lang, 'work'), label: text.experience },
    { href: journeyLink(lang, 'perso'), label: text.projects },
    { href: journeyLink(lang, 'education'), label: text.education },
    { href: `${home}#contact`, label: text.contact },
  ]
  return (
    <nav data-component="FooterNavigation" aria-label={text.navigation}>
      <h2 className={title}>{text.navigation}</h2>
      <ul className="grid">
        {links.map(item => (
          <li key={item.href}>
            <a className={link} href={item.href}>
              {item.label}
            </a>
          </li>
        ))}
        <li>
          <a className={link} href={`/${otherLang}/${path}`} hrefLang={otherLang}>
            {text.languageSwitch}
          </a>
        </li>
      </ul>
    </nav>
  )
}
