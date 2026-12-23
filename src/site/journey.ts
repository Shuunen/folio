import { codeHost } from './code-host.ts'
import { resumes, type Resume } from './content.ts'
import { createCards, type JourneyCard } from './journey-cards.ts'
import { journeySteps } from './journey-data.ts'
import { journeyLabels } from './journey-labels.ts'
import { story } from './journey-story.ts'
import type { Language } from './language.ts'
import { projects, type Project } from './projects.ts'
import { durationLabel } from './tenure.ts'

/** the cities lived in, each one opens a band of the page */
export type CityName = 'Mayenne' | 'Nantes' | 'Rennes' | 'Strasbourg'

/** what the page shows: everything, only the jobs, only the side projects or only the studies */
export const journeyModes = ['all', 'work', 'perso', 'education'] as const

export type JourneyMode = (typeof journeyModes)[number]

/** how the page shows its rows: compact, the rail in the middle, or detailed, the rail on the left and a card for each row */
const journeyViews = ['compact', 'detail'] as const

export type JourneyView = (typeof journeyViews)[number]

/** the employer or the school of a step, shown on its left */
type JourneyEmployer = { meta: string; name: string; url?: string }

/** one line of the page, a city band, a step of the career or a side project */
export type JourneyRow =
  | { city: CityName; has: Record<'education' | 'perso' | 'work', boolean>; kind: 'city' }
  | { card: JourneyCard; code: string; description: string; host: string; kind: 'project'; title: string; url: string; year: number }
  | {
      card: JourneyCard
      duration?: string
      employer?: JourneyEmployer
      employerLabel?: string
      employerName: string
      kind: 'step'
      label: string
      name?: string
      repeated?: boolean
      role?: string
      study: boolean
      text: string
      url?: string
      year: number
    }

/** the photo behind the band of a city, and what the licence asks to credit */
export type JourneyPhoto = { author: string; image: string; licence?: { name: string; url: string }; source: string; url: string }

/** the photos of the cities, cropped to the shape of the band, the credits are listed at the bottom of the page */
export const cityPhotos: Record<CityName, JourneyPhoto> = {
  Mayenne: {
    author: 'Mayenne communauté',
    image: '/cities/mayenne.webp',
    licence: { name: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/' },
    source: 'Wikimedia Commons',
    url: 'https://commons.wikimedia.org/wiki/File:La_mayenne_dans_le_centre_ville.jpg',
  },
  Nantes: { author: 'christels', image: '/cities/nantes.webp', source: 'Pixabay', url: 'https://pixabay.com/photos/elephant-mechanics-drink-steel-3482667/' },
  Rennes: { author: 'Thanh Ly', image: '/cities/rennes.webp', source: 'Unsplash', url: 'https://unsplash.com/photos/a-view-of-a-park-with-a-lot-of-buildings-in-the-background-wM_ILBYarXE' },
  Strasbourg: { author: 'Konevi', image: '/cities/strasbourg.webp', source: 'Pixabay', url: 'https://pixabay.com/photos/city-date-architectural-urban-old-4351840/' },
}

/**
 * Drop the final period of a sentence, a title of the page does not end with one.
 * @param sentence - the sentence
 * @returns the sentence without its final period
 */
function withoutPeriod(sentence: string) {
  return sentence.replace(/\.$/u, '')
}

/**
 * Tell which view of the page a row belongs to.
 * @param row - a side project or a step of the career
 * @returns projects for a side project, education for a diploma, work for the rest
 */
function viewOf(row: Exclude<JourneyRow, { kind: 'city' }>) {
  if (row.kind === 'project') return 'perso'
  return row.study ? 'education' : 'work'
}

/**
 * Give every job its employer, the clients that follow the first one inherit it, and flag the ones that repeat it: the view of the jobs alone, where they follow each other, writes it once.
 * @param rows - the rows of the page, completed in place
 */
function shareEmployers(rows: JourneyRow[]) {
  let previous: JourneyEmployer | undefined = undefined
  for (const row of rows)
    if (row.kind === 'step' && !row.study) {
      if (row.employer === undefined && previous?.name === row.employerName) row.employer = previous
      row.repeated = previous !== undefined && row.employer?.name === previous.name && row.employer.meta === previous.meta
      previous = row.employer
    }
}

/**
 * Build the rows of the page for a language, newest first.
 * @param lang - the language of the page
 * @param list - the side projects to read the descriptions from, the real ones by default
 * @param resume - the resume to read the steps of the career from, the one of the language by default
 * @returns the city bands, the steps of the career and the side projects, in the order of the page
 */
export function buildJourney(lang: Language, list: readonly Project[] = projects, resume: Resume = resumes[lang]): JourneyRow[] {
  const today = new Date()
  const text = journeyLabels[lang]
  const labelOf = { certificate: text.journeyCertificate, client: text.journeyClient, degree: text.journeyDegree, project: text.journeyProject }
  const steps = journeySteps(resume)
  const cards = createCards(lang, list, resume)
  const host = codeHost(resumes[lang])
  const rows = story.map((source): JourneyRow => {
    if ('city' in source) return { city: source.city, has: { education: false, perso: false, work: false }, kind: 'city' }
    if ('side' in source) {
      const { repo, title, year } = source.side
      const project = list.find(entry => entry.name === repo)
      if (project === undefined) throw new Error(`journey: the side project ${repo} is not in the list of projects`)
      const description = withoutPeriod(project.description[lang])
      return { card: cards.project({ description, label: text.journeySide, repo, title, year }), code: `${host.url}/${repo}`, description, host: host.name, kind: 'project', title, url: `/${lang}/perso/${repo}/`, year }
    }
    const step = steps.get(source.step)
    if (step === undefined) throw new Error(`journey: the step ${source.step} is not written in the resume`)
    const { employer, employerName, label, name, page, role, span, text: words, url, year } = step
    const study = label === 'degree' || label === 'certificate'
    return {
      card: cards.step(step, labelOf[label]),
      // only a job lasts a while worth telling, a study is dated by its year
      duration: study ? undefined : durationLabel(lang, span, today),
      employer,
      // a school or an issuer is not an employer, so only the jobs tell who the employer is
      employerLabel: study ? undefined : text.journeyEmployer,
      employerName,
      kind: 'step',
      label: labelOf[label],
      name,
      role,
      study,
      text: words,
      url: page === undefined ? url : `/${lang}/experiences/${page}/`,
      year,
    }
  })
  shareEmployers(rows)
  // a city band stays in a view only when something of that view happens in the city
  // rows before the first city band, there are none in the story, land in a scratch object
  let has: Extract<JourneyRow, { kind: 'city' }>['has'] = { education: false, perso: false, work: false }
  for (const row of rows)
    if (row.kind === 'city') ({ has } = row)
    else has[viewOf(row)] = true
  return rows
}

/**
 * Read the mode out of the value of the show parameter of the address.
 * @param value - the value of the parameter, undefined or null when the address has none
 * @returns the mode, everything when the value is missing or unknown
 */
export function parseJourneyMode(value: string | null | undefined): JourneyMode {
  return journeyModes.find(mode => mode === value) ?? 'all'
}

/**
 * Read the view out of the value of the view parameter of the address.
 * @param value - the value of the parameter, undefined or null when the address has none
 * @returns the view, compact when the value is missing or unknown
 */
export function parseJourneyView(value: string | null | undefined): JourneyView {
  return journeyViews.find(view => view === value) ?? 'compact'
}

/**
 * Write the part of the address that holds a mode and a view, everything in the compact view needs none.
 * @param mode - the mode shown
 * @param view - the view shown, compact by default
 * @returns the search part of the address, like ?show=work&view=detail, empty for everything in the compact view
 */
export function journeySearch(mode: JourneyMode, view: JourneyView = 'compact') {
  const parts = [mode === 'all' ? '' : `show=${mode}`, view === 'compact' ? '' : `view=${view}`].filter(Boolean)
  return parts.length === 0 ? '' : `?${parts.join('&')}`
}

/**
 * Write the address of the timeline page in a mode.
 * @param lang - the language of the page
 * @param mode - the mode shown
 * @returns the address, like /en/timeline/?show=work
 */
export function journeyLink(lang: Language, mode: JourneyMode) {
  return `/${lang}/timeline/${journeySearch(mode)}`
}

/** the delay of a row in each view of the page, as the CSS variables that the animation reads */
export type RowDelays = Record<string, string>

/** the rows below this one rise together, they are below the fold anyway */
const staggeredRows = 10

/** the time between two rows rising, in milliseconds */
const rowGapMs = 120

/**
 * Tell whether a row shows in a view of the page.
 * @param row - a row of the page
 * @param mode - the view
 * @returns true when the row is not folded away in the view
 */
function showsIn(row: JourneyRow, mode: JourneyMode) {
  if (mode === 'all') return true
  return row.kind === 'city' ? row.has[mode] : viewOf(row) === mode
}

/**
 * Tell when each row starts to rise while the page builds itself, in every view: one after the other for the first rows that show, together for the rest, which are below the fold, so a view that shows few rows does not wait for the ones it folds away.
 * @param rows - the rows of the page
 * @returns each row with its delay in each view, as CSS variables of the shape --delay-work
 */
export function journeyDelays(rows: readonly JourneyRow[]) {
  const seen: Record<JourneyMode, number> = { all: 0, education: 0, perso: 0, work: 0 }
  return rows.map(row => {
    const delays: RowDelays = {}
    for (const mode of journeyModes) {
      const shown = showsIn(row, mode)
      delays[`--delay-${mode}`] = `${shown ? Math.min(seen[mode], staggeredRows) * rowGapMs : 0}ms`
      if (shown) seen[mode] += 1
    }
    return { delays, row }
  })
}

/**
 * Write what a step says under its employer: the post and the duration on one line, then what the employer adds, unless that only says the post again.
 * @param step - the post, the duration and the employer of the step
 * @returns the first line, empty for a study, and the second one, undefined when there is nothing more to say
 */
export function stepLines(step: Pick<Extract<JourneyRow, { kind: 'step' }>, 'duration' | 'employer' | 'role'>) {
  const { duration, employer, role } = step
  const meta = employer?.meta.toLowerCase() === role?.toLowerCase() ? undefined : employer?.meta
  return { details: [role, duration].filter(Boolean).join(' · '), meta }
}
