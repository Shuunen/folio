import { slugify } from 'shuutils'
import { formatDate, labels, resumes, type Resume } from './content.ts'
import { deviceFor, educationDeviceFor, eraOf, minitelDevice, type Device, type Era } from './eras.ts'
import type { Language } from './language.ts'
import { companies, educationPalette, neutralPalette, projects, type Palette } from './projects.ts'

type ItemKind = 'education' | 'end' | 'intro' | 'pro' | 'project'

/** one step of the gallery: a job, a personal project, a diploma, or the greeting and the farewell around them */
export type TimelineItem = {
  /** the url of the hosted app of a project */
  app?: string
  caption: string
  detail: string
  device?: Device
  /** the year the odometer shows while the item is current */
  displayYear: number
  /** true when the displayYear is the current year, so the page can refresh it when it is opened */
  followsToday?: boolean
  era: Era
  id: string
  image?: string
  imagePosition?: string
  kind: ItemKind
  /** where the title links to, the GitHub repository of a project */
  link?: string
  logo?: string
  note?: string
  palette: Palette
  period: string
  /** what kind of item it is, in words */
  tag: string
  /** the year the item started, it decides the era */
  year: number
  /** the color behind the picture of a device */
  surface?: string
}

type Dated = { item: TimelineItem; start: string }

/** sorts after every real month, so the job in progress comes first */
const ongoingStart = '9999-12'

/** the length of a YYYY-MM month and of a YYYY year */
const monthLength = 7
const yearLength = 4

const kindOrder: Record<ItemKind, number> = { education: 2, end: 3, intro: 0, pro: 1, project: 1 }

/**
 * Get the name of a company logo without its folder and its extension.
 * @param image - the image path of a resume entry, like icons/logo-niji.svg
 * @returns the key of the company, like logo-niji
 */
export function companyKey(image: string | undefined) {
  return (image ?? '').replace(/^.*\//u, '').replace(/\.[^.]+$/u, '')
}

/**
 * Read the month and the year of a resume date.
 * @param date - the resume date, like 2025-03-01
 * @returns the month as YYYY-MM and the year as a number
 */
function startOf(date: string | undefined) {
  const month = (date ?? '').slice(0, monthLength)
  const year = Number(month.slice(0, yearLength))
  // an undated or malformed entry counts as the oldest era instead of poisoning the odometer with NaN
  return { month, year: Number.isFinite(year) ? year : 0 }
}

/**
 * Write the period of a resume entry.
 * @param entry - the dates of the entry
 * @param entry.endDate - the end of the entry, undefined when it is ongoing
 * @param entry.startDate - the start of the entry
 * @param lang - the language of the page
 * @returns the period, like 03/2025 – now
 */
function periodOf(entry: { endDate?: string; startDate?: string }, lang: Language) {
  const { present } = labels[lang]
  return `${formatDate(entry.startDate, present)} – ${formatDate(entry.endDate, present)}`
}

/**
 * Build the items of the jobs, the one in progress shows the current year.
 * @param resume - the resume to read the jobs from
 * @param lang - the language of the page
 * @param currentYear - the year shown for the job in progress
 * @returns the jobs with the month they started
 */
function workItems(resume: Resume, lang: Language, currentYear: number): Dated[] {
  const text = labels[lang]
  return (resume.work ?? []).map(entry => {
    const key = companyKey(entry.image)
    const company = companies[key]
    const { month, year: startYear } = startOf(entry.startDate)
    const ongoing = entry.endDate === undefined
    const year = ongoing ? currentYear : startYear
    const era = eraOf(year)
    return {
      item: {
        caption: entry.name ?? '',
        detail: entry.position ?? '',
        device: deviceFor(era, 'laptop'),
        displayYear: year,
        era,
        followsToday: ongoing,
        id: key,
        kind: 'pro',
        logo: entry.image === undefined ? undefined : `/cv/${entry.image}`,
        note: company?.note[lang],
        palette: company?.palette ?? neutralPalette,
        period: periodOf(entry, lang),
        tag: `${text.tagWork} · ${ongoing ? text.ongoing : year}`,
        year,
      },
      start: ongoing ? ongoingStart : month,
    }
  })
}

/**
 * Build the items of the personal projects, one per picture.
 * @param lang - the language of the page
 * @returns the projects with the month of their first commit
 */
function projectItems(lang: Language): Dated[] {
  return projects.flatMap(project => {
    const year = Number(project.since.slice(0, yearLength))
    const era = eraOf(year)
    return project.shots.map(shot => {
      const suffix = shot.label === undefined ? '' : ` · ${shot.label}`
      return {
        item: {
          app: project.app,
          caption: `${project.name}${suffix}`,
          detail: project.description[lang],
          device: deviceFor(era, shot.shape),
          displayYear: year,
          era,
          id: shot.label === undefined ? project.name : `${project.name}-${shot.label}`,
          image: shot.image,
          imagePosition: shot.position,
          kind: 'project',
          link: `https://github.com/Shuunen/${project.name}`,
          palette: project.palette,
          period: String(year),
          surface: shot.surface,
          tag: `${labels[lang].tagProject} · ${year}`,
          year,
        },
        start: project.since,
      } satisfies Dated
    })
  })
}

/**
 * Build the items of the diplomas.
 * @param resume - the resume to read the diplomas from
 * @param lang - the language of the page
 * @returns the diplomas with the month they started
 */
function educationItems(resume: Resume, lang: Language): Dated[] {
  return (resume.education ?? []).map(entry => {
    const { month, year } = startOf(entry.startDate)
    const era = eraOf(year)
    return {
      item: {
        caption: entry.institution,
        detail: entry.studyType ?? '',
        device: educationDeviceFor(era),
        displayYear: year,
        era,
        id: slugify(`${entry.institution}-${year}`),
        kind: 'education',
        palette: educationPalette,
        period: periodOf(entry, lang),
        tag: `${labels[lang].tagEducation} · ${year}`,
        year,
      },
      start: month,
    }
  })
}

/**
 * Make the ids of the items unique, a second item with the same id gets a numeric suffix.
 * @param items - the items, in display order
 * @returns the same items, the first one keeps its id
 */
function withUniqueIds(items: TimelineItem[]) {
  const seen = new Set<string>(['intro', 'end'])
  return items.map(item => {
    const base = item.id === '' ? item.kind : item.id
    let id = base
    for (let count = 2; seen.has(id); count += 1) id = `${base}-${count}`
    seen.add(id)
    return { ...item, id }
  })
}

/**
 * Build every step of the gallery for a language, newest first.
 * The job in progress comes first and shows the current year, whatever the date of the other items.
 * @param lang - the language of the page
 * @param today - the date the page is built, it gives the year shown for the job in progress
 * @param resume - the resume to read the jobs and the diplomas from, the real one of the language by default
 * @returns the intro, then the dated items, then the farewell
 */
export function buildTimeline(lang: Language, today: Date, resume: Resume = resumes[lang]): TimelineItem[] {
  const text = labels[lang]
  const currentYear = today.getFullYear()
  // the job in progress is pinned first, then the newest start first, a job before a project or a diploma of the same month
  const sorted = [...workItems(resume, lang, currentYear), ...projectItems(lang), ...educationItems(resume, lang)].toSorted((left, right) => {
    if (left.start !== right.start) return right.start.localeCompare(left.start)
    return kindOrder[left.item.kind] - kindOrder[right.item.kind]
  })
  // undated entries have no year, they must not become the year it all started
  const oldestYear = Math.min(currentYear, ...sorted.map(({ item }) => item.year).filter(year => year > 0))
  const intro: TimelineItem = { caption: '', detail: text.intro, displayYear: currentYear, era: eraOf(currentYear), followsToday: true, id: 'intro', kind: 'intro', palette: neutralPalette, period: '', tag: '', year: currentYear }
  const end: TimelineItem = {
    caption: text.endLine.replace('{year}', String(oldestYear)),
    detail: text.endNote,
    device: minitelDevice,
    displayYear: oldestYear,
    era: eraOf(oldestYear),
    id: 'end',
    kind: 'end',
    palette: neutralPalette,
    period: '',
    tag: '',
    year: oldestYear,
  }
  return [intro, ...withUniqueIds(sorted.map(({ item }) => item)), end]
}
