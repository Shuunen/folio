import { labels } from '../site/content.ts'
import type { Language } from '../site/language.ts'
import { Chip } from './chip.tsx'
import { Container } from './container.tsx'
import { SectionHead } from './section-head.tsx'

type SkillGroup = { chips: { daily: boolean; name: string }[]; name: string }

/**
 * Show the skills by group, the tools of every day come first and carry a star.
 * @param props - the groups and the language
 * @param props.groups - the groups
 * @param props.lang - the language of the page
 * @returns the section
 */
export function SkillsSection({ groups, lang }: { groups: SkillGroup[]; lang: Language }) {
  const text = labels[lang]
  return (
    <Container component="SkillsSection" as="section" className="pt-28" id="skills">
      <SectionHead note={text.dailyToolsNote} title={text.skills} />
      <ul className="mt-8 grid grid-cols-3 gap-8 max-md:grid-cols-1">
        {groups.map(group => (
          <li key={group.name}>
            <h3 className="mb-4 font-mono text-xs font-bold tracking-widest text-ink-soft uppercase font-stretch-normal">{group.name}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.chips.map(chip => (
                <Chip daily={chip.daily} key={chip.name}>
                  {chip.name}
                </Chip>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Container>
  )
}
