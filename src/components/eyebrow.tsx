import type { ReactNode } from 'react'

/**
 * Show the small uppercase line over a title.
 * @param props - the text
 * @param props.children - the text
 * @returns the line
 */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p data-component="Eyebrow" className="m-0 text-sm font-semibold tracking-widest text-accent uppercase">
      {children}
    </p>
  )
}
