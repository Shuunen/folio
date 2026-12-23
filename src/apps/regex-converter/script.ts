import { applyRules, readRules, rulesSearch, type Rule } from './converter.ts'

// the converter of the page: it reads the rules from the link, shows them, and converts the text on every change, the rules stay in the link so it can be shared
const root = document.querySelector<HTMLElement>('[data-regex-converter]')
const input = root?.querySelector<HTMLTextAreaElement>('[data-regex-input]')
const output = root?.querySelector<HTMLTextAreaElement>('[data-regex-output]')
const list = root?.querySelector<HTMLElement>('[data-regex-rules]')
const template = root?.querySelector<HTMLTemplateElement>('[data-regex-rule-template]')
if (root && input && output && list && template) {
  const rows = () => [...list.querySelectorAll<HTMLElement>('[data-regex-rule]')]
  const readRows = (): Rule[] =>
    rows().map(row => ({
      enabled: row.querySelector<HTMLInputElement>('[data-rule-enabled]')?.checked ?? false,
      id: row.dataset.regexRule ?? crypto.randomUUID(),
      pattern: row.querySelector<HTMLInputElement>('[data-rule-pattern]')?.value ?? '',
      replacement: row.querySelector<HTMLInputElement>('[data-rule-replacement]')?.value ?? '',
    }))
  const addRow = (rule: Rule) => {
    const row = template.content.firstElementChild?.cloneNode(true)
    if (!(row instanceof HTMLElement)) throw new TypeError('The rule template of the converter is empty')
    row.dataset.regexRule = rule.id
    const [enabled, pattern, replacement] = ['enabled', 'pattern', 'replacement'].map(name => row.querySelector<HTMLInputElement>(`[data-rule-${name}]`))
    if (!enabled || !pattern || !replacement) throw new TypeError('The rule template of the converter misses a field')
    enabled.checked = rule.enabled
    pattern.value = rule.pattern
    replacement.value = rule.replacement
    list.append(row)
  }
  const convert = () => {
    output.value = applyRules(input.value, readRows())
  }
  const update = () => {
    const rules = readRows()
    convert()
    try {
      globalThis.history.replaceState(undefined, '', `${globalThis.location.pathname}${rulesSearch(globalThis.location.search, rules)}`)
    } catch (error) {
      console.error('Failed to update the link, maybe it is too long ?', { error })
    }
  }
  list.replaceChildren()
  for (const rule of readRules(globalThis.location.search)) addRow(rule)
  root.addEventListener('input', update)
  root.addEventListener('change', update)
  root.addEventListener('click', event => {
    const target = event.target as Element
    if (target.closest('[data-rule-add]') === null) target.closest('[data-rule-delete]')?.closest('[data-regex-rule]')?.remove()
    else addRow({ enabled: false, id: crypto.randomUUID(), pattern: '', replacement: '' })
    update()
  })
  // the link is only rewritten once the visitor changes something, opening the page leaves it as it was
  convert()
}
