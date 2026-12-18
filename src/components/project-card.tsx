import { clsx } from 'clsx'
import { labels } from '../site/content.ts'
import type { Language } from '../site/language.ts'
import type { TimelineItem } from '../site/timeline.ts'
import { Card } from './card.tsx'

/**
 * Show a side project as a card that leads to its page.
 * @param props - the project and the language of the page
 * @param props.item - the project
 * @param props.lang - the language of the page
 * @returns the card
 */
export function ProjectCard({ item, lang }: { item: TimelineItem; lang: Language }) {
  const text = labels[lang]
  // a vector shot keeps its proportions
  const vector = item.image?.endsWith('.svg') === true
  return (
    <Card
      component="ProjectCard"
      href={`/${lang}/projects/${item.id}/`}
      meta={<span>{item.tag}</span>}
      read={text.viewProject}
      shot={
        item.image !== undefined && (
          <img
            alt=""
            className={clsx('block aspect-video w-full rounded-t-3xl border-b border-rule', vector ? 'object-contain p-4' : 'object-cover')}
            loading="lazy"
            src={item.image}
            style={{ background: item.surface ?? 'var(--paper-deep)', objectPosition: item.imagePosition ?? 'center top' }}
          />
        )
      }
      title={item.caption}
    >
      <p className="text-sm text-ink-soft">{item.detail}</p>
    </Card>
  )
}
