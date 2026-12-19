import type { Resume } from './content.ts'

/**
 * Count the web projects of a career from the resume: a job delivered as many projects as it has clients, one when it has none, unless its `deliveredProjects` field says otherwise.
 * @param resume - the resume to read
 * @returns the total, and the job that delivered the most with its count, several jobs on a tie
 */
export function projectFigures(resume: Resume) {
  const jobs = (resume.work ?? []).map(job => ({ company: job.name ?? '', count: job.deliveredProjects ?? Math.max(1, job.clients?.length ?? 0) }))
  const top = Math.max(0, ...jobs.map(job => job.count))
  return {
    top: {
      company: jobs
        .filter(job => job.count === top)
        .map(job => job.company)
        .join(', '),
      count: top,
    },
    total: jobs.reduce((sum, job) => sum + job.count, 0),
  }
}
