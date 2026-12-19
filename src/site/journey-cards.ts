import { labels, resumes, type Resume } from './content.ts'
import { buildExperiences, experienceSlug } from './experience.ts'
import type { JourneyStep } from './journey-data.ts'
import { journeyLabels } from './journey-labels.ts'
import { rowShots, studyShots } from './journey-shots.ts'
import type { Language } from './language.ts'
import type { Project } from './projects.ts'
import { buildTimeline } from './timeline.ts'

/** how many tools a card of a job lists */
const chipCount = 4

/** the card of the detailed view of a line of the timeline: what the line is, a picture, a few words and where it leads */
export type JourneyCard = {
  /** the tools of a job on its first line, the technologies of a side project */
  chips?: readonly string[]
  /** whether the card leads out of the site */
  external: boolean
  /** where the card leads, a school diploma without a page leads nowhere */
  href?: string
  image?: { position?: string; src: string; surface?: string }
  logo?: string
  meta: string
  metric?: { label: string; value: string }
  /** the words of the link at the bottom of the card, only when the card leads somewhere */
  read: string
  text?: string
  title: string
}

/** what builds the cards of the lines of a timeline, one after the other, newest first */
export type JourneyCards = {
  project: (props: { description: string; label: string; repo: string; title: string; year: number }) => JourneyCard
  step: (step: JourneyStep, label: string) => JourneyCard
}

/**
 * Read the picture of the card of a school or of a certificate, the home page of the organisation.
 * @param name - the name of the school or of the issuer, as the resume writes it
 * @returns the screenshot as a picture, or nothing when the organisation has none
 */
function studyImage(name = '') {
  const src = studyShots[name]
  return src === undefined ? undefined : { src }
}

/**
 * Pick the screenshot of a line, its own or the one of its job, unless the page already shows it.
 * @param job - the job of the line when the line is the job itself
 * @param id - the key of the line
 * @param shown - the pictures already shown, this one is added to them
 * @returns the picture, or nothing when the line has none or it was shown already
 */
function pickShot(job: { image?: string; imagePosition?: string } | undefined, id: string, shown: Set<string>) {
  const shot = rowShots[id] ?? (job?.image === undefined ? undefined : { image: job.image, position: job.imagePosition })
  if (shot === undefined || shown.has(shot.image)) return undefined
  shown.add(shot.image)
  return { position: shot.position, src: shot.image }
}

/**
 * Make the builder of the cards of the detailed view of the timeline: a client shows its own screenshot, a job its screenshot, its figure and its tools on its first line only, and a picture is never shown twice.
 * @param lang - the language of the page
 * @param list - the side projects to read the pictures from
 * @param resume - the resume to read the jobs from, the one of the language by default
 * @returns the builder, to call for every line in the order of the page
 */
export function createCards(lang: Language, list: readonly Project[], resume: Resume = resumes[lang]): JourneyCards {
  const text = labels[lang]
  const jobs = new Map(
    buildTimeline(lang, new Date(), resume)
      .filter(item => item.kind === 'pro')
      .map(item => [experienceSlug(item.caption), item]),
  )
  const environments = new Map(buildExperiences(lang, new Date(), resume).map(job => [job.slug, job.environment]))
  const seen = new Set<string>()
  const shown = new Set<string>()
  return {
    project({ description, label, repo, title, year }) {
      const project = list.find(entry => entry.name === repo)
      const shot = project?.shots[0]
      return {
        chips: project?.tags,
        external: false,
        href: `/${lang}/perso/${repo}/`,
        image: shot === undefined ? undefined : { position: shot.position, src: shot.image, surface: shot.surface },
        meta: `${label} · ${year}`,
        read: text.viewProject,
        text: description,
        title,
      }
    },
    step(step, label) {
      const { employer, id, name, page, text: words, url, year } = step
      const base = { text: name === undefined ? undefined : words, title: name ?? words }
      if (page === undefined) return { ...base, external: true, href: url, image: studyImage(employer?.name), meta: [label, employer?.name ?? year].join(' · '), read: journeyLabels[lang].journeyReadStudy }

      const job = jobs.get(page)
      const first = !seen.has(page)
      seen.add(page)
      const image = pickShot(id === page ? job : undefined, id, shown)
      return {
        ...base,
        chips: first ? environments.get(page)?.slice(0, chipCount) : undefined,
        external: false,
        href: `/${lang}/experiences/${page}/`,
        image,
        logo: job?.logo,
        meta: `${label} · ${job?.period ?? year}`,
        metric: first ? job?.metric : undefined,
        read: text.readExperience,
      }
    },
  }
}
