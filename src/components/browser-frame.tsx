import type { ReactNode } from 'react'

/**
 * Show a picture in the frame of a browser window, with its three dots and the address of the page.
 * @param props - the address and the picture
 * @param props.address - what the address bar reads
 * @param props.children - the picture
 * @returns the window
 */
export function BrowserFrame({ address, children }: { address: string; children: ReactNode }) {
  return (
    <figure data-component="BrowserFrame" className="mb-12 overflow-hidden rounded-3xl border-2 border-ink bg-card shadow-echo">
      <figcaption className="flex items-center gap-3 border-b border-rule bg-paper-deep px-4 py-3">
        <span aria-hidden="true" className="flex gap-1.5">
          <i className="size-2.5 rounded-full bg-rule" />
          <i className="size-2.5 rounded-full bg-rule" />
          <i className="size-2.5 rounded-full bg-rule" />
        </span>
        <span className="truncate font-mono text-xs text-ink-soft">{address}</span>
      </figcaption>
      {children}
    </figure>
  )
}
