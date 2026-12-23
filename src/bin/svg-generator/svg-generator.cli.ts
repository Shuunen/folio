#!/usr/bin/env bun

/**
 * Generate an animated svg from a description json of src/bin/svg-generator/demos/, see docs/animated-svg.md
 * Usage : bun src/bin/svg-generator/svg-generator.cli.ts <name> [<name>...]   (name of a json without its extension)
 */

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { argv, cwd, exit, stdout } from 'node:process'
import { buildDemo } from './engine/compose.ts'
import { rasterPage } from './engine/raster.ts'
import type { Demo } from './engine/types.ts'

const cliArgvOffset = 2

/**
 * Generate one animated svg.
 * @param name - the name of the description, without its extension
 * @param root - the folder the paths of the description are relative to
 * @param descriptions - the folder holding the descriptions
 * @returns the warnings of the generation
 */
export async function generate(name: string, root: string, descriptions = path.join(import.meta.dirname, 'demos')) {
  const demo = JSON.parse(await readFile(path.join(descriptions, `${name}.json`), 'utf8')) as Demo
  const sourcePath = path.join(root, demo.source)
  const source = path.extname(sourcePath) === '.svg' ? await readFile(sourcePath, 'utf8') : rasterPage(sourcePath, await readFile(sourcePath, 'base64'), demo.page)
  const { svg, warnings } = buildDemo(demo, source)
  const output = path.join(root, demo.output)
  await mkdir(path.dirname(output), { recursive: true })
  await writeFile(output, svg, 'utf8')
  stdout.write(`${demo.output} written (${svg.length} bytes)\n`)
  return warnings
}

/**
 * Generate every svg asked for.
 * @param names - the names of the descriptions
 * @param root - the folder the paths of the descriptions are relative to
 * @param descriptions - the folder holding the descriptions
 * @returns the process exit code, 1 when nothing was asked or a generation has warnings
 */
export async function start(names: string[], root = cwd(), descriptions = path.join(import.meta.dirname, 'demos')) {
  if (names.length === 0) {
    stdout.write('usage: bun src/bin/svg-generator/svg-generator.cli.ts <name>...\n')
    return 1
  }
  const results = await Promise.all(names.map(name => generate(name, root, descriptions)))
  const warnings = results.flat()
  for (const warning of warnings) stdout.write(`warning: ${warning}\n`)
  return warnings.length === 0 ? 0 : 1
}

/** only run when invoked as a CLI, so tests can import the helpers above */
/* v8 ignore next -- the entrypoint itself only runs in a subprocess */
if (argv[1] !== undefined && path.resolve(argv[1]) === import.meta.filename) exit(await start(argv.slice(cliArgvOffset)))
