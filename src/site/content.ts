import type { JourneyLine } from './journey-data.ts'
import { languages, type Language } from './language.ts'
import { projectFigures } from './project-figures.ts'
import { publishedFiles, resumeSlug } from './resume-file.ts'

type ResumeEntry = {
  clients?: { image?: string; journey?: JourneyLine; name: string; url: string }[]
  deliveredProjects?: number
  journey?: JourneyLine
  description?: string
  employer?: { name: string; url: string }
  endDate?: string
  highlights?: string[]
  image?: string
  location?: string
  name?: string
  position?: string
  startDate?: string
  summary?: string
  url?: string
}

export type Resume = {
  basics: { email?: string; label?: string; name: string; profiles?: { network: string; url: string }[]; summary?: string }
  certificates?: { issuer: string; journey?: JourneyLine; name: string; url?: string }[]
  education?: { endDate?: string; institution: string; journey?: JourneyLine; startDate?: string; studyType?: string; url?: string }[]
  meta?: { language?: string }
  projects?: { description?: string; name: string; url?: string }[]
  skills?: { keywords?: string[]; name: string }[]
  volunteer?: { image?: string; organization?: string; url?: string }[]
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
    allExperiences: 'All experiences',
    allProjects: 'All side projects',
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
    environment: 'Environment',
    europeanUnion: 'European Union',
    experience: 'Work experience',
    experienceContract: 'How',
    experiencePeriod: 'Period',
    experiencePlace: 'Where',
    experienceRole: 'Role',
    experienceShort: 'Work',
    experienceWebsite: 'Official site',
    figureClients: 'clients I worked with',
    figureLeads: 'lead roles in a row',
    figureNoteClients: 'I worked for *startups*, *large companies* and *public institutions* too.',
    figureNoteLeads: 'My first lead role was at *{leadCompany}* in *{leadYear}*, redesigning their website in Drupal.',
    figureNoteProjects: 'A mix of responsive *websites* and *web applications*, for clients of every size.',
    figureNoteYears: 'My first job as a web developer was a work-study at *{firstCompany}*, back in *{since}*.',
    figureProjects: 'web projects delivered',
    figureYears: 'years of experience',
    getInTouch: 'Got a project? Let’s talk.',
    getInTouchButton: 'Get in touch',
    headOffice: 'Registered office',
    hosting: 'Hosting',
    is: 'is',
    journeyCta: 'See my journey',
    languageSwitch: 'Français',
    latestProjects: 'Latest personal projects',
    latestWork: 'Latest professional experiences',
    mainNavigation: 'Main',
    moreProjectsRange: 'more side projects, from {first} to {last}.',
    moreRange: 'more experiences, from {first} to {last}.',
    navigation: 'Navigation',
    nextExperience: 'Next',
    ongoing: 'ongoing',
    open: 'Open',
    present: 'now',
    previousExperience: 'Previous',
    projectCode: 'Code',
    projectLive: 'Live',
    projectYear: 'Year',
    projects: 'Side projects',
    publisher: 'Publication director',
    readExperience: 'Read the experience',
    results: 'Results',
    role: 'Tech Lead',
    seeAll: 'See all',
    shotAlt: 'Screenshot of the work done at {company}',
    skills: 'Skills',
    skillsAlsoUsed: 'Also used',
    skillsEveryDay: 'Every day',
    skipToContent: 'Skip to content',
    specialty: 'Agentic Engineer',
    tagEducation: 'Education',
    tagProject: 'Side project',
    tagWork: 'Work',
    tagline: 'I build web applications and lead the teams behind them.',
    termCoffee: '☕ error 418: I am a teapot. But I do drink coffee.',
    termContact: 'use the buttons just below.',
    termHelp: 'commands: whoami · stack · years · coffee · contact · sudo',
    termStack: 'TypeScript, Vue, React, Vitest, Playwright, pnpm',
    termSudo: 'Nice try 😄',
    termWhoami: 'Romain, tech lead. Strasbourg. Loves green tests.',
    termYears: '{years} years of web. And counting.',
    terminalInput: 'Terminal command',
    terminalLabel: 'Terminal',
    terminalUnknown: 'unknown command: {command}. Try help.',
    toggleTheme: 'Switch between light and dark theme',
    vat: 'VAT no.',
    viewProject: 'See the project',
    whatIDid: 'What I did',
    workedWith: 'Companies I have worked with',
    writeEmail: 'Send an email',
  },
  fr: {
    allExperiences: 'Toutes les expériences',
    allProjects: 'Tous les projets perso',
    apeCode: 'Code NAF/APE',
    at: 'chez',
    back: 'Retour à l’accueil',
    city: 'Strasbourg',
    company: 'Société',
    companyLine: 'Humacode, entreprise unipersonnelle à responsabilité limitée (EURL) au capital de 1 000 €',
    contact: 'Contact',
    cv: 'CV HTML',
    cvPdf: 'CV PDF',
    education: 'Études',
    email: 'Courriel',
    endLine: 'Tout a commencé en {year}.',
    endNote: 'Pas de formulaire : un courriel, LinkedIn ou GitHub suffisent.',
    environment: 'Environnement',
    europeanUnion: 'Union européenne',
    experience: 'Expériences pro',
    experienceContract: 'Cadre',
    experiencePeriod: 'Période',
    experiencePlace: 'Lieu',
    experienceRole: 'Rôle',
    experienceShort: 'Expériences',
    experienceWebsite: 'Site officiel',
    figureClients: 'clients accompagnés',
    figureLeads: 'rôles de lead d’affilée',
    figureNoteClients: 'J’ai travaillé pour des *startups*, des *grands groupes* et aussi des *institutions publiques*.',
    figureNoteLeads: 'Premier poste de lead chez *{leadCompany}* en *{leadYear}*, pour la refonte de leur site en Drupal.',
    figureNoteProjects: 'Un mélange de *sites* et d’*applications web* responsives, pour des clients de toute taille.',
    figureNoteYears: 'Mon premier métier de développeur web, c’était en alternance chez *{firstCompany}*, en *{since}*.',
    figureProjects: 'projets web livrés',
    figureYears: 'ans d’expérience',
    getInTouch: 'Un projet ? Parlons-en.',
    getInTouchButton: 'Me contacter',
    headOffice: 'Siège social',
    hosting: 'Hébergement',
    is: 'est',
    journeyCta: 'Voir mon parcours',
    languageSwitch: 'English',
    latestProjects: 'Derniers projets personnels',
    latestWork: 'Dernières expériences professionnelles',
    mainNavigation: 'Principale',
    moreProjectsRange: 'autres projets perso, de {first} à {last}.',
    moreRange: 'autres expériences, de {first} à {last}.',
    navigation: 'Navigation',
    nextExperience: 'Suivante',
    ongoing: 'en cours',
    open: 'Ouvrir',
    present: 'aujourd’hui',
    previousExperience: 'Précédente',
    projectCode: 'Code',
    projectLive: 'En ligne',
    projectYear: 'Année',
    projects: 'Projets perso',
    publisher: 'Directeur de la publication',
    readExperience: 'Lire l’expérience',
    results: 'Résultats',
    role: 'Lead tech',
    seeAll: 'Tout voir',
    shotAlt: 'Capture du travail réalisé chez {company}',
    skills: 'Compétences',
    skillsAlsoUsed: 'Aussi utilisés',
    skillsEveryDay: 'Au quotidien',
    skipToContent: 'Aller au contenu',
    specialty: 'Ingénieur Agentique',
    tagEducation: 'Études',
    tagProject: 'Projet perso',
    tagWork: 'Expérience pro',
    tagline: 'Je construis des applications web et j’encadre les équipes qui les font.',
    termCoffee: '☕ erreur 418 : je suis une théière. Mais je prends le café.',
    termContact: 'utilise les boutons juste en dessous.',
    termHelp: 'commandes : whoami · stack · years · coffee · contact · sudo',
    termStack: 'TypeScript, Vue, React, Vitest, Playwright, pnpm',
    termSudo: 'Bien essayé 😄',
    termWhoami: 'Romain, lead tech. Strasbourg. Aime les tests verts.',
    termYears: '{years} ans de web. Et ça continue.',
    terminalInput: 'Commande du terminal',
    terminalLabel: 'Terminal',
    terminalUnknown: 'commande inconnue : {command}. Essaie help.',
    toggleTheme: 'Basculer entre le thème clair et sombre',
    vat: 'N° de TVA',
    viewProject: 'Voir le projet',
    whatIDid: 'Ce que j’ai fait',
    workedWith: 'Entreprises avec lesquelles j’ai travaillé',
    writeEmail: 'Écrire un email',
  },
} as const satisfies Record<Language, Record<string, string>>

/** the logos that must not keep the even height of the strip, by keyword (the file name without `logo-` and `.svg`), the height in pixels, the width follows the ratio */
export const logoHeights: Record<string, number> = {
  alyotech: 32,
  amundi: 30,
  auchan: 22,
  batvoice: 32,
  'collectif-energie': 40,
  dema1n: 32,
  enedis: 22,
  'eu-lisa': 29,
  niji: 60,
  optus: 20,
  'systeme-u': 34,
}

/** the logos drawn as a box with the name cut out of it, the strip turns them inside out so the name is white and the box transparent, by keyword */
export const knockoutLogos: readonly string[] = ['eu-lisa', 'niji']

/** the companies the European flag goes with */
export const europeanCompanies: readonly string[] = ['Eu-Lisa']

/** the tools used every day, they come first in their group of skills and get a star */
export const dailyTools: readonly string[] = ['TypeScript', 'Tailwind CSS', 'React', 'Vitest', 'Playwright', 'Storybook', 'Pnpm', 'GitHub Actions', 'Oxlint', 'Oxfmt', 'Knip', 'Vite', 'Turbo', 'Bun']

/** the skills shown under a shorter name on the site so the chips stay on one line, the resumes keep the full name */
export const shortSkillNames: Readonly<Record<string, string>> = { 'Tailwind CSS': 'Tailwind' }

/** the resume files of the data folder, read once, the name of each file gives the name of the published CV */
const resumeFiles = import.meta.glob<Resume>('../../data/*JsonResume*.json', { eager: true, import: 'default' })

/**
 * Find the resume of a language among the files of the data folder
 * @param lang - the language to find
 * @param files - the resume files by path, the ones of the data folder by default
 * @returns the file path and the resume, a missing resume stops the build
 */
export function findResume(lang: Language, files: Record<string, Resume> = resumeFiles) {
  const found = Object.entries(files).find(([, resume]) => resume.meta?.language === lang)
  if (found === undefined) throw new Error(`no resume with "meta.language": "${lang}" in the data folder`)
  return { file: found[0], resume: found[1] }
}

/** the JSON Resume of each language, straight from the data folder */
export const resumes = { en: findResume('en').resume, fr: findResume('fr').resume } as const satisfies Record<Language, Resume>

const figures = projectFigures(resumes.en)

/** how many web projects the career delivered, the sum of the `deliveredProjects` of the jobs of the resume */
export const deliveredProjects = figures.total

/** the job that delivered the most web projects, and how many */
export const topProjectsJob = figures.top

/** the CV files published for each language, relative to the site root, the pdf is named after its resume file */
export const cvFiles = Object.fromEntries(
  languages.map(lang => {
    const files = publishedFiles(lang, resumeSlug(findResume(lang).file))
    return [lang, { html: `/${files.html}`, pdf: encodeURI(`/${files.pdf}`) }]
  }),
) as Record<Language, { html: string; pdf: string }>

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
