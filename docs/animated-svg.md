# Making an animated SVG for a project

An animated SVG replaces the static screenshot of a job or of a side project. It plays like a short product demo of what that product really does, with a story of its own, and a loop that never shows its seam.

The first one, made for Batvoice, is `public/work/batvoice-demo.svg`. It is the reference for the craft (camera, loop, traced UI), not for the story: every product gets its own.

## The purpose

These animations sell my work. A visitor of the portfolio should come away thinking: this site is nice, it works well, it is useful and fast, and it shows interesting data.

So a demo is not a technical recording, it is a good first visit by a real user who enjoys it:

- **A user who discovers.** Someone who opens a section, finds an interesting piece of information, reacts to it and moves on to the next. The pointer is calm and sure, never lost, never hesitating, never idle for long.
- **A product that works.** Every click answers at once, nothing is empty, nothing breaks, nothing waits. Transitions are short and smooth (a list that reorders, a chart that redraws, a panel that opens), and the interface feels quick.
- **A product that is useful.** Show the data and the results the product is made to give. The viewer should read at least one interesting value or outcome, not only watch buttons being pressed.
- **A product that is pleasant to look at.** Well aligned, consistent spacing, harmonious colors, clean typography, the care of the real design. A misaligned label or a wrong tint costs more here than anywhere, since the demo is a showcase.

Ask of every beat: does it make the product look good, useful or pleasant? If not, cut it or replace it.

## What it must be

1. **4:3, always.** The picture of the vertical card (home) and of the horizontal card (timeline) share one ratio, so one file serves both with no crop. The cards use `aspect-4/3`, the SVG uses `viewBox="0 0 800 600"`.
2. **The real application.** Same shapes, colors, fonts, labels and logo as the product. Nobody should see the difference between the demo and the real thing.
3. **A demo, not a screenshot.** Something happens in every second, caused by what a user does. The story sells what the product does.
4. **An endless loop.** The last frame is the first frame. No fade to black, no jump, no state left changed.
5. **Light and self-contained.** One file, no script, no external font or image, around 100 KB at most (a traced logo can push it to 50 KB). The cards play it through an `<img>`, the detail pages through an `<object>` so the player can drive it.

## The rules that matter most

These come from the review of the first batches, read them before anything else.

1. **Go and see the real application.** When the product is public, open it in Chrome (Claude in Chrome) and play with it: the real colors, the real states (selected, pouring, hover), the real transitions. A screenshot hides most of them. Jozzo was first drawn from a screenshot with a white background that never existed, the real site is dark.
   - Never act on private data. A live app that shows someone's own data (What Now shows a personal task list) is only looked at, never clicked. Rebuild it from a recording or a screenshot with demo data instead.
   - When the app is not reachable (private, offline, behind a login), say so, and rebuild from the screenshot or the old gif.
2. **Stick to the original design.** Rebuilding is not redrawing from memory.
   - Sample the colors from the screenshot, do not guess them.
   - Trace the logo, do not retype it: cut the logo out, split it by color (green, white, grey), vectorize each mask with `vtracer`, and keep the paths. A hand-typed "wesave" was refused, the traced one was accepted.
   - Use the real font. An `<img>` svg cannot load a web font, so a text set in a font the visitor does not have changes the whole look. Turn the text into outlines with the real font file (fontTools, instantiate the variable font at the weight used, one `<path>` per distinct glyph in `<defs>`, then `<use>` it), so the file stays small (one glyph set at a 100-unit em with integer coordinates, `<use>` for every letter, and the drawings that come back, an item picture for instance, defined once in `<defs>` and placed with `<use>`; Stuff Finder went from 161 KB to under 100 KB this way). Check the weight with `gzip -9`, it is what the network sends. Use the site's own background asset and its own button, card and tag shapes, read from the computed styles in Chrome.
   - Use the real icons (the cog with teeth, the warning triangle with its exclamation mark, the four squares of "Mon patrimoine"), the real corners, the real weights. Zoom the original at 4× next to the rebuild and compare piece by piece.
   - Center what sits in a box by its ink, not by its advance width: a letter in a square, a label in a pill. Measure the glyph bounds and the cap height, then place the text so both margins are equal. An eyeballed baseline looks off-center at 4×.
   - Align like the original: in a selected cell, the square, the name and the amount are centered in the cell. Measure it on the original.
   - Remove what is not the product. A fake window with three dots and a border around a website is not part of a dashboard.
   - Marketing overlays of a screenshot (a magnifier on a chart) are not the interface, leave them out.
3. **Stay consistent.** One action changes everything it should change, and nothing else.
   - Selecting another account changes the whole accent (tab underline, icons, separators), the curve, the axis values, and the highlight of the sidebar, together.
   - The same state looks the same everywhere in the loop, and every changed state is reverted before the end.
   - Texts, numbers and units stay coherent with each other (a counter, a total, an axis).
   - Every axis is regular and complete. Dates are evenly spaced, with the same step and no hole (a chart that reads JANV, MARS, then nothing, then SEPT is wrong). Values on an axis go up by a constant step. A tooltip reads its date and its value from the very same scale as the axis: the date under the pointer is the one the axis shows there.
   - Check every frame for these, a label that was copied from a screenshot with missing ticks must be completed, not copied.
4. **Cause, then effect.** Every change on screen follows a click, a hover or a typed key, and what appears depends on where the pointer clicked. A cursor that clicks on nothing, or a zoom on a static picture, is refused.
5. **Move the pointer like a human.** The goal is to look like a person using the interface, not a script tracing data.
   - Over a chart, the pointer slides sideways at a roughly constant height, with a small drift, it does not follow the ups and downs of the curve. What follows the curve is the response of the interface: the vertical dashed guide moves with the pointer, and the dot, the date and the value sit on the curve at that day.
   - Moves are smooth and eased, with short pauses where a person would read a value. No perfect straight lines at constant speed, no jumps from one pixel to another.
   - `scrub.pointer` in the json (`py` and `drift`) keeps the pointer at a steady height over a chart while the guide, dot and tooltip follow the curve.
   - The pointer rests somewhere neutral when nothing is being done, and goes straight to its next target, without hesitating.
6. **Every screen must make sense for what is selected.** When another item is selected, labels, sections and tabs change to fit it. A bank account is not a life insurance: its chart is titled "Évolution du solde", it has no Répartition or Investissements tab (the remaining tabs close the gap), and it shows its latest operations instead of an allocation. Never leave a label or a section that belongs to the previous item.
7. **Never show an empty or unknown area.** When the story scrolls, the page must be long enough: draw as many cards or rows as the scroll will uncover, so the last frame of the scroll still ends on content and never on a blank background (Stuff Finder scrolls through 12 results, not 8). Do not scroll, zoom or navigate to a part of the interface that the screenshot does not show: an empty card, a blank panel or a page with nothing in it sells nothing. Stay on what is known, and let the camera, the data and the interactions of the known part tell the story (the Wesave demo first scrolled to two empty cards, it now explores the chart and shows values in tooltips instead).
8. **Never start on an empty screen.** The first and last frame are also the picture a visitor sees before the animation catches their eye, and the one of a still `<img>`. Start and end on a full, recognizable state, and make the empty state the middle of the loop (Snippets starts with its whole log, clears it, types the command again and lets the log run). Frame the rest view so the product fills the scene, do not leave it a small island in a big empty page (Stuff Finder zooms on its title and search).
9. **Use real pictures, not drawings.** A demo with drawn illustrations looks fake. Put real photos in the scene: the author's own pictures (the app's own data, only neutral items) or, for a third-party site, public-domain or CC0 photos (Wikimedia Commons, Openverse with `license=cc0,pdm`), never the site's own photos. Match the caption to what the photo really shows. Embed them as WebP data URIs inside a `<symbol>` (`<image href="data:image/webp;base64,…">`), sized for the largest place they are shown (the base64 does not compress, so keep the sum under about 50 KB: product shots on white weigh 1 KB each, a landscape 5 to 12 KB). Credits of the Ouest-France demo, all CC0 or public domain on Wikimedia Commons or Flickr: Ferry "Mont St Michel" exiting Portsmouth Harbour, Christmas market (marcostetter, Flickr), Gunma Shikishima Football Stadium, Lighthouse Cap Ghir, Tractor cultivating a field in Brittany.
10. **The pointer is a hand over anything clickable.** Like on every website, the arrow turns into the hand of a link as soon as it is over a link, a button, a card or a logo, and stays a hand until it leaves, so also while it clicks. Never click with the default arrow. Give the windows in `cursor.hand` (from the moment the pointer arrives on the target to just after the click and the response), the generator swaps the two shapes, in the Ouest-France demo `[[6.6, 7.9], [14.9, 16.1]]`.
11. **Scrolls and moves are smooth.** The default easing of a track slows down and speeds up again at every keyframe, so a scroll made of a few keyframes stutters. Make a scroll with `"ease": "linear"` on the `move` track and many keyframes (about 24 per movement) whose values follow a smooth curve (smootherstep: `v*v*v*(v*(6*v-15)+10)`), the speed then rises and falls only once, at the beginning and at the end of the movement.
12. **Nothing that could shock or look unprofessional.** The demos are shown to employers and clients. Keep out of them weapons (a knife is not a neutral object), health or personal-care items, anything violent, sexual or private. When real data is used, choose neutral items (a lamp, a hub, a tape measure).
13. **Be honest about what is invented.** Keep a list in the pull request: values, results, states that were not seen. If a real interaction cannot be shown, keep the static screenshot and say so.
14. **No text may overflow its container.** A label wider than its button, tab, badge, pill, card or table cell is a bug, and it is the first thing a visitor notices. When the page is shrunk to fit a 4:3 scene, size every container from its text (`advance width + padding`) instead of copying the real proportions, drop or shorten a column rather than squeeze it, and make the builder fail loudly (an `assert` that the text plus its padding fits) so an overflow can never be generated. Look at every button, tab and pill of every frame, at 2× zoom, before calling a demo done.
15. **Everything reacts to the hover, like a real interface.** The pointer never sits on a dead element. Before every click, and each time the pointer rests on something, give the target the hover state of the real application (a row that lightens, a button that gets lighter, a link that gets underlined, a tab that brightens, a field whose border changes): a `show` track on a small overlay (a translucent white rectangle of the exact size of the element, or an underline), starting when the pointer arrives and ending at the click. Look the hover states up on the real application in Chrome, do not guess them. Park the pointer on empty space while the page scrolls under it, since a real row under the pointer would light up one after the other. Check one frame per target, at the moment the pointer is on it. In the generator, give the click a `hover` box in page pixels: measure the target on a frame taken about 0.2 s before the click (when the camera holds) and convert the scene rectangle with the view of that moment (`page = (scene - 400,300) / view.scale + (view.px, view.py)`).

## 1. Start from the real application

- Take the existing static SVG of the project (`public/work/<name>.svg`) or trace a fresh screenshot. Keep its shapes, do not redraw them.
- Reuse the real logo, the real labels and the real colors. Keep the system fallback of the real font stack (`Roboto, Arial, sans-serif` for Batvoice).
- Take the interactive states apart: a hover state baked into a screenshot (a bracket, a tooltip, a pointer hand) becomes an overlay that is shown and hidden by the animation, and the neutral state is what stays at rest.
- Hand-drawn data is fine when the real one is not available (a tooltip value, the length of a bar after a filter), but say it in the pull request, and keep the real parts real (the shape of a curve, the first value).

## 2. Fit the 4:3 scene

The product is rarely 4:3. Reshape the page, not the scene.

- Crop the side margins of the page until its ratio is 4:3. Batvoice is 1902 × 1109, cropping 212 px on each side gives 1479 × 1109, which is 4:3.
- Keep the header, the logo and the identity of the product visible in the overview. Move the header items that sat on the cropped margins (logo, language, avatar, chat bubble) toward the center, with a `translate`.
- The overview fills the whole scene, no dark band, no rounded window, no frame.
- Scale the page with one factor, `k = 800 / width`, and place it in a group: `translate(-cropLeft * k, 0) scale(k)`.

## 3. Write the story

There is no template. Each demo has its own story, invented from the product and from what its screenshot shows. Batvoice (zoom on a filter, hover on a value, scrub of a chart) tells the story of a dashboard. A game, a terminal, a recipe site or a table of assets do not tell the same one.

How to find it:

1. **Name the one job of the product** and what makes it a joy to use, in a sentence a customer would say: "sort the assets of a portfolio", "pour the colours until each bottle holds one", "find where I put my label maker".
2. **List what the real interface lets you do**, from the screenshot and, when it is reachable, from the real application: what is clickable, what changes, what is typed. Only those actions can be in the story.
3. **Pick the two to four actions that sell the job and show it at its best**, the ones where the product is useful, fast and good-looking, in the order a person would do them: a filter then a sort, a game played move after move, a search typed then a result opened. Drop the rest.
4. **Let the user enjoy it.** Order the actions as a discovery, from the first welcome to the most rewarding result, and give the interesting information time to be read.
5. **Let the state of the interface carry the story.** The viewer should understand what happened from what changed on screen (a counter, a list that reorders, a colour that moves), without a caption.
6. **Decide how long it is from the story**, not from a table. A terminal log needs 15 seconds, a game with eight moves needs 20. Keep every beat long enough to be read, and the whole short enough to loop without boredom.
7. **Choose the camera last**: zoom only where the viewer must read something, stay far where the whole interface reacts (a game board, a list that reorders).
8. **Close the loop**: end with the action that undoes the story (Restart, Reset, clear the search, select the first item again) so the last frame is the first.

What stays the same for every demo, whatever the story:

- It starts and ends on the same recognizable still view, and rests on it for a moment.
- Every action has a visible cause (a pointer that moves, hovers, clicks, a typed key) and a visible effect, in that order.
- It shows only what the real interface does, at its best. Anything invented goes in the list of the pull request, and an invented value must look as plausible and as pleasant as a real one.
- Motion is smooth and quick: ease the camera and the pointer, keep a transition short, never let the viewer wait for something to happen.
- A demo with nothing to click has no pointer (Snippets). Do not add one to look alive.

To write the story down, sketch a timeline of the actions with their times in the `json`, then adjust it from the frozen frames (section 8).

## 4. The camera

One group wraps the whole scene and gets a `translate` plus a `scale`, animated from region to region:

```css
@keyframes cam {
  0%,
  5% {
    transform: translate(0px, 0px) scale(1);
  }
  14%,
  22% {
    transform: translate(-340px, -190px) scale(2.98);
  }
  /* ... */
  100% {
    transform: translate(0px, 0px) scale(1);
  }
}
.cam {
  animation: cam 20s infinite cubic-bezier(0.45, 0, 0.25, 1);
  transform-origin: 0 0;
}
```

To center the page point `(cx, cy)` on the scene with an effective scale `e` (scene pixels per page pixel), with `Z = e / k`:

```text
tx = 400 - Z * (k * cx + ox)
ty = 300 - Z * (k * cy + oy)
```

Rules for the camera:

- **Never leave the page.** The visible part of the page (`cx ± 400 / e`, `cy ± 300 / e`) must stay inside the cropped page, otherwise the dark background shows at the edge. Check the four sides for every region, the bottom of a long page above all.
- **Keep the text readable.** An effective scale between 0.8 and 1.2 keeps a 15 px label readable in a card.
- Hold the camera still while something happens, move it only between two beats.

## 5. The seamless loop

- Every animation has the same duration and `infinite`, so they all start again together.
- Every animation has the same value at `0%` and `100%`.
- A change of state must be reverted before the end: a date switched in the first half is switched back in the second, a bar that grew shrinks back, the label that was swapped returns. Make the second pass a mirror of the first, it reads as a natural second use.
- Hard cuts (a text swapped for another one) are a fade of 0.1 to 0.2 percent between two `opacity` keyframes.
- Start and end with the same still overview, and let it rest a couple of seconds.
- Nothing in the base style may depend on the animation: the rest state is the neutral state, so a viewer with `prefers-reduced-motion` gets a clean still image.

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
  }
}
```

## 6. The pieces

- **Cursor.** Take the pointer hand of the real application if the screenshot has one, else a plain arrow. Its group is moved by `transform: translate(x, y)` keyframes, its tip is the origin of the group. Make it about 2× the page size so it stays visible when the camera is far.
- **Click.** A circle that grows and fades at the click time, plus a pressed state on the target (a darker fill, a focus ring).
- **Bars and gauges.** `transform: scaleX(...)` with `transform-box: fill-box; transform-origin: left center`.
- **Line chart redraw.** Add `pathLength="1000"` to the path, then animate `stroke-dashoffset` from `1010` (hidden) to `0` with `stroke-dasharray: 1000 1010`.
- **Scrub.** Sample the real path with `getPointAtLength` (puppeteer or the browser console), about 36 points across the chart, and give the cursor, a dashed guide, a dot and a tooltip the same keyframes, linear between points. Each point has its own label, faded in and out in turn.
- **Hover marker.** The bracket and the value of the real hover state, shown over the bar, moved from bar to bar with a `translate`.
- **Text change.** Two texts at the same place, their `opacity` swapped at the click.

## 7. Technical limits

- No `<script>`, no `<foreignObject>`, no external reference: the SVG runs in an `<img>` on the cards and in an `<object>` on the detail pages.
- Only CSS animations, with unique `id`s for the `clipPath`, `filter` and gradients.
- Put the CSS in one `<style>` of the file, with `.class { animation: name 20s infinite ... }` rules.
- Keep `role="img"`, a `<title>` and an `aria-label` in the language of the site that tell what the demo shows.
- Keep the file around 100 KB: sample the curves at the points you need, not more.

## 8. Check it

Do not trust the source, look at frames.

1. Freeze the animation at a time `T`, add `*{animation-play-state:paused!important;animation-delay:-Ts!important}` to the style and take a screenshot with headless Chrome at 800 × 600.
2. Take one frame per beat, and a frame every 0.25 s for a scan of the whole loop.
3. Scan the frames for the color of the background: any pixel of it means the camera left the page.
4. Compare the first and the last frame, they must be identical.
5. Compare the rest state with the original screenshot at 4× crop by crop (header, sidebar, cells, icons, logo): colors, shapes and alignment must match.
6. For every click of the story, take a frame before and after and check that what changed is what the real application changes (accent, values, selection, counters).
7. Open it in the vertical and in the horizontal cards, in light and dark theme, on a phone and on a desktop, and let it play two full loops.
8. Reload without cache (the browser keeps an older copy of a file with the same name, change a `?v=` while iterating).

## 9. Wire it in the site

- Put the file in `public/work/<name>-demo.svg` for a job, `public/projects/<name>.svg` for a side project.
- Point the `image` of the job (`companies` in `src/site/projects.ts`) or the `shots[0].image` of the project to it.
- The cards crop with `object-cover` in a 4:3 box, so a 4:3 SVG is shown whole. Do not add an `imagePosition`.
- Preview it on `/test` first, the page puts the vertical and the horizontal card of every job and project side by side.
- The detail pages (`/<lang>/experiences/<slug>/` and `/<lang>/perso/<slug>/`) show the picture in 4:3 too, and when it is a moving svg they add a video player (see below).

## The player on the detail pages

`DetailShot` (`src/components/detail-shot.tsx`) shows a svg in an `<object>` and hides a bar of controls that `src/scripts/shot-player.ts` plugs once the svg really holds animations. A static svg or a jpg gets no bar.

- The bar appears on hover (always on touch screens): play or pause, a tracking bar, the clock. A click on the picture plays or pauses it, like a video.
- The script drives every animation of the svg together through the Web Animations API (`document.getAnimations()` on the `<object>`), which works because they share one duration. Dragging the bar pauses, and releasing it plays again when it was playing.
- The icons come from `lucide-react`. The pure helpers (clock, progress, steps) are in `src/site/shot-player.ts` and tested.
- Keep every animation of a demo at the same duration, or the tracking bar drifts.

## The generator

`src/bin/svg-generator/` makes an animated svg again from a description, so a change of story or of timing is an edit of a json, not of a svg.

```bash
bun src/bin/svg-generator/svg-generator.cli.ts batvoice
```

- `demos/<name>.json` is the description of one image: the real static svg it starts from (`source`), where it goes (`output`), the views of the camera, the cursor steps, the clicks, the overlays and the tracks. All times are in seconds of the loop (`duration`). `scene` (800 by 600), `crop` (none), `edits` (cut, mark, shift, wrap of the real markup, none) and `cursor.tip` (the origin) are only written when they differ.
- `demos/<name>.svg` is its static source, next to it.
- The code in `engine/*.ts` is common to every image: camera maths, keyframes, loop check, cursor, ripples, scrub of a curve.
- Hover: give a click a `hover` box (`px`, `py`, `width`, `height`, `radius`, `fill`, `opacity`, in page pixels). The generator draws the tint in the `{{clicks}}` overlay, lights it from 0.55 s before the click (or during `window`), and turns the pointer into a hand. `cursor.hand` is only for what is hovered without a click, or longer.
- A scroll is two `move` frames, the first one with `"ease": "cubic-bezier(0.44,-0.06,0.56,1.06)"`, no need to write every step.
- The cli prints a warning, and exits with 1, when a view looks past the cropped page, a track animates no element, or a track does not end where it started. When that jump at the loop restart is wanted, list the track in `cuts`.
- A test regenerates every description and fails when the committed svg differs or a warning shows: run the cli after any change.
- Pointer: `pointer: "arrow"` or `"hand"`, or a `part` cut from the page, or no cursor at all for a demo that nobody clicks (Snippets).
- Tracks: `show` (fade windows), `move` (translate), `rotate` (degrees, for the bottle of Jozzo), `scale` (bars, typing), `draw` (line redraw), `paint` (fill, or `property: "stroke"`, for a changing accent). Two tracks on the same element need two elements, nest a group, since a track is named by its class. A track returns to its first frame at the end of the loop, so a `move`, `scale` or `show` that must stay put until the end needs an explicit last frame (`duration - 0.5`) holding its final value, or the element drifts back for the rest of the loop. A `paint` track and another track on the same element also collide (the class of the paint animation wins), put the theme colour on a wrapping group.
- Add an image: copy `demos/batvoice.json`, change the paths and the story, run the cli, then check the frozen frames (section 8).

## Rebuild the UI when there is no vector source

When the project only has a screenshot, do not lay a generic zoom and a fake cursor over it: nothing reacts to the clicks, so it shows nothing. Rebuild the interface faithfully as a static svg in `src/bin/svg-generator/demos/<name>.svg` (same colors, texts, sizes, one class per element that changes), then script what a user really does in `demos/<name>.json`: the generator moves the pointer (`pointer: "hand"` or `"arrow"`), shows the hover, ripples the click, repaints cells (`paint` track), swaps texts (`show` track) and moves the camera.

`flood-it.json` is the reference: it plays a real game, simulated for real (each click floods the top-left area with the chosen colour, the counter goes up), then clicks Restart so the loop closes. Check each state against the frozen frames, and check that a click always changes something on screen.

If no real interaction can be shown, keep the static screenshot.

## Status

| Visual                                                   | State                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Batvoice                                                 | Full demo from `batvoice.json`, real UI traced, interactions and scrub                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Flood-it                                                 | Full demo, UI rebuilt, a real game played, Restart closes the loop                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Jozzo                                                    | Demo from the real site: the landing screen (badge logo traced from the site's svg), Start game, then a solved game: a bottle is selected, tilted over the other one and poured, up to the 6 sorted bottles. Reset game and the state line are left out. The game is random, the starting bottles are one real layout, the 7 moves are the real rules solved by a search                                                                                                                                                                                                               |
| Invest                                                   | Rebuilt at 4:3 from the real site (public Assets tab only, Dracula theme): search "gold", sort by score, Columns menu (hide Tickers, show Performance and Risk/Reward over 3 years), table scrolled sideways, sort by fees, then back. Public ETFs, the left margin keeps the rounded card from being cropped                                                                                                                                                                                                                                                                          |
| Logo Tester                                              | Rebuilt from the real site: pick a bad logo and icon (unreadable on a light background, too small: 1 star), scroll, pick a good pair (same cards pass: 3 stars). The file names and both logos are invented                                                                                                                                                                                                                                                                                                                                                                            |
| Snippets                                                 | Terminal demo, no cursor, the command is typed and the log appears                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Stuff Finder                                             | Rebuilt from the real site (stuff-finder.netlify.app): home, typed search, results page of cards with their drawer tags, scroll, Back. The site's own font (Bricolage Grotesque, JetBrains Mono) is traced to outlines and its doodle background is reused. The search is “bureau”, the 12 cards are real items of the author with their real photo, title, brand and drawer tag (neutral objects only, health and personal-care items are left out), the photos are embedded as small WebP (white product shots, 15 KB in all)                                                        |
| What Now                                                 | Rebuilt from the real app's code and styles (glow shifting from red to green with the progress, two-column task list, strike animation, finale). Six invented tasks, the live site holds private data and is never clicked                                                                                                                                                                                                                                                                                                                                                             |
| Recipes                                                  | Rebuilt from the real site at 4:3: list (macaroni background, ribbon title, 2-column list with the real names), scrolled to the desserts, banana-bread opened and read down to the divider and the back to home button. The pasta background is drawn, the personal-care and house sections are never shown                                                                                                                                                                                                                                                                            |
| User Scripts                                             | Rebuilt from the old gif: GitHub repo, src, file, Raw, Violentmonkey install                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Amundi We Save                                           | Rebuilt from the capture, logo traced, starts on the Projet tab (Aperçu is unknown): chart explored by a pointer that slides at a steady height while the dashed guide, dot and tooltip follow the curve, regular month axis (JANV to NOV), Repartition tab with a guaranteed/risky donut and a geographic split. Selecting a bank account changes accent, curve, values, chart title (Évolution du solde), tabs, and shows the latest operations instead of the Repartition. The second curve, the splits, the operations and the tooltip values are invented                         |
| Validation lib compare, Image Compare, Result comparison | Redone in 4:3 by hand                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Regex Converter, Image Compare                           | Migrated to the generator (sources taken from the former hand-built svgs, `regex-converter.json`, `image-compare.json`). A pointer with the hand over what is clickable, the hover tint of the rule rows, a click ripple on the toggles and, for the slider, a halo on the handle that the pointer drags. The pointer returns to its starting spot at the end so the loop closes                                                                                                                                                                                                       |
| GING                                                     | Kept, centered in a 4:3 scene (already 800 by 584). The captions have a dark band behind them so they never cover the text of the page                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Repo checker                                             | Rebuilt from the live app on port 4747 (tabs, search, project page with findings and fixes, actions menu) with invented project names, a 520 by 390 page zoomed to fill the 4:3 scene. The "nothing to report" state after a fix and the filtered list are invented                                                                                                                                                                                                                                                                                                                    |
| Goals                                                    | Demo from the real app (Dracula, Indie Flower traced to outlines), without the settings: everyday tasks (send invoices, book a train, reply to Sam...), a task is ticked off and slides down below the unticked ones (checked tasks are always at the bottom, which is a choice of the demo), another one is unticked, then the edit mode deletes a task, adds one by typing it and clears the done ones. The task names are invented                                                                                                                                                  |
| Ouest-France                                             | Rebuilt from the current public site (ouest-france.fr): home page, scroll through the headlines, an article opened, read and scrolled, back home by the logo. The UI, the system fonts and the logo are the real ones. The articles and their text are invented (news is not mine to copy). The five pictures are real, public-domain or CC0 photos embedded as small WebP (the ferry Mont St Michel leaving Portsmouth, a Kassel Christmas market, a football pitch, a lighthouse, a tractor in Brittany), credited below, and the captions are written to match what the photo shows |
| Other client sites                                       | Static screenshots: marketing pages and mockups, one state each                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
