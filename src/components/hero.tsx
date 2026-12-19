import { Button } from './button.tsx'
import { Container } from './container.tsx'
import { EuFlag } from './eu-flag.tsx'
import { Eyebrow } from './eyebrow.tsx'

type HeroProps = { at: string; city: string; company?: string; cvPdf: string; cvPdfLabel: string; flagLabel?: string; getInTouch: string; is: string; name: string; role: string; specialty: string; tagline: string }

/**
 * Show the top of the home page: who I am, what I do, two buttons and my portrait.
 * @param props - the texts, the current company and the target of the resume
 * @param props.at - the word between a role and a company
 * @param props.city - my city
 * @param props.company - my company
 * @param props.cvPdf - where the resume is
 * @param props.cvPdfLabel - the label of the resume button
 * @param props.flagLabel - the label of the flag, none when there is no flag
 * @param props.getInTouch - the label of the contact button
 * @param props.is - the word between my name and my role
 * @param props.name - my name
 * @param props.role - my role
 * @param props.specialty - my specialty
 * @param props.tagline - the tagline
 * @returns the hero
 */
export function Hero({ at, city, company, cvPdf, cvPdfLabel, flagLabel, getInTouch, is, name, role, specialty, tagline }: HeroProps) {
  return (
    <Container component="Hero" as="header" className="flex flex-col md:flex-row items-start lg:items-end gap-x-12 gap-y-8 pt-16 md:pt-28 md:pb-20">
      <div className="lg:col-span-6">
        <Eyebrow>{city}</Eyebrow>
        <h1 className="mt-5 mb-6 text-3xl leading-none font-extrabold xs:text-4xl md:text-5xl lg:text-6xl">
          <span className="sr-only">
            {name} {is}{' '}
          </span>
          {role},<br />
          <em className="text-accent not-italic lg:whitespace-nowrap">{specialty}</em>
          {company !== undefined && (
            <>
              <br />
              {at}{' '}
              <span className="whitespace-nowrap">
                {company}
                {flagLabel !== undefined && (
                  <>
                    {' '}
                    <EuFlag label={flagLabel} />
                  </>
                )}
              </span>
            </>
          )}
        </h1>
        <p className="mb-11 text-2xl leading-normal text-ink-soft">{tagline}</p>
        <p className="flex flex-wrap items-center gap-5 max-xs:gap-3.5">
          <Button href="#contact">{getInTouch}</Button>
          <Button download href={cvPdf} variant="ghost">
            {cvPdfLabel}
          </Button>
        </p>
      </div>
      {/* the head rises above the arch, the arch and the photo follow the pointer a little */}
      <div className="relative w-full max-w-80 justify-self-center lg:col-span-5 lg:max-w-md lg:justify-self-end" data-portrait>
        <div className="absolute inset-x-0 top-1/6 bottom-0 rounded-t-full bg-accent transition-transform duration-200" data-arch />
        <img alt={name} className="relative block h-auto w-full transition-transform duration-200" data-photo height="800" src="/me/photo.webp" width="800" />
      </div>
    </Container>
  )
}
