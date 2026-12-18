import { clsx } from 'clsx'
import type { TerminalData } from '../site/terminal.ts'
import { Container } from './container.tsx'
import { Terminal } from './terminal.tsx'

type ContactLink = { href: string; label: string; primary?: boolean }
type ContactProps = { links: ContactLink[]; terminal: TerminalData; terminalLabel: string; title: string }

const base =
  'inline-flex min-h-11 items-center rounded-full border-2 px-5 pt-3 pb-2.5 leading-tight font-bold no-underline transition duration-200 hover:translate-x-0.75 hover:translate-y-0.75 hover:border-white hover:bg-white hover:text-night hover:shadow-echo-pressed-white focus-visible:outline-white'
const variants = {
  alt: 'border-white/40 bg-transparent text-white shadow-echo-pale',
  primary: 'border-coral bg-coral text-night shadow-echo-coral',
}

/**
 * Show the contact area: a title, the buttons and the terminal, it is the dark block that the footer continues.
 * @param props - the links, the terminal, its label and the title
 * @param props.links - the links
 * @param props.terminal - what the terminal says
 * @param props.terminalLabel - the accessible label of the terminal
 * @param props.title - the title
 * @returns the contact area
 */
export function Contact({ links, terminal, terminalLabel, title }: ContactProps) {
  return (
    <section data-component="Contact" className="mt-24 bg-night pt-20 pb-12 text-orange-50" id="contact">
      <Container>
        <h2 className="mb-8 text-center text-xl leading-none font-extrabold whitespace-nowrap text-white sm:text-3xl md:text-4xl lg:text-5xl">{title}</h2>
        <ul className="flex flex-wrap justify-center gap-5 max-md:gap-4">
          {links.map(link => (
            <li key={link.href}>
              <a className={clsx(base, link.primary === true ? variants.primary : variants.alt)} href={link.href}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <Terminal data={terminal} label={terminalLabel} />
      </Container>
    </section>
  )
}
