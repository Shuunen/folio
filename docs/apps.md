# Apps

How a tool from another repository comes into folio, and how it is built here.

folio is **not a monorepo of apps**. A tool that fits in a page of the portfolio becomes a folder of the site, `src/apps/<name>/`, served at `/<lang>/apps/<name>/`. No `package.json`, no Vite, no workspace package, no service worker of its own (the site is going to have one, see « PWA »), and no React in the browser.

The first one is `regex-converter`, use it as the reference.

## What an app is

A mini-app inside the site. It is built with the same pieces as the rest of the site:

| Piece            | Where it lives                      | What it does                                                      |
| ---------------- | ----------------------------------- | ----------------------------------------------------------------- |
| Registration     | `src/apps/<name>/app.ts`            | Gives the site the page component and the title in each language  |
| Components       | `src/apps/<name>/*.tsx`             | Markup, rendered at build time, never hydrated (no `client:*`)    |
| Helpers and data | `src/apps/<name>/converter.ts`-like | Pure logic, labels in each language, sample data. Tested to 100%  |
| Browser glue     | `src/apps/<name>/script.ts`         | Reads the DOM through `data-*`, calls the helpers, writes the DOM |
| Tests            | `src/apps/<name>/*.test.ts`         | Next to the code they test                                        |

The rule that keeps it static: **React runs at build time only**. Anything that reacts to the visitor lives in `script.ts`, which holds no logic of its own, only the wiring between the DOM and the tested helpers. That is why a `useState` of the original app becomes a pure function plus a few listeners.

## Bringing a project in

No `git subtree`, no history import, no mirror towards the original repository. The original repository stays where it is, and folio gets a rewrite of the code, not a copy of the history.

1. **Read the original.** List what it does, its state, its URL parameters, its storage. Decide what is dropped (a service worker, a design system, a router that a single page does not need).
2. **Create `src/apps/<name>/`.** One folder, flat, kebab-case files.
3. **Write the helpers first** (`converter.ts`-like): types, defaults, labels for `en` and `fr`, and the pure functions the app is made of. Tests next to them, as `<unit>.test.ts`. Port the tests of the original when it has some.
4. **Write the components.** One component per file, a `data-component="PascalName"` on the root (a test enforces it, it also scans `src/apps/*`), standard Tailwind scale and the tokens of `src/styles/site.css` (`ink`, `paper`, `accent`, `card`, `rule`), no arbitrary values. Mark each behaviour hook with a `data-*` attribute. A row that the script adds is rendered once in a `<template>`.
5. **Write `script.ts`.** Query the elements by `data-*` and do nothing if one is missing. Never `x!`, throw with a message. Keep it under a screen: if it grows, the logic belongs in the helpers.
6. **Register the tool** with `src/apps/<name>/app.ts`, which exports `app: App` (see `app-type.ts`): the page component and its title in each language. Nothing else: no file in `src/pages/`. The routes `src/pages/[lang]/apps/[app].astro` and `src/pages/apps/[app].astro` are generic, they find every `src/apps/*/app.ts` by themselves, build `/<lang>/apps/<name>/` for each language, and load `script.ts` on that page only.
7. **The address to share is generic too.** `/apps/<name>/` is built for every tool by `src/pages/apps/[app].astro` (it uses the `src/layouts/redirect.astro` layout, like the root of the site): a visitor is sent to `/fr/apps/<name>/` or `/en/apps/<name>/` according to the language of their browser, english when it is unknown, and the query string is kept (so a link that carries `?rules=...` still works). This is the address to give to the outside world, the old repository and the GitHub settings link to it.
8. **Link it from the portfolio.** Add the project to `src/site/projects.ts` under the same name as the folder of the tool. Its link to the page is derived from the registry, in the language of the page, nothing to write. A project hosted elsewhere keeps its `app` with a full address.
9. **Run `pnpm check`**, then look at the page in a browser, in the light and the dark theme, with the keyboard and on a phone.
10. **Archive the original project**, once everything above works and is deployed. Each of these acts on another repository, do them one at a time and in this order:
    1. **Check the new address.** `https://romain.cloud/apps/<name>/` redirects to the page of the language of the browser, and the tool works there.
    2. **Add an archive notice to the README of the original project**, in a new section right under its logo or banner. Title it « Projet archivé » (or « Archived project »), say that the development of the tool continues in folio, and link the repository of folio (`https://github.com/Shuunen/folio`) and the new address of the web app.
    3. **Update every address of the web app in that README** (badges, « live » links, screenshots links): they all pointed to the old Netlify site, they now point to `https://romain.cloud/apps/<name>/`.
    4. **Commit and push** on the default branch of the original project.
    5. **Update the address in the GitHub settings** of the original project: the website field of the « About » section holds the old address too, and so may `homepage` in its `package.json`.
    6. **Before archiving, clean up.** No open pull request (close the ones that are obsolete and delete their branch), and no open security alert (Dependabot, code scanning, secret scanning): fix them, or dismiss them with a reason. Look at the open issues too, and close or move the ones that still matter.
    7. **Archive the repository** on GitHub (Settings, then « Archive this repository »).
    8. **Deal with the old Netlify site**: disconnect it from the repository, or make it redirect to the new address (see `docs/hosting.md`).

## Conventions that apply

- The coverage is 100% on everything but the scripts, `src/scripts/**` and `src/apps/*/script.ts`. A script is checked in a real browser.
- Dependency versions live in the `catalog:` block of `pnpm-workspace.yaml`. An app brings no dependency of its own, a new one is added to the root `package.json`.
- Absent values are `undefined`, never `null`, except when reading parsed JSON or a URL.
- The state of an app that is worth sharing goes in the query string (`?rules=...` for the regex converter), written with `history.replaceState`, so a link restores it.

## PWA

folio is going to become a PWA: installable, and working offline. This is a goal, **not done yet**. Today the root of the repository only holds the pieces (`public/manifest.webmanifest`, the icons, `public/logo.svg`, the `build:assets` script and `@vite-pwa/assets-generator`), and the site links no manifest and registers no service worker.

What it means for the apps, so they are ready when it lands:

- **One manifest and one service worker for the whole origin.** The pages `/<lang>/apps/<name>/` are covered by the one of the site, so a tool works offline with the portfolio. An app never registers a service worker, and never brings a manifest.
- **The caches belong to the site.** The pages and the assets of a tool (its script is a chunk of the build) are precached with the rest. A tool that fetches data from elsewhere has to say how it behaves offline.
- **The origin is shared.** Two tools that store data in `localStorage` or IndexedDB share the same space: prefix every key with the name of the tool (`regex-converter:...`). The regex converter stores nothing, its state is in the link.
- **Headers.** `sw.js` must be served with `Cache-Control: no-cache`, and Netlify serves `manifest.webmanifest` as `application/octet-stream`, it needs `Content-Type: application/manifest+json` in `public/_headers` (see `docs/hosting.md`).

## What was dropped from regex-converter, and why

- **Its own PWA** (service worker, manifest, install icons, offline): an app that is a page of the site does not get a second manifest or a second service worker. Installing and working offline will come from the PWA of the site itself, see « PWA ».
- **`@shuunen/ui` and `@shuunen/config`**: they existed to share components and Vite config between apps. The shared components now live in `src/components/`.
- **The typewriter animation of the title**: it needed `motion`, and so React in the browser.
- **The original Netlify site and its domain**: the page is served by the site, the old site stays disconnected from the code.

## Not done yet

- The PWA of the site (see « PWA »): the manifest linked from the layout, a service worker, and the headers.
- The ones still to bring in: the other projects listed in `src/site/projects.ts` that have an app.
- The archiving (step 10) of the original `regex-converter` repository.
- An app that needs more than a script and a few helpers (a router, a store, a large state) may be the signal that it should stay in its own repository, linked from the portfolio with a full address.
