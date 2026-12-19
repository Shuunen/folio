type MoreCardProps = { count: number; href: string; link: string; range: string }

/**
 * Show a last pile under a list of cards that stands for the rest of it, with a link to everything.
 * @param props - how many items are left, where the full list is, the label of the link and the sentence that tells what the rest holds
 * @param props.count - how many items are left
 * @param props.href - where the full list is
 * @param props.link - the label of the link
 * @param props.range - the sentence that tells what the rest holds
 * @returns the pile
 */
export function MoreCard({ count, href, link, range }: MoreCardProps) {
  return (
    <a className="group mt-12 mr-3.5 mb-3.5 block text-inherit no-underline" data-component="MoreCard" href={href}>
      <div className="stack flex items-center gap-6 bg-paper p-6">
        <strong className="heading text-5xl leading-none font-black text-accent">+{count}</strong>
        <span className="flex-1 text-lg">
          {range} <i className="font-bold whitespace-nowrap not-italic">{link} →</i>
        </span>
      </div>
    </a>
  )
}
