import { Button } from './button.tsx'
import { Container } from './container.tsx'
import { EuFlag } from './eu-flag.tsx'
import { Eyebrow } from './eyebrow.tsx'

type HeroProps = { at: string; city: string; company?: string; cvPdf: string; cvPdfLabel: string; flagLabel?: string; getInTouch: string; is: string; name: string; role: string; specialty: string; tagline: string }

/**
 * Show the top of the home page: who I am, what I do, two buttons and my portrait, which shrinks to a round avatar over the title on a small screen.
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
    <Container component="Hero" as="header" className="flex flex-col md:flex-row items-start lg:items-end gap-x-12 gap-y-8 pt-12 md:pt-28 md:pb-20">
      <div className="max-md:text-center lg:col-span-6">
        <Eyebrow>{city}</Eyebrow>
        <h1 className="my-5 text-balance text-3xl leading-tight font-extrabold xs:text-4xl md:text-5xl lg:text-6xl">
          <span className="sr-only">
            {name} {is}{' '}
          </span>
          {role},<br />
          <em className="bg-linear-to-t from-accent to-accent/75 bg-clip-text text-transparent -ml-2 md:ml-0 not-italic tracking-tighter whitespace-nowrap box-decoration-clone">{specialty}</em>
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
        <p className="mb-11 text-xl md:text-2xl leading-normal text-ink-soft">{tagline}</p>
        <p className="flex flex-wrap items-center gap-5 max-md:grid max-md:grid-cols-2 max-md:gap-3">
          <Button href="#contact">{getInTouch}</Button>
          <Button download href={cvPdf} variant="ghost">
            {cvPdfLabel}
          </Button>
        </p>
      </div>
      {/* one portrait everywhere: a red disc and the photo, cut by the same round bottom so the shoulders stay in the disc while the head rises above it, the card leans toward the pointer in 3D, the frame stays still to measure the pointer */}
      <div className="w-40 self-center perspective-midrange max-md:order-first md:w-full md:max-w-80 md:justify-self-center lg:col-span-5 lg:max-w-md lg:justify-self-end" data-portrait>
        <div className="relative mx-auto w-5/6" data-tilt>
          <div className="absolute inset-x-0 bottom-0 aspect-square rounded-full bg-linear-to-t from-accent to-accent/75" />
          <div className="relative overflow-hidden rounded-b-full">
            <img alt={name} className="block h-auto portrait-photo" height="800" src="/me/photo.webp" width="800" />
          </div>
        </div>
      </div>
    </Container>
  )
}
