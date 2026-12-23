import { clsx } from 'clsx'
import { labels, legalEntity } from '../site/content.ts'
import { linkProps } from '../site/link-props.ts'
import { inlineLink, rule } from './footer-styles.ts'
import type { FooterProps } from './footer-types.ts'

/**
 * Show the legal mentions of the company, one per line.
 * @param props - the language
 * @param props.lang - the language of the page
 * @returns the mentions
 */
export function FooterLegal({ lang }: Pick<FooterProps, 'lang'>) {
  const text = labels[lang]
  const entries = [
    ['SIREN', legalEntity.siren],
    [`RCS ${legalEntity.registryCity}`, legalEntity.siren],
    ['SIRET', legalEntity.siret],
    [text.vat, legalEntity.vat],
    [text.apeCode, legalEntity.apeCode],
    [text.headOffice, legalEntity.address],
  ]
  return (
    <div data-component="FooterLegal" className={clsx('mx-auto mt-10 max-w-site px-8 max-md:px-4', rule)}>
      <div className="py-6 text-sm">
        <p className="mb-3">
          <a className={inlineLink} {...linkProps(legalEntity.recordUrl)}>
            {legalEntity.name}
          </a>
          {text.companyLine.slice(legalEntity.name.length)}
        </p>
        <dl className="flex flex-wrap gap-x-8 gap-y-1.5 max-md:grid max-md:gap-1.5">
          {entries.map(([term, value]) => (
            <div className="flex gap-2 max-md:grid max-md:grid-cols-5 max-md:gap-3" key={term}>
              <dt className="font-semibold whitespace-nowrap text-white max-md:col-span-2">{term}</dt>
              {/* a number or a code is never cut in the middle */}
              <dd className="wrap-normal max-md:col-span-3">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
