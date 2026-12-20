import type { ReactNode } from 'react'
import type { Language } from '../site/language.ts'

/** what a tool of `src/apps/<name>/` gives the site, in its `app.ts` */
export type App = {
  /** the page of the tool, rendered at build time */
  page: (props: { lang: Language }) => ReactNode
  /** the title of the page in each language */
  title: Record<Language, string>
}
