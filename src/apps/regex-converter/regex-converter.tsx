import type { Language } from '../../site/language.ts'
import { defaultRules, regexLabels, sampleInput } from './converter.ts'
import { RegexRule } from './regex-rule.tsx'

const area = 'h-80 w-full resize-y rounded-xl border-2 border-ink bg-card p-4 font-mono text-sm text-ink placeholder:text-ink-soft focus-visible:outline-accent'

/**
 * Show the converter: the text to convert, the converted text and the rules in between, the script of the page makes it work.
 * @param props - the language of the page
 * @param props.lang - the language of the page
 * @returns the converter
 */
export function RegexConverter({ lang }: { lang: Language }) {
  const text = regexLabels[lang]
  return (
    <div className="flex flex-col gap-10" data-component="RegexConverter" data-regex-converter>
      <div className="grid gap-8 md:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="font-mono text-sm font-semibold text-ink-soft uppercase">{text.input}</span>
          <textarea className={area} data-regex-input defaultValue={sampleInput} placeholder={text.inputPlaceholder} />
        </label>
        <label className="flex flex-col gap-2">
          <span className="font-mono text-sm font-semibold text-accent uppercase">{text.output}</span>
          <textarea className={area} data-regex-output readOnly />
        </label>
      </div>
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-center gap-2">
          <h2 className="font-mono text-sm font-semibold text-accent uppercase">{text.rules}</h2>
          <button aria-label={text.add} className="inline-grid size-11 cursor-pointer place-items-center rounded-full border-0 bg-transparent text-accent transition-transform duration-200 hover:scale-110" data-rule-add type="button">
            <svg aria-hidden="true" className="size-7" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v8M8 12h8" />
            </svg>
          </button>
        </div>
        <div className="flex stack flex-col gap-3 bg-card p-6" data-regex-rules>
          {defaultRules.map(rule => (
            <RegexRule key={rule.id} lang={lang} rule={rule} />
          ))}
        </div>
        <template data-regex-rule-template>
          <RegexRule lang={lang} rule={{ enabled: false, id: 'new', pattern: '', replacement: '' }} />
        </template>
      </section>
    </div>
  )
}
