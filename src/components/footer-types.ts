import type { ContactData } from '../site/contact.ts'
import type { Language } from '../site/language.ts'

/** what the footer needs to know about the page and about me */
export type FooterProps = { company?: string; contact: ContactData; email: string; lang: Language; name: string; otherLang: Language; path: string; profiles: { network: string; url: string }[]; year: number }
