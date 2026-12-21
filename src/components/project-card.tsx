import { labels } from '../site/content.ts'
import type { Language } from '../site/language.ts'
import type { TimelineItem } from '../site/timeline.ts'
import { Card } from './card.tsx'
import { Chip } from './chip.tsx'

/** how many technologies a card shows, the page of the project shows them all */
const tagsShown = 2

/**
 * Show a side project as a card that leads to its page: its name, its year, a short text and its main technologies.
 * @param props - the project and the language of the page
 * @param props.item - the project
 * @param props.lang - the language of the page
 * @param props.level - the level of the title of the card
 * @returns the card
 */
export function ProjectCard({ item, lang, level }: { item: TimelineItem; lang: Language; level?: 'h2' | 'h3' }) {
  const text = labels[lang]
  return (
    <Card
      level={level}
      component="ProjectCard"
      href={`/${lang}/perso/${item.id}/`}
      meta={<span>{text.tagProject}</span>}
      read={text.viewProject}
      shot={
        item.image !== undefined && (
          <div className="relative">
            <img
              height={720}
              alt=""
              className="block aspect-video w-full rounded-t-3xl border-b border-rule object-cover"
              loading="lazy"
              src={item.image}
              width={1280}
              style={{ background: item.surface ?? 'var(--paper-deep)', objectPosition: item.imagePosition ?? 'center top' }}
            />
            <span className="absolute top-3 right-3 rounded-full bg-paper px-3 py-1 font-mono text-xs font-bold text-ink">{item.year}</span>
          </div>
        )
      }
      title={item.title ?? item.caption}
    >
      <p className="line-clamp-2 text-sm text-ink-soft">{item.detail}</p>
      {item.tags !== undefined && (
        <ul className="flex flex-wrap gap-1.5">
          {item.tags.slice(0, tagsShown).map(tag => (
            <Chip compact key={tag}>
              {tag}
            </Chip>
          ))}
        </ul>
      )}
    </Card>
  )
}
