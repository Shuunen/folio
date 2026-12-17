import resumeFr from '../../data/Romain Racamier-Lafon - CV - Développeur Web Lead Tech (2026) (JsonResume).json'
import resumeEn from '../../data/Romain Racamier-Lafon - Resume - Web Developer Tech Lead (2026) (JsonResume).json'
import type { Language } from './language.ts'

type ResumeEntry = { description?: string; endDate?: string; highlights?: string[]; image?: string; location?: string; name?: string; position?: string; startDate?: string; summary?: string }

export type Resume = {
  basics: { email?: string; label?: string; name: string; profiles?: { network: string; url: string }[]; summary?: string }
  education?: { endDate?: string; institution: string; startDate?: string; studyType?: string }[]
  meta?: { language?: string }
  projects?: { description?: string; name: string; url?: string }[]
  skills?: { keywords?: string[]; name: string }[]
  work?: ResumeEntry[]
}

/** the company behind the portfolio, as the public register of the French companies lists it (annuaire-entreprises.data.gouv.fr) */
export const legalEntity = {
  address: '229 rue Saint-Honoré, 75001 Paris',
  apeCode: '70.22Z',
  host: { address: '101 2nd Street, San Francisco, CA 94105, USA', name: 'Netlify, Inc.', url: 'https://www.netlify.com' },
  name: 'Humacode',
  recordUrl: 'https://annuaire-entreprises.data.gouv.fr/entreprise/humacode-982417594',
  registryCity: 'Paris',
  siren: '982 417 594',
  siret: '982 417 594 00024',
  vat: 'FR41 982 417 594',
} as const

/** the labels of the page that are not part of the resume */
export const labels = {
  en: {
    apeCode: 'NAF/APE code',
    at: 'at',
    back: 'Back to the home page',
    city: 'Strasbourg',
    company: 'Company',
    companyLine: 'Humacode, single-member limited liability company (EURL) with a share capital of €1,000',
    contact: 'Contact',
    cv: 'Resume HTML',
    cvPdf: 'Resume PDF',
    education: 'Education',
    email: 'Email',
    endLine: 'It all started in {year}.',
    endNote: 'No form, an email, LinkedIn or GitHub is enough.',
    experience: 'Work',
    experiences: 'professional experiences',
    getInTouch: 'Want to get in touch? Drop me a line',
    getInTouchButton: 'Get in touch',
    headOffice: 'Registered office',
    hosting: 'Hosting',
    inShort: 'In short',
    is: 'is',
    languageSwitch: 'Français',
    leadRoles: 'consecutive lead roles',
    moreExperiences: 'more professional experiences',
    navigation: 'Navigation',
    officialRecord: 'Official record',
    ongoing: 'ongoing',
    open: 'Open',
    otherProjects: 'Other projects',
    present: 'now',
    projects: 'Projects',
    publisher: 'Publication director',
    role: 'Tech Lead',
    seeAllProjects: 'See all projects',
    seeAllWork: 'See all {count} experiences',
    skills: 'Skills',
    skipToContent: 'Skip to content',
    specialty: 'Agentic Engineer',
    tagEducation: 'Education',
    tagProject: 'Side project',
    tagWork: 'Work',
    tagline: '{years} years of web development. Based in Strasbourg.',
    teamSize: 'developers led',
    teamSizeValue: '2 to 8',
    vat: 'VAT no.',
    workedWith: 'Companies I have worked with',
  },
  fr: {
    apeCode: 'Code NAF/APE',
    at: 'chez',
    back: 'Retour à l’accueil',
    city: 'Strasbourg',
    company: 'Société',
    companyLine: 'Humacode, entreprise unipersonnelle à responsabilité limitée (EURL) au capital de 1 000 €',
    contact: 'Contact',
    cv: 'CV HTML',
    cvPdf: 'CV PDF',
    education: 'Études',
    email: 'Courriel',
    endLine: 'Tout a commencé en {year}.',
    endNote: 'Pas de formulaire : un courriel, LinkedIn ou GitHub suffisent.',
    experience: 'Expériences',
    experiences: 'expériences professionnelles',
    getInTouch: 'Envie d’échanger ? Écrivez-moi',
    getInTouchButton: 'Me contacter',
    headOffice: 'Siège social',
    hosting: 'Hébergement',
    inShort: 'En bref',
    is: 'est',
    languageSwitch: 'English',
    leadRoles: 'rôles de lead consécutifs',
    moreExperiences: 'autres expériences professionnelles',
    navigation: 'Navigation',
    officialRecord: 'Fiche officielle',
    ongoing: 'en cours',
    open: 'Ouvrir',
    otherProjects: 'Autres projets',
    present: 'aujourd’hui',
    projects: 'Projets',
    publisher: 'Directeur de la publication',
    role: 'Lead tech',
    seeAllProjects: 'Voir tous les projets',
    seeAllWork: 'Voir les {count} expériences',
    skills: 'Compétences',
    skipToContent: 'Aller au contenu',
    specialty: 'Ingénieur Agentique',
    tagEducation: 'Études',
    tagProject: 'Projet perso',
    tagWork: 'Expérience pro',
    tagline: '{years} ans de développement web. Basé à Strasbourg.',
    teamSize: 'développeurs encadrés',
    teamSizeValue: '2 à 8',
    vat: 'N° de TVA',
    workedWith: 'Entreprises avec lesquelles j’ai travaillé',
  },
} as const satisfies Record<Language, Record<string, string>>

/** the projects without a picture in the gallery, they live on their own GitHub repository */
export const otherProjects = ['image-compare', 'ging', 'repo-checker', 'user-scripts', 'ts-result-comparison', 'validation-lib-comparison', 'pokemon-gba-hack-comparison', 'rock-solid'].map(name => ({
  name,
  url: `https://github.com/Shuunen/${name}`,
}))

/** the CV files published for each language, relative to the site root */
export const cvFiles = { en: { html: '/en/cv/index.html', pdf: '/en/cv/romain-racamier-lafon-resume.pdf' }, fr: { html: '/fr/cv/index.html', pdf: '/fr/cv/romain-racamier-lafon-cv.pdf' } } as const satisfies Record<
  Language,
  { html: string; pdf: string }
>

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
