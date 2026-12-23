import type { Language } from '../../site/language.ts'
import { regexLabels, type Rule } from './converter.ts'

const field = 'min-w-0 flex-1 rounded-lg border border-rule bg-paper px-3 py-2 font-mono text-sm text-ink placeholder:text-ink-soft focus-visible:outline-accent'

/**
 * Show one rule of the converter: a switch, the pattern, the replacement and a delete button.
 * @param props - the rule and the language of the page
 * @param props.lang - the language of the page
 * @param props.rule - the rule to show
 * @returns the line of the rule
 */
export function RegexRule({ lang, rule }: { lang: Language; rule: Rule }) {
  const text = regexLabels[lang]
  return (
    <div className="flex items-center gap-3" data-component="RegexRule" data-regex-rule={rule.id}>
      <input aria-label={text.toggle} className="size-5 flex-none cursor-pointer accent-accent" data-rule-enabled defaultChecked={rule.enabled} type="checkbox" />
      <input className={field} data-rule-pattern defaultValue={rule.pattern} placeholder={text.patternPlaceholder} type="text" />
      <input className={field} data-rule-replacement defaultValue={rule.replacement} placeholder={text.replacementPlaceholder} type="text" />
      <button
        aria-label={text.delete}
        className="inline-grid size-11 flex-none cursor-pointer place-items-center rounded-full border-0 bg-transparent text-ink-soft transition-colors duration-200 hover:text-accent"
        data-rule-delete
        type="button"
      >
        <svg aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>
    </div>
  )
}
