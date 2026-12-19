import { dailyTools, resumes, shortSkillNames, type Resume } from './content.ts'
import type { Language } from './language.ts'
import { monthsBetween } from './tenure.ts'
import { buildTimeline } from './timeline.ts'

/** how many professional experiences the home page shows, the rest lives on its own page */
export const homeWorkCount = 3

/** how many skills of a group the home page shows */
const skillsShown = 14

/** how many side projects the home page shows, the rest lives on its own page */
export const homeProjectCount = 3

/** the profiles of the resume that the page does not show, they stay on the resume itself */
const hiddenProfiles = new Set(['HumaCode'])

/**
 * Turn the keywords of a skill group into the chips of the page, the daily tools first.
 * @param keywords - the keywords of the group, each one can hold several comma separated skills
 * @param shown - how many chips to keep
 * @returns the chips, with a flag for the tools used every day
 */
export function skillChips(keywords: readonly string[], shown: number) {
  const names = keywords.flatMap(keyword => keyword.split(',').map(name => name.trim())).filter(name => name !== '')
  const chips = names.map(name => ({ daily: dailyTools.includes(name), name: shortSkillNames[name] ?? name }))
  return [...chips.filter(chip => chip.daily), ...chips.filter(chip => !chip.daily)].slice(0, shown)
}

/** the skill groups shown on the home page, the front-end, the tests and the tooling, found by name in both languages */
const shownSkillGroups = [/^front-end/iu, /^test/iu, /^(?:tooling|outillage)/iu]

/**
 * Pick the skill groups the home page shows, whatever their order in the resume.
 * @param resume - the resume to read the skills from
 * @returns the front-end, tests and tooling groups as chips, the ones the resume lacks are left out
 */
export function shownSkills(resume: Resume) {
  return shownSkillGroups.flatMap(pattern => {
    const group = resume.skills?.find(candidate => pattern.test(candidate.name))
    return group === undefined ? [] : [{ chips: skillChips(group.keywords ?? [], skillsShown), name: group.name }]
  })
}

/**
 * Find the job that started first among the ones given.
 * @param entries - the jobs of the resume
 * @param today - the date the site is built, the year of a resume without dated job
 * @returns the name and the starting year of the oldest job, nothing for an empty name when there is none
 */
function oldestJob(entries: Resume['work'], today: Date) {
  const dated = (entries ?? []).flatMap(entry => (entry.startDate === undefined ? [] : [{ name: entry.name ?? '', year: new Date(entry.startDate).getUTCFullYear() }]))
  return dated.toSorted((first, second) => first.year - second.year)[0] ?? { name: '', year: today.getFullYear() }
}

/**
 * Gather what every page of the portfolio needs from the resume of a language.
 * @param lang - the language of the page
 * @param today - the date the site is built, the experience counts up to it
 * @param resume - the resume to read, the one of the language by default
 * @returns the timeline split by kind, the years of experience, the current employer and the contact details
 */
export function buildFacts(lang: Language, today: Date, resume: Resume = resumes[lang]) {
  const timeline = buildTimeline(lang, today, resume)
  const work = timeline.filter(item => item.kind === 'pro')
  // the experience counts from the oldest job, not from the oldest diploma
  const years = today.getFullYear() - Math.min(today.getFullYear(), ...work.map(item => item.year).filter(year => year > 0))
  const leads = (resume.work ?? []).filter(entry => /lead/iu.test(entry.position ?? ''))
  return {
    // the clients are every company that hired me, the service company behind an assignment included, and every client I worked for through a service company, each one once
    clientCount: new Set((resume.work ?? []).flatMap(entry => [entry.name, ...(entry.employer === undefined ? [] : [entry.employer.name]), ...(entry.clients ?? []).map(client => client.name)])).size,
    // the employer is the job in progress, the one without an end date
    company: resume.work?.find(entry => entry.endDate === undefined)?.name,
    education: timeline.filter(item => item.kind === 'education'),
    email: resume.basics.email ?? '',
    firstJob: oldestJob(resume.work, today),
    leadRoles: leads.length,
    leadStart: oldestJob(leads, today),
    // the months in the job in progress, the one without an end date
    monthsInPost: monthsBetween(resume.work?.find(entry => entry.endDate === undefined)?.startDate, today),
    otherLang: lang === 'en' ? 'fr' : ('en' as Language),
    profiles: (resume.basics.profiles ?? []).filter(profile => !hiddenProfiles.has(profile.network)),
    resume,
    sideProjects: timeline.filter(item => item.kind === 'project'),
    work,
    years,
  }
}
