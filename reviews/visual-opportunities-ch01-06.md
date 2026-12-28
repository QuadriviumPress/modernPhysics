# Visual opportunities in Modern Physics, chapters 1–6

Start with **coherence**, **the photoelectric stopping potential** and **the two-frame bounce**. Each addresses a different difficulty students encounter while reading. They have to imagine a detector averaging over time, interpret a graph from an apparatus, or follow one collision through a change of frame.

## What readers already have

Counts cover directives before each chapter summary. Simulations include both PhET and OpenLyceum. A repeated embed counts each time it appears. Static figures include photographs and exclude fallback images.

| Chapter | Static figures | Local animations | Simulations | Videos |
| --- | ---: | ---: | ---: | ---: |
| 1 · The need for relativity | 7 | 0 | 2 | 1 |
| 2 · Special relativity | 5 | 1 | 4 | 2 |
| 3 · Relativistic dynamics | 12 | 0 | 5 | 0 |
| 4 · Interference | 5 | 5 | 6 | 1 |
| 5 · Diffraction | 6 | 2 | 6 | 1 |
| 6 · Particle properties of waves | 0 | 0 | 6 | 1 |

Chapter 6 has five standalone SVGs in problem solutions. Its main text relies heavily on embeds. Give readers diagrams they can consult while working through the equations. Chapter 4 already has five animations, so replace a figure there only where time itself matters.

## First three recommendations

### 1. Chapter 4 · Watch fringes wash out

Convert [the coherence figure](../chapters/ch-04-interference-of-light.md#L335). The [existing SVG](../images/ch04-coherence.svg) shows phase jumps. The paragraph immediately below asks readers to infer what a detector sees.

- Keep the wave trains visible. Below them align two strips labeled “Current fringe pattern” and “Detector average.” Compare a fixed relative phase with independent sources whose relative phase resets each interval. Use the same brightness scale throughout.
- Let readers step one interval at a time, accumulate 1, 4, 16 or 64 exposures, and reset. For equal beams average the intensities from successive patterns, each proportional to 1 + cos(δ + φ). Use a repeatable phase sequence. Finite random samples should retain some residual contrast.
- **Ask** “When the average looks almost uniform, pause. Can you still find a dark fringe in the current exposure?” The fixed-phase control should retain full contrast. A phase change shared by both beams leaves their relative phase unchanged.
- Extend the print figure with a snapshot and an average. The existing two traces alone omit the crucial comparison.

### 2. Chapter 6 · Read the stopping potential from the apparatus

Add a static two-panel SVG after [the opening photoelectric paragraph](../chapters/ch-06-particle-properties-of-waves.md#L143), before the three experimental findings. Use the [cesium example](../chapters/ch-06-particle-properties-of-waves.md#L193) as the numerical anchor.

- At left draw the illuminated emitter, a collector negative relative to it, and a current meter. At a retarding voltage below cutoff, show a slower electron turning back and a faster one reaching the collector. Mark that operating point on the plot.
- At right plot current against **positive retarding voltage magnitude** for two intensities at 250 nm. Both schematic curves reach zero at 2.82 V. The brighter beam produces more current below cutoff. Label the curves directly and distinguish them by line style.
- **Ask** “Which feature of the graph tells you the maximum electron energy? Which changes when you double the intensity?” The later simulation lets students test their prediction. The solution figure plotting stopping potential against frequency answers a different question.

### 3. Chapter 3 · Replay the same bounce in two frames

Convert [the velocity-component diagram](../chapters/ch-03-relativistic-dynamics.md#L60). The [current arrows](../images/ch03-bounce-components.svg) show only S, while the argument starts with information from both frames.

- Show S and S′ side by side. Start paused just before contact. Provide before, collision and after steps. Keep particle identities fixed and label the time in each frame separately, with zero at the shared collision.
- In S, A moves right at 0.60c and down at 0.40c, while B moves straight up at 0.50c. In S′, A moves straight down at 0.50c, while B moves left at 0.60c and up at 0.40c. Reverse only the vertical components at contact. Use equal spatial scales.
- **Ask** “Which particle has the smaller transverse speed in each frame? Can equal masses times those speeds balance?” Leave the momentum correction for the derivation below. Keep both sets of arrows in the print version.

## Further opportunities, in chapter order

| Location and format | What to show | Student check |
| --- | --- | --- |
| [1 · Predicted fringe shift](../chapters/ch-01-the-need-for-relativity.md#L154) · Convert SVG | Rotate a small labeled interferometer through 90° against a fixed hypothetical wind. Keep a reference peak at 1 and move the predicted peak to 1.37. At leading order use displacement 0.37 sin²θ in fringe units from the starting orientation. Label this as the historical prediction throughout. | Pause at 45° and predict the displacement (0.185 fringe). At 90° compare with the reported null result. Avoid drawing invented observations. The nearby simulation moves a mirror and explicitly omits ether wind. |
| [1 · Fizeau](../chapters/ch-01-the-need-for-relativity.md#L216) · New SVG | Put equal water lengths side by side with flow arrows and opposing light directions. Trace the two beams from splitter to recombination in a simplified optical layout. Keep the later velocity comparison. | Reverse the flow on paper. Which beam now arrives first? The travel-time difference changes sign. |
| [2 · Length contraction](../chapters/ch-02-special-relativity.md#L178) · Interactive SVG | Make the horizontal line draggable and keyboard adjustable. Keep the worldlines fixed and update both intercepts and their difference. Use the existing range from 0 to 4 m in ct′. | At ct′ = 2 m read 1.5 and 5.5 m. At 4 m read 0.3 and 4.3 m. Why is the difference still 4 m? This directly implements the instruction to choose any horizontal line. |
| [3 · Work as area](../chapters/ch-03-relativistic-dynamics.md#L156) · Convert SVG | Advance by equal increments in p/(mc). Highlight the newest strip and update the accumulated area using K/(mc²) = √(1 + (p/mc)²) − 1. | At p/(mc) = 4/3 check speed 0.8c and area 2/3. Explain why the next strip adds more energy even as the curve flattens. |
| [5 · Single-slit pairing](../chapters/ch-05-diffraction-of-light.md#L106) · Convert SVG | Retain panels (a) and (b). Sweep the highlighted pair across each strip, showing opposite field arrows at the detector. In the four-strip case pair strips 1 and 2, then 3 and 4. | Why does every pair cancel? Switch from the first to the second minimum. The separation halves and the sine of the angle doubles. The later phasor arc shows the total field. |
| [5 · Uncertainty](../chapters/ch-05-diffraction-of-light.md#L602) · New SVG | Align two slit widths with normalized transverse momentum distributions on a shared momentum axis. Mark the first zeros at ±h/a and retain the side lobes. | Halve the slit width and predict the new first-zero distance. It doubles. Describe this as a characteristic width. Revise the adjacent sentence implying that every photon lands in the central maximum. |
| [6 · Planck quantization](../chapters/ch-06-particle-properties-of-waves.md#L89) · New SVG | Compare two energy ladders at the same temperature, with spacings 0.5 and 5 in units of kBT. Use a common vertical scale and bars for relative populations, normalized to each ground state. | Compare the first excited population to the ground population using exp(−hf/kBT). The ratios are about 0.61 and 0.0067. Explain the short-wavelength suppression before returning to the spectrum. |
| [6 · Photomultiplier](../chapters/ch-06-particle-properties-of-waves.md#L207) · New animation | Follow one successful photoemission through staggered dynodes at increasing potential. Draw the first few secondary electrons, then switch to a count and finish with an anode pulse. Use a three-stage strip for print. | At an illustrative gain of four per stage, predict 64 electrons after three stages and about a million after ten. Identify the power supply as the energy source for multiplication. |

## Implementation notes

- For a small first change, build the chapter 6 stopping-potential SVG and the chapter 2 adjustable slice. Both have numerical checks already in the text.
- Preserve figure labels, numbered references and the chapter 5 panel letters. Use the existing [animation directive](https://github.com/QuadriviumPress/bindery/blob/main/packages/myst-media/animation.mjs) for canvas conversions and the [figure generators](../scripts/figures/README.md) for print artwork. Check the static version independently in print and with motion disabled.
- Provide a readable paused view, keyboard controls and a short caption that states the comparison. Test narrow screens with the longest labels visible. For paired graphs, keep corresponding scales fixed.
- Defer additional animations of the light clock, grating controls, hologram reconstruction and Compton momentum triangle. The embedded activities already target those operations. This review compared chapter text, captions, source figures and embed descriptions. It did not test live external simulations.
