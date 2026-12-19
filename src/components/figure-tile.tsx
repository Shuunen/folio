import type { FigureIcon } from '../site/home.ts'

/** the pictograms of the figures, the shapes inside a 24px outline icon */
const icons: Record<FigureIcon, React.ReactNode> = {
  briefcase: (
    <>
      <rect height="14" rx="2" width="20" x="2" y="7" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </>
  ),
  rocket: (
    <>
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </>
  ),
  team: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
}

export type Figure = { hints: Readonly<Record<string, string>>; icon: FigureIcon; label: string; links: Readonly<Record<string, string>>; note: string; suffix: string; value: number }

/**
 * Show one key figure as a flat tile, a button that opens the sentence telling where the figure comes from, the open one is filled with the accent and a script counts the figure up.
 * @param props - the figure and its place
 * @param props.figure - the figure
 * @param props.index - its place in the row, the first one is open from the start
 * @returns the tile
 */
export function FigureTile({ figure, index }: { figure: Figure; index: number }) {
  return (
    <button
      data-component="FigureTile"
      aria-pressed={index === 0}
      className="group relative block h-full w-full cursor-pointer rounded-2xl bg-linear-to-t from-paper-deep to-paper-deep/50 px-5 py-5 text-left text-ink transition duration-200 hover:-translate-y-1 active:translate-y-0 aria-pressed:from-accent aria-pressed:to-accent/75 aria-pressed:text-paper"
      data-figure-tab={index}
      type="button"
    >
      <svg aria-hidden="true" className="mb-4 size-6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
        {icons[figure.icon]}
      </svg>
      {/* the arrow that says the tile opens a sentence below, it slides in when the pointer comes and goes away on the open tile */}
      <svg
        aria-hidden="true"
        className="absolute top-5 right-5 size-5 -translate-y-1 text-accent opacity-0 transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-aria-pressed:hidden"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.4"
        viewBox="0 0 24 24"
      >
        <path d="M12 5v14M5 12l7 7 7-7" />
      </svg>
      <strong className="heading block text-4xl leading-none font-black md:text-5xl" data-count={figure.value} data-suffix={figure.suffix}>
        {figure.value}
        {figure.suffix}
      </strong>
      <span className="mt-2 block text-lg leading-snug text-ink-soft group-aria-pressed:text-paper group-aria-pressed:opacity-90">{figure.label}</span>
    </button>
  )
}
