import { logoSize, wantedLogoHeight } from '../site/logo-size.ts'
import { Container } from './container.tsx'

type LogoStripProps = { label: string; logos: { height?: number; href: string; knockout?: boolean; name: string; src: string }[] }

/**
 * Show the companies in two rows of a fixed height, a logo taller than its row is cut and never pushes the next row, what does not fit is cut, the clients come last so they go first.
 * @param props - the accessible label and the logos
 * @param props.label - the accessible label
 * @param props.logos - the logos with the official site of their company, each one can ask for its own height in pixels and to be turned inside out when it is a box with the name cut out
 * @returns the strip
 */
export function LogoStrip({ label, logos }: LogoStripProps) {
  return (
    <div data-component="LogoStrip" aria-label={label} className="bg-night lg:mt-26 dark:bg-paper-deep" role="group">
      {/* white where the logo is empty and nothing where it is drawn, the box of a knockout logo goes away and its name shows up, the 1px clip hides the half covered edge pixels the filter would turn white */}
      <svg aria-hidden="true" className="absolute size-0">
        <filter height="1" id="logo-knockout" width="1" x="0" y="0">
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -1 1" />
        </filter>
      </svg>
      <Container className="py-7">
        <ul className="flex h-25 flex-wrap items-center justify-between gap-x-8 gap-y-5 overflow-hidden">
          {logos.map(logo => (
            <li className="flex-none" key={logo.src}>
              <a className="flex h-10 items-center overflow-hidden focus-visible:-outline-offset-3 focus-visible:outline-white" href={logo.href} rel="noopener">
                <img
                  alt={logo.name}
                  className="block h-auto w-auto object-contain opacity-70 brightness-0 grayscale invert transition-opacity duration-200 hover:opacity-100"
                  loading="lazy"
                  src={logo.src}
                  style={{ ...(logo.knockout === true && { clipPath: 'inset(1px)', filter: 'url(#logo-knockout)' }), height: wantedLogoHeight(logo) }}
                  {...logoSize(logo.src)}
                />
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  )
}
