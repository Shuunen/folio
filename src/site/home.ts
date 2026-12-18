import { cvFiles, deliveredProjects, europeanCompanies, knockoutLogos, labels, logoHeights, resumes, type Resume } from './content.ts'
import { buildFacts, homeProjectCount, homeWorkCount, shownSkills } from './facts.ts'
import type { Language } from './language.ts'
import { applyLogoHeights, markKnockoutLogos } from './logo-size.ts'
import { companyLogos } from './logos.ts'

/**
 * Gather everything the home page shows.
 * @param lang - the language of the page
 * @param today - the date the site is built
 * @param resume - the resume to read, the one of the language by default
 * @returns the texts, the figures, the logos, the cards, the skills, the education and the contact links
 */
export function buildHome(lang: Language, today: Date, resume: Resume = resumes[lang]) {
  const text = labels[lang]
  const { company, education, email, freelanceYears, leadRoles, profiles, sideProjects, work, years } = buildFacts(lang, today, resume)
  const otherWork = work.slice(homeWorkCount)
  // the employers first, then the clients, what does not fit in two rows is cut by the strip
  const logos = markKnockoutLogos(applyLogoHeights(companyLogos(resume), logoHeights), knockoutLogos)
  return {
    company,
    contactLinks: [{ href: `mailto:${email}`, label: text.writeEmail, primary: true }, ...profiles.map(profile => ({ href: profile.url, label: profile.network })), { href: cvFiles[lang].pdf, label: text.cvPdf }],
    education,
    figures: [
      { label: text.figureYears, suffix: '', value: years },
      { label: text.figureLeads, suffix: '', value: leadRoles },
      { label: text.figureFreelance, suffix: '', value: freelanceYears },
      { label: text.figureProjects, suffix: '+', value: deliveredProjects },
    ],
    flagLabel: company !== undefined && europeanCompanies.includes(company) ? text.europeanUnion : undefined,
    logos,
    name: resume.basics.name,
    otherWork: { count: otherWork.length, first: otherWork[0]?.caption ?? '', last: otherWork.at(-1)?.caption ?? '' },
    projectCount: sideProjects.length,
    projects: sideProjects.slice(0, homeProjectCount),
    skills: shownSkills(resume),
    terminal: {
      inputLabel: text.terminalInput,
      replies: { coffee: text.termCoffee, contact: text.termContact, help: text.termHelp, stack: text.termStack, sudo: text.termSudo, whoami: text.termWhoami, years: text.termYears.replace('{years}', String(years)) },
      unknown: text.terminalUnknown,
    },
    work: work.slice(0, homeWorkCount),
    workCount: work.length,
  }
}
