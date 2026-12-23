import type { CityName } from './journey.ts'

/** a side project placed by hand, its year is the one that sits best between the jobs, not always the one of its first commit */
type Side = { repo: string; title: string; year: number }

/** one place of the story: a city band, a side project or a step of the career, a step being the `id` of a `journey` row of the resume */
export type Source = { city: CityName } | { side: Side } | { step: string }

/** the story, newest first: the side projects are slotted between the jobs, never two in a row, the steps themselves (the text, the years, the employers) are written in the resumes */
export const story: Source[] = [
  { city: 'Strasbourg' },
  { side: { repo: 'invest', title: 'Invest', year: 2026 } },
  { step: 'eu-lisa' },
  { side: { repo: 'ts-result-comparison', title: 'TS Result Comparison', year: 2025 } },
  { step: 'batvoice-ai' },
  { side: { repo: 'validation-lib-comparison', title: 'Validation Lib Comparison', year: 2024 } },
  { step: 'collectif-energie' },
  { side: { repo: 'user-scripts', title: 'User Scripts', year: 2024 } },
  { step: 'institut-astree' },
  { side: { repo: 'jozzo', title: 'Jozzo', year: 2023 } },
  { step: 'amundi-wesave' },
  { side: { repo: 'ging', title: 'GING', year: 2022 } },
  { step: 'unow' },
  { side: { repo: 'recipes', title: 'Recipes', year: 2020 } },
  { step: 'euro-information' },
  { side: { repo: 'goals', title: 'Goals', year: 2018 } },
  { city: 'Nantes' },
  { step: 'verlingue-immobilier' },
  { side: { repo: 'repo-checker', title: 'Repo Checker', year: 2018 } },
  { step: 'auchan' },
  { side: { repo: 'stuff-finder', title: 'Stuff Finder', year: 2018 } },
  { step: 'enedis' },
  { side: { repo: 'what-now', title: 'What Now', year: 2017 } },
  { step: 'systeme-u' },
  { side: { repo: 'image-compare', title: 'Image Compare', year: 2017 } },
  { step: 'cipav' },
  { side: { repo: 'flood-it', title: 'Flood It', year: 2016 } },
  { city: 'Rennes' },
  { step: 'optus' },
  { side: { repo: 'snippets', title: 'Snippets', year: 2015 } },
  { step: 'amdocs' },
  { side: { repo: 'regex-converter', title: 'Regex Converter', year: 2014 } },
  { step: 'ouest-france' },
  { step: 'ademe' },
  { step: 'master-2' },
  { city: 'Mayenne' },
  { step: 'paul-pyronnet-institut' },
  { side: { repo: 'logo-tester', title: 'Logo Tester', year: 2011 } },
  { step: 'master-1' },
  { step: 'defense-clubs' },
  { step: 'bachelor' },
  { step: 'france-titres' },
  { step: 'iut-laval' },
]
