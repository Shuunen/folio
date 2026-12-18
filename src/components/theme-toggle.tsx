/**
 * Show the round button that flips the theme, the moon in the light theme and the sun in the dark one.
 * @param props - the accessible label
 * @param props.label - the accessible label
 * @returns the button
 */
export function ThemeToggle({ label }: { label: string }) {
  return (
    <button
      data-component="ThemeToggle"
      aria-label={label}
      className="inline-grid size-11 flex-none cursor-pointer place-items-center rounded-full border-2 border-ink bg-transparent text-ink transition-colors duration-200 hover:bg-ink hover:text-on-ink"
      data-theme-toggle
      type="button"
    >
      <svg aria-hidden="true" className="size-4.5 dark:hidden" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
      <svg aria-hidden="true" className="hidden size-4.5 dark:block" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  )
}
