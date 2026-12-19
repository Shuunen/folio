import { labels } from '../site/content.ts'
import { Chip } from './chip.tsx'
import type { ExperienceProps } from './experience-types.ts'

/**
 * Show what I did on a job, the results and the tools.
 * @param props - the job and the language of the page
 * @param props.experience - the job
 * @param props.lang - the language of the page
 * @returns the body of the page
 */
export function ExperienceBody({ experience, lang }: ExperienceProps) {
  const text = labels[lang]
  return (
    <div data-component="ExperienceBody" className="grid grid-cols-1 gap-x-12 gap-y-8 pb-12 lg:grid-cols-5">
      <h2 className="text-2xl">{text.whatIDid}</h2>
      <ul className="grid gap-3.5 text-lg lg:col-span-4">
        {experience.achievements.map(line => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      {experience.impact !== undefined && (
        <>
          <h2 className="text-2xl">{text.results}</h2>
          <p className="text-lg lg:col-span-4">{experience.impact}</p>
        </>
      )}
      {experience.environment.length > 0 && (
        <>
          <h2 className="text-2xl">{text.environment}</h2>
          <ul className="flex flex-wrap gap-2 lg:col-span-4">
            {experience.environment.map(tool => (
              <Chip key={tool}>{tool}</Chip>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
