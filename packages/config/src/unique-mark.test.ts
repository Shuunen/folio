import { mkdtemp, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { uniqueMark } from './unique-mark.ts'

type Bundle = Record<string, Record<string, string>>

async function buildBundle(bundle: Bundle, placeholder?: string) {
  const root = await mkdtemp(path.join(tmpdir(), 'folio-unique-mark-'))
  await writeFile(path.join(root, 'package.json'), JSON.stringify({ version: '1.2.3' }), 'utf8')
  const plugin = uniqueMark(placeholder === undefined ? {} : { placeholder })
  // @ts-expect-error minimal config mock
  plugin.configResolved({ root })
  // @ts-expect-error minimal bundle mock
  plugin.generateBundle({}, bundle)
  return bundle
}

describe('uniqueMark plugin', () => {
  it('declares a build only post enforced plugin', () => {
    const plugin = uniqueMark()
    expect([plugin.name, plugin.apply, plugin.enforce]).toStrictEqual(['vite-plugin-unique-mark', 'build', 'post'])
  })

  it('writes the version in the unique-mark meta tag of the html', async () => {
    const bundle = await buildBundle({ 'index.html': { source: '<meta content="" name="unique-mark" />' } })
    expect(bundle['index.html']?.source).toMatch(/content="1\.2\.3 - .+ - \d{2}\/\d{2}\/\d{4} \d{2}:\d{2}" name="unique-mark"/u)
  })

  it('writes the mark in the meta tag when content comes before name', async () => {
    const bundle = await buildBundle({ 'index.html': { source: '<meta content="" name="unique-mark">' } })
    expect(bundle['index.html']?.source).toContain('content="1.2.3 - ')
  })

  it('writes the mark in the meta tag when name comes before content', async () => {
    const bundle = await buildBundle({ 'index.html': { source: '<meta name="unique-mark" content="">' } })
    expect(bundle['index.html']?.source).toContain('name="unique-mark" content="1.2.3 - ')
  })

  it('replaces the double underscore and moustache placeholders', async () => {
    const bundle = await buildBundle({ 'index.html': { source: '<p>__unique-mark__ and {{ unique-mark }}</p>' } })
    expect(bundle['index.html']?.source).not.toContain('unique-mark')
  })

  it('replaces the content of an element carrying the placeholder id', async () => {
    const bundle = await buildBundle({ 'index.html': { source: '<footer id="unique-mark">old</footer>' } })
    expect(bundle['index.html']?.source).toMatch(/<footer id="unique-mark">1\.2\.3 - .+<\/footer>/u)
  })

  it('injects the mark in a jsx call of a js chunk and prepends a comment', async () => {
    const bundle = await buildBundle({ 'app.js': { code: 'a.jsx("p",{id:"unique-mark"})' } })
    expect(bundle['app.js']?.code).toMatch(/^\/\* unique-mark : 1\.2\.3 - .+ \*\/\n.+children:"1\.2\.3 - /u)
  })

  it('prepends a comment to css assets', async () => {
    const bundle = await buildBundle({ 'app.css': { source: 'body{}' } })
    expect(bundle['app.css']?.source).toMatch(/^\/\* unique-mark : /u)
  })

  it('ignores assets that are neither html, js nor css', async () => {
    const bundle = await buildBundle({ 'logo.svg': { source: '<svg />' } })
    expect(bundle['logo.svg']?.source).toBe('<svg />')
  })

  it('warns when a placeholder is left in an asset', async () => {
    const warn = vi.spyOn(console, 'warn').mockReturnValue(undefined)
    await buildBundle({ 'app.js': { code: 'const a = "unique-mark"' } })
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('have not been replaced in app.js'))
    warn.mockRestore()
  })

  it('supports a custom placeholder', async () => {
    const bundle = await buildBundle({ 'index.html': { source: '<p>__build-id__</p>' } }, 'build-id')
    expect(bundle['index.html']?.source).toMatch(/^<p>1\.2\.3 - /u)
  })
})
