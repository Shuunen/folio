import { slugify } from 'shuutils'
import type { Resume } from './content.ts'
import { experienceSlug } from './experience.ts'
import type { Span } from './tenure.ts'

/** a line of the timeline as a resume writes it, on the job, the client, the school entry or the certificate it belongs to: what is missing is read from that entry */
type JourneyData = {
  /** what differs from the employer, the school or the issuer of the entry, the line shows it on its left */
  employer?: { name?: string; url?: string }
  /** the key the order of the timeline points to, the slug of the name of the entry by default, to set when that name is not unique or differs between the languages */
  id?: string
  /** only a project has none of the usual client label */
  label?: 'project'
  /** what the employer adds, like Freelance, shown under the post and the duration, it makes the employer show, hidden when it only repeats the post */
  meta?: string
  /** how long it lasted, only when the dates of the job do not say it, like for a client among others */
  months?: number
  /** what differs from the name of the entry */
  name?: string
  /** the page of the job to link, when it is not the one of the entry */
  page?: string
  /** what was done there, in one sentence, shown under the name, required */
  text: string
  /** the address to link, when it is not the one of the entry */
  url?: string
  /** the year shown on the rail, usually the one the job, the client or the diploma started, required */
  year: number
}

/** a line of the timeline, or the lines of an entry that has several, like the two years of a master */
export type JourneyLine = JourneyData | JourneyData[]

/** a line of the timeline once read from the resume, still without the language of its links */
export type JourneyStep = {
  employer?: { meta: string; name: string; url?: string }
  /** who the person worked for, known for every line, the employer above only shows on the first line of a run */
  employerName: string
  id: string
  label: 'certificate' | 'client' | 'degree' | 'project'
  name?: string
  page?: string
  /** the post held, without the trade it belongs to, like Lead Tech, none for a study */
  role?: string
  span: Span
  text: string
  url?: string
  year: number
}

type Base = { employer: { name: string; url?: string }; key: string; label: JourneyStep['label']; name?: string; page?: string; role?: string; span?: Span; url?: string }

/**
 * Complete a line of a resume with what its entry knows.
 * @param row - the line as the resume writes it
 * @param id - the key of the line
 * @param base - what the entry gives by default
 * @returns the line
 */
function stepOf(row: JourneyData, id: string, base: Base): JourneyStep {
  const { meta } = row
  return {
    employer: meta === undefined ? undefined : { meta, name: row.employer?.name ?? base.employer.name, url: row.employer?.url ?? base.employer.url },
    employerName: row.employer?.name ?? base.employer.name,
    id,
    label: row.label ?? base.label,
    name: row.name ?? base.name,
    page: row.page ?? base.page,
    role: base.role,
    // what the line tells wins over the dates of its job
    span: row.months === undefined ? (base.span ?? {}) : { months: row.months },
    text: row.text,
    url: row.url ?? base.url,
    year: row.year,
  }
}

/**
 * Read every line of the timeline written in a resume, on its jobs, their clients, its schools and its certificates.
 * @param resume - the resume to read
 * @returns the lines by `id`, a repeated id stops the build
 */
export function journeySteps(resume: Resume) {
  const steps = new Map<string, JourneyStep>()
  const add = (line: JourneyLine | undefined, base: Base) => {
    for (const row of [line ?? []].flat()) {
      const id = row.id ?? slugify(base.key)
      if (steps.has(id)) throw new Error(`journey: the step ${id} is written twice in the resume`)
      steps.set(id, stepOf(row, id, base))
    }
  }
  for (const job of resume.work ?? []) {
    const name = job.name ?? ''
    const base: Base = { employer: job.employer ?? { name, url: job.url }, key: name, label: 'client', name, page: experienceSlug(name) }
    const span: Span = { end: job.endDate, start: job.startDate }
    // a position reads "trade – post", the post alone says it here
    const role = job.position?.split(' – ').at(-1)
    const clients = job.clients ?? []
    add(job.journey, { ...base, role, span })
    // the dates of a job tell how long its only client lasted, not how they split between several
    for (const client of clients) add(client.journey, { ...base, key: client.name, name: client.name, role, span: clients.length === 1 && job.journey === undefined ? span : undefined })
  }
  for (const school of resume.education ?? []) add(school.journey, { employer: { name: school.institution, url: school.url }, key: school.institution, label: 'degree' })
  for (const certificate of resume.certificates ?? []) add(certificate.journey, { employer: { name: certificate.issuer }, key: certificate.issuer, label: 'certificate', name: certificate.name, url: certificate.url })
  return steps
}
