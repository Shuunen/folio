# Changelog

All notable changes to this project are documented in this file.

## [Unreleased]

### Fixed in Unreleased

- the animated demos load on Netlify, whose headers now allow an `object` of the same site
- the player of an animated demo shows up on a slow connection too
- the picture of the eu-LISA page scales with the screen
- Snippets and User Scripts have their entry in the timeline
- a filter of the timeline brings a reader who is further down back to its start
- the "back to timeline" link still leads back after a click on an anchor
- the regex converter applies again the patterns that only work without the unicode flag
- the CV is published again after a change of spacing, and `--force` prints it again after a change of a logo

## [5.2.0] - 2026-12-19

### Added in 5.2.0

- The key figures of the home page are flat tiles with a pictogram, and each tile opens, under the row, a sentence in my own words that tells where its figure comes from, set as a quote with a big opening quote, the names in the accent color and linked to their website, a small popover explaining the names that changed (Jouve is now Luminess, Alyotech was bought by Eurogiciel, now Scalian); the clients figure is the count of the companies that hired me and of the clients served through service companies, and the web projects figure is a hard number summed from the resume
- A timeline page, `/timeline/`, with the years on a central rail, the employer or the school on the left, its clients or the diploma on the right, and the side projects slotted between the jobs, set apart by a teal year. A floating control shows everything, the jobs only (`?show=work`), the side projects only (`?show=perso`) or the studies and certifications only (`?show=education`) on the same page, the top navigation links open the matching view, the rows fold away and unfold with a transition, and each city lived in is a pill with a photo behind its name, credited at the bottom of the page: it sharpens into an eye under the pointer, a click turns it into a big circle that shrinks a little under the pointer, and another click back into a pill. The page builds itself when it opens, the rows rise one after the other. The pages of a job and of a side project opened from the timeline lead back to it, with its filter, through a real back that keeps the scroll position
- Two fields in the resumes feed the site: `deliveredProjects` on each job, which gives the web projects figure of the home page, and `journey` on the jobs, the schools and the certificates, the lines of the timeline (year, sentence, employer line), so the timeline code only keeps the order, the city bands and the side projects
- A detailed view of the timeline, `?view=detail`, switched by a button next to the filters and kept when the filter changes, the rail moves to the left and every row becomes a card with its screenshot, its logo, its figure and a link to the experience, the project or the course page, a job showing its screenshot on its first line only
- The cards of the detailed view got more content, with the technologies of every side project and of every job as chips, a screenshot of its own for Enedis, Optus, ANTS, ADEME, Auchan, Cipav, Verlingue, Système U, Amdocs and the Fédération des clubs de la Défense, a screenshot of every school and certification body, a wide screenshot of Jozzo, and a bigger city band in that view
- The page of a side project is styled again, like the page of a job: its name, its summary, its technologies as chips, its buttons, a box with its year, its code and its live app, and its picture in a browser window
- `--publish <folder>` on the render CLI: `pnpm render` and `pnpm render:blue` now also write the `blue-buzz` html and pdf into `public/<lang>/cv/`, so the CV files the site serves never go stale
- Add a detail page for each job and each side project, with the tools as chips, the result and the neighbour jobs, a second stint at the same company gets its own url
- Add the client logos, the key figures that count up, the skill chips with the daily tools first, a terminal that answers a few commands and an animated EU flag next to the employer
- Link every logo of the strip to the official site of its company, read from the `url` of each job and of its `clients` in the resumes, and show that site on the page of the job
- Add the `--icons` option to the resume render to pick the folder of the company logos
- Add the screenshots of the jobs as 800px AVIF files, and redraw the Batvoice and eu-LISA ones as light SVG files
- Hide the HumaCode profile from the contact links of the page, the resumes keep it
- List every side project of the GitHub account as a card with its page, each with a screenshot or an animated demo, instead of a line of links under the list, and let the pictures fill their frame down to the edges

### Changed in 5.2.0

- The side projects of the home page end with a pile like the one of the jobs, "+13 more side projects, from X to Y. See all", and both sections lose the link next to their title, the pile does the job
- The contact area, the dark block with the buttons and the terminal, moves into the footer, so every page ends with it, and the Contact link of the top bar and of the footer leads to it on the page itself
- The side project cards show a readable name instead of the repository name, the year in a badge over the screenshot, the two main technologies as small chips and a text cut at two lines, so the cards keep the same height
- The skills are shown in two levels, the tools of every day as chips with a star, under an "Every day" title, and every other skill as one quiet line of text, instead of forty chips in three columns
- The diplomas are drawn as a timeline with a dot per diploma on a vertical line, the years in the accent color, the diploma in bold and the school under it
- The top bar underlines the link of the section of the page (the jobs, the side projects), the language is a plain `EN / FR` text with the current one in bold, and the theme button is a bare icon
- On a small screen the portrait of the home page becomes a round avatar over the title, the text is centered and the two buttons share one row
- Redesign the portfolio as an editorial page with a top bar, a hero with a portrait in an arch, rows for the jobs and a block listing the other experiences, in a light and a dark theme
- Show on each job card the logo, the title, the note, a screenshot and the info of the company, the place, the contract and the period, and list the full jobs and side projects on their own pages
- Replace the end line with a real footer: the person, the navigation, the ways to reach me, then the legal details of Humacode (EURL, SIREN, RCS Paris, SIRET, VAT, NAF/APE, head office), the publication director, the host and the email in clear
- Keep a single folder of company logos, `public/cv/icons/`, cropped of their empty margins and shared by the resumes and the site
- Self-host the fonts, add the canonical and social preview tags and a skip link
- Build the site in `pnpm check`, so a broken page fails the CI
- Even out the logos of the strip, the height follows the surface of each logo, `logoHeights` sets one by hand, the rows keep a fixed height with an overflow cut, the logos spread from edge to edge and the boxed logos (eu-LISA, Niji) are turned inside out so their name shows up in white
- Redraw the Système U logo without its white disc and give the cards of the France Titres emblem two levels of opacity, so both stay readable once the strip draws them in white
- Draw the logo strip as one row of grey logos under a title, drifting slowly to the left and pausing on hover and focus, it stops and wraps for the visitors who asked for less motion, and give the top of the hero more room
- Show the key figures as four flat tiles with a pictogram, the first one filled with the accent, instead of the stacked cards, the third counts the clients I worked with (the companies that hired me and the clients I worked for through a service company) and the last one the web projects as a hard number, summed from what each job of the resume states

### Fixed in 5.2.0

- Type-check the Astro pages in `lint:types` with `@astrojs/ts-content-mapper`, which needs TypeScript 7.1 (`7.1.1-rc` for now), and declare the Astro client types so the CSS imports type-check without a generated `.astro` folder
- Keep Space and the keyboard activation working on buttons and links, the terminal only takes the keys typed elsewhere on the page
- Answer `unknown command` in the terminal for names like `constructor`, and read the localised labels of the flag and the terminal input
- Give the Open Graph locale its territory (`en_US`, `fr_FR`), and count no years of experience for a resume without dated job instead of `-Infinity`
- Make the facts of the page follow the resume they are given, and pick the skill groups of the home page by name instead of by position
- Cache the output of the site build in `turbo.json`, show the revealed blocks again when the page script fails and wave the flag only while it is on screen
- Use the catalog for `@vite-pwa/assets-generator` and `repo-check`, serve `regex-converter` with a plain `script-src 'self'` and remove the `csp-nonce` plugin, a nonce committed in `_headers` protected nothing
- Stop the contact area from cancelling the padding of the footer with a negative margin, so the padding now sits on the footer parts that need it, so the dark block is full width by itself and the footer text lines up with the header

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
