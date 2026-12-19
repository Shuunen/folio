type SectionHeadProps = { href?: string; level?: 'h1' | 'h2'; link?: string; note?: string; title: string }

/**
 * Show the title of a section over a rule, with a link or a note on its right.
 * @param props - the title, its level, and the optional link or note
 * @param props.href - where the link leads
 * @param props.level - the level of the title
 * @param props.link - the label of the link
 * @param props.note - the note
 * @param props.title - the title
 * @returns the head of the section
 */
export function SectionHead({ href, level: Level = 'h2', link, note, title }: SectionHeadProps) {
  return (
    <div data-component="SectionHead" className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-b border-ink pb-6">
      <Level className="text-3xl leading-none md:text-4xl">{title}</Level>
      {href !== undefined && (
        <a className="link-line inline-flex min-h-11 items-center text-sm font-medium" href={href}>
          {link} →
        </a>
      )}
      {note !== undefined && <p className="text-sm text-ink-soft">{note}</p>}
    </div>
  )
}
