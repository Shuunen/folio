import { describe, expect, it } from 'vitest'
import { languages } from '../../site/language.ts'
import { show } from '../../tests/site-render.ts'
import { defaultRules, regexLabels } from './converter.ts'
import { RegexConverterPage } from './regex-converter-page.tsx'
import { RegexConverter } from './regex-converter.tsx'
import { RegexRule } from './regex-rule.tsx'

describe('the components of the converter', () => {
  it.each(languages)('shows a rule with its fields in %s', lang => {
    const html = show(RegexRule, { lang, rule: { enabled: true, id: 'r1', pattern: 'a', replacement: 'b' } })
    expect(html).toContain('data-regex-rule="r1"')
    expect(html).toContain(`aria-label="${regexLabels[lang].toggle}"`)
    expect(html).toContain(`placeholder="${regexLabels[lang].patternPlaceholder}"`)
  })

  it('shows the input, the output and one line per default rule', () => {
    const html = show(RegexConverter, { lang: 'en' })
    expect(html).toContain('data-regex-input')
    expect(html).toContain('data-regex-output')
    expect(html.match(/data-regex-rule=/gu)).toHaveLength(defaultRules.length + 1)
    expect(html).toContain('<template data-regex-rule-template="true">')
  })

  it.each(languages)('shows the page with its title in %s', lang => {
    const html = show(RegexConverterPage, { lang })
    expect(html).toContain('data-component="RegexConverterPage"')
    expect(html).toContain(regexLabels[lang].titleAccent)
  })
})
