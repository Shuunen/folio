import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

const folder = path.join(import.meta.dirname, '../components')
const components = readdirSync(folder).filter(file => file.endsWith('.tsx'))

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

  it.each(components)('%s names itself in the data-component attribute of its root', file => {
    const source = readFileSync(path.join(folder, file), 'utf8')
    const name = componentName(file)
    expect(source).toMatch(new RegExp(`(?:data-component|component)(?:="|\\s*=\\s*')${name}["']`, 'u'))
  })
})
