# Changelog

All notable changes to this project are documented in this file.

## [Unreleased]

### Changed

- Redesign the portfolio after jonnyczar.com: one vertical page, a floating pill nav, a three-line hero with a cut-out photo, a band of company logos, figure cards, and a work and side projects section with a sticky side menu and big white stories
- Drop the gallery, the eras and the scroll helpers with their tests, and the unused mockups
- Show on each work card the logo, the title, the note, three key achievements, a screenshot and an info bar with company, place, contract and period
- Make the hero responsive: the photo keeps a minimum height on short screens, and on a narrow screen it follows the text without a hole
- Replace the end line with a real footer: the person, the navigation, the ways to reach me, then the legal details of Humacode (EURL, SIREN, RCS Paris, SIRET, VAT, NAF/APE, head office), the publication director, the host and the email in clear
- Keep the contact buttons apart when they wrap on two lines, and drop the parentheses around HTML and PDF

### Added

- Add the screenshots of the work cards as 800px AVIF files, and redraw the Batvoice and eu-LISA ones as light SVG files (eu-LISA is about 92 KB)
- Hide the HumaCode profile from the contact links of the page, the resumes keep it

### Fixed

- Type-check the Astro pages in `lint:types` with `@astrojs/ts-content-mapper`, which needs TypeScript 7.1 (`7.1.1-rc` for now)
- Keep the gallery ids unique, refresh the current year when the page opens, treat a malformed start date as undated, redirect to English without scripts, and drop the unused `scrollRatio` helper
- Start the gallery movement, tracking and about overlay separately, so one that fails does not leave the others dead
- Open only the about overlay from the Minitel email link, and not the mail client too
- Load the fonts of the eras, announce the year once to screen readers, and drop the meta refresh that raced the language redirect
- Serve `regex-converter` with a plain `script-src 'self'` and remove the `csp-nonce` plugin, a nonce committed in `_headers` protected nothing
- Use the catalog for `@vite-pwa/assets-generator` and `repo-check`, and update the docs for `pnpm dev` and `pnpm dev:resumes`
- Scroll the gallery at a normal speed with a mouse wheel that reports lines, like Firefox does
- Keep the gallery items visible when scripts are off, the fade-in only applies when scripting is enabled
- Build the Astro site in `pnpm check`, so a broken page fails the CI and not the Netlify deploy

## [5.1.0] - 2026-12-12

### Changed in 5.1.0

- Update the dependencies, `puppeteer` stays on 25 because `resumed` does not accept 26 yet
- Update pnpm to 12.28.0 and Node to 26.15.0
- Turn off the oxlint `vitest/padding-around-all` and `vitest/padding-around-expect-groups` rules, put a hyphen before the `@param` descriptions and throw a `TypeError` for a theme without a render function
- Align the web manifest colors and the VS Code window colors on the theme color
- Rename the icons script to `build:assets` and list the manifest icons with absolute paths
- Rename the web app manifest to `manifest.webmanifest`, the standard extension

### Added in 5.1.0

- Import the `regex-converter` app with its whole git history into `apps/regex-converter`, its dependencies now come from the workspace catalog
- Add the `@shuunen/config` package, a shared Vite, Vitest, TypeScript and PWA preset for the apps
- Add the `@shuunen/ui` package, shared shadcn style components built on Base UI with a base theme and a demo page
- Forbid the apps from importing Base UI, Radix or the class helpers directly, they go through `@shuunen/ui`
- Add a minimal bilingual portfolio, `/en/` and `/fr/` pages built from the resumes, and a root page that redirects to the browser language
- Publish the resumes as html and pdf in `public/fr/cv/` and `public/en/cv/`
- Add the `netlify.toml` files of the portfolio and of `regex-converter`
- Send a `Content-Security-Policy` header that only runs scripts from the site and from the CDNs the resume themes use
- Serve a `robots.txt` that lets crawlers index the site
- App icons (favicon, 64, 192 and 512 pixel icons and a maskable one) listed in the web app manifest, so the app can be installed

## [5.0.1] - 2026-11-13

### Changed in 5.0.1

- Ignore the `*.tsbuildinfo` files in git
- Drop the redundant `#readme` from the package homepage
- Remove a duplicated Renovate preset
- Add a `VERSION` file
- Cache the pnpm store in the CI
- Silence the test output with the dot reporter

## [5.0.0] - 2026-08-24

The folio is now a JSON Resume repository. The resumes themselves are the source of truth, and they are rendered to standalone HTML and PDF with a set of themes instead of being hand maintained as a website.

### Added in 5.0.0

- Two JSON Resume files in `data/`, one French CV and one English resume, updated from LinkedIn and validated against the official schema.
- `pnpm render` renders every resume with every theme to HTML and PDF in `dist/resumes/`, plus an `index.html` listing each theme as a card with a preview screenshot. Browse it with `pnpm dev`.
- `pnpm check` validates every resume against the JSON Resume schema, with a few essential checks the schema itself does not enforce, such as requiring a name and at least one filled section.
- `blue-buzz`, a custom theme in `src/themes/blue-buzz` mimicking the DoYouBuzz minimal design: blue accent, profile on top, 70/30 two column body, and section titles localized in English or French from the resume itself.
- A vitest suite covering both CLI scripts and the theme, run by `pnpm check` and by CI.
- The validator also checks the typography of every prose string, since a resume is a printed document : typographic apostrophes and quotes, en dashes, the ellipsis character, single spaces, French non-breaking spaces before `: ; ! ?`, thousands separators, and a leading uppercase letter.
- `--theme <name>` narrows a render to one or more themes, and `pnpm render:blue` is the shortcut for `blue-buzz`, with a `render:blue:watch` variant that re-renders on every change to the theme, the CLIs or the resumes.
- `blue-buzz` emphasizes the words listed in `data/keyword.txt` wherever they appear in a free text, so the technologies stand out when the resume is skimmed.

### Changed in 5.0.0

- The version is now `5.0.0`: the previous Vue, Vite and Tailwind site is gone and nothing from the old page carries over.
- CI runs `pnpm check`, which now covers schema validation and the test suite.
- `pnpm check` runs its steps through turbo, so an unchanged step is served from cache instead of being run again.
- The CLIs and the theme moved under `src/`, next to the test suite, and the resumes are validated twice : by the custom validator and by `resumed validate`.

### Fixed in 5.0.0

- `blue-buzz` read any seven character value as a year and month, so a `startDate` of `someday` was shown as `Dec 2000`. The raw value is kept instead.
- `blue-buzz` guessed the language from a bare `fr` anywhere in the resume, so an English resume served from a `.fr` domain, or one whose title contained `FR`, was rendered with French section titles. The language now comes from the canonical file name.
- The renderer reported a malformed resume with a raw stack trace. It now names the file, keeps going with the readable ones, and exits cleanly when none can be read.
- A failing PDF export or screenshot left its browser page open. Pages are now always closed.

### Removed in 5.0.0

- The Vue, Vite and Tailwind website, its pages, components, assets and configuration.
- The old resume documents in PDF and DOCX form, superseded by the JSON Resume files.
