# Modern Physics visual style

A student should be able to pause an animation and identify each physical quantity in the print figure without relearning the legend. Apply these defaults to new work. Record intentional departures in the source near the relevant drawing code.

[style.json](style.json) defines the target palette, roles, type sizes, strokes and control dimensions. Matplotlib reads it directly. Run `npm run style:generate` after editing it and include the generated `animations/lib/style.js` and `style.css` with the change. The browser uses these local files so standalone pages need no extra fetch or build service. `npm test` checks both files for drift. Regenerate affected SVGs with the pinned figure environment and run `npm run check:figures`.

Shared Canvas helpers use the screen sizes in logical drawing units. Dense multipanel scenes use the compact scale. Both control layouts inherit the same button, focus, font and slider styles. Individual diagrams still have local geometry and annotations.

## Pilot comparisons

| Chapter | Review setting | Expected correspondence |
| --- | --- | --- |
| 1 · Ether race | Choose Across | The dashed red transverse path returns at 2.500 while the blue longitudinal bar continues to 3.125 in units of L/c. |
| 4 · Fringe balance | Choose In phase, then vary phase | The print curve matches the initial three periods. Blue excess and orange deficit balance about the dashed mean at 2. |
| 9 · Quantum box | Set the lateral width to 7 nm and height to 7 nm | The dotted purple 121 and dashed red 112 levels meet at 53.4 meV in panel (b). At width 5 nm, 211 and 121 share the solid blue curve in panel (a). |

## Review a figure

Run `npm run gallery` from the book root, then open [the local gallery](http://127.0.0.1:8765/). Stop with Ctrl+C. This uses Node and Python's standard library. Rerun after source edits. To generate files without serving them, use `npm run gallery:build`. The output is under `.generated/visual-style/`. Opening the HTML directly from disk will prevent module and data loading.

1. Choose a chapter and **Animation pairs**. Compare the same instant or parameter setting. Check the variables, units, origin, positive directions, apparatus and relative emphasis against the chapter linked by the source filename and line number.
2. Pause at a physically revealing instant. For a standing wave, check both maximum displacement and cancellation. Nodes must stay fixed. Use multiple snapshots in print when one instant would hide the effect.
3. Select **375 px max** and check labels, ticks, control wrapping and edge clipping. Resize the browser to check the surrounding layout. Check keyboard operation and the initial frame with reduced motion enabled.
4. Select **Grayscale**. Identify every curve without hue. Check that the same distinctions survive in the browser print preview. The gallery prints the selected static image. Check actual PDF and DOCX exports separately for final sizing and pagination.
5. Use **Static only** to review worked examples and photographs. Check captions and alternative text in the source. The text under the image is the directive's alternative text.

## Baseline inventory before the pilots

The initial scan covers 14 chapter files and 176 figure placements. There are 73 live and static pairs, 95 additional SVGs and eight historical photographs. All 168 chapter SVGs and 73 animation pages are accounted for. Logos, social cards, external simulations, quiz copies and video embeds are outside this inventory.

| Source | Existing conventions | Review priority |
| --- | --- | --- |
| [Matplotlib](../scripts/figures/figstyle.py) | White surface, DejaVu Sans outlined as paths, 11 pt labels, 10 pt ticks, 1.8 pt curves, 0.9 pt axes | Check final text size after scaling, especially in multipanel figures |
| [Animation runtime](../animations/lib/core/animlib.js) | Same five series colors and two neutrals, 1.8 px default curve | Verify the same quantity keeps its color between media |
| [Drawing helpers](../animations/lib/core/drawing.js) and [optics scenes](../animations/lib/scenes/optics-wavefronts.js) | 14 px system labels in dark blue versus 11 px sans-serif in gray | Normalize label hierarchy and contrast |
| [Base controls](../animations/lib/animlib.css) | 16 pages link directly, gray pill buttons, 0.85 rem text | Review compact layouts and tap targets |
| [Extended controls](../animations/lib/visuals.css) | 57 pages import the base through this sheet, pale blue buttons and responsive text | Retain responsive sizing when consolidating controls |

Of the 73 embeds, 59 use 4∶3 and 14 use 2∶1. Six directives name an explicit fallback. For example, Chapter 7 uses the animation `ch03-standing-wave-formation`. Follow the directive even when filenames suggest a different chapter.

The gallery's **Inventory** link gives the current chapter sequence, source locations, pairings, stylesheet, aspect ratio, and per-file color and width lists. The scan counts six-digit hexadecimal literals and directly written numeric stroke widths. It counts each color once per file. Blue occurs in 155 of the initial SVGs and red in 125. Shared JavaScript references, computed styles, opacity and gradients make literal counts unsuitable for judging visual prominence. Inspect the rendered pair before changing a color.

## Color and meaning

| Role | Default | Typical use |
| --- | --- | --- |
| Primary | Blue #1769aa | Incident wave or first object |
| Secondary | Red #b33a3a | Reflected wave or second object |
| Resultant | Green #2e7d5b | Sum or combined response |
| Alternative | Purple #6a4c93 | Comparison model or additional state |
| Highlight | Orange #d97706 | Selected point or energy transfer |
| Apparatus | Gray #555555 | Stationary equipment and context |
| Guide | Light gray #c9d6e0 | Auxiliary construction lines |

Use the series cycle for equivalent data sets. Give a physical convention priority when hue carries information, as in visible spectra or a charge convention established in the text. Keep the mapping across related figures, captions and controls. Add labels, markers or dash patterns. Reserve light gray for nonessential detail and use dark ink on white for small text.

## Drawing and notation

- Use a solid primary line, a thinner dashed comparison and a heavier solid resultant. For two equal component waves, give both equal weight and label their directions. Use dots for extrapolation and distinct markers for measurements. Keep fits continuous.
- Use filled single arrowheads for vectors and thin double-ended arrows for dimensions. Preserve specialist conventions such as fermion arrows. Align related panels and place bold (a), (b), (c) at upper left outside the data.
- Label axes with quantity and unit. Omit redundant grid lines and top and right spines. Retain equal scale where a slope, angle or shape carries physical meaning.
- Match chapter symbols, subscripts, vector notation and sign conventions. Italicize variables and keep units upright. Use DejaVu Sans where available with the specified fallbacks. Allow extra room for browser font metrics.
- Use the print point and screen CSS pixel scales independently. Dash arrays are alternating on/off lengths in the renderer's units, before any library linewidth scaling. Check the final appearance at reading size.

## Interaction

Keep playback controls together below the drawing, followed by adjustable parameters and readouts with units. Provide pause and resume for moving scenes, reset for changed initial conditions and speed control when timing matters. Use visible focus, keyboard-operable inputs and stable-width numbers. Reduced motion should start on a meaningful paused frame. Changing a slider or resizing while paused should redraw without restarting time. Keep the static image understandable without controls.

## Keeping the chapters consistent

The chapter generators use the shared print settings for tick weights, grid lines, dash lengths, ink and the type scale. A heavy apparatus stroke may be as thick as a resultant without representing a sum. Preserve those separate roles. Local choices include spectrum colors, intensity maps, arrow direction in particle diagrams, and extra space for small energy differences. Use a second cue such as a dash pattern when several curves share axes.

The gallery includes historical photographs for context. The visual checks cover chapter SVGs and local animations. External simulations, photographs and branded graphics are outside the reference set.

## Checking a change

1. Install dependencies with `npm ci` and `npx playwright install chromium`. Linux CI uses `npx playwright install --with-deps chromium`. Use the pinned versions in `requirements-figures.txt` for regeneration.
2. Run `npm test` for token drift, palette, typography and model checks. Run `npm run check:figures` for exact SVG reproduction. After intentionally changing a quiz image, run `npm run h5p:generate` and include the updated copy.
3. Run `npm run check:visuals`. This regenerates the gallery, checks animation layout at 320 and 640 CSS pixels, and checks for page errors, blank canvases and unwanted playback under reduced motion. It captures the 640 px view after moving the first range input to its midpoint where available. Other scenes use their initial paused state.
4. Compare [reference PNGs](baseline/) with the new files in `.generated/visual-style/actual/`. The left tile is the print SVG. The right tile, when present, is the live page with controls. The workflow uploads current images on failure. Review changes at reading size in the gallery. A thumbnail cannot verify every label or the entire time evolution.
5. After reviewing intentional changes, run `npm run visuals:update` and inspect the PNG diff before committing. Remove obsolete reference files when retiring a figure. Run the checks again. Never update references automatically in CI.

Each 280 × 210 tile is compared independently. The test flags mean absolute RGB channel differences above 0.8 on the 0–255 scale or more than 0.8% of channels differing by over 32 levels. For platform-specific discrepancies check the locked Chromium version and DejaVu Sans availability first. The PNGs are review fixtures and stay out of the published book.

## Find a scene and its checks

Run `npm run gallery:build` to produce `.generated/visual-style/inventory.json`. Each placement has a stable label, chapter source line, concept, alternative text, fallback image and visual baseline when available. Interactive entries also list their HTML page, scene module, controls, model dependencies and related test files. The model and test links describe imports at module scope. A shared module can serve several scenes. Use the named numerical tests to determine which equations they cover.

Keep existing HTML filenames stable. Each page loads a subject module under `animations/lib/scenes/`. Put reusable calculations in `animations/lib/models/` and browser infrastructure in `animations/lib/core/`. The continuous runtime advances time, while the exploration runtime also supports a scrubber and measurement readout.

After installing Chromium with `npx playwright install chromium`, run `npm run check:interactions`. It checks reduced motion, keyboard traversal, control counts against the inventory, readouts, playback and WCAG rules through axe-core. It tests reflow at several viewport sizes, including the equivalent of a 1280 × 720 window at 200% zoom. Use the grayscale review above for canvas content. Automated DOM checks cannot determine whether a student can distinguish the plotted quantities.
