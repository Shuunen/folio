import { journeyLabels } from './journey-labels.ts'
import { parseJourneyMode, type JourneyMode } from './journey.ts'
import type { Language } from './language.ts'

/** what a page of a job or of a side project needs to lead back to the timeline it was opened from */
export type TimelineBack = { label: string; modes: Record<Exclude<JourneyMode, 'all'>, string>; path: string }

/**
 * Give the words and the address a back link needs to lead back to the timeline.
 * @param lang - the language of the page
 * @returns the label of the link, the name of each filter and the address of the timeline
 */
export function timelineBack(lang: Language): TimelineBack {
  const text = journeyLabels[lang]
  return {
    label: `← ${text.journeyTitle}`,
    modes: { education: text.journeyEducation, perso: text.journeyProjects, work: text.journeyWork },
    path: `/${lang}/timeline/`,
  }
}

/**
 * Tell where a back link should lead when the visitor comes from the timeline, with the filter they had on it.
 * @param where - where the visitor is and where they come from
 * @param where.back - the words and the address of the timeline
 * @param where.origin - the origin of the site
 * @param where.referrer - the address of the page the visitor comes from, empty when there is none
 * @returns the address with its filter and the label to show, undefined when the visitor does not come from the timeline
 */
export function backFromTimeline({ back, origin, referrer }: { back: TimelineBack; origin: string; referrer: string }) {
  if (!referrer.startsWith(`${origin}${back.path}`)) return undefined
  const url = new URL(referrer)
  const mode = parseJourneyMode(url.searchParams.get('show'))
  return { href: `${url.pathname}${url.search}`, label: mode === 'all' ? back.label : `${back.label} · ${back.modes[mode]}` }
}
