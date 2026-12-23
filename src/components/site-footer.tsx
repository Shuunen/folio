import { clsx } from 'clsx'
import { labels } from '../site/content.ts'
import { Contact } from './contact.tsx'
import { FooterAbout } from './footer-about.tsx'
import { FooterBar } from './footer-bar.tsx'
import { FooterContacts } from './footer-contacts.tsx'
import { FooterLegal } from './footer-legal.tsx'
import { FooterNavigation } from './footer-navigation.tsx'
import { rule } from './footer-styles.ts'
import type { FooterProps } from './footer-types.ts'

/**
 * Show the footer, the dark block every page ends with: the contact area, then who I am, the navigation, the contacts and the legal mentions.
 * @param props - the language, my name, my company, my email, my profiles, the other language, the path of the page and the year
 * @returns the footer
 */
export function SiteFooter(props: FooterProps) {
  const { company, contact, email, lang, name, otherLang, path, profiles, year } = props
  return (
    <footer data-component="SiteFooter" id="footer" className="mt-24 bg-night pb-8 text-sm leading-relaxed text-slate-300">
      <Contact links={contact.links} terminal={contact.terminal} terminalLabel={labels[lang].terminalLabel} title={labels[lang].getInTouch} />
      <div className={clsx('mx-auto grid max-w-site grid-cols-2 gap-x-6 gap-y-8 px-4 pt-10 md:grid-cols-3 md:gap-x-12 md:gap-y-10 md:px-8 md:pt-12', rule)}>
        <FooterAbout company={company} email={email} lang={lang} name={name} />
        <FooterNavigation lang={lang} otherLang={otherLang} path={path} />
        <FooterContacts email={email} lang={lang} profiles={profiles} />
      </div>
      <FooterLegal lang={lang} />
      <FooterBar lang={lang} name={name} year={year} />
    </footer>
  )
}
