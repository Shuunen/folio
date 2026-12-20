# Apps

How a tool from another repository comes into folio, and how it is built here.

folio is **not a monorepo of apps**. A tool that fits in a page of the portfolio becomes a folder of the site, `src/apps/<name>/`, served at `/<lang>/apps/<name>/`. No `package.json`, no Vite, no workspace package, no service worker, and no React in the browser.

The first one is `regex-converter`, use it as the reference.

## What an app is

A mini-app inside the site. It is built with the same pieces as the rest of the site:

| Piece            | Where it lives                       | What it does                                                      |
| ---------------- | ------------------------------------ | ----------------------------------------------------------------- |
| Page shell       | `src/pages/[lang]/apps/<name>.astro` | Fetches nothing, calls the page component, plugs the script       |
| Components       | `src/apps/<name>/*.tsx`              | Markup, rendered at build time, never hydrated (no `client:*`)    |
| Helpers and data | `src/apps/<name>/converter.ts`-like  | Pure logic, labels in each language, sample data. Tested to 100%  |
| Browser glue     | `src/apps/<name>/script.ts`          | Reads the DOM through `data-*`, calls the helpers, writes the DOM |
| Tests            | `src/apps/<name>/*.test.ts`          | Next to the code they test                                        |

The rule that keeps it static: **React runs at build time only**. Anything that reacts to the visitor lives in `script.ts`, which holds no logic of its own, only the wiring between the DOM and the tested helpers. That is why a `useState` of the original app becomes a pure function plus a few listeners.

## Bringing a project in

No `git subtree`, no history import, no mirror towards the original repository. The original repository stays where it is, and folio gets a rewrite of the code, not a copy of the history.

1. **Read the original.** List what it does, its state, its URL parameters, its storage. Decide what is dropped (a service worker, a design system, a router that a single page does not need).
2. **Create `src/apps/<name>/`.** One folder, flat, kebab-case files.
3. **Write the helpers first** (`converter.ts`-like): types, defaults, labels for `en` and `fr`, and the pure functions the app is made of. Tests next to them, as `<unit>.test.ts`. Port the tests of the original when it has some.
4. **Write the components.** One component per file, a `data-component="PascalName"` on the root (a test enforces it, it also scans `src/apps/*`), standard Tailwind scale and the tokens of `src/styles/site.css` (`ink`, `paper`, `accent`, `card`, `rule`), no arbitrary values. Mark each behaviour hook with a `data-*` attribute. A row that the script adds is rendered once in a `<template>`.
5. **Write `script.ts`.** Query the elements by `data-*` and do nothing if one is missing. Never `x!`, throw with a message. Keep it under a screen: if it grows, the logic belongs in the helpers.
6. **Add the page** `src/pages/[lang]/apps/<name>.astro`, based on the one of `regex-converter`: `getStaticPaths` over `languages`, the `Site` layout with `path="apps/<name>/"`, and the script imported in a `<script>` tag.
7. **Link it from the portfolio.** In `src/site/projects.ts`, give the project `app: '/apps/<name>/'`. A path starting with a slash is a tool of the site, `timeline.ts` puts the language in front of it. A full address stays as it is, for an app hosted elsewhere.
8. **Run `pnpm check`**, then look at the page in a browser, in the light and the dark theme, with the keyboard and on a phone.

## Conventions that apply

- The coverage is 100% on everything but the scripts, `src/scripts/**` and `src/apps/*/script.ts`. A script is checked in a real browser.
- Dependency versions live in the `catalog:` block of `pnpm-workspace.yaml`. An app brings no dependency of its own, a new one is added to the root `package.json`.
- Absent values are `undefined`, never `null`, except when reading parsed JSON or a URL.
- The state of an app that is worth sharing goes in the query string (`?rules=...` for the regex converter), written with `history.replaceState`, so a link restores it.

## What was dropped from regex-converter, and why

- **The PWA** (service worker, manifest, install icons, offline): a page of the site is not an installable app, and a service worker on the whole origin would cache the portfolio.
- **`@shuunen/ui` and `@shuunen/config`**: they existed to share components and Vite config between apps. The shared components now live in `src/components/`.
- **The typewriter animation of the title**: it needed `motion`, and so React in the browser.
- **The original Netlify site and its domain**: the page is served by the site, the old site stays disconnected from the code.

## Not done yet

- The ones still to bring in: the other projects listed in `src/site/projects.ts` that have an app.
- A redirect from the old address of an app, if one is published.
- An app that needs more than a script and a few helpers (a router, a store, a large state) may be the signal that it should stay in its own repository, linked from the portfolio with a full address.
