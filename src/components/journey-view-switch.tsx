type JourneyViewSwitchProps = { activeName: string; hint: string; name: string; on: boolean }

/**
 * Show the control that switches the timeline between its compact rows and its detailed cards. On a narrow screen it is a labelled button that floats at the bottom right of the screen, so it stays at hand while the page scrolls, on a wide one it is a switch with a short hint, in the column beside the timeline, aligned with the text of the filters above it.
 * @param props - the name of the control, the one it takes while the detailed view is on, what the detailed view adds and whether the page opens on it
 * @param props.activeName - the name of the control on a narrow screen while the detailed view is on, it names the view a press goes back to
 * @param props.hint - what the detailed view adds to the rows
 * @param props.name - the name of the control
 * @param props.on - whether the page opens on the detailed view
 * @returns the control
 */
export function JourneyViewSwitch({ activeName, hint, name, on }: JourneyViewSwitchProps) {
  return (
    <button
      aria-pressed={on}
      className="group fixed right-4 bottom-4 z-10 flex min-h-11 cursor-pointer items-center gap-2 rounded-full border-2 border-ink bg-card px-4 text-sm font-bold shadow-echo transition-colors duration-300 aria-pressed:shadow-none md:right-5 lg:static lg:gap-3 lg:border-0 lg:bg-transparent lg:px-3.5 lg:shadow-none"
      data-component="JourneyViewSwitch"
      data-journey-view
      type="button"
    >
      <svg aria-hidden="true" className="size-5 group-aria-pressed:hidden lg:hidden" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" viewBox="0 0 24 24">
        <rect height="16" rx="2" width="18" x="3" y="4" />
        <path d="M3 10h18M9 10v10" />
      </svg>
      <svg aria-hidden="true" className="hidden size-5 max-lg:group-aria-pressed:block" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01" />
      </svg>
      <span aria-hidden="true" className="relative hidden h-5.5 w-9.5 shrink-0 rounded-full border-2 border-ink transition-colors duration-300 group-aria-pressed:bg-ink lg:block">
        <span className="absolute top-0.5 left-0.5 size-3.5 rounded-full bg-ink transition-all duration-300 group-aria-pressed:left-4.5 group-aria-pressed:bg-on-ink" />
      </span>
      <span className="flex flex-col text-left">
        <span className="max-lg:group-aria-pressed:hidden">{name}</span>
        <span className="hidden max-lg:group-aria-pressed:inline lg:hidden">{activeName}</span>
        <span className="hidden text-xs font-medium text-ink-soft lg:block">{hint}</span>
      </span>
    </button>
  )
}
