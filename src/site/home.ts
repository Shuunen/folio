import { deliveredProjects, europeanCompanies, knockoutLogos, labels, logoHeights, resumes, type Resume } from './content.ts'
import { buildFacts, homeProjectCount, homeWorkCount, shownSkills } from './facts.ts'
import { fillNote, noteLinks } from './figure-notes.ts'
import type { Language } from './language.ts'
import { linkHints } from './link-hints.ts'
import { applyLogoHeights, markKnockoutLogos } from './logo-size.ts'
import { companyLogos } from './logos.ts'
import type { TimelineItem } from './timeline.ts'

/** the pictograms the key figures can wear */
export type FigureIcon = 'briefcase' | 'clock' | 'rocket' | 'team'

/**
 * Sum up the items a list leaves out, for the pile under it.
 * @param items - the items left out
 * @returns how many there are, and the name of the first and of the last, empty when there is none
 */
function pile(items: TimelineItem[]) {
  const names = items.map(item => item.title ?? item.caption)
  return { count: names.length, first: names[0] ?? '', last: names.at(-1) ?? '' }
}

/**
 * Gather everything the home page shows.
 * @param lang - the language of the page
 * @param today - the date the site is built
 * @param resume - the resume to read, the one of the language by default
 * @returns the texts, the figures, the logos, the cards, the skills and the education
 */
export function buildHome(lang: Language, today: Date, resume: Resume = resumes[lang]) {
  const text = labels[lang]
  const { clientCount, company, education, firstJob, leadRoles, leadStart, sideProjects, work, years } = buildFacts(lang, today, resume)
  const otherWork = work.slice(homeWorkCount)
  const otherProjects = sideProjects.slice(homeProjectCount)
  // the employers first, then the clients, what does not fit in two rows is cut by the strip
  const logos = markKnockoutLogos(applyLogoHeights(companyLogos(resume), logoHeights), knockoutLogos)
  const links = noteLinks(resume.work)
  const keyFigures: { icon: FigureIcon; label: string; note: string; suffix: string; value: number }[] = [
    { icon: 'clock', label: text.figureYears, note: fillNote(text.figureNoteYears, { firstCompany: firstJob.name, since: firstJob.year, years }), suffix: '', value: years },
    { icon: 'team', label: text.figureLeads, note: fillNote(text.figureNoteLeads, { leadCompany: leadStart.name, leadYear: leadStart.year, leads: leadRoles }), suffix: '', value: leadRoles },
    { icon: 'briefcase', label: text.figureClients, note: text.figureNoteClients, suffix: '', value: clientCount },
    { icon: 'rocket', label: text.figureProjects, note: text.figureNoteProjects, suffix: '', value: deliveredProjects },
  ]
  const figures = keyFigures.map(figure => ({ ...figure, hints: linkHints[lang], links }))
  return {
    company,
    education,
    figures,
    flagLabel: company !== undefined && europeanCompanies.includes(company) ? text.europeanUnion : undefined,
    logos,
    name: resume.basics.name,
    otherProjects: pile(otherProjects),
    otherWork: pile(otherWork),
    projects: sideProjects.slice(0, homeProjectCount),
    skills: shownSkills(resume),
    work: work.slice(0, homeWorkCount),
    workCount: work.length,
  }
}
