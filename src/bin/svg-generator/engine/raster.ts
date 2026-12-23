import type { Size } from './types.ts'

/** the picture types a screenshot can have, by extension */
const mimeTypes = new Map([
  ['.avif', 'image/avif'],
  ['.gif', 'image/gif'],
  ['.jpeg', 'image/jpeg'],
  ['.jpg', 'image/jpeg'],
  ['.png', 'image/png'],
  ['.webp', 'image/webp'],
])

/**
 * Wrap a screenshot in a static svg, so it can be animated like a page drawn in vector.
 * @param file - the path of the screenshot, its extension tells the type
 * @param base64 - the content of the screenshot, in base64
 * @param size - the size of the screenshot
 * @returns the svg, with the screenshot embedded
 */
export function rasterPage(file: string, base64: string, size: Size | undefined) {
  const mime = mimeTypes.get(file.slice(file.lastIndexOf('.')).toLowerCase())
  if (mime === undefined) throw new Error(`svg: ${file} is not a picture type the generator knows`)
  if (size === undefined) throw new Error(`svg: the description needs the size of ${file} in its page`)
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size.width}" height="${size.height}"><image href="data:${mime};base64,${base64}" width="${size.width}" height="${size.height}"/></svg>`
}
