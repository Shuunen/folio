import { cityPhotos, type CityName, type JourneyRow, type RowDelays } from '../site/journey.ts'
import './journey-city.css'
import './journey-row.css'

type JourneyCityProps = { city: CityName; delays: RowDelays; has: Extract<JourneyRow, { kind: 'city' }>['has'] }

/**
 * Show a city band, a pill with a photo of the city behind its name: it sharpens into an eye under the pointer, a click turns it into a big circle that shrinks a little under the pointer, and another click back into a pill. It folds away in a view where nothing happens in the city.
 * @param props - the city and what happens there
 * @param props.delays - the delay of the band on the page, it sets when the band rises, in each view, as the page builds itself, its paper stays put so the rail never shows behind it
 * @param props.city - the city lived in
 * @param props.has - whether the jobs, the side projects and the studies of the page have something in the city
 * @returns the band
 */
export function JourneyCity({ delays, city, has }: JourneyCityProps) {
  const photo = cityPhotos[city]
  const folds = (['education', 'perso', 'work'] as const).filter(view => !has[view]).join(' ')
  return (
    <li data-component="JourneyCity" data-folds={folds} data-kind="city" className="journey-row">
      <div>
        <div className="journey-city-band relative flex bg-paper py-9 max-md:pb-0">
          <button
            aria-pressed="false"
            style={delays}
            className="journey-delay group relative block h-20 w-full animate-rise cursor-pointer transition-all duration-500 ease-out aria-pressed:h-72 aria-pressed:w-72 md:h-24 md:w-90 md:aria-pressed:h-90 md:aria-pressed:w-90"
            data-journey-city
            type="button"
          >
            <span className="journey-shape absolute inset-0 overflow-hidden bg-night transition-all duration-500 ease-out group-hover:-inset-y-3 group-aria-pressed:group-hover:inset-y-0">
              <img alt="" className="absolute inset-0 size-full object-cover" height="733" loading="lazy" src={photo.image} width="1100" />
              <span className="absolute inset-0 bg-night/55" />
              <span className="journey-city-name absolute inset-0 flex items-center justify-center heading text-2xl font-bold text-white">{city}</span>
            </span>
          </button>
        </div>
      </div>
    </li>
  )
}
