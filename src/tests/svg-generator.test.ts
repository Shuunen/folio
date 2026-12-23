import { readdirSync } from 'node:fs'
import { mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { pageFit, viewOverflow, viewStyle } from '../bin/svg-generator/engine/camera.ts'
import { buildDemo } from '../bin/svg-generator/engine/compose.ts'
import { closeFrames, keyframesCss, loopBreaks, num, percentOf, tracksCss } from '../bin/svg-generator/engine/css.ts'
import { pickByX, samplePath } from '../bin/svg-generator/engine/curve.ts'
import { applyEdits, fillHoles, readPage } from '../bin/svg-generator/engine/page.ts'
import { rasterPage } from '../bin/svg-generator/engine/raster.ts'
import { hoverParts, mergeWindows, rippleTracks, showFrames, toCssTrack } from '../bin/svg-generator/engine/tracks.ts'
import type { Demo, DemoTrack, Scrub } from '../bin/svg-generator/engine/types.ts'
import { generate, start } from '../bin/svg-generator/svg-generator.cli.ts'

const scene = { height: 600, width: 800 }
const page = { height: 600, width: 1000 }
const crop = { left: 100, right: 100 }

/** a tiny page with a curve, a bar and a pointer, enough to run the whole generator */
const source =
  '<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="600" font-family="Arial"><path fill="#eee" d="M0 0h1000v600H0z"/><path fill="#00f" d="M100 100h100v20H100z"/><path fill="none" stroke="#03a9f4" d="M100 400c100 -100 200 100 300 0s200 -50 300 0l50 0q50 -50 100 0"/><path d="M5 5l9 9" fill="#000"/><text x="10" y="20">Hi</text></svg>'

/** the pointer of the demo, the hand cut out of the page */
const cursor: NonNullable<Demo['cursor']> = { part: 'hand', scale: 2, steps: [{ at: 0, px: 0, py: 0 }, { scrub: true }, { at: 8, px: 0, py: 0 }], tip: { px: 5, py: 5 } }

/** the scrub of the demo */
const scrub: Scrub = {
  count: 4,
  curve: 'M100 400c',
  date: { locale: 'en-US', px: 100, pxPerDay: 10, start: '2021-01-03' },
  end: 6,
  fadeIn: 0.1,
  fadeOut: 0.1,
  from: 100,
  guide: { bottom: 500, top: 300 },
  hold: 0.2,
  lead: 0.2,
  start: 5,
  style: { accent: '#03a9f4', ink: '#333', muted: '#777', rule: '#999' },
  tip: { height: 50, offset: 10, width: 100 },
  to: 700,
  value: { label: 'Score {value}', pxPerUnit: 2, py: 500 },
}

const demo: Demo = {
  background: '#000',
  camera: [
    { at: 0, view: 'overview' },
    { at: 2, view: 'zoom' },
    { at: 4, view: 'overview' },
  ],
  clicks: [{ at: 1, px: 150, py: 110 }],
  crop,
  cursor,
  duration: 10,
  edits: [
    { attrs: 'class="bar"', find: 'd="M100 100h100', op: 'mark' },
    { attrs: 'class="line"', find: 'd="M100 400c', op: 'mark' },
    { find: 'd="M5 5l9 9', keep: 'hand', op: 'cut' },
    { dx: 10, find: '<text x="10"', op: 'shift' },
    { dx: 5, from: 'd="M0 0h1000', op: 'wrap', to: 'd="M0 0h1000' },
  ],
  label: 'A & "demo"',
  output: 'out/demo.svg',
  overlays: ['<g class="a"/><g class="b"/><g class="open"/>', '<g>{{clicks}}{{scrub}}</g>'],
  ripple: { color: '#f00', grow: 0.3, opacity: 0.5, radius: 20 },
  scene,
  scrub,
  source: 'in/page.svg',
  title: 'Demo <1>',
  tracks: [
    {
      axis: 'x',
      className: 'bar',
      frames: [
        [0, 1],
        [3, 2],
        [4, 1],
      ],
      kind: 'scale',
      origin: 'left center',
    },
    { className: 'line', kind: 'draw', redraws: [[1, 3]] },
    { className: 'a', fade: 0.1, kind: 'show', windows: [[2, 3]] },
    {
      className: 'b',
      frames: [
        { at: 0, opacity: 0, px: 1, py: 2 },
        { at: 1, px: 3, py: 4 },
      ],
      kind: 'move',
    },
  ],
  views: { zoom: { px: 500, py: 300, scale: 1.5 } },
}

describe('css helpers', () => {
  it.each([
    [1.23456, '1.235'],
    [2, '2'],
  ])('writes %s as %s', (value, text) => {
    expect(num(value)).toBe(text)
  })

  it('writes a moment as a percentage of the loop', () => {
    expect(percentOf(5, 20)).toBe('25%')
  })

  it('closes a track on its first state, at both ends of the loop', () => {
    expect(
      closeFrames(
        [
          { at: 2, style: 'a' },
          { at: 1, style: 'b' },
        ],
        5,
      ).map(frame => `${frame.at}:${frame.style}`),
    ).toStrictEqual(['0:b', '1:b', '2:a', '5:b'])
  })

  it('keeps the frames of a track that already spans the whole loop', () => {
    expect(
      closeFrames(
        [
          { at: 0, style: 'a' },
          { at: 5, style: 'a' },
        ],
        5,
      ),
    ).toHaveLength(2)
  })

  it('has nothing to close on an empty track', () => {
    expect(closeFrames([], 5)).toStrictEqual([])
  })

  it('writes keyframes with the easing of a frame', () => {
    expect(keyframesCss({ className: 'x', frames: [{ at: 0, ease: 'linear', style: 'opacity:0' }] }, 10)).toBe('@keyframes x{0%{opacity:0;animation-timing-function:linear}100%{opacity:0}}\n')
  })

  it('writes the rule of a track with its own easing and extra css', () => {
    const css = tracksCss(
      [
        { className: 'x', ease: 'linear', extra: 'fill:red', frames: [{ at: 0, style: 'opacity:0' }] },
        { className: 'y', frames: [{ at: 0, style: 'opacity:1' }] },
      ],
      10,
      'ease',
    )
    expect(css).toContain('.x{animation:x 10s infinite linear;fill:red}')
    expect(css).toContain('.y{animation:y 10s infinite ease}')
  })

  it('finds the track whose last keyframe differs from its first', () => {
    expect(
      loopBreaks(
        [
          {
            className: 'x',
            frames: [
              { at: 0, style: 'a' },
              { at: 10, style: 'b' },
            ],
          },
        ],
        10,
      ),
    ).toStrictEqual(['x'])
  })

  it('finds no break in a closed loop', () => {
    expect(
      loopBreaks(
        [
          {
            className: 'x',
            frames: [
              { at: 0, style: 'a' },
              { at: 10, style: 'a' },
            ],
          },
        ],
        10,
      ),
    ).toStrictEqual([])
  })
})

describe('camera', () => {
  it('fits the cropped page on the width of the scene and centers it up and down', () => {
    expect(pageFit(scene, page, crop)).toStrictEqual({ offsetX: -100, offsetY: 0, scale: 1 })
  })

  it('shows the whole scene in the overview', () => {
    expect(viewStyle(undefined, { offsetX: 0, offsetY: 0, scale: 1 }, scene)).toBe('transform:translate(0px,0px) scale(1)')
  })

  it('centers a view in the scene', () => {
    expect(viewStyle({ px: 400, py: 300, scale: 2 }, { offsetX: 0, offsetY: 0, scale: 1 }, scene)).toBe('transform:translate(-400px,-300px) scale(2)')
  })

  it('reports no side when the view stays on the page', () => {
    expect(viewOverflow({ crop, page, scene, view: { px: 500, py: 300, scale: 1 } })).toStrictEqual([])
  })

  it('reports each side the view looks past', () => {
    expect(viewOverflow({ crop, page, scene, view: { px: 500, py: 300, scale: 0.5 } })).toStrictEqual(['left', 'right', 'top', 'bottom'])
  })
})

describe('curve', () => {
  it('follows lines, moves and closings in both cases', () => {
    expect(samplePath('M0 0h10v10l-10 0zM5 5L6 6H7V8').map(point => `${point.px},${point.py}`)).toStrictEqual(['0,0', '10,0', '10,10', '0,10', '0,0', '5,5', '6,6', '7,6', '7,8'])
  })

  it('treats the extra pairs of a move as lines', () => {
    expect(samplePath('M0 0 5 5m1 1 2 2')).toHaveLength(4)
  })

  it('cuts curves in short segments that end on their end point', () => {
    const points = samplePath('M0 0C0 10 10 10 10 0S20 -10 20 0Q25 5 30 0q5 -5 10 0')
    expect(points.at(-1)).toStrictEqual({ px: 40, py: 0 })
    expect(points.length).toBeGreaterThan(50)
  })

  it('reflects the control point of a smooth curve that follows nothing', () => {
    expect(samplePath('M0 0S10 10 20 0').at(-1)).toStrictEqual({ px: 20, py: 0 })
  })

  it('refuses a command it does not know', () => {
    expect(() => samplePath('M0 0A5 5 0 0 1 10 10')).toThrow('not supported')
  })

  it('picks the point closest to each wanted abscissa', () => {
    expect(
      pickByX(
        [
          { px: 0, py: 1.04 },
          { px: 5, py: 2 },
          { px: 10, py: 3 },
        ],
        { count: 3, from: 0, to: 10 },
      ),
    ).toStrictEqual([
      { px: 0, py: 1 },
      { px: 5, py: 2 },
      { px: 10, py: 3 },
    ])
  })
})

describe('page', () => {
  it('takes a static svg apart', () => {
    expect(readPage(source)).toMatchObject({ fontFamily: 'Arial', size: { height: 600, width: 1000 } })
  })

  it('has no page without an svg tag', () => {
    expect(() => readPage('<p/>')).toThrow('no svg tag')
  })

  it('has no value for a missing attribute', () => {
    expect(readPage('<svg></svg>')).toMatchObject({ fontFamily: '', size: { height: 0, width: 0 } })
  })

  it('refuses an edit that matches nothing', () => {
    expect(() => applyEdits('<g/>', [{ dx: 1, find: 'nope', op: 'shift' }])).toThrow('no element matches')
  })

  it('cuts, keeps, marks, shifts and wraps elements', () => {
    const result = applyEdits('<path d="a"/><text x="1">t</text><path d="b"/>', [
      { find: 'd="a"', keep: 'kept', op: 'cut' },
      { find: '>t</text>', op: 'cut' },
      { attrs: 'class="m"', find: 'd="b"', op: 'mark' },
      { dx: 3, find: 'd="b"', op: 'shift' },
      { dx: 4, from: 'class="m"', op: 'wrap', to: 'class="m"' },
    ])
    expect(result.parts).toStrictEqual({ kept: '<path d="a"/>' })
    expect(result.markup).toBe('<g transform="translate(3 0)"><g transform="translate(4 0)"><path class="m" d="b"/></g></g>')
  })

  it('keeps several cut elements under one name', () => {
    expect(
      applyEdits('<i a="1"/><i a="2"/>', [
        { find: 'a="1"', keep: 'kept', op: 'cut' },
        { find: 'a="2"', keep: 'kept', op: 'cut' },
      ]).parts,
    ).toStrictEqual({ kept: '<i a="1"/><i a="2"/>' })
  })

  it('fills the holes of a template and refuses an unknown one', () => {
    expect(fillHoles('<{{tag}}/>', { tag: 'x' })).toBe('<x/>')
    expect(() => fillHoles('{{missing}}', {})).toThrow('{{missing}}')
  })
})

describe('tracks', () => {
  it('shows an element during its windows', () => {
    expect(showFrames([[2, 3]], 0.1, 10).map(frame => frame.at)).toStrictEqual([1.9, 2, 3, 3.1])
  })

  it('makes an element shown from the start come back just before the end of the loop', () => {
    expect(showFrames([[0, 3]], 0.1, 10).map(frame => `${frame.at}:${frame.style}`)).toStrictEqual(['0:opacity:1', '3:opacity:1', '3.1:opacity:0', '9.9:opacity:0', '10:opacity:1'])
  })

  it('turns each kind of track into css', () => {
    expect(demo.tracks.map(track => toCssTrack(track, 10).className)).toStrictEqual(['bar', 'line', 'a', 'b'])
    expect(toCssTrack(demo.tracks[3], 10).frames[1]?.style).toBe('transform:translate(3px,4px)')
  })

  it('paints an element with a colour per moment', () => {
    expect(
      toCssTrack(
        {
          className: 'cell',
          frames: [
            [0, '#f00'],
            [2, '#00f'],
          ],
          kind: 'paint',
        },
        10,
      ).frames.map(frame => frame.style),
    ).toStrictEqual(['fill:#f00', 'fill:#00f'])
  })

  it('makes a ripple per click', () => {
    const { circles, tracks } = rippleTracks(demo.clicks, demo.ripple)
    expect(tracks.map(track => track.className)).toStrictEqual(['click0'])
    expect(circles).toContain('cx="150"')
  })
})

describe('buildDemo', () => {
  it('builds a looping svg of the size of the scene', () => {
    const { svg, warnings } = buildDemo(demo, source)
    expect(svg).toContain('viewBox="0 0 800 600"')
    expect(svg).toContain('aria-label="A &amp; &quot;demo&quot;"')
    expect(svg).toContain('<title>Demo &lt;1&gt;</title>')
    expect(svg).toContain('@keyframes camera')
    expect(warnings).toStrictEqual([])
  })

  it('warns when a view looks past the page', () => {
    expect(buildDemo({ ...demo, views: { zoom: { px: 0, py: 0, scale: 1 } } }, source).warnings[0]).toContain('the view zoom looks past the')
  })

  it('warns when a track ends somewhere else than it started', () => {
    const open: DemoTrack = {
      className: 'open',
      frames: [
        { at: 0, px: 1, py: 1 },
        { at: 10, px: 2, py: 2 },
      ],
      kind: 'move',
    } as const
    expect(buildDemo({ ...demo, tracks: [open] }, source).warnings).toStrictEqual(['the track open does not end where it started, the loop has a seam'])
  })

  it('refuses a camera that looks at an unknown view', () => {
    expect(() => buildDemo({ ...demo, camera: [{ at: 0, view: 'nope' }] }, source)).toThrow('nope')
  })

  it('refuses a cursor whose part no edit keeps', () => {
    expect(() => buildDemo({ ...demo, cursor: { ...cursor, part: 'nope' } }, source)).toThrow('nope')
  })

  it('keeps the pointer at a steady height over a chart when the scrub asks for it, while the dot still follows the curve', () => {
    const steady = buildDemo({ ...demo, scrub: { ...scrub, pointer: { drift: 5, py: 40 } } }, source).svg
    const sticky = buildDemo(demo, source).svg
    expect(steady).not.toBe(sticky)
    expect(steady).toContain('translate(')
  })

  it('refuses a scrub whose curve is not in the page', () => {
    expect(() => buildDemo({ ...demo, scrub: { ...scrub, curve: 'M9 9c' } }, source)).toThrow('M9 9c')
  })
})

/**
 * Make a folder holding the source page and one description
 * @returns the folder
 */
async function workspace() {
  const root = await mkdtemp(path.join(tmpdir(), 'folio-svg-'))
  await mkdir(path.join(root, 'in'))
  await writeFile(path.join(root, 'in/page.svg'), source, 'utf8')
  await writeFile(path.join(root, 'demo.json'), JSON.stringify(demo), 'utf8')
  return root
}

describe('screenshots', () => {
  it('embeds a screenshot in a svg page of its size', () => {
    expect(rasterPage('shot.JPG', 'YWJj', { height: 3, width: 4 })).toBe('<svg xmlns="http://www.w3.org/2000/svg" width="4" height="3"><image href="data:image/jpeg;base64,YWJj" width="4" height="3"/></svg>')
  })

  it('refuses a file that is not a picture', () => {
    expect(() => rasterPage('shot.txt', '', { height: 1, width: 1 })).toThrow('not a picture type')
  })

  it('refuses a screenshot of unknown size', () => {
    expect(() => rasterPage('shot.png', '', undefined)).toThrow('needs the size')
  })

  it('animates a screenshot with a pointer drawn by the generator and no scrub', () => {
    const shot = rasterPage('shot.png', 'eA==', { height: 600, width: 800 })
    const { scrub: _scrub, ...rest } = demo
    const tour: Demo = {
      ...rest,
      crop: { left: 0, right: 0 },
      cursor: { pointer: 'arrow', scale: 1, steps: [{ at: 0, px: 1, py: 2 }] },
      edits: [],
      overlays: ['{{clicks}}{{scrub}}'],
      tracks: [],
      views: { zoom: { px: 400, py: 300, scale: 1 } },
    }
    const { svg, warnings } = buildDemo(tour, shot)
    expect(warnings).toStrictEqual([])
    expect(svg).toContain('<image href="data:image/png;base64,eA=="')
    expect(svg).toContain('<path d="M0 0v19')
    expect(svg).not.toContain('class="guide"')
  })

  it('draws the pointer of the generator by its name', () => {
    const { part: _part, ...bare } = cursor
    expect(buildDemo({ ...demo, cursor: { ...bare, pointer: 'hand' } }, source).svg).toContain('translate(-1106.7 -460.2)')
  })

  it('turns the pointer into the hand of a link while it is over something clickable, and back after', () => {
    const { part: _part, ...bare } = cursor
    const { svg } = buildDemo(
      {
        ...demo,
        cursor: {
          ...bare,
          hand: [
            [0, 1],
            [3, 4],
          ],
          pointer: 'arrow',
        },
      },
      source,
    )
    expect(svg).toContain('class="cursorHand" opacity="0"')
    expect(svg).toContain('translate(-1106.7 -460.2)')
    expect(svg).toMatch(/@keyframes cursorHand\{0%\{opacity:1\}/)
    expect(svg).toMatch(/@keyframes cursorBase\{0%\{opacity:0\}/)
  })

  it('moves a part linearly when the track asks for it, so a long scroll made of many frames stays smooth', () => {
    const track: Demo['tracks'][number] = {
      className: 'scroll',
      ease: 'linear',
      frames: [
        { at: 0, px: 0, py: 0 },
        { at: 4, px: 0, py: -100 },
      ],
      kind: 'move',
    }
    expect(buildDemo({ ...demo, tracks: [...demo.tracks, track] }, source).svg).toMatch(/\.scroll\{animation:scroll [\d.]+s infinite linear/)
  })

  it('refuses a cursor with neither a shape nor a part', () => {
    const { part: _part, ...bare } = cursor
    expect(() => buildDemo({ ...demo, cursor: bare }, source)).toThrow('which no edit keeps')
  })

  it('paints the stroke of an element when asked to', () => {
    const track: DemoTrack = {
      className: 'line',
      frames: [
        [0, '#111'],
        [4, '#222'],
      ],
      kind: 'paint',
      property: 'stroke',
    }
    expect(toCssTrack(track, 4).frames.map(frame => frame.style)).toStrictEqual(['stroke:#111', 'stroke:#222'])
  })

  it('rotates an element around its origin', () => {
    const track: DemoTrack = {
      className: 'bottle',
      frames: [
        [0, 0],
        [4, -80],
        [8, 0],
      ],
      kind: 'rotate',
    }
    expect(toCssTrack(track, 8).frames).toStrictEqual([
      { at: 0, style: 'transform:rotate(0deg)' },
      { at: 4, style: 'transform:rotate(-80deg)' },
      { at: 8, style: 'transform:rotate(0deg)' },
    ])
  })

  it('has no pointer when the demo has none', () => {
    const { cursor: _cursor, ...rest } = demo
    expect(buildDemo({ ...rest, clicks: [], overlays: [] }, source).svg).not.toContain('class="cursor"')
  })

  it('skips the scrub step of a cursor when the demo has no scrub', () => {
    const { scrub: _scrub, ...rest } = demo
    expect(buildDemo({ ...rest, overlays: [] }, source).svg).toContain('@keyframes cursor')
  })

  it('aligns a page taller than the scene on the top', () => {
    expect(pageFit(scene, { height: 2000, width: 800 }, { left: 0, right: 0 })).toStrictEqual({ offsetX: -0, offsetY: 0, scale: 1 })
  })
})

describe('svg-generator cli', () => {
  it('writes the svg where the description says', async () => {
    const root = await workspace()
    await expect(generate('demo', root, root)).resolves.toStrictEqual([])
    await expect(readFile(path.join(root, 'out/demo.svg'), 'utf8')).resolves.toContain('<svg')
  })

  it('fails when a generation has warnings', async () => {
    const root = await workspace()
    await writeFile(path.join(root, 'bad.json'), JSON.stringify({ ...demo, views: { zoom: { px: 0, py: 0, scale: 1 } } }), 'utf8')
    await expect(start(['bad'], root, root)).resolves.toBe(1)
  })

  it('animates a screenshot named by a description', async () => {
    const root = await workspace()
    await writeFile(path.join(root, 'in/shot.png'), 'png', 'utf8')
    const { scrub: _scrub, ...rest } = demo
    const tour = {
      ...rest,
      crop: { left: 0, right: 0 },
      cursor: { pointer: 'arrow', scale: 1, steps: [{ at: 0, px: 0, py: 0 }] },
      edits: [],
      overlays: [],
      page: { height: 600, width: 800 },
      source: 'in/shot.png',
      tracks: [],
      views: { zoom: { px: 400, py: 300, scale: 1 } },
    }
    await writeFile(path.join(root, 'shot.json'), JSON.stringify(tour), 'utf8')
    await expect(generate('shot', root, root)).resolves.toStrictEqual([])
    await expect(readFile(path.join(root, 'out/demo.svg'), 'utf8')).resolves.toContain('data:image/png;base64,')
  })

  it('shows its usage and fails when nothing is asked', async () => {
    await expect(start([])).resolves.toBe(1)
  })

  const descriptions = 'src/bin/svg-generator/demos'

  it('finds the descriptions of the repository by itself', async () => {
    const root = await mkdtemp(path.join(tmpdir(), 'folio-svg-'))
    const batvoice = path.join(descriptions, 'batvoice.svg')
    await mkdir(path.join(root, descriptions), { recursive: true })
    await writeFile(path.join(root, batvoice), await readFile(batvoice, 'utf8'), 'utf8')
    await expect(start(['batvoice'], root)).resolves.toBe(0)
    await expect(readFile(path.join(root, 'public/work/batvoice-demo.svg'), 'utf8')).resolves.toContain('@keyframes camera')
  })

  const names = readdirSync(descriptions)
    .filter(file => file.endsWith('.json'))
    .map(file => path.basename(file, '.json'))

  it.each(names)('keeps the committed svg of %s up to date, without any warning', async name => {
    const real = JSON.parse(await readFile(path.join(descriptions, `${name}.json`), 'utf8')) as Demo
    const { svg, warnings } = buildDemo(real, await readFile(real.source, 'utf8'))
    expect(warnings).toStrictEqual([])
    expect(svg).toBe(await readFile(real.output, 'utf8'))
  })
})

describe('svg-generator hovers', () => {
  const hover = { fill: '#000', height: 2, opacity: 0.5, px: 1, py: 1, width: 3 }

  it('lights up the box of a click and turns the pointer into a hand around it', () => {
    const { hand, rects, tracks } = hoverParts(
      [
        { at: 2, hover, px: 0, py: 0 },
        { at: 3, px: 0, py: 0 },
      ],
      10,
    )
    expect(rects).toBe('<rect class="hover0" x="1" y="1" width="3" height="2" rx="0" fill="#000" fill-opacity="0.5" opacity="0"/>')
    expect(tracks.map(track => track.className)).toStrictEqual(['hover0'])
    expect(hand).toStrictEqual([[1.5, 2.45]])
  })

  it('keeps the window and the radius a hover asks for', () => {
    const { rects, tracks } = hoverParts([{ at: 5, hover: { ...hover, radius: 4, window: [1, 2] }, px: 0, py: 0 }], 10)
    expect(rects).toContain('rx="4"')
    expect(tracks[0].frames.map(frame => frame.at)).toContain(1)
  })

  it.each([
    {
      expected: [[1, 4]],
      windows: [
        [2, 4],
        [1, 2.5],
      ],
    },
    {
      expected: [[1, 5]],
      windows: [
        [1, 5],
        [2, 3],
      ],
    },
    {
      expected: [
        [1, 2],
        [3, 4],
      ],
      windows: [
        [3, 4],
        [1, 2],
      ],
    },
  ] as { expected: [number, number][]; windows: [number, number][] }[])('joins the windows $windows', ({ expected, windows }) => {
    expect(mergeWindows(windows, 0.1)).toStrictEqual(expected)
  })

  it('draws the hovers under the ripples, with the hand of the pointer', () => {
    const { svg } = buildDemo({ ...demo, clicks: [{ at: 2, hover, px: 0, py: 0 }], cursor: { pointer: 'arrow', scale: 1, steps: [{ at: 0, px: 0, py: 0 }] }, overlays: ['{{clicks}}'], scrub: undefined, tracks: [] }, source)
    expect(svg.indexOf('class="hover0"')).toBeLessThan(svg.indexOf('class="click0"'))
    expect(svg).toContain('class="cursorHand"')
  })
})

describe('svg-generator warnings', () => {
  const still = { ...demo, camera: [], cursor: undefined, overlays: [], scrub: undefined, views: {} }

  it('tells about a track that no element listens to', () => {
    const { warnings } = buildDemo({ ...still, tracks: [{ className: 'nowhere', fade: 0.1, kind: 'show', windows: [[1, 2]] }] }, source)
    expect(warnings).toStrictEqual(['the track nowhere animates nothing, no element has this class'])
  })

  it.each([
    { cuts: undefined, expected: 1 },
    { cuts: ['lost'], expected: 0 },
  ])('warns about a seam unless the description lists it in cuts ($cuts)', ({ cuts, expected }) => {
    const tracks: DemoTrack[] = [
      {
        className: 'lost',
        frames: [
          { at: 0, px: 0, py: 0 },
          { at: demo.duration, ease: 'ease', px: 5, py: 0 },
        ],
        kind: 'move',
      },
    ]
    const { warnings } = buildDemo({ ...still, cuts, overlays: ['<g class="lost"/>'], tracks }, source)
    expect(warnings).toHaveLength(expected)
  })
})
