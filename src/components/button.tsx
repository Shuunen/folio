import { clsx } from 'clsx'
import type { ReactNode } from 'react'

type ButtonProps = { children: ReactNode; download?: boolean; href: string; variant?: 'ghost' | 'solid' }

const variants = {
  ghost: 'bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-on-ink hover:shadow-echo-pressed',
  solid: 'bg-ink text-on-ink hover:border-accent hover:bg-accent hover:text-paper hover:shadow-echo-pressed-accent',
}

/**
 * Show a link as a button that casts an echo of its own outline and presses into it on hover.
 * @param props - the label, the target, the look and whether to show the download arrow
 * @param props.children - the label
 * @param props.download - whether to show the download arrow
 * @param props.href - the target
 * @param props.variant - the look
 * @returns the button
 */
export function Button({ children, download = false, href, variant = 'solid' }: ButtonProps) {
  return (
    <a
      data-component="Button"
      className={clsx(
        // 44px tall at least, the size of a finger
        'group inline-flex items-center gap-2 rounded-full border-2 border-ink px-6 py-3 font-bold whitespace-nowrap no-underline shadow-echo transition duration-200 hover:translate-x-0.75 hover:translate-y-0.75 max-xs:px-5',
        variants[variant],
      )}
      href={href}
    >
      {download && (
        <svg aria-hidden="true" className="size-4.5 transition-transform duration-200 group-hover:translate-y-0.75" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" viewBox="0 0 24 24">
          <path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 20h14" />
        </svg>
      )}
      {children}
    </a>
  )
}
