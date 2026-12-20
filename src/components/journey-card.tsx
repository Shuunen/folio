import type { JourneyCard as JourneyCardData } from '../site/journey-cards.ts'
import { logoSize } from '../site/logo-size.ts'

/**
 * Show the picture and the words of a card of the detailed view: the picture beside the words, the meta line over the title, the text, the figure, the chips and the link label.
 * @param card - what the card shows
 * @returns the two parts of the card, plain markup of the card and not a component of its own
 */
function cardParts(card: JourneyCardData) {
  const { chips, external, href, image, logo, meta, metric, read, text, title } = card
  return (
    <>
      {image !== undefined && (
        <img
          height={720}
          alt=""
          className="block aspect-video w-full border-b border-rule object-cover md:col-span-2 md:h-full md:border-r md:border-b-0"
          loading="lazy"
          src={image.src}
          width={1280}
          style={{ background: image.surface ?? 'var(--paper-deep)', objectPosition: image.position ?? 'center top' }}
        />
      )}
      <div className={`flex flex-col gap-3 p-6 md:p-8 ${image === undefined ? 'md:col-span-5' : 'md:col-span-3'}`}>
        <p className="flex items-center justify-between gap-4 font-mono text-sm font-semibold text-ink-soft uppercase">
          <span>{meta}</span>
          {logo !== undefined && <img alt="" className="h-5.5 w-auto max-w-22 object-contain dark:opacity-70 dark:brightness-0 dark:grayscale dark:invert" loading="lazy" src={logo} {...logoSize(logo)} />}
        </p>
        <h3 className="text-2xl leading-none">{title}</h3>
        {text !== undefined && <p className="text-sm text-ink-soft">{text}</p>}
        {metric !== undefined && (
          <p className="self-start rounded-full bg-paper-deep px-3 py-1 text-xs">
            <b className="mr-1 font-display text-base font-extrabold">{metric.value}</b>
            {metric.label}
          </p>
        )}
        {chips !== undefined && chips.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {chips.map(chip => (
              <li className="rounded-full border border-rule bg-paper px-3 py-1 text-xs" key={chip}>
                {chip}
              </li>
            ))}
          </ul>
        )}
        {href !== undefined && (
          <p className="mt-auto pt-1.5 text-sm font-bold text-accent">
            {read} {external ? '↗' : '→'}
          </p>
        )}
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
  const className = 'stack grid overflow-hidden bg-card no-underline md:min-h-72 md:grid-cols-5'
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
