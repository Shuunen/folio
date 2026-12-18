import type { Resume } from './content.ts'

/**
 * Gather the company logos of the strip from the resume: the employers first, then the clients met during the jobs, then the associations.
 * @param resume - the resume to read the companies from
 * @returns every logo once, with the name of its company and its official site
 */
export function companyLogos(resume: Resume) {
  const work = resume.work ?? []
  const companies = [
    ...work.map(entry => ({ image: entry.image, name: entry.name, url: entry.url })),
    ...work.flatMap(entry => entry.clients ?? []),
    ...(resume.volunteer ?? []).map(entry => ({ image: entry.image, name: entry.organization, url: entry.url })),
  ]
  const logos = companies.flatMap(({ image, name, url }) => {
    if (image === undefined) return []
    if (url === undefined) throw new Error(`the logo ${image} has no url, add the official site of its company to the resume`)
    return [{ href: url, name: name ?? '', src: `/cv/${image}` }]
  })
  return logos.filter((logo, index) => logos.findIndex(other => other.src === logo.src) === index)
}
