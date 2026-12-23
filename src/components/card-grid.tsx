import type { ReactNode } from 'react'

/**
 * Lay the cards out in three columns, one on a small screen.
 * @param props - the cards
 * @param props.children - the cards
 * @returns the grid
 */
export function CardGrid({ children }: { children: ReactNode }) {
  return (
    <div data-component="CardGrid" className="mt-12 grid grid-cols-3 gap-x-8 gap-y-12 pr-3.5 max-lg:grid-cols-1">
      {children}
    </div>
  )
}
