import { codeHost } from '../site/code-host.ts'
import { labels, resumes } from '../site/content.ts'
import { appAddress } from '../site/experience.ts'
import { journeyLink } from '../site/journey.ts'
import type { Language } from '../site/language.ts'
import { timelineBack } from '../site/timeline-back.ts'
import type { TimelineItem } from '../site/timeline.ts'
import { BackLink } from './back-link.tsx'
import { BrowserFrame } from './browser-frame.tsx'
import { Button } from './button.tsx'
import { Chip } from './chip.tsx'
import { Container } from './container.tsx'
import { DetailShot } from './detail-shot.tsx'
import { Eyebrow } from './eyebrow.tsx'

type ProjectPageProps = { item: TimelineItem; lang: Language; tags?: readonly string[] }

/**
 * List the facts of a project: its year, its code and its app, the ones it has.
 * @param item - the project
 * @param lang - the language of the page
 * @returns the label and the value of every fact
 */
function projectFacts(item: TimelineItem, lang: Language) {
  const text = labels[lang]
  const { app, link } = item
  const host = codeHost(resumes[lang]).name
  return [
    { label: text.projectYear, value: item.period },
    { label: text.projectCode, value: link === undefined ? undefined : <a href={link}>{host}</a> },
    { label: text.projectLive, value: app === undefined ? undefined : <a href={app}>{appAddress(app)}</a> },
  ].filter(fact => fact.value !== undefined)
}

/**
 * Show the page of one side project: what it is, its technologies, the way to its app and its code, and its picture in a browser window.
 * @param props - the project, the language of the page and the technologies of the project
 * @param props.item - the project
 * @param props.lang - the language of the page
 * @param props.tags - the technologies of the project
 * @returns the page
 */
export function ProjectPage({ item, lang, tags }: ProjectPageProps) {
  const text = labels[lang]
  const { app, link } = item
  const host = codeHost(resumes[lang]).name
  const facts = projectFacts(item, lang)
  return (
    <Container component="ProjectPage" className="pt-8">
      <BackLink href={journeyLink(lang, 'perso')} timeline={timelineBack(lang)}>
        ← {text.allProjects}
      </BackLink>
      <div className="grid grid-cols-1 items-end gap-x-12 gap-y-8 pt-6 pb-10 lg:grid-cols-7">
        <div className="lg:col-span-4">
          <Eyebrow>{item.tag}</Eyebrow>
          <h1 className="mt-3 mb-4 text-4xl leading-none md:text-5xl lg:text-6xl">{item.title ?? item.caption}</h1>
          <p className="max-w-2xl text-lg leading-normal text-ink-soft">{item.detail}</p>
          {tags !== undefined && tags.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {tags.map(tag => (
                <Chip key={tag}>{tag}</Chip>
              ))}
            </ul>
          )}
          <p className="mt-7 flex flex-wrap gap-4">
            {app !== undefined && <Button href={app}>{text.open} ↗</Button>}
            {link !== undefined && (
              <Button href={link} variant={app === undefined ? 'solid' : 'ghost'}>
                {host} ↗
              </Button>
            )}
          </p>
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
      {item.image !== undefined && (
        <BrowserFrame address={app === undefined ? (link ?? item.caption) : appAddress(app)}>
          <DetailShot alt="" className="block w-full" lang={lang} source={item.image} style={{ background: item.surface ?? 'var(--paper-deep)', objectPosition: item.imagePosition ?? 'center top' }} />
        </BrowserFrame>
      )}
    </Container>
  )
}
