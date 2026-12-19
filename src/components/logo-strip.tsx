import { Container } from './container.tsx'
import { type Logo, LogoRow } from './logo-row.tsx'

type LogoStripProps = { label: string; logos: Logo[] }

/**
 * Show the companies on a single row of grey logos that drifts slowly to the left, it pauses on hover and focus, and it stops and wraps for the people who asked for less motion.
 * @param props - the accessible label and the logos
 * @param props.label - the title of the row, also its accessible label
 * @param props.logos - the logos with the official site of their company, each one can ask for its own height in pixels and to be turned inside out when it is a box with the name cut out
 * @returns the strip
 */
export function LogoStrip({ label, logos }: LogoStripProps) {
  return (
    <div data-component="LogoStrip" aria-label={label} className="mt-16 md:mt-0" role="group">
      {/* black where the logo is drawn and nothing where it is empty, the box of a knockout logo goes away and its name shows up, the 1px clip hides the half covered edge pixels the filter would turn black */}
      <svg aria-hidden="true" className="absolute size-0">
        <filter height="1" id="logo-knockout" width="1" x="0" y="0">
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1 1" />
        </filter>
      </svg>
      <Container className="py-8">
        <p className="text-center text-sm font-bold tracking-widest text-ink-soft uppercase sr-only">{label}</p>
        <div className="mask-x-from-90% mask-x-to-100% overflow-hidden motion-reduce:mask-none">
          <div className="flex w-max animate-marquee marquee-pause motion-reduce:w-full motion-reduce:animate-none motion-reduce:justify-center">
            <LogoRow logos={logos} />
            <LogoRow copy logos={logos} />
          </div>
        </div>
      </Container>
    </div>
  )
}
