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
  en: {
    about: 'About',
    apps: 'Apps',
    city: 'Strasbourg',
    close: 'Close',
    contact: 'Contact',
    cv: 'Resume (HTML)',
    cvPdf: 'Resume (PDF)',
    education: 'Education',
    email: 'Email',
    endLine: 'It all started in {year}.',
    endNote: 'No form, an email, LinkedIn or GitHub is enough.',
    experience: 'Experience',
    filterAll: 'All',
    filterEducation: 'Education',
    filterProjects: 'Projects',
    filterWork: 'Work',
    greeting: 'Hello,',
    iAm: 'I am',
    intro: 'Tech lead and front-end specialist in Strasbourg. My jobs, side projects and studies, newest first, shown on the devices and in the style of their time.',
    languageSwitch: 'Français',
    ongoing: 'ongoing',
    open: 'Open',
    otherProjects: 'Other projects',
    present: 'now',
    projects: 'Projects',
    scrollHint: 'Keep scrolling',
    tagEducation: 'Education',
    tagProject: 'Side project',
    tagWork: 'Work',
    timeline: 'Timeline',
  },
  fr: {
    about: 'À propos',
    apps: 'Applications',
    city: 'Strasbourg',
    close: 'Fermer',
    contact: 'Contact',
    cv: 'CV (HTML)',
    cvPdf: 'CV (PDF)',
    education: 'Études',
    email: 'Courriel',
    endLine: 'Tout a commencé en {year}.',
    endNote: 'Pas de formulaire : un courriel, LinkedIn ou GitHub suffisent.',
    experience: 'Parcours',
    filterAll: 'Tout',
    filterEducation: 'Études',
    filterProjects: 'Projets',
    filterWork: 'Pro',
    greeting: 'Bonjour,',
    iAm: 'je suis',
    intro: 'Lead tech et spécialiste front-end à Strasbourg. Mes missions, mes projets perso et mes études, du plus récent au plus ancien, sur les écrans et dans le style de leur époque.',
    languageSwitch: 'English',
    ongoing: 'en cours',
    open: 'Ouvrir',
    otherProjects: 'Autres projets',
    present: 'aujourd’hui',
    projects: 'Projets',
    scrollHint: 'Faites défiler',
    tagEducation: 'Études',
    tagProject: 'Projet perso',
    tagWork: 'Expérience pro',
    timeline: 'Frise chronologique',
  },
} as const satisfies Record<Language, Record<string, string>>

/** the projects without a picture in the gallery, they live on their own GitHub repository */
export const otherProjects = ['image-compare', 'ging', 'repo-checker', 'user-scripts', 'ts-result-comparison', 'validation-lib-comparison', 'pokemon-gba-hack-comparison', 'rock-solid'].map(name => ({
  name,
  url: `https://github.com/Shuunen/${name}`,
}))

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
