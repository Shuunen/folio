import type { ReactNode } from 'react'

/** the color of the type of a row, by the kind of row */
const tones = { accent: 'text-accent', project: 'text-project', study: 'text-study' } as const

type JourneyMetaProps = { children?: ReactNode; className?: string; label: string; tone: keyof typeof tones }

/**
 * Show the line under the title of a row on a phone, which is not wide enough for three columns: the type of the row in the color of the row, then the employer and what it adds. The wide layout shows these on the sides of the rail instead.
 * @param props - the type, its color and the rest of the line
 * @param props.children - what follows the type, the employer and its caption
 * @param props.className - more classes for the line
 * @param props.label - the type of the row, like Client or Side project
 * @param props.tone - the color of the row: accent for a job, project for a side project, study for a diploma
 * @returns the line
 */
export function JourneyMeta({ children, className = '', label, tone }: JourneyMetaProps) {
  return (
    <p data-component="JourneyMeta" className={`truncate text-sm text-ink-soft max-md:order-3 max-md:basis-full md:hidden ${className}`}>
      <span className={`text-xs font-bold tracking-widest uppercase ${tones[tone]}`}>{label}</span>
      {children}
    </p>
  )
}
