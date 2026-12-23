import type { ReactNode } from 'react'
import type { TimelineBack } from '../site/timeline-back.ts'

/**
 * Show the link that leads back to the list a page comes from.
 * @param props - the target, the label and, for a page opened from the timeline, what leads back to it
 * @param props.children - the label
 * @param props.href - the target
 * @param props.timeline - the words and the address of the timeline, the link leads back to it when the visitor comes from there
 * @returns the link
 */
export function BackLink({ children, href, timeline }: { children: ReactNode; href: string; timeline?: TimelineBack }) {
  return (
    <p data-component="BackLink" className="mb-4">
      <a className="inline-block py-2 text-sm font-medium link-line" data-back-timeline={timeline === undefined ? undefined : JSON.stringify(timeline)} href={href}>
        {children}
      </a>
    </p>
  )
}
