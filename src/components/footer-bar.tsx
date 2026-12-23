import { clsx } from 'clsx'
import { labels, legalEntity } from '../site/content.ts'
import { linkProps } from '../site/link-props.ts'
import { inlineLink, rule } from './footer-styles.ts'
import type { FooterProps } from './footer-types.ts'

/**
 * Show the last line of the footer: the copyright, the publisher and the host.
 * @param props - the language, my name and the year
 * @param props.lang - the language of the page
 * @param props.name - my name
 * @param props.year - the year of the copyright
 * @returns the line
 */
export function FooterBar({ lang, name, year }: Pick<FooterProps, 'lang' | 'name' | 'year'>) {
  const text = labels[lang]
  return (
    <div data-component="FooterBar" className={clsx('mx-auto flex max-w-site flex-wrap justify-between gap-x-8 gap-y-2 px-8 pt-6 text-sm max-md:px-4', rule)}>
      <p>
        © {year} {name} · {legalEntity.name}
      </p>
      {/* the legal line: three mentions, separated by a dot on a wide screen, one per line on a phone */}
      <p>
        <span className="max-md:block">
          {text.publisher} : {name}
        </span>{' '}
        <span className="max-md:block">
          <span aria-hidden="true" className="max-md:hidden">
            ·{' '}
          </span>
          {text.hosting} :{' '}
          <a className={inlineLink} {...linkProps(legalEntity.host.url)}>
            {legalEntity.host.name}
          </a>
          , {legalEntity.host.address}
        </span>
      </p>
    </div>
  )
}
