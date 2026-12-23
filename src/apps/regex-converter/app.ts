import type { App } from '../app-type.ts'
import { regexLabels } from './converter.ts'
import { RegexConverterPage } from './regex-converter-page.tsx'

/** the regex converter as the site sees it: a page and a title */
export const app: App = {
  page: RegexConverterPage,
  title: { en: `${regexLabels.en.title} ${regexLabels.en.titleAccent}`, fr: `${regexLabels.fr.title} ${regexLabels.fr.titleAccent}` },
}
