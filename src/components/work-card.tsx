import { labels } from '../site/content.ts'
import { experienceSlug } from '../site/experience.ts'
import type { Language } from '../site/language.ts'
import { logoSize } from '../site/logo-size.ts'
import type { TimelineItem } from '../site/timeline.ts'
import { Card } from './card.tsx'

/**
 * Show a job of the career as a card that leads to its page.
 * @param props - the job and the language of the page
 * @param props.item - the job
 * @param props.lang - the language of the page
 * @param props.level - the level of the title of the card
 * @returns the card
 */
export function WorkCard({ item, lang, level }: { item: TimelineItem; lang: Language; level?: 'h2' | 'h3' }) {
  const text = labels[lang]
  return (
    <Card
      level={level}
      component="WorkCard"
      href={`/${lang}/experiences/${experienceSlug(item.caption)}/`}
      meta={
        <>
          <span>{item.period}</span>
          {item.logo !== undefined && <img alt={item.caption} className="h-5.5 w-auto max-w-22 object-contain dark:opacity-70 dark:brightness-0 dark:grayscale dark:invert" loading="lazy" src={item.logo} {...logoSize(item.logo)} />}
        </>
      }
      read={text.readExperience}
      shot={
        item.image !== undefined && (
          <img alt="" height={720} className="block aspect-video w-full rounded-t-3xl border-b border-rule object-cover" loading="lazy" src={item.image} width={1280} style={{ objectPosition: item.imagePosition ?? 'center top' }} />
        )
      }
      title={item.headline ?? item.detail}
    >
      {item.note !== undefined && <p className="text-sm text-ink-soft">{item.note}</p>}
      {item.metric !== undefined && (
        <p className="self-start rounded-full bg-paper-deep px-3 py-1 text-xs">
          <b className="mr-1 font-display text-base font-extrabold">{item.metric.value}</b>
          {item.metric.label}
        </p>
      )}
    </Card>
  )
}
