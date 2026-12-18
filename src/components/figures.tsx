import { Container } from './container.tsx'

type Figure = { label: string; suffix: string; value: number }

/**
 * Show the key figures, a script counts them up when they come into view.
 * @param props - the figures
 * @param props.figures - the figures
 * @returns the figures
 */
export function Figures({ figures }: { figures: Figure[] }) {
  return (
    <Container component="Figures" as="section" className="pt-24" id="about">
      <ul className="grid grid-cols-4 gap-7.5 pr-3.5 pb-3.5 max-md:grid-cols-2 max-md:gap-x-6 max-md:gap-y-7">
        {figures.map(figure => (
          <li className="stack bg-card px-5 py-6" key={figure.label}>
            <strong className="heading block text-4xl leading-none font-black text-accent md:text-5xl lg:text-6xl" data-count={figure.value} data-suffix={figure.suffix}>
              {figure.value}
              {figure.suffix}
            </strong>
            <span className="mt-1.5 block text-lg leading-snug opacity-80">{figure.label}</span>
          </li>
        ))}
      </ul>
    </Container>
  )
}
