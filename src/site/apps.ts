import type { App } from '../apps/app-type.ts'

/** the tools of the site: every `src/apps/<name>/app.ts` is found by itself, so adding a tool never means editing a list */
const modules = import.meta.glob<{ app: App }>('../apps/*/app.ts', { eager: true })

/** the tools of the site by name, the name being the folder in `src/apps` */
export const apps: Record<string, App> = Object.fromEntries(Object.entries(modules).map(([file, module]) => [file.replace(/^.*\/apps\/(?<name>[^/]+)\/app\.ts$/u, '$<name>'), module.app]))

/** the names of the tools of the site */
export const appNames = Object.keys(apps)
