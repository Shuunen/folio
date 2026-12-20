import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

const root = path.join(import.meta.dirname, '..')
const appsFolder = path.join(root, 'apps')
/** the folders that hold components: the shared ones, and the one of each tool in src/apps */
const folders = [
  path.join(root, 'components'),
  ...readdirSync(appsFolder, { withFileTypes: true })
    .filter(entry => entry.isDirectory())
    .map(entry => path.join(appsFolder, entry.name)),
]
const components = folders.flatMap(folder =>
  readdirSync(folder)
    .filter(file => file.endsWith('.tsx'))
    .map(file => ({ file, folder })),
)

/**
 * Turn the name of a component file into the name of its component.
 * @param file - the file, like work-card.tsx
 * @returns the name, like WorkCard
 */
const componentName = (file: string) =>
  file
    .replace('.tsx', '')
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join('')

describe('the components of the site', () => {
  it('has components to check', () => {
    expect(components.length).toBeGreaterThan(20)
  })

  it.each(components)('$file names itself in the data-component attribute of its root', ({ file, folder }) => {
    const source = readFileSync(path.join(folder, file), 'utf8')
    const name = componentName(file)
    expect(source).toMatch(new RegExp(`(?:data-component|component)(?:="|\\s*=\\s*')${name}["']`, 'u'))
  })
})
