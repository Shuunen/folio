import { resumes, type Resume } from './content.ts'
import type { Language } from './language.ts'
import { buildTimeline } from './timeline.ts'

/** how many professional experiences the home page shows, the rest lives on its own page */
export const homeWorkCount = 4

/** how many side projects the home page shows, the rest lives on its own page */
export const homeProjectCount = 3

/** the profiles of the resume that the page does not show, they stay on the resume itself */
const hiddenProfiles = new Set(['HumaCode'])

/**
 * Gather what every page of the portfolio needs from the resume of a language.
 * @param lang - the language of the page
 * @param today - the date the site is built, the experience counts up to it
 * @param resume - the resume to read, the one of the language by default
 * @returns the timeline split by kind, the years of experience, the current employer and the contact details
 */
export function buildFacts(lang: Language, today: Date, resume: Resume = resumes[lang]) {
  const timeline = buildTimeline(lang, today)
  const work = timeline.filter(item => item.kind === 'pro')
  // the experience counts from the oldest job, not from the oldest diploma
  const years = today.getFullYear() - Math.min(...work.map(item => item.year).filter(year => year > 0))
  return {
    // the employer is the job in progress, the one without an end date
    company: resume.work?.find(entry => entry.endDate === undefined)?.name,
    education: timeline.filter(item => item.kind === 'education'),
    email: resume.basics.email ?? '',
    otherLang: lang === 'en' ? 'fr' : ('en' as Language),
    profiles: (resume.basics.profiles ?? []).filter(profile => !hiddenProfiles.has(profile.network)),
    resume,
    sideProjects: timeline.filter(item => item.kind === 'project'),
    work,
    years,
  }
}
