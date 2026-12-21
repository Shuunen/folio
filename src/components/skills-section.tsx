import { labels } from '../site/content.ts'
import type { Language } from '../site/language.ts'
import { Chip } from './chip.tsx'
import { Container } from './container.tsx'
import { SectionHead } from './section-head.tsx'

type SkillGroup = { chips: { daily: boolean; name: string }[]; name: string }

/**
 * Show the skills in two levels: the tools of every day as chips with a star, and the others as a quiet line of text.
 * @param props - the groups and the language
 * @param props.groups - the groups
 * @param props.lang - the language of the page
 * @returns the section
 */
export function SkillsSection({ groups, lang }: { groups: SkillGroup[]; lang: Language }) {
  const text = labels[lang]
  const chips = groups.flatMap(group => group.chips)
  const everyDay = chips.filter(chip => chip.daily)
  const alsoUsed = chips.filter(chip => !chip.daily)
  return (
    <Container component="SkillsSection" as="section" className="pt-28" id="skills">
      <SectionHead title={text.skills} />
      <h3 className="mt-8 mb-4 font-mono text-sm font-bold tracking-widest text-accent uppercase font-stretch-normal">{text.skillsEveryDay}</h3>
      <ul className="flex flex-wrap gap-3">
        {everyDay.map(chip => (
          <Chip daily key={chip.name}>
            {chip.name}
          </Chip>
        ))}
      </ul>
      <h3 className="mt-10 mb-3 font-mono text-sm font-bold tracking-widest text-ink-soft uppercase font-stretch-normal">{text.skillsAlsoUsed}</h3>
      <p className="max-w-4xl leading-loose text-pretty text-ink-soft">{alsoUsed.map(chip => chip.name).join(' · ')}</p>
    </Container>
  )
}
