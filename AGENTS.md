# AGENTS.md

## Standard

<!-- Bindery standard -->
This book follows the [QuadriviumPress MyST baseline](https://github.com/QuadriviumPress/bindery/blob/main/doc/myst-baseline.md) and the [presentation skill](https://github.com/QuadriviumPress/bindery/blob/main/skills/quadrivium-myst-presentation/SKILL.md).

Run `npm ci` before using the shared tools. Both `build` and `check` run
`myst-tools check-site`. Keep the page slugs in `scripts/site-check.json`
aligned with the TOC when renaming pages. For reviewed JPEG photographs,
`npx myst-tools photos images/photo.jpg` writes a sibling AVIF. Preserve
the original and its attribution.
<!-- End Bindery standard -->

## Commands

```bash
npm run check:toolchain
npm run h5p:check
npm run h5p:generate
npm run h5p:prepare
npm run start
npm run build
npm run verify
npm run check
npm run check:figures
npm run check:project
npm run test
npm run test:exports
npm run build:exports
npm run build:pdf
npm run build:chapters
npm run build:docx
```

`npm run check` is the production-equivalent verification and HTML build.

## Intentional differences

- `check:toolchain`, `h5p:generate`, `h5p:check`, and `h5p:prepare` support self-hosted H5P quizzes. `prestart` and `prebuild` run the toolchain check and H5P prepare step.
- `verify` runs the H5P check, project validator, and `npm test`.
- `check:project` and `check:figures` are extra checks. `test:exports`, `build:exports`, `build:pdf`, `build:chapters`, and `build:docx` build the print editions.
- `devDependencies` includes `fflate` for the H5P packages.
- `myst-tools pwa` deletes the duplicate `/build/h5p` copy MyST emits and marks H5P iframes `loading="lazy"`.

## Presentation gap

Learning objectives use titled `{note}` callouts. Problems use `{exercise}` with `{solution}` dropdowns.
Figure and equation labels use `chNN` as the chapter token. Exercise and solution labels
use the existing chapter slug and problem number to preserve published fragment links.

## Prediction cards and asset checks

Chapter 5 uses a prediction card. The print plugin retains its title and body
in both editions. Check the adjacent heading selector in `css/custom.css` if the
heading changes, since book-theme currently omits the card class in HTML.

Both `build` and `check` run `myst-tools check-site`. This checks
MyST's public.json against published files, including the stable animation and
H5P paths, and reports total bytes including any available exports. The
service worker caches visited resources on demand. Passing this check does
not mean a reader has already downloaded every chapter.
