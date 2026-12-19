import { clsx } from 'clsx'
import type { ReactNode } from 'react'

/**
 * Show a tool or a technology, the ones of every day carry a star, a compact one fits in a card and does not move.
 * @param props - the name, whether it is a tool of every day and whether it is compact
 * @param props.children - the name
 * @param props.compact - whether it is small and still, to sit inside a card
 * @param props.daily - whether it is a tool of every day
 * @returns the chip
 */
export function Chip({ children, compact = false, daily = false }: { children: ReactNode; compact?: boolean; daily?: boolean }) {
  return (
    <li
      data-component="Chip"
      className={clsx(
        'rounded-full border-2',
        compact && 'border-rule bg-paper-deep px-2.5 py-0.5 text-xs font-semibold',
        !compact && 'px-3.5 py-1.5 text-sm transition duration-200 hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-paper hover:shadow-md',
        !compact && (daily ? 'border-ink bg-ink font-bold text-on-ink' : 'border-rule bg-card'),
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
