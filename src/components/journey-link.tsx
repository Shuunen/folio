import type { ReactNode } from 'react'

type JourneyLinkProps = { children: ReactNode; url?: string }

/**
 * Show a text of the page, linked to its page when it has one, a page of the site opens in the same tab and a page of another site in a new one.
 * @param props - the text and its address
 * @param props.children - the text
 * @param props.url - the address of the page, none for a plain text
 * @returns the link, or the text alone
 */
export function JourneyLink({ children, url }: JourneyLinkProps) {
  if (url === undefined) return children
  const outside = !url.startsWith('/')
  return (
    <a data-component="JourneyLink" className="link-line inline-block py-1" href={url} rel={outside ? 'noopener noreferrer' : undefined} target={outside ? '_blank' : undefined}>
      {children}
    </a>
  )
}
