import type { ReactNode } from 'react'

/**
 * Show the link that leads back to the list a page comes from.
 * @param props - the target and the label
 * @param props.children - the label
 * @param props.href - the target
 * @returns the link
 */
export function BackLink({ children, href }: { children: ReactNode; href: string }) {
  return (
    <p data-component="BackLink" className="mb-8">
      <a className="link-line text-sm font-medium" href={href}>
        {children}
      </a>
    </p>
  )
}
