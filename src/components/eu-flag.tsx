import { starCount } from '../site/flag.ts'

/**
 * Draw the flag of the European Union on its pole, the script of the page makes the cloth ripple.
 * @param props - the accessible label
 * @param props.label - the accessible label
 * @returns the flag
 */
export function EuFlag({ label }: { label: string }) {
  return (
    <svg data-component="EuFlag" aria-label={label} className="relative top-2 md:top-0 inline-block h-12 w-auto flag-fit xs:h-11 md:h-18 align-baseline" data-flag role="img" viewBox="-8 -8 44 41">
      <g className="animate-sprout motion-reduce:animate-none">
        <g transform="rotate(-9 2.3 32)">
          <path d="M3 2.5h24v16H3z" data-cloth fill="#039" />
          <g data-stars fill="#fc0">
            {Array.from({ length: starCount }, (_star, index) => (
              <circle key={index} r="0.85" />
            ))}
          </g>
          <rect fill="currentColor" height="31" rx="0.8" width="1.6" x="1.5" y="0.5" />
          <circle cx="2.3" cy="1" fill="currentColor" r="1.4" />
        </g>
      </g>
    </svg>
  )
}
