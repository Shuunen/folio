import type { ReactNode } from 'react'

type CardProps = { children?: ReactNode; component?: string; href: string; level?: 'h2' | 'h3'; meta: ReactNode; read: string; shot?: ReactNode; title: string }

/**
 * Show a job or a side project as a card: an optional shot on top, a meta line, a title, some text and a read link.
 * @param props - the target, the parts of the card and the label of the read link
 * @param props.children - the text of the card
 * @param props.component - the name shown in the data-component attribute, the one of the component that uses the card
 * @param props.href - the target
 * @param props.level - the level of the title, under the title of the section or of the page that holds the card
 * @param props.meta - the meta line
 * @param props.read - the label of the read link
 * @param props.shot - the shot on top
 * @param props.title - the title
 * @returns the card
 */
export function Card({ children, component = 'Card', href, level: Level = 'h3', meta, read, shot, title }: CardProps) {
  return (
    <a className="flex stack flex-col bg-card no-underline" data-component={component} href={href}>
      {shot}
      <div className="flex flex-1 flex-col gap-3 p-6">
        <p className="flex items-center justify-between font-mono text-sm font-semibold text-ink-soft uppercase">{meta}</p>
        <Level className="text-2xl leading-none text-balance">{title}</Level>
        {children}
        <p className="mt-auto pt-1.5 text-sm font-bold text-accent">{read} →</p>
      </div>
    </a>
  )
}
