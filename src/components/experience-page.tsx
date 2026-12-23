import { labels } from '../site/content.ts'
import { journeyLink } from '../site/journey.ts'
import { timelineBack } from '../site/timeline-back.ts'
import { BackLink } from './back-link.tsx'
import { Container } from './container.tsx'
import { DetailShot } from './detail-shot.tsx'
import { ExperienceBody } from './experience-body.tsx'
import { ExperienceNav } from './experience-nav.tsx'
import { ExperienceTop } from './experience-top.tsx'
import type { ExperienceProps } from './experience-types.ts'

/**
 * Show the page of one job: what it was, what I did, the results, the tools and the way to the previous and the next job.
 * @param props - the job and the language of the page
 * @param props.experience - the job
 * @param props.lang - the language of the page
 * @returns the page
 */
export function ExperiencePage({ experience, lang }: ExperienceProps) {
  const text = labels[lang]
  return (
    <Container component="ExperiencePage" className="pt-8">
      <BackLink href={journeyLink(lang, 'work')} timeline={timelineBack(lang)}>
        ← {text.allExperiences}
      </BackLink>
      <ExperienceTop experience={experience} lang={lang} />
      {experience.image !== undefined && (
        <DetailShot
          alt={text.shotAlt.replace('{company}', experience.caption)}
          className="mb-12 block w-full rounded-3xl border border-rule"
          lang={lang}
          source={experience.image}
          style={{ objectPosition: experience.imagePosition ?? 'center top' }}
        />
      )}
      <ExperienceBody experience={experience} lang={lang} />
      <ExperienceNav experience={experience} lang={lang} />
    </Container>
  )
}
