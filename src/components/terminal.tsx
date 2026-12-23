import type { TerminalData } from '../site/terminal.ts'

/**
 * Show the terminal of the contact area, it answers a few commands, it stays hidden without the script and it is a toy for the big screens.
 * @param props - what it says and its accessible label
 * @param props.data - what it says
 * @param props.label - its accessible label
 * @returns the terminal
 */
export function Terminal({ data, label }: { data: TerminalData; label: string }) {
  return (
    <div
      data-component="Terminal"
      aria-label={label}
      className="mx-auto mt-9 max-w-3xl cursor-text overflow-hidden rounded-xl border border-term-edge bg-term font-mono text-sm leading-relaxed text-term-text max-md:hidden"
      data-terminal={JSON.stringify(data)}
      hidden
      role="group"
    >
      <div className="flex gap-2 bg-term-bar px-4 py-2.5">
        <i className="size-3 rounded-full bg-red-500" />
        <i className="size-3 rounded-full bg-amber-400" />
        <i className="size-3 rounded-full bg-green-500" />
      </div>
      <div className="min-h-20 px-6 py-5" data-terminal-body />
    </div>
  )
}
