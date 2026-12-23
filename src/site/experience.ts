import { slugify } from 'shuutils'
import { resumes, type Resume } from './content.ts'
import type { Language } from './language.ts'
import { buildTimeline, type TimelineItem } from './timeline.ts'

/** a neighbour experience, for the links at the bottom of a page */
type ExperienceLink = { caption: string; slug: string }

/** everything the page of one job shows */
export type Experience = {
  /** what was done, without the impact line and the tech stack line */
  achievements: string[]
  caption: string
  /** the way the job took place, like Freelance · On-site */
  contract?: string
  /** the tools used, one per chip */
  environment: string[]
  headline: string
  /** the result of the job, when the resume gives one */
  impact?: string
  image?: string
  imagePosition?: string
  location?: string
  logo?: string
  next?: ExperienceLink
  period: string
  position: string
  previous?: ExperienceLink
  slug: string
  /** what the client needed, when the resume tells it */
  summary?: string
  /** the official site of the company, when the resume gives it */
  website?: string
}

/**
 * Shorten a web address to what a visitor reads, without the protocol and the leading www.
 * @param url - the address, like https://www.eulisa.europa.eu
 * @returns the host, like eulisa.europa.eu
 */
export function websiteHost(url: string) {
  return new URL(url).hostname.replace(/^www\./u, '')
}

/**
 * Show where an app lives: the host of an app hosted elsewhere, the path of a tool of this site.
 * @param app - the address of the app, a full address or a path starting with a slash
 * @returns what a visitor reads
 */
export function appAddress(app: string) {
  return app.startsWith('/') ? app : websiteHost(app)
}

/** the line of the resume that lists the tools, in English and in French */
const environmentLine = /^(?:environment|environnement)\s*:\s*/iu

/** the line of the resume that gives the result */
const impactLine = /^impact\s*:\s*/iu

/**
 * Get the last part of the url of the page of a job.
 * @param caption - the name of the company
 * @returns the slug, like batvoice-ai
 */
export function experienceSlug(caption: string) {
  return slugify(caption)
}

const withoutLinks = (line: string) => line.replaceAll(/\s*https?:\/\/\S+/gu, '').trim()

/**
 * Split the highlights of a job into what was done, the result and the tools.
 * @param highlights - the highlights of a resume job
 * @returns the achievements without links, the impact and the environment
 */
function sortHighlights(highlights: readonly string[] | undefined) {
  const lines = highlights ?? []
  const impact = lines.find(line => impactLine.test(line))
  const environment = lines.find(line => environmentLine.test(line))
  return {
    achievements: lines.filter(line => !impactLine.test(line) && !environmentLine.test(line)).map(line => withoutLinks(line)),
    environment: (environment ?? '')
      .replace(environmentLine, '')
      .split(',')
      .map(name => name.trim())
      .filter(name => name !== ''),
    impact: impact === undefined ? undefined : withoutLinks(impact.replace(impactLine, '')),
  }
}

/**
 * Build the page content of one job.
 * @param item - the job as the timeline knows it
 * @param resume - the resume to read the highlights from
 * @returns the details of the job, without its neighbours
 */
function experienceOf(item: TimelineItem, resume: Resume): Omit<Experience, 'next' | 'previous'> {
  // only the jobs reach this point, and every job knows its place in the resume
  const entry = resume.work?.[Number(item.workIndex)]
  const { achievements, environment, impact } = sortHighlights(entry?.highlights)
  return {
    achievements,
    caption: item.caption,
    contract: item.contract,
    environment,
    headline: item.headline ?? item.note ?? item.detail,
    image: item.image,
    imagePosition: item.imagePosition,
    impact,
    location: item.location,
    logo: item.logo,
    period: item.period,
    position: item.detail,
    slug: experienceSlug(item.caption),
    summary: entry?.summary,
    website: entry?.url,
  }
}

/**
 * Build the page content of every job, each one knowing the job before and the job after it.
 * @param lang - the language of the page
 * @param today - the date the site is built
 * @param resume - the resume to read, the one of the language by default
 * @returns the jobs, the job in progress first
 */
export function buildExperiences(lang: Language, today: Date, resume: Resume = resumes[lang]): Experience[] {
  const jobs = buildTimeline(lang, today, resume)
    .filter(item => item.kind === 'pro')
    .map(item => experienceOf(item, resume))
  const seen = new Map<string, number>()
  for (const job of jobs) {
    if (job.slug === '') throw new Error(`the job "${job.caption}" has no name to build its page url from`)
    const count = (seen.get(job.slug) ?? 0) + 1
    seen.set(job.slug, count)
    // a second stint at the same company gets its own page
    if (count > 1) job.slug = `${job.slug}-${count}`
  }
  const linkOf = (job: Omit<Experience, 'next' | 'previous'> | undefined) => (job === undefined ? undefined : { caption: job.caption, slug: job.slug })
  return jobs.map((job, index) => ({ ...job, next: linkOf(jobs[index + 1]), previous: linkOf(jobs[index - 1]) }))
}
