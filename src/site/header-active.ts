/** the sections of the header that have pages of their own */
export type HeaderSection = 'perso' | 'work'

/**
 * Tell which link of the header the page belongs to.
 * @param path - the path of the page without its language, like experiences/acme/
 * @returns the section the page belongs to, nothing for the home page and the timeline that holds every section
 */
export function activeSection(path: string): HeaderSection | undefined {
  if (path.startsWith('perso/')) return 'perso'
  if (path.startsWith('experiences/') || path.startsWith('work/')) return 'work'
  return undefined
}
