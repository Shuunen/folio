import type { Shape } from './eras.ts'
import type { Language } from './language.ts'

/** the colors of an item, used by the most recent eras */
export type Palette = { accent: string; bg: string; glow: string }

/** a picture of a project, shown on a device */
type Shot = { image: string; label?: string; position?: string; shape: Shape; surface?: string }

/** a personal project shown in the gallery */
export type Project = {
  /** the url of the hosted app, when there is one */
  app?: string
  description: Record<Language, string>
  name: string
  palette: Palette
  shots: readonly Shot[]
  /** the month of the first commit, as YYYY-MM */
  since: string
}

/** the personal projects that have a picture, the others are listed as links */
export const projects: readonly Project[] = [
  {
    description: { en: 'Portfolio tracker PWA, offline-first.', fr: 'Suivi de portefeuille, PWA hors ligne.' },
    name: 'invest',
    palette: { accent: '#5eead4', bg: '#07485a', glow: '#22d3ee' },
    shots: [{ image: '/projects/invest.jpg', position: 'left top', shape: 'laptop' }],
    since: '2026-04',
  },
  {
    description: { en: 'Test how your logo and icon look in different scenarios.', fr: 'Tester son logo et son icône en situation.' },
    name: 'logo-tester',
    palette: { accent: '#f43f8e', bg: '#0f1a33', glow: '#22c3d6' },
    shots: [{ image: '/projects/logo-tester.jpg', shape: 'laptop' }],
    since: '2026-07',
  },
  {
    description: { en: 'A color sort puzzle game.', fr: 'Un puzzle de tri de couleurs.' },
    name: 'jozzo',
    palette: { accent: '#fbbf24', bg: '#1a1a22', glow: '#a855f7' },
    shots: [
      { image: '/projects/jozzo.gif', shape: 'laptop' },
      { image: '/projects/jozzo-mobile.jpg', label: 'mobile', shape: 'phone', surface: '#f3f3f3' },
    ],
    since: '2023-09',
  },
  {
    description: { en: 'Visualize and reach your goals.', fr: 'Visualiser et atteindre ses objectifs.' },
    name: 'goals',
    palette: { accent: '#ffd9e3', bg: '#6b2a3f', glow: '#ff9ab5' },
    shots: [{ image: '/projects/goals.jpg', shape: 'laptop' }],
    since: '2020-05',
  },
  {
    description: { en: 'My personal recipe collection, in French.', fr: 'Mes recettes de cuisine, en français.' },
    name: 'recipes',
    palette: { accent: '#fff0b8', bg: '#6b4a05', glow: '#ffc933' },
    shots: [{ image: '/projects/recipes.gif', shape: 'laptop' }],
    since: '2020-04',
  },
  {
    description: { en: 'Minimalist task coach.', fr: 'Coach de tâches minimaliste.' },
    name: 'what-now',
    palette: { accent: '#93c5fd', bg: '#0f1d3a', glow: '#3b82f6' },
    shots: [{ image: '/projects/what-now.gif', shape: 'phone', surface: '#0f1d3a' }],
    since: '2019-06',
  },
  {
    description: { en: 'Sorting things is pointless if you can’t find them afterwards.', fr: 'Ranger ne sert à rien si on ne retrouve pas ses affaires.' },
    name: 'stuff-finder',
    palette: { accent: '#ffe2a3', bg: '#5a3b0a', glow: '#ffb44d' },
    shots: [
      { image: '/projects/stuff-finder.jpg', shape: 'laptop' },
      { image: '/projects/stuff-finder-mobile.jpg', label: 'mobile', shape: 'phone' },
    ],
    since: '2019-02',
  },
  {
    description: { en: 'A flood it game.', fr: 'Un jeu de flood-it.' },
    name: 'flood-it',
    palette: { accent: '#ff2d95', bg: '#1f4a47', glow: '#3dd6c6' },
    shots: [{ image: '/projects/flood-it.jpg', shape: 'phone', surface: '#2f5050' }],
    since: '2017-03',
  },
  {
    description: { en: 'My personal configs, snippets and manuals.', fr: 'Mes configs, snippets et manuels personnels.' },
    name: 'snippets',
    palette: { accent: '#ffc2e2', bg: '#54143a', glow: '#c2418a' },
    shots: [{ image: '/projects/snippets.jpg', position: 'left top', shape: 'laptop' }],
    since: '2015-11',
  },
  {
    app: 'https://regex-converter.romain.cloud',
    description: { en: 'Apply successive regex substitutions to a text.', fr: 'Applique des substitutions regex successives à un texte.' },
    name: 'regex-converter',
    palette: { accent: '#5eead4', bg: '#0d3b66', glow: '#3b82f6' },
    shots: [{ image: '/projects/regex-converter.svg', shape: 'laptop' }],
    since: '2015-10',
  },
]

/** the colors of each company, and a line about the work done there */
export const companies: Record<string, { note: Record<Language, string>; palette: Palette }> = {
  'logo-alyotech': {
    note: { en: 'SINOE redesign for ADEME, AccessiWeb Bronze certification.', fr: 'Refonte du site SINOE de l’ADEME, certification AccessiWeb Bronze.' },
    palette: { accent: '#ffd9a8', bg: '#5a2d0b', glow: '#ff9a3d' },
  },
  'logo-amdocs': {
    note: { en: 'Front-end lead of the main project, two years.', fr: 'Responsable front-end du projet principal, deux ans.' },
    palette: { accent: '#9bffd6', bg: '#123f33', glow: '#2dd4a0' },
  },
  'logo-amundi': {
    note: { en: 'Co-tech lead of a team of 4, migration to TypeScript.', fr: 'Co-lead tech d’une équipe de 4 personnes, migration vers TypeScript.' },
    palette: { accent: '#7fd1ff', bg: '#0a3562', glow: '#1fa0ff' },
  },
  'logo-batvoice': {
    note: { en: 'Complete migration of the application from Vue 2 to Vue 3.', fr: 'Migration complète de l’application de Vue 2 vers Vue 3.' },
    palette: { accent: '#ff7ad9', bg: '#25125a', glow: '#8a5cff' },
  },
  'logo-collectif-energie': {
    note: { en: 'Tech lead of a team of 6 around a monorepo.', fr: 'Lead tech d’une équipe de 6 personnes autour d’un monorepo.' },
    palette: { accent: '#d7ff5a', bg: '#07432f', glow: '#1fd18b' },
  },
  'logo-eu-lisa': {
    note: { en: 'Tech lead of a team of 8 developers, involved in the recruitment.', fr: 'Lead tech d’une équipe de 8 développeurs, participation au recrutement.' },
    palette: { accent: '#ffd34d', bg: '#0a2a5e', glow: '#2f6bff' },
  },
  'logo-euro-information': {
    note: { en: 'A component catalog to centralise the UI and UX of all web projects.', fr: 'Un catalogue de composants pour centraliser l’UI et l’UX de tous les projets web.' },
    palette: { accent: '#ffb07a', bg: '#0d2f80', glow: '#3b82ff' },
  },
  'logo-jouve': {
    note: { en: 'Pages and modules shipped to production for ANTS and the Defence clubs federation.', fr: 'Pages et modules livrés en production pour l’ANTS et la fédération des clubs de la Défense.' },
    palette: { accent: '#e0ccff', bg: '#34186a', glow: '#9b6bff' },
  },
  'logo-niji': {
    note: { en: 'Five client front-ends delivered in twenty months.', fr: 'Cinq front-ends clients livrés en vingt mois.' },
    palette: { accent: '#ffb3c7', bg: '#55102b', glow: '#ff3d7f' },
  },
  'logo-ouest-france': {
    note: { en: 'Drupal 7 redesign of a national news site, 3 themes delivered.', fr: 'Refonte Drupal 7 d’un site d’information national, 3 thèmes livrés.' },
    palette: { accent: '#ffffff', bg: '#0b2b66', glow: '#4a90ff' },
  },
}

/** the colors of the items that have no palette of their own */
export const neutralPalette: Palette = { accent: '#ffb07a', bg: '#071a31', glow: '#0d5fb0' }

/** the colors of the education items */
export const educationPalette: Palette = { accent: '#ffe2a3', bg: '#4a3820', glow: '#f5b942' }
