import resumeFr from '../../data/Romain Racamier-Lafon - CV - Développeur Web Lead Tech (2026) (JsonResume).json'
import resumeEn from '../../data/Romain Racamier-Lafon - Resume - Web Developer Tech Lead (2026) (JsonResume).json'
import type { Language } from './language.ts'

type ResumeEntry = { endDate?: string; highlights?: string[]; image?: string; name?: string; position?: string; startDate?: string; summary?: string }

export type Resume = {
  basics: { email?: string; label?: string; name: string; profiles?: { network: string; url: string }[]; summary?: string }
  education?: { endDate?: string; institution: string; startDate?: string; studyType?: string }[]
  meta?: { language?: string }
  projects?: { description?: string; name: string; url?: string }[]
  work?: ResumeEntry[]
}

/** the labels of the page that are not part of the resume */
export const labels = {
  en: { apps: 'Apps', contact: 'Contact', cv: 'Resume (HTML)', cvPdf: 'Resume (PDF)', education: 'Education', experience: 'Experience', open: 'Open', otherProjects: 'Other projects', present: 'now', projects: 'Projects' },
  fr: { apps: 'Applications', contact: 'Contact', cv: 'CV (HTML)', cvPdf: 'CV (PDF)', education: 'Études', experience: 'Parcours', open: 'Ouvrir', otherProjects: 'Autres projets', present: 'aujourd’hui', projects: 'Projets' },
} as const satisfies Record<Language, Record<string, string>>

/** the apps hosted in folio, each one lives on its own subdomain */
export const apps = [{ description: { en: 'Apply successive regex substitutions to a text.', fr: 'Applique des substitutions regex successives à un texte.' }, name: 'regex-converter', url: 'https://regex-converter.romain.cloud' }] as const

/** the other projects, they live on their own GitHub repository */
export const otherProjects = [
  'goals',
  'recipes',
  'image-compare',
  'logo-tester',
  'flood-it',
  'jozzo',
  'ging',
  'repo-checker',
  'user-scripts',
  'snippets',
  'ts-result-comparison',
  'validation-lib-comparison',
  'pokemon-gba-hack-comparison',
  'rock-solid',
].map(name => ({ name, url: `https://github.com/Shuunen/${name}` }))

/** the CV files published for each language, relative to the site root */
export const cvFiles = { en: { html: '/en/cv/', pdf: '/en/cv/romain-racamier-lafon-resume.pdf' }, fr: { html: '/fr/cv/', pdf: '/fr/cv/romain-racamier-lafon-cv.pdf' } } as const satisfies Record<Language, { html: string; pdf: string }>

/** the JSON Resume of each language, straight from the data folder */
export const resumes = { en: resumeEn, fr: resumeFr } as const satisfies Record<Language, Resume>

/**
 * Format a `YYYY-MM-DD` resume date as `MM/YYYY`.
 * @param date - the resume date, undefined for an ongoing entry
 * @param present - what to show when there is no date
 * @returns the readable date
 */
export function formatDate(date: string | undefined, present: string) {
  if (date === undefined) return present
  const [year = '', month = ''] = date.split('-')
  return month === '' ? year : `${month}/${year}`
}
