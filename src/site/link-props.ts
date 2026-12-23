/**
 * Give the attributes of a link: its address, and what opens it in a new tab when it leads to another site.
 * @param href - the address of the link
 * @returns the href, with the target and the rel of an outside link, not for a page of the site or an email
 */
export function linkProps(href: string) {
  const outside = href.startsWith('https://') || href.startsWith('http://')
  return outside ? { href, rel: 'noopener noreferrer', target: '_blank' } : { href }
}
