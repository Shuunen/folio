import { labels } from '../site/content.ts'
import { inlineLink } from './footer-styles.ts'
import type { FooterProps } from './footer-types.ts'

/**
 * Show who I am in the footer: my name, my role, my company and my email.
 * @param props - the language, my name, my company and my email
 * @param props.company - my company
 * @param props.email - my email
 * @param props.lang - the language of the page
 * @param props.name - my name
 * @returns the block
 */
export function FooterAbout({ company, email, lang, name }: Pick<FooterProps, 'company' | 'email' | 'lang' | 'name'>) {
  const text = labels[lang]
  return (
    <div data-component="FooterAbout" className="col-span-2 md:col-span-1">
      <p className="mb-3 font-display text-lg leading-none font-bold text-white font-stretch-expanded max-md:whitespace-nowrap md:text-xl">{name}</p>
      <p>
        {text.role} {text.specialty}
        {company === undefined ? '' : ` ${text.at} ${company}`}
      </p>
      <p className="mt-1.5">
        <a className={inlineLink} href={`mailto:${email}`}>
          {email}
        </a>
      </p>
    </div>
  )
}
