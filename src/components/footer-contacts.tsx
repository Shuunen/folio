import { cvFiles, labels } from '../site/content.ts'
import { linkProps } from '../site/link-props.ts'
import { link, title } from './footer-styles.ts'
import type { FooterProps } from './footer-types.ts'

/**
 * Show the ways to reach me: my email, my profiles and my resume.
 * @param props - the language, my email and my profiles
 * @param props.email - my email
 * @param props.lang - the language of the page
 * @param props.profiles - my profiles
 * @returns the contacts
 */
export function FooterContacts({ email, lang, profiles }: Pick<FooterProps, 'email' | 'lang' | 'profiles'>) {
  const text = labels[lang]
  const links = [{ href: `mailto:${email}`, label: text.writeEmail }, ...profiles.map(profile => ({ href: profile.url, label: profile.network })), { href: cvFiles[lang].html, label: text.cv }, { href: cvFiles[lang].pdf, label: text.cvPdf }]
  return (
    <div data-component="FooterContacts">
      <h2 className={title}>{text.contact}</h2>
      <ul className="grid">
        {links.map(item => (
          <li key={item.href}>
            <a className={link} {...linkProps(item.href)}>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
