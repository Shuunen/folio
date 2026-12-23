import type { Edit, Size } from './types.ts'

/** the real static svg of a project, taken apart: its markup without the svg tag, its size and its font */
export type Page = { fontFamily: string; inner: string; size: Size }

/** what the edits leave: the markup of the page, and the elements cut out of it that the overlays reuse, by name */
export type Edited = { markup: string; parts: Record<string, string> }

const rootPattern = /<svg[^>]*>/
const closingTag = '</svg>'

/**
 * Read an attribute of a tag.
 * @param tag - the tag
 * @param name - the name of the attribute
 * @returns the value, an empty text when the tag has none
 */
function attribute(tag: string, name: string) {
  return new RegExp(` ${name}="([^"]*)"`).exec(tag)?.[1] ?? ''
}

/**
 * Take a static svg apart.
 * @param svg - the whole svg
 * @returns the markup inside the svg tag, the size and the font of the page
 */
export function readPage(svg: string): Page {
  const root = rootPattern.exec(svg)?.[0]
  if (root === undefined) throw new Error('svg: no svg tag in the source')
  const inner = svg.slice(root.length + svg.indexOf(root), svg.lastIndexOf(closingTag))
  return { fontFamily: attribute(root, 'font-family'), inner, size: { height: Number(attribute(root, 'height')), width: Number(attribute(root, 'width')) } }
}

/**
 * Find an element by a piece of its own markup.
 * @param markup - the markup to search
 * @param find - a piece of the element, a piece of one of its attributes or of its text
 * @returns where the element starts and ends in the markup
 */
function elementRange(markup: string, find: string) {
  const at = markup.indexOf(find)
  if (at === -1) throw new Error(`svg: no element matches ${find}`)
  const start = markup.lastIndexOf('<', at)
  const closing = markup.startsWith('<text', start) ? '</text>' : '>'
  return { end: markup.indexOf(closing, at) + closing.length, start }
}

/**
 * Apply one edit to the markup of the page.
 * @param edited - the markup and the parts cut so far
 * @param edit - the edit
 * @returns the markup and the parts after the edit
 */
function applyEdit(edited: Edited, edit: Edit): Edited {
  const { markup, parts } = edited
  if (edit.op === 'wrap') {
    const { start } = elementRange(markup, edit.from)
    const { end } = elementRange(markup, edit.to)
    return { markup: `${markup.slice(0, start)}<g transform="translate(${edit.dx} 0)">${markup.slice(start, end)}</g>${markup.slice(end)}`, parts }
  }
  const { end, start } = elementRange(markup, edit.find)
  const element = markup.slice(start, end)
  if (edit.op === 'cut') return { markup: markup.slice(0, start) + markup.slice(end), parts: edit.keep === undefined ? parts : { ...parts, [edit.keep]: (parts[edit.keep] ?? '') + element } }
  if (edit.op === 'mark') {
    const name = element.slice(0, element.search(/[\s/>]/))
    return { markup: `${markup.slice(0, start)}${name} ${edit.attrs}${element.slice(name.length)}${markup.slice(end)}`, parts }
  }
  return { markup: `${markup.slice(0, start)}<g transform="translate(${edit.dx} 0)">${element}</g>${markup.slice(end)}`, parts }
}

/**
 * Apply the edits to the markup of the page, in order.
 * @param markup - the markup of the page
 * @param edits - the edits
 * @returns the edited markup, and the parts the edits cut out to keep
 */
export function applyEdits(markup: string, edits: Edit[]) {
  let edited: Edited = { markup, parts: {} }
  for (const edit of edits) edited = applyEdit(edited, edit)
  return edited
}

/**
 * Fill the {{name}} holes of a piece of markup.
 * @param template - the markup
 * @param values - what goes in each hole
 * @returns the markup with the holes filled
 */
export function fillHoles(template: string, values: Record<string, string>) {
  return template.replaceAll(/\{\{\w+\}\}/g, hole => {
    const name = hole.replaceAll(/[{}]/g, '')
    const value = values[name]
    if (value === undefined) throw new Error(`svg: the overlay asks for {{${name}}} and nothing provides it`)
    return value
  })
}
