import { Container } from './container.tsx'
import { FigureNote } from './figure-note.tsx'
import { FigureTile, type Figure } from './figure-tile.tsx'

/**
 * Show the key figures as flat tiles with a pictogram, a tile is a button that puts the sentence telling where its figure comes from under the row, the first one is open from the start, a script counts the figures up when they come into view and moves the open tile.
 * @param props - the figures
 * @param props.figures - the figures, each one with the sentence that explains it
 * @returns the figures
 */
export function Figures({ figures }: { figures: Figure[] }) {
  return (
    <Container component="Figures" as="section" className="pt-16" id="about">
      <ul className="grid grid-cols-4 gap-4 max-md:grid-cols-2">
        {figures.map((figure, index) => (
          <li key={figure.label}>
            <FigureTile figure={figure} index={index} />
          </li>
        ))}
      </ul>
      <div aria-live="polite" className="relative mt-10" data-figure-notes>
        {figures.map((figure, index) => (
          <FigureNote index={index} key={figure.label} hints={figure.hints} links={figure.links} note={figure.note} />
        ))}
      </div>
    </Container>
  )
}
