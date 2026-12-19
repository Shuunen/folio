import { cityPhotos, type CityName } from '../site/journey.ts'

type JourneyCreditsProps = { note: string; title: string }

const cities = Object.keys(cityPhotos) as CityName[]

/**
 * Show the credits of the photos behind the city bands, with the licence when it asks for one.
 * @param props - the title of the list and the note about the crop
 * @param props.note - the note about the crop
 * @param props.title - the title of the list
 * @returns the credits
 */
export function JourneyCredits({ note, title }: JourneyCreditsProps) {
  return (
    <section data-component="JourneyCredits" className="mt-12 border-t border-rule pt-6 text-sm text-ink-soft">
      <h2 className="heading font-bold text-base text-ink">{title}</h2>
      <p className="mt-1">{note}</p>
      <ul className="mt-3 grid gap-1">
        {cities.map(city => {
          const { author, licence, source, url } = cityPhotos[city]
          return (
            <li key={city}>
              {city} ·
              <a className="link-line" href={url} rel="noopener noreferrer" target="_blank">
                {author}, {source}
              </a>
              {licence !== undefined && (
                <>
                  {', '}
                  <a className="link-line" href={licence.url} rel="noopener noreferrer" target="_blank">
                    {licence.name}
                  </a>
                </>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
