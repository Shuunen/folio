import { readdirSync, existsSync } from 'node:fs'
import path from 'node:path'
import { appNames } from '../site/app-names.ts'
import { apps } from '../site/apps.ts'
import { languages } from '../site/language.ts'
import { show } from './site-render.ts'

const folder = path.join(import.meta.dirname, '../apps')
const folders = readdirSync(folder, { withFileTypes: true })
  .filter(entry => entry.isDirectory())
  .map(entry => entry.name)

describe('the tools of the site', () => {
  it('finds the tool of every folder of src/apps by itself, named after its folder', () => {
    expect(appNames.toSorted()).toStrictEqual(folders.toSorted())
    expect(appNames).toContain('regex-converter')
  })

  it('lists the names of the tools in the same order as the loaded tools', () => {
    expect(Object.keys(apps)).toStrictEqual(appNames)
  })

  it.each(folders)('%s has the script that its page loads', name => {
    expect(existsSync(path.join(folder, name, 'script.ts'))).toBe(true)
  })

  it.each(appNames.flatMap(name => languages.map(lang => [name, lang] as const)))('gives %s a title and a page in %s', (name, lang) => {
    const { page, title } = apps[name]
    expect(title[lang].length).toBeGreaterThan(0)
    expect(show(page, { lang })).toContain('data-component=')
  })
})
