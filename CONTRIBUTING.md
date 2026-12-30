# Contributing

Corrections, accessibility improvements, new exercises, and build fixes are
welcome. Substantial changes to the book's scope or chapter order should be
discussed in an issue first.

## Development environment

Use Node 26 and npm 11.20.0. The versions are declared in `.nvmrc`, `.node-version`,
and `package.json`. With nvm:

```bash
nvm use
npm ci
```

Preview with `npm start`. Before submitting a change, run:

```bash
npm run check
```

This validates chapter ordering and metadata, tests export and simulation
plugins, download provenance, and Word conversion safeguards, builds the site,
and checks links. The fast tests require Python 3 as well as Node.

## Editing chapters

Follow the heading, directive, and exercise conventions in `README.md`. The
page outline is derived from the numbered `##` headings automatically. Every
figure needs useful `:alt:` text and every reusable target needs a unique label.

Keep source attribution current in `SOURCES.md`. Record the source and license
when adding adapted prose, data, photographs, or simulations.

## Figures

See the [visual style guide](visual-style/STYLE-GUIDE.md) for figure and animation
conventions. Run `npm run gallery` to compare live pages with print figures.
Run `npm run check:visuals` for the chapter image comparisons. See the guide for Chromium setup and reference updates.

Figure-generating programs live in `scripts/figures/`; their SVG or raster
outputs live in `images/` and are committed. After changing a generator, run it
and commit both source and output. To regenerate and compare the entire set:

```bash
python3 -m pip install -r requirements-figures.txt
npm run check:figures
```

## Print and Word exports

The complete export toolchain is documented in `README.md`. Changes to
`plugins/`, `templates/`, `scripts/build-exports.sh`, or `scripts/tex-to-docx.py`
should be checked with at least one chapter offprint locally. The tagged-release
workflow builds all editions and publishes the three book-level downloads as
durable GitHub Release assets. A separate monthly run refreshes workflow
artifacts without rebuilding the print editions on ordinary pushes.

Run `npm run test:exports` with the print toolchain installed to build a small
fixture as full/student PDFs and Word. It checks exercise and solution
visibility in PDF text and verifies native Word equations and embedded images.
Pull-request export CI also builds Chapter 4 and any changed chapter offprints;
chapter, image, and test changes trigger this workflow.

A complete `scripts/build-exports.sh all` run writes `exports/metadata.json`
with the source commit, UTC build date, and hashes of the downloadable files.
Keep this manifest with the export artifacts and release assets. Deployment
runs `npx myst-tools export-metadata prepare modern-physics` to show verified dates and
revisions on the landing page and in the download menu. This updates the CI
checkout's `index.md` and `myst.yml`; do not commit these generated labels.
Older exports, or files whose hashes do not match, are explicitly labeled as
having an unavailable export date and revision.

## Release checklist

1. Run `npm ci` and `npm run check` with Node 26.
2. Run `npm run build:exports` and inspect the complete and student PDFs.
3. Confirm that the student PDF omits solutions and that the DOCX contains math
   and figures.
4. Update the version-facing notes, then push a `v*` tag.
5. Confirm the Exports and Pages workflows and test all download links.
