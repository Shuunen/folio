import type { Language } from './language.ts'

/** a picture of a project */
type Shot = { image: string; position?: string; surface?: string }

/** a personal project shown on the page */
export type Project = {
  /** the url of the hosted app, when there is one */
  app?: string
  description: Record<Language, string>
  name: string
  shots: readonly Shot[]
  /** the month of the first commit, as YYYY-MM */
  since: string
}

/** the personal projects, each one with a picture or an animated demo */
export const projects: readonly Project[] = [
  {
    description: { en: 'Portfolio tracker PWA, offline-first.', fr: 'Suivi de portefeuille, PWA hors ligne.' },
    name: 'invest',
    shots: [{ image: '/projects/invest.jpg', position: 'left top' }],
    since: '2026-04',
  },
  {
    description: { en: 'Test how your logo and icon look in different scenarios.', fr: 'Tester son logo et son icône en situation.' },
    name: 'logo-tester',
    shots: [{ image: '/projects/logo-tester.jpg' }],
    since: '2026-07',
  },
  {
    description: { en: 'A color sort puzzle game.', fr: 'Un puzzle de tri de couleurs.' },
    name: 'jozzo',
    shots: [{ image: '/projects/jozzo-mobile.jpg', surface: '#f3f3f3' }],
    since: '2023-09',
  },
  {
    description: { en: 'Visualize and reach your goals.', fr: 'Visualiser et atteindre ses objectifs.' },
    name: 'goals',
    shots: [{ image: '/projects/goals.jpg' }],
    since: '2020-05',
  },
  {
    description: { en: 'My personal recipe collection, in French.', fr: 'Mes recettes de cuisine, en français.' },
    name: 'recipes',
    shots: [{ image: '/projects/recipes.gif' }],
    since: '2020-04',
  },
  {
    description: { en: 'Minimalist task coach.', fr: 'Coach de tâches minimaliste.' },
    name: 'what-now',
    shots: [{ image: '/projects/what-now.gif', surface: '#0f1d3a' }],
    since: '2019-06',
  },
  {
    description: { en: 'Sorting things is pointless if you can’t find them afterwards.', fr: 'Ranger ne sert à rien si on ne retrouve pas ses affaires.' },
    name: 'stuff-finder',
    shots: [{ image: '/projects/stuff-finder.jpg' }],
    since: '2019-02',
  },
  {
    description: { en: 'A flood it game.', fr: 'Un jeu de flood-it.' },
    name: 'flood-it',
    shots: [{ image: '/projects/flood-it.jpg', surface: '#2f5050' }],
    since: '2017-03',
  },
  {
    description: { en: 'My personal configs, snippets and manuals.', fr: 'Mes configs, snippets et manuels personnels.' },
    name: 'snippets',
    shots: [{ image: '/projects/snippets.jpg', position: 'left top' }],
    since: '2015-11',
  },
  {
    app: 'https://regex-converter.romain.cloud',
    description: { en: 'Apply successive regex substitutions to a text.', fr: 'Applique des substitutions regex successives à un texte.' },
    name: 'regex-converter',
    shots: [{ image: '/projects/regex-converter.svg' }],
    since: '2015-10',
  },
  {
    app: 'https://pokemon-gba-hack-comparison.netlify.app',
    description: { en: 'Compare 100+ Pokémon GBA ROM hacks: rankings, difficulty, grind, comfort, visuals, stability.', fr: 'Comparatif de plus de 100 hacks ROM Pokémon GBA : classement, difficulté, grind, confort, visuel, stabilité.' },
    name: 'pokemon-gba-hack-comparison',
    shots: [{ image: '/projects/pokemon-gba-hack-comparison.jpg' }],
    since: '2026-11',
  },
  {
    description: { en: 'Some comparison and benchmark for validation libraries.', fr: 'Comparatif et benchmark de bibliothèques de validation.' },
    name: 'validation-lib-comparison',
    shots: [{ image: '/projects/validation-lib-comparison.svg' }],
    since: '2026-11',
  },
  {
    app: 'https://image-compare.netlify.app',
    description: { en: 'Compare two images side by side with a draggable slider.', fr: 'Comparer deux images côte à côte avec un curseur à glisser.' },
    name: 'image-compare',
    shots: [{ image: '/projects/image-compare.svg' }],
    since: '2026-07',
  },
  {
    description: { en: 'Comparison of different TypeScript result pattern libraries.', fr: 'Comparatif de bibliothèques TypeScript du pattern result.' },
    name: 'ts-result-comparison',
    shots: [{ image: '/projects/ts-result-comparison.svg' }],
    since: '2025-02',
  },
  {
    app: 'https://shuunen-ging.netlify.app',
    description: { en: 'GING Is Not Gantt, but kind of.', fr: 'GING n’est pas un Gantt, mais presque.' },
    name: 'ging',
    shots: [{ image: '/projects/ging.svg' }],
    since: '2022-01',
  },
  {
    description: { en: 'Maintain order in repositories chaos.', fr: 'Garder de l’ordre dans le chaos des dépôts.' },
    name: 'repo-checker',
    shots: [{ image: '/projects/repo-checker.svg' }],
    since: '2019-05',
  },
  {
    description: { en: 'Scripts I made to enhance my daily web experience.', fr: 'Des scripts pour améliorer mon quotidien sur le web.' },
    name: 'user-scripts',
    shots: [{ image: '/projects/user-scripts.gif' }],
    since: '2018-12',
  },
]

/** a figure shown on the card of a job, like 8 developers */
type Metric = { label: Record<Language, string>; value: string }

/** a headline for the card of a job, a figure, a line about the work done at each company, and a screenshot of what was built there when there is one */
export const companies: Record<string, { headline?: Record<Language, string>; metric?: Metric; note: Record<Language, string>; shot?: { image: string; position?: string } }> = {
  'logo-alyotech': {
    note: { en: 'SINOE redesign for ADEME, AccessiWeb Bronze certification.', fr: 'Refonte du site SINOE de l’ADEME, certification AccessiWeb Bronze.' },
    shot: { image: '/work/ademe-01-w800.avif' },
  },
  'logo-amdocs': {
    note: { en: 'Front-end lead of the main project, two years.', fr: 'Responsable front-end du projet principal, deux ans.' },
    shot: { image: '/work/optus-01-w800.avif' },
  },
  'logo-amundi': {
    headline: { en: 'A fully typed application', fr: 'Une application entièrement typée' },
    metric: { label: { en: 'people', fr: 'personnes' }, value: '4' },
    note: { en: 'Co-tech lead of a team of 4, migration to TypeScript.', fr: 'Co-lead tech d’une équipe de 4 personnes, migration vers TypeScript.' },

    shot: { image: '/work/wesave-01-w800.avif' },
  },
  'logo-batvoice': {
    headline: { en: 'Vue 2 to Vue 3, no breakage', fr: 'Vue 2 vers Vue 3, sans casse' },
    metric: { label: { en: 'people', fr: 'personnes' }, value: '3' },
    note: { en: 'Complete migration of the application from Vue 2 to Vue 3.', fr: 'Migration complète de l’application de Vue 2 vers Vue 3.' },

    shot: { image: '/work/batvoice.svg' },
  },
  'logo-collectif-energie': {
    headline: { en: 'One monorepo, six people aligned', fr: 'Un seul monorepo, six personnes alignées' },
    metric: { label: { en: 'people', fr: 'personnes' }, value: '6' },
    note: { en: 'Tech lead of a team of 6 around a monorepo.', fr: 'Lead tech d’une équipe de 6 personnes autour d’un monorepo.' },
    shot: { image: '/work/collectif-energie-01-w800.avif' },
  },
  'logo-eu-lisa': {
    headline: { en: 'Tech lead, European applications', fr: 'Lead tech, applications européennes' },
    metric: { label: { en: 'developers led', fr: 'développeurs encadrés' }, value: '8' },
    note: { en: 'Tech lead of a team of 8 developers, involved in the recruitment.', fr: 'Lead tech d’une équipe de 8 développeurs, participation au recrutement.' },

    shot: { image: '/work/eulisa.svg' },
  },
  'logo-euro-information': {
    note: { en: 'A component catalog to centralise the UI and UX of all web projects.', fr: 'Un catalogue de composants pour centraliser l’UI et l’UX de tous les projets web.' },
    shot: { image: '/work/lyf-02-w800.avif' },
  },
  'logo-jouve': {
    note: { en: 'Pages and modules shipped to production for ANTS and the Defence clubs federation.', fr: 'Pages et modules livrés en production pour l’ANTS et la fédération des clubs de la Défense.' },
    shot: { image: '/work/ants-01-w800.avif', position: 'center top' },
  },
  'logo-niji': {
    note: { en: 'Five client front-ends delivered in twenty months.', fr: 'Cinq front-ends clients livrés en vingt mois.' },
    shot: { image: '/work/enedis-01-w800.avif' },
  },
  'logo-ouest-france': {
    note: { en: 'Drupal 7 redesign of a national news site, 3 themes delivered.', fr: 'Refonte Drupal 7 d’un site d’information national, 3 thèmes livrés.' },
    shot: { image: '/work/ouest-france-01-w800.avif' },
  },
}
