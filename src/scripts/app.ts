// the behaviour of a tool of the site: the page of a tool wraps it in a data-app, and its script is src/apps/<name>/script.ts, loaded on this page only
const scripts = import.meta.glob('../apps/*/script.ts')
const name = document.querySelector<HTMLElement>('[data-app]')?.dataset.app
const load = name === undefined ? undefined : scripts[`../apps/${name}/script.ts`]
await load?.()
