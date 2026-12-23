/** a screenshot for the card of a client of the timeline */
type RowShot = { image: string; position?: string }

/** the screenshots of the clients, by the key of their line of the timeline: the ones I made for the work of the resume, then the home page of the others as it looks today */
export const rowShots: Readonly<Record<string, RowShot>> = {
  ademe: { image: '/work/ademe-01-w800.avif' },
  amdocs: { image: '/work/amdocs-01-w800.avif' },
  auchan: { image: '/work/auchan-01-w800.avif' },
  cipav: { image: '/work/cipav-01-w800.avif' },
  'defense-clubs': { image: '/work/federation-defense-01-w800.avif' },
  enedis: { image: '/work/enedis-01-w800.avif' },
  'france-titres': { image: '/work/ants-01-w800.avif', position: 'center top' },
  optus: { image: '/work/optus-01-w800.avif' },
  'systeme-u': { image: '/work/systeme-u-01-w800.avif' },
  'verlingue-immobilier': { image: '/work/verlingue-01-w800.avif' },
}

/** the home page of the schools and of the organisations of the certificates, by their name in the resume, shown on the card of their lines */
export const studyShots: Readonly<Record<string, string>> = {
  'IIA Laval': '/schools/iia-01-w800.avif',
  'IUT Laval': '/schools/iut-laval-01-w800.avif',
  'IUT de Laval': '/schools/iut-laval-01-w800.avif',
  'Institut Astree': '/schools/astree-01-w800.avif',
  'Paul Pyronnet Institut': '/schools/paul-pyronnet-01-w800.avif',
  Unow: '/schools/unow-01-w800.avif',
}
