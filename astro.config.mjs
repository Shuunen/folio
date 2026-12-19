import react from '@astrojs/react'
// @ts-check
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

// https://astro.build/config
// diff-guard-ok: astro only loads its config through the default export
// oxlint-disable-next-line no-default-export -- astro requires the config to be the default export
export default defineConfig({
  integrations: [react()],
  // dist/resumes is owned by the json-resume renderer, keep the site output beside it
  outDir: './dist/site',
  // the public address of the portfolio, needed for the canonical link and the preview image of the shared links
  site: 'https://rrl-folio.netlify.app',
  vite: { plugins: [tailwindcss()] },
})
