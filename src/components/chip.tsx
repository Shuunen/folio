import { clsx } from 'clsx'
import type { ReactNode } from 'react'

/**
 * Show a tool or a technology, the ones of every day carry a star.
 * @param props - the name and whether it is a tool of every day
 * @param props.children - the name
 * @param props.daily - whether it is a tool of every day
 * @returns the chip
 */
export function Chip({ children, daily = false }: { children: ReactNode; daily?: boolean }) {
  return (
    <li
      data-component="Chip"
      className={clsx(
        'rounded-full border-2 px-3.5 py-1.5 text-sm transition duration-200 hover:-translate-y-0.75 hover:-rotate-3 hover:border-accent hover:bg-accent hover:text-paper',
        daily ? 'border-ink bg-ink font-bold text-on-ink' : 'border-rule bg-card',
      )}
    >
      {daily && (
        <span aria-hidden="true" className="mr-1 text-amber-300">
          ★
        </span>
      )}
      {children}
    </li>
  )
}
