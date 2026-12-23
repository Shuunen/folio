import { clsx } from 'clsx'
import type { ReactNode } from 'react'

type ButtonProps = { children: ReactNode; download?: boolean; href: string; variant?: 'ghost' | 'solid' }

/** the echo behind the button: a ring in a gradient and a paper fill, both pushed down and to the right, they sit on the frame, behind the button, and the button presses into them on hover */
const echo =
  'before:absolute before:-inset-echo before:-z-20 before:translate-x-0.75 before:translate-y-0.75 before:rounded-full before:bg-linear-to-t before:from-ink before:to-ink/75 after:absolute after:inset-0 after:-z-10 after:translate-x-0.75 after:translate-y-0.75 after:rounded-full after:bg-paper before:transition-opacity after:transition-opacity has-[a:hover]:before:opacity-0 has-[a:hover]:after:opacity-0'

const variants = {
  ghost: 'bg-paper bg-linear-to-t from-ink/10 to-transparent text-ink hover:border-ink hover:from-ink hover:to-ink/75 hover:text-on-ink',
  solid: 'bg-paper bg-linear-to-t from-ink to-ink/75 text-on-ink hover:border-accent hover:from-accent hover:to-accent/75 hover:text-paper',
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
    <span data-component="Button" className={clsx('group/button relative isolate inline-flex', echo)}>
      <a
        // 44px tall at least, the size of a finger
        className={clsx(
          'group inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-ink px-6 py-3 font-bold whitespace-nowrap no-underline transition duration-200 hover:translate-x-0.75 hover:translate-y-0.75 max-xs:px-5',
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
    </span>
  )
}
