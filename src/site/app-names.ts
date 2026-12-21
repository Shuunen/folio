/** the files of the tools, listed without being loaded, so the browser scripts that only need a name never pull a tool page (a .tsx) in */
const files = Object.keys(import.meta.glob('../apps/*/app.ts'))

/** the names of the tools of the site, the name being the folder in `src/apps` */
export const appNames = files.map(file => file.replace(/^.*\/apps\/(?<name>[^/]+)\/app\.ts$/u, '$<name>'))
