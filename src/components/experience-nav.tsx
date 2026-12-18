import { clsx } from 'clsx'
import { labels } from '../site/content.ts'
import type { ExperienceProps } from './experience-types.ts'

const navLink = 'heading block text-xl font-extrabold no-underline hover:text-accent'
const navHint = 'block font-mono text-xs font-semibold text-ink-soft'

/**
 * Show the way to the previous and the next job.
 * @param props - the job and the language of the page
 * @param props.experience - the job
 * @param props.lang - the language of the page
 * @returns the navigation
 */
export function ExperienceNav({ experience, lang }: ExperienceProps) {
  const text = labels[lang]
  return (
    <nav data-component="ExperienceNav" aria-label={text.experience} className="flex justify-between gap-4 border-t border-rule pt-8 pb-4">
      {experience.previous !== undefined && (
        <a className={navLink} href={`/${lang}/experiences/${experience.previous.slug}/`}>
          <small className={navHint}>← {text.previousExperience}</small>
          {experience.previous.caption}
        </a>
      )}
      {experience.next !== undefined && (
        <a className={clsx(navLink, 'ml-auto text-right')} href={`/${lang}/experiences/${experience.next.slug}/`}>
          <small className={navHint}>{text.nextExperience} →</small>
          {experience.next.caption}
        </a>
      )}
    </nav>
  )
}
