import type { JourneyCard as JourneyCardData } from '../site/journey-cards.ts'

/**
 * Show the picture and the words of a card of the detailed view: the picture beside the words, the meta line over the title, the text and the link label.
 * @param card - what the card shows
 * @returns the two parts of the card, plain markup of the card and not a component of its own
 */
function cardParts(card: JourneyCardData) {
  const { external, href, image, meta, read, text, title } = card
  return (
    <>
      {image !== undefined && (
        <img
          height={960}
          alt=""
          className="block aspect-4/3 w-full border-b border-rule object-cover md:col-span-1 md:border-r md:border-b-0"
          loading="lazy"
          src={image.src}
          width={1280}
          style={{ background: image.surface ?? 'var(--paper-deep)', objectPosition: image.position ?? 'center top' }}
        />
      )}
      <div className={`relative ${image === undefined ? 'md:col-span-2' : 'md:col-span-1'}`}>
        <div className="flex flex-col gap-2.5 p-5 md:absolute md:inset-0 md:overflow-hidden">
          <p className="font-mono text-sm font-semibold text-ink-soft uppercase">{meta}</p>
          <h3 className="line-clamp-2 text-2xl leading-none">{title}</h3>
          {text !== undefined && <p className="line-clamp-3 text-sm text-ink-soft">{text}</p>}
          {href !== undefined && (
            <p className="mt-auto pt-1.5 text-sm font-bold text-accent">
              {read} {external ? '↗' : '→'}
            </p>
          )}
        </div>
      </div>
    </>
  )
}

/**
 * Show a line of the timeline as a card of the detailed view, a link when it leads somewhere.
 * @param props - the card
 * @param props.card - what the card shows
 * @returns the card
 */
export function JourneyCard({ card }: { card: JourneyCardData }) {
  const { external, href } = card
  const className = 'stack grid overflow-hidden bg-card no-underline md:grid-cols-2'
  if (href === undefined)
    return (
      <div className={className} data-component="JourneyCard">
        {cardParts(card)}
      </div>
    )
  return (
    <a className={className} data-component="JourneyCard" href={href} rel={external ? 'noopener noreferrer' : undefined} target={external ? '_blank' : undefined}>
      {cardParts(card)}
    </a>
  )
}
