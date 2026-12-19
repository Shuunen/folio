import type { Language } from './language.ts'

/** what to know about a name of the sentences whose website bears another name, a company bought or renamed, shown in a popover on its link */
export const linkHints: Readonly<Record<Language, Readonly<Record<string, string>>>> = {
  en: { Alyotech: 'Acquired in 2016 by Eurogiciel, which became Scalian in early 2017.', Jouve: 'The Jouve group has been called Luminess since January 2022.' },
  fr: { Alyotech: 'Racheté en 2016 par Eurogiciel, devenu Scalian début 2017.', Jouve: 'Le groupe Jouve s’appelle Luminess depuis janvier 2022.' },
}
