import { mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach } from 'vitest'
import {
  buildCard,
  buildIndex,
  escapeHtml,
  findBrowser,
  isLocalImage,
  isSameHtml,
  keptPdf,
  langOrder,
  localAssets,
  parseArgs,
  pdfToText,
  publishResume,
  readResume,
  renderWith,
  selectThemes,
  toPublishedHtml,
  type Theme,
} from '../bin/json-resume-render.cli.ts'

describe(parseArgs, () => {
  it.each([
    ['is off by default', [], false],
    ['is set by -f', ['-f'], true],
    ['is set by --force', ['--force'], true],
  ])('tells the forced publish %s', (_name, args, expected) => {
    expect(parseArgs(args).force).toBe(expected)
  })

  it('reads the logos folder from -i and --icons, public/cv/icons by default', () => {
    expect.hasAssertions()
    expect(parseArgs([]).icons).toBe('public/cv/icons')
    expect(parseArgs(['-i', 'logos']).icons).toBe('logos')
    expect(parseArgs(['--icons', 'other']).icons).toBe('other')
    expect(parseArgs(['--icons', 'other']).files).not.toContain('other')
  })

  it('falls back to the default output folder and the default input glob', () => {
    expect.hasAssertions()
    const { files, out, wantsHelp } = parseArgs([])
    expect(out).toBe('dist/resumes')
    expect(wantsHelp).toBe(false)
    expect(files).toStrictEqual(expect.arrayContaining([expect.stringContaining('(JsonResume)')]))
  })

  it('reads the output folder from -o and --out', () => {
    expect.hasAssertions()
    expect(parseArgs(['-o', 'dist/cv']).out).toBe('dist/cv')
    expect(parseArgs(['--out', 'build']).out).toBe('build')
  })

  it('does not treat the value of --out as an input file', () => {
    expect.hasAssertions()
    expect(parseArgs(['--out', 'build']).files).not.toContain('build')
  })

  it('keeps the default output folder when --out has no value', () => {
    expect.hasAssertions()
    expect(parseArgs(['--out']).out).toBe('dist/resumes')
  })

  it('reads the folder to publish into from -p and --publish, nothing by default', () => {
    expect.hasAssertions()
    expect(parseArgs([]).publish).toBeUndefined()
    expect(parseArgs(['-p', 'public']).publish).toBe('public')
    expect(parseArgs(['--publish', 'site']).publish).toBe('site')
    expect(parseArgs(['--publish', 'site']).files).not.toContain('site')
  })

  it.each([['-h'], ['--help']])('sets wantsHelp for %s', flag => {
    expect.hasAssertions()
    expect(parseArgs([flag]).wantsHelp).toBe(true)
  })

  it('keeps an existing file even when it contains no glob character', async () => {
    expect.hasAssertions()
    const directory = await mkdtemp(path.join(tmpdir(), 'folio-render-'))
    const file = path.join(directory, 'my resume.json')
    await writeFile(file, '{}', 'utf8')
    expect(parseArgs([file]).files).toStrictEqual([file])
  })

  it('deduplicates and sorts the inputs', async () => {
    expect.hasAssertions()
    const directory = await mkdtemp(path.join(tmpdir(), 'folio-render-'))
    await writeFile(path.join(directory, 'b.json'), '{}', 'utf8')
    await writeFile(path.join(directory, 'a.json'), '{}', 'utf8')
    const files: string[] = parseArgs([path.join(directory, '*.json'), path.join(directory, 'a.json')]).files
    const names = files.map(file => path.basename(file))
    expect(names).toStrictEqual(['a.json', 'b.json'])
  })

  it('drops a non existing path that matches nothing', () => {
    expect.hasAssertions()
    const missing = path.join(tmpdir(), 'folio-nope-xyz.json')
    expect(parseArgs([missing]).files).toStrictEqual([])
  })

  it('collects the theme names from -t and --theme', () => {
    expect.hasAssertions()
    expect(parseArgs(['-t', 'blue-buzz']).themeNames).toStrictEqual(['blue-buzz'])
    expect(parseArgs(['--theme', 'blue-buzz', '--theme', 'berlin-grid']).themeNames).toStrictEqual(['blue-buzz', 'berlin-grid'])
  })

  it('splits a comma separated theme list and ignores the empty parts', () => {
    expect.hasAssertions()
    expect(parseArgs(['--theme', 'blue-buzz,,berlin-grid']).themeNames).toStrictEqual(['blue-buzz', 'berlin-grid'])
  })

  it('does not treat the value of --theme as an input file', () => {
    expect.hasAssertions()
    expect(parseArgs(['--theme', 'blue-buzz']).files).not.toContain('blue-buzz')
  })

  it('asks for no theme in particular when --theme has no value', () => {
    expect.hasAssertions()
    expect(parseArgs(['--theme']).themeNames).toStrictEqual([])
  })
})

describe(selectThemes, () => {
  const themeList: Theme[] = [
    { entry: 'a', name: 'blue-buzz' },
    { entry: 'b', name: 'berlin-grid' },
  ]

  it('keeps every theme when no name is given', () => {
    expect.hasAssertions()
    expect(selectThemes(themeList, [])).toStrictEqual(themeList)
  })

  it('keeps only the named themes', () => {
    expect.hasAssertions()
    expect(selectThemes(themeList, ['berlin-grid']).map(theme => theme.name)).toStrictEqual(['berlin-grid'])
  })

  it('returns nothing when no theme matches the given names', () => {
    expect.hasAssertions()
    expect(selectThemes(themeList, ['nope'])).toStrictEqual([])
  })
})

describe(isLocalImage, () => {
  it.each([['photo.jpg'], ['./photo.jpg'], ['sub/photo.png'], ['Romain Racamier-Lafon.jpg']])('treats %s as a local file to copy', image => {
    expect.hasAssertions()
    expect(isLocalImage(image)).toBe(true)
  })

  it.each([['https://example.com/a.jpg'], ['http://example.com/a.jpg'], ['//example.com/a.jpg'], ['data:image/png;base64,AAA']])('treats %s as remote or inlined', image => {
    expect.hasAssertions()
    expect(isLocalImage(image)).toBe(false)
  })

  it('treats an empty image as nothing to copy', () => {
    expect.hasAssertions()
    expect(isLocalImage('')).toBe(false)
  })
})

describe(localAssets, () => {
  const inputPath = path.join(path.sep, 'home', 'ada', 'data', 'cv.json')

  it('collects the profile photo and the work & volunteer logos', () => {
    expect.hasAssertions()
    const content = { basics: { image: 'me.jpg' }, volunteer: [{ image: 'icons/ngo.svg' }], work: [{ image: 'icons/acme.png' }] }
    expect(localAssets(content, inputPath).map(asset => asset.target)).toStrictEqual(['me.jpg', 'icons/acme.png'.replaceAll('/', path.sep), 'icons/ngo.svg'.replaceAll('/', path.sep)])
  })

  it('resolves the profile photo next to the resume file', () => {
    expect.hasAssertions()
    expect(localAssets({ basics: { image: 'me.jpg' } }, inputPath)[0]?.source).toBe(path.resolve(path.sep, 'home', 'ada', 'data', 'me.jpg'))
  })

  it('reads an icons/ logo from the shared logos folder, not from next to the resume', () => {
    expect.hasAssertions()
    const content = { work: [{ image: 'icons/acme.png' }] }
    expect(localAssets(content, inputPath, path.resolve(path.sep, 'shared', 'logos'))[0]?.source).toBe(path.resolve(path.sep, 'shared', 'logos', 'acme.png'))
  })

  it('keeps a logo shared by two entries only once', () => {
    expect.hasAssertions()
    const content = { work: [{ image: 'icons/acme.png' }, { image: 'icons/acme.png' }] }
    expect(localAssets(content, inputPath)).toHaveLength(1)
  })

  it('skips remote logos and entries without an image', () => {
    expect.hasAssertions()
    const content = { work: [{ image: 'https://example.com/acme.png' }, {}] }
    expect(localAssets(content, inputPath)).toStrictEqual([])
  })
})

describe(langOrder, () => {
  it('sorts en before fr and both before anything else', () => {
    expect.hasAssertions()
    expect(langOrder('en')).toBeLessThan(langOrder('fr'))
    expect(langOrder('fr')).toBeLessThan(langOrder('de'))
  })

  it('gives every unknown language the same last rank', () => {
    expect.hasAssertions()
    expect(langOrder('de')).toBe(langOrder('xx'))
  })
})

describe(escapeHtml, () => {
  it('escapes the four characters that would break the index markup', () => {
    expect.hasAssertions()
    expect(escapeHtml('<a href="x">Tom & Jerry</a>')).toBe('&lt;a href=&quot;x&quot;&gt;Tom &amp; Jerry&lt;/a&gt;')
  })

  it('escapes the ampersand first so entities are not double broken', () => {
    expect.hasAssertions()
    expect(escapeHtml('&lt;')).toBe('&amp;lt;')
  })

  it('leaves plain text untouched', () => {
    expect.hasAssertions()
    expect(escapeHtml('Romain Racamier-Lafon')).toBe('Romain Racamier-Lafon')
  })
})

/**
 * Write a resume file in a fresh temporary folder
 * @param name - the file name
 * @param content - the resume content
 * @returns the written file path
 */
async function writeResume(name: string, content: unknown) {
  const directory = await mkdtemp(path.join(tmpdir(), 'folio-render-'))
  const file = path.join(directory, name)
  await writeFile(file, JSON.stringify(content), 'utf8')
  return file
}

describe(readResume, () => {
  it('reads the language from the meta language field', async () => {
    expect.hasAssertions()
    const file = await writeResume('cv (JsonResume).json', { basics: { name: 'Ada' }, meta: { language: 'fr' } })
    const resume = await readResume(file)
    expect(resume.lang).toBe('fr')
  })

  it('prefers the meta language field over the canonical url', async () => {
    expect.hasAssertions()
    const file = await writeResume('cv (JsonResume).json', { basics: { name: 'Ada' }, meta: { canonical: 'https://example.com/en.json', language: 'fr' } })
    const resume = await readResume(file)
    expect(resume.lang).toBe('fr')
  })

  it('falls back to the meta canonical url when no language field is given', async () => {
    expect.hasAssertions()
    const file = await writeResume('cv (JsonResume).json', { basics: { name: 'Ada' }, meta: { canonical: 'https://example.com/fr.json' } })
    const resume = await readResume(file)
    expect(resume.lang).toBe('fr')
  })

  it('falls back to xx when no canonical url is given', async () => {
    expect.hasAssertions()
    const file = await writeResume('cv (JsonResume).json', { basics: { name: 'Ada' } })
    const resume = await readResume(file)
    expect(resume.lang).toBe('xx')
  })

  it('strips the (JsonResume) marker and the extension from the slug', async () => {
    expect.hasAssertions()
    const file = await writeResume('Romain Racamier-Lafon - CV (JsonResume).json', { basics: { name: 'Ada' } })
    const resume = await readResume(file)
    expect(resume.slug).toBe('Romain Racamier-Lafon - CV')
  })

  it('resolves a local photo next to the resume file', async () => {
    expect.hasAssertions()
    const file = await writeResume('cv (JsonResume).json', { basics: { image: 'me.jpg', name: 'Ada' } })
    const resume = await readResume(file)
    expect(resume.assets).toStrictEqual([{ source: path.join(path.resolve(file, '..'), 'me.jpg'), target: 'me.jpg' }])
  })

  it('does not try to copy a remote photo', async () => {
    expect.hasAssertions()
    const file = await writeResume('cv (JsonResume).json', { basics: { image: 'https://example.com/me.jpg', name: 'Ada' } })
    const resume = await readResume(file)
    expect(resume.assets).toStrictEqual([])
  })

  it('returns no asset when basics has no image', async () => {
    expect.hasAssertions()
    const file = await writeResume('cv (JsonResume).json', { basics: { name: 'Ada' } })
    const resume = await readResume(file)
    expect(resume.assets).toStrictEqual([])
  })
})

describe(buildCard, () => {
  it('renders the preview image and every file link', () => {
    expect.hasAssertions()
    const html = buildCard({
      files: [
        { href: 'cv - blue-buzz.html', label: 'en.html' },
        { href: 'cv - blue-buzz.pdf', label: 'en.pdf' },
      ],
      name: 'blue-buzz',
      preview: 'blue-buzz.png',
    })
    expect(html).toContain('src="blue-buzz.png"')
    expect(html).toContain('>en.html</a>')
    expect(html).toContain('>en.pdf</a>')
    expect(html).toContain('<h2>blue-buzz</h2>')
  })

  it('shows a placeholder when every render failed and there is no preview', () => {
    expect.hasAssertions()
    const html = buildCard({ files: [], name: 'broken-theme' })
    expect(html).toContain('no preview')
    expect(html).not.toContain('<img')
  })

  it('encodes the spaces in a file name so the link resolves', () => {
    expect.hasAssertions()
    const html = buildCard({ files: [{ href: 'my cv.html', label: 'en.html' }], name: 'berlin-grid', preview: 'berlin-grid.png' })
    expect(html).toContain('my%20cv.html')
  })

  it('escapes a theme name that would otherwise inject markup', () => {
    expect.hasAssertions()
    const html = buildCard({ files: [], name: '<script>alert(1)</script>' })
    expect(html).not.toContain('<script>')
    expect(html).toContain('&lt;script&gt;')
  })
})

describe(buildIndex, () => {
  it('produces a full html document with one article per card', () => {
    expect.hasAssertions()
    const html = buildIndex([
      { files: [{ href: 'a.html', label: 'en.html' }], name: 'blue-buzz', preview: 'blue-buzz.png' },
      { files: [{ href: 'b.html', label: 'fr.html' }], name: 'berlin-grid', preview: 'berlin-grid.png' },
    ])
    expect(html.startsWith('<!doctype html>')).toBe(true)
    expect(html).toContain('<title>Resumes</title>')
    expect(html.match(/<article class="card">/gu)).toHaveLength(2)
    expect(html).toContain('2 themes, click a preview to open it')
  })

  it('still produces a valid page when no theme rendered', () => {
    expect.hasAssertions()
    const html = buildIndex([])
    expect(html).toContain('0 themes')
    expect(html).not.toContain('<article')
  })
})

describe(findBrowser, () => {
  const original = process.env.PUPPETEER_EXECUTABLE_PATH

  beforeEach(() => {
    delete process.env.PUPPETEER_EXECUTABLE_PATH
  })

  afterEach(() => {
    if (original === undefined) delete process.env.PUPPETEER_EXECUTABLE_PATH
    else process.env.PUPPETEER_EXECUTABLE_PATH = original
  })

  it('prefers the browser given through the environment', () => {
    expect.hasAssertions()
    process.env.PUPPETEER_EXECUTABLE_PATH = '/custom/chrome'
    expect(findBrowser()).toBe('/custom/chrome')
  })

  it('ignores an empty environment value and falls back to a system browser', () => {
    expect.hasAssertions()
    process.env.PUPPETEER_EXECUTABLE_PATH = ''
    const found = findBrowser()
    expect(found).not.toBe('')
    if (found !== undefined) expect(found).toMatch(/chrom/iu)
  })

  it('returns a system browser path or undefined, never an arbitrary string', () => {
    expect.hasAssertions()
    const found = findBrowser()
    expect(found === undefined || /chrom/iu.test(found)).toBe(true)
  })
})

describe(renderWith, () => {
  it('renders through a theme that exports render as a named export', async () => {
    expect.hasAssertions()
    const html = await renderWith({ entry: 'jsonresume-theme-blue-buzz', name: 'blue-buzz' }, { basics: { name: 'Ada' }, work: [{ name: 'x', position: 'y' }] })
    expect(html).toContain('Ada')
    expect(html.startsWith('<!doctype html>')).toBe(true)
  })

  it('names the offending theme when it exports no render function', async () => {
    expect.hasAssertions()
    await expect(renderWith({ entry: 'node:path', name: 'not-a-theme' }, {})).rejects.toThrow('theme "not-a-theme" does not export a render function')
  })

  it('propagates the import failure when the theme package is missing', async () => {
    expect.hasAssertions()
    await expect(renderWith({ entry: 'jsonresume-theme-does-not-exist', name: 'ghost' }, {})).rejects.toThrow(/jsonresume-theme-does-not-exist/u)
  })
})

describe(toPublishedHtml, () => {
  it('points the company logos at the absolute path the site serves them from', () => {
    expect.hasAssertions()
    expect(toPublishedHtml('<img src="icons/logo-a.svg"><img src="icons/logo-b.svg">')).toBe('<img src="/cv/icons/logo-a.svg"><img src="/cv/icons/logo-b.svg">')
  })

  it('leaves remote images alone', () => {
    expect.hasAssertions()
    expect(toPublishedHtml('<img src="https://example.com/me.jpg">')).toBe('<img src="https://example.com/me.jpg">')
  })
})

/** the smallest pdf poppler accepts, one page saying Hello */
const helloPdf = [
  '%PDF-1.1',
  '1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj',
  '2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj',
  '3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 200 200]/Contents 4 0 R/Resources<</Font<</F1 5 0 R>>>>>>endobj',
  '4 0 obj<</Length 36>>stream',
  'BT /F1 18 Tf 20 100 Td (Hello) Tj ET',
  'endstream endobj',
  '5 0 obj<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>endobj',
  'trailer<</Root 1 0 R>>',
  '%%EOF',
].join('\n')

describe(pdfToText, () => {
  it('writes the text of the pdf', async () => {
    expect.hasAssertions()
    const directory = await mkdtemp(path.join(tmpdir(), 'folio-text-'))
    const pdf = path.join(directory, 'in.pdf')
    await writeFile(pdf, helloPdf, 'utf8')
    await expect(pdfToText(pdf, path.join(directory, 'out.txt'))).resolves.toBe(true)
    await expect(readFile(path.join(directory, 'out.txt'), 'utf8')).resolves.toContain('Hello')
  })

  it('tells when pdftotext is missing', async () => {
    expect.hasAssertions()
    await expect(pdfToText('in.pdf', 'out.txt', 'no-such-pdftotext')).resolves.toBe(false)
  })
})

describe(publishResume, () => {
  it('writes the text of the pdf next to it', async () => {
    expect.hasAssertions()
    const directory = await mkdtemp(path.join(tmpdir(), 'folio-publish-'))
    const pdf = path.join(directory, 'rendered.pdf')
    await writeFile(pdf, helloPdf, 'utf8')
    await publishResume({ html: '', lang: 'fr', pdf, publish: directory, slug: 'Ada - CV (2026)', theme: 'blue-buzz' })
    await expect(readFile(path.join(directory, 'fr/cv/Ada - CV (2026).txt'), 'utf8')).resolves.toContain('Hello')
  })

  it('still publishes the pdf when pdftotext is missing', async () => {
    expect.hasAssertions()
    const directory = await mkdtemp(path.join(tmpdir(), 'folio-publish-'))
    const pdf = path.join(directory, 'rendered.pdf')
    await writeFile(pdf, 'raw bytes', 'utf8')
    await expect(publishResume({ extractor: 'no-such-pdftotext', html: '', lang: 'en', pdf, publish: directory, slug: 'Ada - CV (2026)', theme: 'blue-buzz' })).resolves.toBe(true)
    await expect(readFile(path.join(directory, 'en/cv/Ada - CV (2026).pdf'), 'utf8')).resolves.toBe('raw bytes')
  })

  it('writes the html and copies the pdf where the site links to them', async () => {
    expect.hasAssertions()
    const directory = await mkdtemp(path.join(tmpdir(), 'folio-publish-'))
    const pdf = path.join(directory, 'rendered.pdf')
    await writeFile(pdf, 'pdf bytes', 'utf8')
    const publish = path.join(directory, 'public')
    await expect(publishResume({ html: '<img src="icons/a.svg">', lang: 'fr', pdf, publish, slug: 'Ada - CV (2026)', theme: 'blue-buzz' })).resolves.toBe(true)
    await expect(readFile(path.join(publish, 'fr/cv/index.html'), 'utf8')).resolves.toBe('<img src="/cv/icons/a.svg">')
    await expect(readFile(path.join(publish, 'fr/cv/Ada - CV (2026).pdf'), 'utf8')).resolves.toBe('pdf bytes')
  })

  it.each([
    ['another theme', 'fr', 'berlin-grid'],
    ['a language the site does not have', 'xx', 'blue-buzz'],
  ])('publishes nothing for %s', async (_name, lang, theme) => {
    expect.hasAssertions()
    const directory = await mkdtemp(path.join(tmpdir(), 'folio-publish-'))
    await expect(publishResume({ html: '', lang, pdf: path.join(directory, 'missing.pdf'), publish: directory, slug: 'Ada - CV (2026)', theme })).resolves.toBe(false)
  })
})

describe(isSameHtml, () => {
  it.each([
    ['the same page', ['<p>a</p>', '<p>a</p>'], true],
    ['spaces and self-closing slashes added by the formatter', ['<meta charset="utf-8"><p>a  b</p>', '<meta charset="utf-8" />\n<p>a b</p>'], true],
    ['another text', ['<p>a</p>', '<p>b</p>'], false],
    ['a space added inside a text', ['<p>webapplications</p>', '<p>web applications</p>'], false],
    ['a non-breaking space put in place of a space', ['<p>Lead :</p>', '<p>Lead\u00A0:</p>'], false],
  ])('tells %s', (_name, [one = '', other = ''], expected) => {
    expect(isSameHtml(one, other)).toBe(expected)
  })
})

describe(keptPdf, () => {
  const slug = 'Ada - CV (2026)'
  const publishedIn = async (html: string | undefined, withPdf = true) => {
    const publish = await mkdtemp(path.join(tmpdir(), 'folio-kept-'))
    await mkdir(path.join(publish, 'fr/cv'), { recursive: true })
    if (html !== undefined) await writeFile(path.join(publish, 'fr/cv/index.html'), html, 'utf8')
    if (withPdf) await writeFile(path.join(publish, `fr/cv/${slug}.pdf`), 'pdf', 'utf8')
    return publish
  }

  it('keeps the published pdf when the html to publish is the published one', async () => {
    expect.hasAssertions()
    const publish = await publishedIn('<img src="/cv/icons/a.svg" />')
    await expect(keptPdf({ html: '<img src="icons/a.svg">', lang: 'fr', publish, slug, theme: 'blue-buzz' })).resolves.toBe(path.join(publish, `fr/cv/${slug}.pdf`))
  })

  it.each([
    ['the html changed', { html: '<p>old</p>', withPdf: true }],
    ['nothing is published yet', { html: undefined, withPdf: true }],
    ['the pdf is missing', { html: '<p>new</p>', withPdf: false }],
  ])('prints again when %s', async (_name, published) => {
    expect.hasAssertions()
    const publish = await publishedIn(published.html, published.withPdf)
    await expect(keptPdf({ html: '<p>new</p>', lang: 'fr', publish, slug, theme: 'blue-buzz' })).resolves.toBeUndefined()
  })

  it.each([
    ['another theme', 'fr', 'berlin-grid'],
    ['a language the site does not have', 'xx', 'blue-buzz'],
  ])('keeps nothing for %s', async (_name, lang, theme) => {
    expect.hasAssertions()
    const publish = await publishedIn('<p>new</p>')
    await expect(keptPdf({ html: '<p>new</p>', lang, publish, slug, theme })).resolves.toBeUndefined()
  })
})
