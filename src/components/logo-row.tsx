import { logoSize, wantedLogoHeight } from '../site/logo-size.ts'

export type Logo = { height?: number; href: string; knockout?: boolean; name: string; src: string }

type LogoRowProps = { copy?: boolean; logos: Logo[] }

/**
 * Show one run of the logos, the copy is the twin that makes the loop seamless, so it is hidden from the assistive technologies and out of the tab order.
 * @param props - the logos and whether this run is the copy
 * @param props.copy - true for the twin, it is hidden from the assistive technologies and its links are skipped by the keyboard
 * @param props.logos - the logos with the official site of their company
 * @returns the run
 */
export function LogoRow({ copy = false, logos }: LogoRowProps) {
  return (
    <ul
      data-component="LogoRow"
      aria-hidden={copy ? 'true' : undefined}
      className={`flex flex-none items-center gap-x-12 pr-12 motion-reduce:flex-initial motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-5 motion-reduce:pr-0 ${copy ? 'motion-reduce:hidden' : ''}`}
    >
      {logos.map(logo => (
        <li className="flex-none dark:invert" key={logo.src}>
          <a className="group flex h-10 items-center overflow-hidden" href={logo.href} rel="noopener" tabIndex={copy ? -1 : undefined}>
            <img
              alt={copy ? '' : logo.name}
              className="block h-auto w-auto object-contain opacity-55 brightness-0 transition-opacity duration-200 group-focus-visible:opacity-100 hover:opacity-100"
              loading="lazy"
              src={logo.src}
              style={{ ...(logo.knockout === true && { clipPath: 'inset(1px)', filter: 'url(#logo-knockout)' }), height: wantedLogoHeight(logo) }}
              {...logoSize(logo.src)}
            />
          </a>
        </li>
      ))}
    </ul>
  )
}
