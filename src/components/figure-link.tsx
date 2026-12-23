import { useId, type ReactNode } from 'react'

/**
 * Show a name of a sentence as a link to its website, when the name is not the one of the website (a company bought or renamed), a small popover tells why, it opens on hover and on keyboard focus, and on a touch screen the first tap opens it and the second one follows the link.
 * @param props - the link
 * @param props.children - the name
 * @param props.hint - what to know about the name, nothing when the website bears the name
 * @param props.href - the website
 * @returns the link
 */
export function FigureLink({ children, hint, href }: { children: ReactNode; hint: string | undefined; href: string }) {
  const hintId = useId()
  const link = (
    <a aria-describedby={hint === undefined ? undefined : hintId} className="text-accent decoration-2 underline-offset-4 hover:underline focus-visible:underline" href={href} rel="noopener noreferrer" target="_blank">
      {children}
    </a>
  )
  if (hint === undefined) return link
  return (
    <span className="group/hint relative" data-component="FigureLink" data-figure-hint>
      {link}
      <span
        className="pointer-events-none absolute top-full left-0 z-10 mt-2 w-64 translate-y-1 rounded-xl bg-ink px-4 py-3 font-sans text-sm leading-snug font-normal text-paper opacity-0 shadow-lg transition duration-200 group-focus-within/hint:translate-y-0 group-focus-within/hint:opacity-100 group-hover/hint:translate-y-0 group-hover/hint:opacity-100 group-data-open/hint:translate-y-0 group-data-open/hint:opacity-100 max-md:fixed max-md:inset-x-4 max-md:top-auto max-md:bottom-4 max-md:mt-0 max-md:w-auto"
        id={hintId}
        role="tooltip"
      >
        {hint}
      </span>
    </span>
  )
}
