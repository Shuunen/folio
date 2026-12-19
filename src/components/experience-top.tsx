import { labels } from '../site/content.ts'
import { websiteHost } from '../site/experience.ts'
import { logoSize } from '../site/logo-size.ts'
import type { ExperienceProps } from './experience-types.ts'
import { Eyebrow } from './eyebrow.tsx'

/**
 * Show the top of a job page: its company, its headline, its summary and its key facts.
 * @param props - the job and the language of the page
 * @param props.experience - the job
 * @param props.lang - the language of the page
 * @returns the top of the page
 */
export function ExperienceTop({ experience, lang }: ExperienceProps) {
  const text = labels[lang]
  const facts = [
    { label: text.experienceRole, value: experience.position },
    { label: text.experiencePeriod, value: experience.period },
    { label: text.experiencePlace, value: experience.location },
    { label: text.experienceContract, value: experience.contract },
    {
      label: text.experienceWebsite,
      value:
        experience.website === undefined ? undefined : (
          <a href={experience.website} rel="noopener">
            {websiteHost(experience.website)}
          </a>
        ),
    },
  ].filter(fact => fact.value !== undefined && fact.value !== '')
  return (
    <div data-component="ExperienceTop" className="grid grid-cols-1 items-end gap-x-12 gap-y-8 pt-6 pb-10 lg:grid-cols-7">
      <div className="lg:col-span-4">
        {experience.logo !== undefined && <img alt={experience.caption} className="mb-4.5 block h-8 w-auto max-w-36 object-contain object-left dark:brightness-0 dark:invert" src={experience.logo} {...logoSize(experience.logo)} />}
        <Eyebrow>{experience.caption}</Eyebrow>
        <h1 className="mt-3 mb-4 text-4xl leading-none md:text-5xl lg:text-6xl">{experience.headline}</h1>
        {experience.summary !== undefined && <p className="max-w-2xl text-lg leading-normal text-ink-soft">{experience.summary}</p>}
      </div>
      <dl className="grid gap-3.5 rounded-3xl border border-rule bg-card p-6 lg:col-span-3">
        {facts.map(fact => (
          <div className="flex justify-between gap-4 border-b border-rule pb-3 last:border-0 last:pb-0" key={fact.label}>
            <dt className="font-mono text-sm font-semibold tracking-widest text-ink-soft uppercase">{fact.label}</dt>
            <dd className="text-right text-sm">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
