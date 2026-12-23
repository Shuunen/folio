import { Pause, Play } from 'lucide-react'
import type { CSSProperties } from 'react'
import type { Language } from '../site/language.ts'
import { isSvg, playerLabels } from '../site/shot-player.ts'

type DetailShotProps = { alt: string; className: string; lang: Language; source: string; style?: CSSProperties }

/**
 * Show the big picture of a job or of a side project in 4:3, and when it is a svg give it the bar of a video player (play, pause, tracking) that shows on hover, the script `shot-player` plugs it once it knows the svg moves.
 * @param props - the picture
 * @param props.alt - what the picture shows
 * @param props.className - the classes of the picture
 * @param props.lang - the language of the page
 * @param props.source - the address of the picture
 * @param props.style - the style of the picture, its background and its position
 * @returns the picture
 */
export function DetailShot({ alt, className, lang, source, style }: DetailShotProps) {
  const text = playerLabels[lang]
  if (!isSvg(source)) return <img alt={alt} className={`${className} aspect-4/3 object-cover`} height={960} src={source} style={style} width={1280} />
  return (
    <div data-component="DetailShot" data-shot-player className={`${className} group relative cursor-pointer overflow-hidden`} style={style}>
      <object aria-label={alt} className="pointer-events-none block aspect-4/3 w-full" data={source} type="image/svg+xml">
        <img alt={alt} className="block aspect-4/3 w-full object-cover" height={960} src={source} width={1280} />
      </object>
      <div hidden data-shot-bar className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-ink/80 px-4 py-3 text-paper opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100 pointer-coarse:opacity-100">
        <button aria-label={text.pause} data-label-pause={text.pause} data-label-play={text.play} data-shot-toggle className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-paper text-ink" type="button">
          <Play aria-hidden="true" className="size-4 fill-current" data-shot-play />
          <Pause aria-hidden="true" className="hidden size-4 fill-current" data-shot-pause />
        </button>
        <input aria-label={text.seek} className="h-2 min-w-0 flex-1 cursor-pointer accent-coral" data-shot-seek max="1000" min="0" step="1" type="range" defaultValue="0" />
        <span className="shrink-0 font-mono text-xs" data-shot-clock>
          0:00
        </span>
      </div>
    </div>
  )
}
