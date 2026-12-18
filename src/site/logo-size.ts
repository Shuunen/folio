const viewBoxPattern = /viewBox\s*=\s*"\s*[-\d.]+[\s,]+[-\d.]+[\s,]+(?<width>[\d.]+)[\s,]+(?<height>[\d.]+)\s*"/u
const minimumSize = 1
/** the surface every logo of the strip aims at in px², so a wide wordmark and a square emblem weigh the same */
const targetArea = 2970
const minimumHeight = 20
const maximumHeight = 40
const logos = import.meta.glob<string>('/public/cv/icons/*.svg', { eager: true, import: 'default', query: '?raw' })

/**
 * Read the natural size of an svg from its viewBox, so the page can reserve the room of the image before it loads.
 * @param svg - the markup of the svg file
 * @returns the width and the height of the viewBox, rounded to whole pixels
 */
export function parseViewBoxSize(svg: string) {
  const groups = viewBoxPattern.exec(svg)?.groups
  if (groups === undefined) throw new Error('the svg has no viewBox, its size cannot be read')
  return {
    height: Math.max(minimumSize, Math.round(Number(groups.height))),
    width: Math.max(minimumSize, Math.round(Number(groups.width))),
  }
}

/**
 * Read the size of a company logo of the site.
 * @param url - the public url of the logo, like `/cv/icons/logo-enedis.svg`
 * @returns the width and the height to put on the img tag
 */
export function logoSize(url: string) {
  const svg = logos[`/public${url}`]
  if (svg === undefined) throw new Error(`the logo ${url} is not in public/cv/icons`)
  return parseViewBoxSize(svg)
}

/**
 * Name a logo by its file, without the folder, the `logo-` prefix and the extension, `/cv/icons/logo-eu-lisa.svg` becomes `eu-lisa`.
 * @param src - the public url of the logo
 * @returns the short keyword of the logo
 */
export function logoKey(src: string) {
  return src
    .replace(/^.*\//u, '')
    .replace(/^logo-/u, '')
    .replace(/\.svg$/u, '')
}

/**
 * Give the logos the height asked for them, the ones without a height keep the even one of the strip.
 * @param items - the logos with their name and url
 * @param heights - the wanted height in pixels, by keyword of the logo, like `niji`, the width follows the ratio
 * @returns the logos, with a height when one was asked
 */
export function applyLogoHeights<Item extends { src: string }>(items: Item[], heights: Record<string, number>) {
  return items.map(logo => ({ ...logo, height: heights[logoKey(logo.src)] }))
}

/**
 * Mark the logos drawn as a box with their name cut out of it, so the strip can turn them inside out.
 * @param items - the logos
 * @param keywords - the keywords of the logos to turn inside out, like `niji`
 * @returns the logos, each one with a knockout flag
 */
export function markKnockoutLogos<Item extends { src: string }>(items: Item[], keywords: readonly string[]) {
  return items.map(logo => ({ ...logo, knockout: keywords.includes(logoKey(logo.src)) }))
}

/**
 * Pick the height of a logo so its surface matches the others, a wide logo gets lower and a compact one higher.
 * @param size - the width and the height of the logo
 * @param size.height - the height of the logo
 * @param size.width - the width of the logo
 * @returns the height in pixels, kept between a minimum and a maximum
 */
export function evenLogoHeight({ height, width }: { height: number; width: number }) {
  const wanted = Math.sqrt((targetArea * height) / width)
  return Math.round(Math.min(maximumHeight, Math.max(minimumHeight, wanted)))
}

/**
 * Tell the height a logo must be displayed at: the one asked for it, or else the even height that matches its ratio.
 * @param logo - the logo, with the height asked for it if any
 * @param logo.height - the height asked for the logo, in pixels
 * @param logo.src - the public url of the logo
 * @returns the height in pixels, the width follows the ratio
 */
export function wantedLogoHeight({ height, src }: { height?: number; src: string }) {
  return height ?? evenLogoHeight(logoSize(src))
}
