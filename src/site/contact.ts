import { cvFiles, labels } from './content.ts'
import type { Language } from './language.ts'
import type { TerminalData } from './terminal.ts'

/** a button of the contact area */
type ContactLink = { href: string; label: string; primary?: boolean }

/** what the contact area shows: the buttons and what the terminal says */
export type ContactData = { links: ContactLink[]; terminal: TerminalData }

/**
 * Gather what the contact area shows, the same on every page.
 * @param lang - the language of the page
 * @param facts - my email, my profiles and my years of experience
 * @param facts.email - my email
 * @param facts.profiles - my public profiles
 * @param facts.years - my years of experience
 * @returns the buttons and the replies of the terminal
 */
export function buildContact(lang: Language, facts: { email: string; profiles: { network: string; url: string }[]; years: number }): ContactData {
  const text = labels[lang]
  return {
    links: [{ href: `mailto:${facts.email}`, label: text.writeEmail, primary: true }, ...facts.profiles.map(profile => ({ href: profile.url, label: profile.network })), { href: cvFiles[lang].pdf, label: text.cvPdf }],
    terminal: {
      inputLabel: text.terminalInput,
      replies: { coffee: text.termCoffee, contact: text.termContact, help: text.termHelp, stack: text.termStack, sudo: text.termSudo, whoami: text.termWhoami, years: text.termYears.replace('{years}', String(facts.years)) },
      unknown: text.terminalUnknown,
    },
  }
}
