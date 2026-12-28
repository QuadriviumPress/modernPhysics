# Modern Physics visual audit

Reviewed revision `ef3e2ce` on 28 December 2026. The most useful scenes ask students to predict a measurable result and then let them change one condition. Three visuals in that revision needed particular care before students could use them to infer a physical law.

## Follow-up

All eight findings below have been addressed locally. The findings describe the original revision. The links now open the revised files.

- Regenerated the worldline and Bragg diagrams with corrected angle arcs and adjusted labels.
- Revised the Huygens construction, Michelson beam paths, thin-film intensity legend and hydrogen wavelength scales. The Michelson caption identifies the compensator as a detail of the print view.
- Aligned the rotational ladder and transition arrows with the rigid-rotor energies, added a test of the level sequence and qualified the selection rule.
- Made the momentum description independent of direction and exposed both vectors in the readout. Added observation prompts to three apparatus photographs.

## Original priority findings

1. **Chapter 2, Problem 6 — worldline angles.** [Solution](../chapters/ch-02-special-relativity.md#L734) · [SVG](../images/ch02-sol-worldline-angles.svg) · [Generator](../scripts/figures/ch02_solutions.py#L54). The text correctly gives 26.6° from vertical for a particle at 0.5c. The blue arc starts horizontally and ends in empty space. The orange arc also uses the horizontal, which happens to give the same number for light. The stationary line at 2 m is plotted at 2 light-seconds. Use metres on both axes and draw arcs from 63.435° to 90° and 45° to 90° in Matplotlib coordinates. Check that each arc touches its worldline and the vertical axis. Use Δx/Δ(ct) in the title so the relation also works for the offset stationary line.
2. **Chapter 4 — Huygens construction.** [Caption](../chapters/ch-04-interference-of-light.md#L138) · [Animation](../animations/lib/scenes/optics-wavefronts.js#L5) · [Print figure](../images/ch04-huygens-principle.svg). At the default five wavelengths the orange “envelope” is a short circular arc about the slit center. It crosses the wavelets and misses the edges. For a continuous line of equal-radius wavelets the forward boundary is straight across the opening with rounded ends centered on the edges. Draw that boundary as in the print construction. Use the incident crest spacing as the length scale for both aperture width and wavelet travel. Currently one cycle advances incoming crests 34 pixels and increases the radius by 34% of canvas width. The three-panel caption describes the print version. Give the interactive version a prompt to compare the two aperture limits. A single source at a narrow opening is an approximation.
3. **Chapter 12 — rovibrational spectrum.** [Discussion and caption](../chapters/ch-12-molecular-structure.md#L373) · [Animation](../animations/lib/scenes/molecular-spectrum.js#L11) · [Print figure](../images/ch12-rovibrational-spectrum.svg). The spectral offsets are correct for equal rotational constants. The animated energy ladder uses eight pixels per J, so all R arrows would have the same completed length even though they produce distinct photon energies. Use positions proportional to BJ(J+1) in each vibrational state, move the v labels clear of the lines, and compare R(0) and R(1). Their energies should exceed the origin by 2B and 4B. Qualify the missing Q branch in both text and caption. It holds for the simple singlet Σ–Σ case shown. Diatomic molecules in Π states can have a Q branch. See [Atkins and Friedman, Molecular Quantum Mechanics, discussion of Fig. 10.17](https://web.stanford.edu/~oas/SI/QM/Atkins05.pdf#page=378).

## Other findings

- **Chapter 4, Michelson interferometer.** [Scene](../animations/lib/scenes/optics-wavefronts.js#L107) · [Caption](../chapters/ch-04-interference-of-light.md#L741). The fringe count follows 2δ/λ. At 600 × 360 the red trace leads the blue along the shared incoming path. Both traces advance by a fraction of their different total lengths. Draw the common beam once and split it at the splitter, using equal distance per elapsed time. The caption asks readers to identify a compensator that appears only in the print drawing. Add it or distinguish the two views.
- **Chapter 4, thin film.** [Scene](../animations/lib/scenes/optics-wavefronts.js#L99). The plotted sine squared has unit peaks. Label it “normalized reflected intensity” and identify the three wavelengths. Otherwise a student could infer that a soap film reflects all incident light at a maximum.
- **Chapter 5, Bragg diffraction.** [SVG](../images/ch05-bragg-law.svg) · [Generator](../scripts/figures/ch05_schematics.py#L170). The two highlighted path segments correctly give 2d sin θ. The angle arc is centered on A but ends on the lower ray away from its reflection point. Put it between the upper incoming ray and plane 1 at A, from 150° to 180°. Move the green wavefront label off the outgoing red ray.
- **Chapter 10, hydrogen spectrum.** [Scene](../animations/lib/scenes/atomic-spectrum.js#L23). Each row independently stretches its series limit to first line across the same width. The rightmost ticks align despite representing roughly 122, 656 and 1876 nm. Mark the different scales with endpoint values so students can compare wavelengths across series.
- **Chapter 14, missing momentum.** [Page](../animations/ch14-missing-momentum.html) · [Scene](../animations/lib/scenes/particles-reactions.js#L13). With visible components (−15, +7) GeV/c, the drawing correctly gives (+15, −7) and magnitude 16.6 GeV/c. The accessible canvas name still describes the visible vector pointing right and down. Use a direction-independent name and include both component pairs in the existing output when paused.

## Teaching uses worth keeping

| Chapter | Student prediction and observable check |
| --- | --- |
| 2, event order | Find the boost that makes the events simultaneous. At β = 0.5 the time difference vanishes and the interval stays −270,000 m². |
| 5, grating | Predict the minimum first-order line count for the sodium doublet. The sweep pauses at 983 lines, the rounded-up ratio 589.3/0.6. |
| 7, spreading | Compare equal initial widths after 5 fs. The electron reaches about 1.46 nm and the proton stays near 0.20 nm. |
| 8, step flux | Set the step to 75% of the incident energy. The transmitted density ratio is 16/9, but the speed halves and the transmitted flux fraction is 8/9. |
| 13, decay | Compare three samples after one half-life. The expectation is 50 survivors. Individual counts can differ, and rewinding preserves each sample. |

The apparatus photographs help establish physical scale. The portraits mainly provide historical context. For the apparatus images, a prompt to identify a component from the adjacent schematic would give students a reason to examine the photograph closely.

## Verification and limits

- The gallery inventory spans 14 chapters and 176 placements, comprising 168 SVGs including 73 animation fallbacks, plus eight historical photographs. Reviewed rendered contact sheets across the inventory, then enlarged selected figures and inspected selected live frames, generators, models and chapter passages.
- `npm run verify` passed 91 Node tests and nine Python tests, including the project checks and validation of 14 H5P reviews. `npm run check:figures` reproduced the committed outputs with the local pinned renderer.
- After `npm run gallery:build`, both `node visual-style/regression.mjs` and `node visual-style/interactions.mjs` passed. Chromium checked 168 reference images and 73 interactive pages, including reduced motion, keyboard controls, automated accessibility checks and layouts at 320, 512, 768 and 1280 pixels.
- Baselines establish consistency. Physics checks were selective. The audit did not independently derive every curve, authenticate historical photographs, evaluate external simulations, or measure learning outcomes with students.
