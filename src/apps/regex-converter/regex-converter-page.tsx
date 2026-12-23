import { Container } from '../../components/container.tsx'
import type { Language } from '../../site/language.ts'
import { regexLabels } from './converter.ts'
import { RegexConverter } from './regex-converter.tsx'

/**
 * Show the page of the regex converter, the tool that applies successive regex substitutions to a text.
 * @param props - the language of the page
 * @param props.lang - the language of the page
 * @returns the page
 */
export function RegexConverterPage({ lang }: { lang: Language }) {
  const text = regexLabels[lang]
  return (
    <Container component="RegexConverterPage" className="flex flex-col gap-10 py-12">
      <h1 className="text-center text-5xl">
        {text.title} <span className="text-accent">{text.titleAccent}</span>
      </h1>
      <RegexConverter lang={lang} />
    </Container>
  )
}
