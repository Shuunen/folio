# Folio

[![GitHub license](https://img.shields.io/github/license/shuunen/folio.svg?color=success)](https://github.com/Shuunen/folio/blob/master/LICENSE)
[![Mozilla HTTP Observatory Grade](https://img.shields.io/mozilla-observatory/grade/romain.cloud.svg?publish)](https://observatory.mozilla.org/analyze/romain.cloud)
[![Website](https://img.shields.io/website/https/romain.cloud.svg)](https://romain.cloud)
[![Visitors](https://hits.sh/github.com/Shuunen/folio.svg?label=visitors&color=informational)](https://hits.sh/github.com/Shuunen/folio/)

> This is my personal promoting / landing / minimalist page.

![logo](docs/banner.svg)

![demo](data/images/folio-4.1.0.webp)

## Json Resume Themes

`pnpm render` renders every resume in `data/` to html & pdf with each theme below, output lands in `dist/resumes/` along with an `index.html` listing them as cards, browse it with `pnpm dev:resumes`. `pnpm dev` serves the Astro portfolio.

`--theme <name>` narrows the render to one or more themes, repeat it or separate the names with commas, and `pnpm render:blue` is the shortcut for rendering every resume with `blue-buzz`. Both also publish the `blue-buzz` html and pdf of each language into `public/<lang>/cv/` (`--publish public`), the files the portfolio links to, commit them with the resumes. Note that the `index.html` is rebuilt from what the run produced, so a narrowed render leaves it listing only those cards until the next full `pnpm render`.

The pdf export drives Chrome through Puppeteer, `pnpm install` downloads it, set `PUPPETEER_EXECUTABLE_PATH` to use another browser.

`blue-buzz` is the custom theme living in `src/themes/blue-buzz`, it mimics the [DoYouBuzz](https://www.doyoubuzz.com/romain-racamier) "minimal" design : blue `#50a3d9` accent, Open Sans, profile on top then a 70/30 columns body, and it localizes its section titles in english or french depending on the resume. Use it standalone with `resumed render "data/my resume.json" --theme jsonresume-theme-blue-buzz`.

- src/themes/blue-buzz (custom)
- <https://registry.jsonresume.org/thomasdavis?theme=berlin-grid>
- <https://registry.jsonresume.org/thomasdavis?theme=tokyo-modernist>
- <https://registry.jsonresume.org/thomasdavis?theme=modern-classic>

## Checks

`pnpm check` types, formats & lints the code, runs the test suite, and validates every resume in `data/` twice : with `resumed validate` against the official schema, and with `src/bin/json-resume-validator.cli.ts` for what the schema does not enforce, a name, at least one filled section, and the typography of every prose string. It is what CI runs.

`data/keyword.txt` lists the words `blue-buzz` emphasizes wherever they appear in a free text, one per line, `#` starts a comment.

## Todo

See [TODOS.md](TODOS.md).

## Thanks

- [Boxy SVG](https://boxy-svg.com/) : simple & effective svg editor
- [Bun](https://bun.sh) : super fast runtime for JavaScript and TypeScript
- [DoYouBuzz](https://doyoubuzz.com) : for their awesome resume builder that I use to generate the JSON resume file
- [Feather Icons](https://feathericons.com) : nice looking svg icons
- [Github](https://github.com) : for all their great work year after year, pushing OSS forward
- [Gtmetrix](https://gtmetrix.com) : great tool to check & monitor websites performances
- [IconPark](https://iconpark.oceanengine.com/official): nice svg icons and [illustrations](https://iconpark.oceanengine.com/illustrations/18)
- [JSON Resume](https://jsonresume.org) : open standard for resumes
- [Knip](https://github.com/webpro/knip) : super tool to find & fix problems
- [Netlify](https://netlify.com) : awesome company that offers hosting for OSS
- [Nnnoise](https://fffuel.co) : sexy svg noise texture generator
- [Oxc](https://oxc.rs) : a lovely super-fast collection of JavaScript tools written in Rust
- [React](https://react.dev) : great library for web and native user interfaces
- [Repo-checker](https://github.com/Shuunen/repo-checker) : eslint cover /src code and this tool the rest ^^
- [Shields.io](https://shields.io) : super platform centralizing badges
- [Shuutils](https://github.com/Shuunen/shuutils) : collection of pure JS utils
- [Svg Omg](https://jakearchibald.github.io/svgomg/) : the great king of svg file size reduction
- [TailwindCss](https://tailwindcss.com) : awesome lib to produce maintainable style
- [V8](https://github.com/demurgos/v8-coverage) : simple & effective cli for code coverage
- [Vitest](https://github.com/vitest-dev/vitest) : super fast vite-native testing framework
- [Web App Manifest Generator](https://app-manifest.firebaseapp.com) : generate a manifest.webmanifest easily
