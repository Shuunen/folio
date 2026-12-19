import type { Resume } from './content.ts'

/** a run of a note, the accent runs are the words the sentence puts forward */
export type NotePart = { accent: boolean; text: string }

/** an accent word between two asterisks */
const marker = /\*(?<accent>[^*]+)\*/gu

/**
 * Put the values of a note in its template, every `{name}` is replaced.
 * @param template - the sentence with its `{name}` holes and its `*accent*` words
 * @param values - the value of each hole
 * @returns the sentence, filled
 */
export function fillNote(template: string, values: Readonly<Record<string, number | string>>) {
  return template.replaceAll(/\{(?<name>\w+)\}/gu, (_hole, name: string) => {
    const value = values[name]
    if (value === undefined) throw new Error(`the note has no value for {${name}}`)
    return String(value)
  })
}

/**
 * Split a note into runs: the plain text and the accent words between two asterisks.
 * @param note - the sentence, with its `*accent*` words
 * @returns the runs in order, without the asterisks
 */
export function splitNote(note: string): NotePart[] {
  const parts: NotePart[] = []
  let end = 0
  for (const match of note.matchAll(marker)) {
    const [text, accent] = match
    if (match.index > end) parts.push({ accent: false, text: note.slice(end, match.index) })
    parts.push({ accent: true, text: accent })
    end = match.index + text.length
  }
  if (end < note.length) parts.push({ accent: false, text: note.slice(end) })
  return parts
}

/** the names a note puts forward under another name than the one of the resume */
const resumeNames: Readonly<Record<string, string>> = { ANTS: 'France Titres', Batvoice: 'Batvoice AI', 'Collectif Énergie': 'Collectif Energie', WeSave: 'Amundi WeSave' }

/**
 * Gather the website of every company and client of the resume, to link the names a note puts forward.
 * @param work - the jobs of the resume
 * @returns the website of each name, the names the notes write differently from the resume included
 */
export function noteLinks(work: Resume['work']) {
  const links: Record<string, string> = {}
  for (const entry of work ?? []) {
    if (entry.name !== undefined && entry.url !== undefined) links[entry.name] = entry.url
    if (entry.employer !== undefined) links[entry.employer.name] = entry.employer.url
    for (const client of entry.clients ?? []) links[client.name] = client.url
  }
  for (const [name, resumeName] of Object.entries(resumeNames)) {
    const url = links[resumeName]
    if (url !== undefined) links[name] = url
  }
  return links
}

/**
 * Bind the last two words of a name with a no-break space, so a line never ends on the first word of a name and starts with its last one (like "Système" then "U"), the other words stay free to wrap, a long name must still fit a narrow screen.
 * @param name - the name, as written in the sentence
 * @returns the name with its last two words bound
 */
export function glueName(name: string) {
  const cut = name.lastIndexOf(' ')
  return cut === -1 ? name : `${name.slice(0, cut)}\u00A0${name.slice(cut + 1)}`
}
