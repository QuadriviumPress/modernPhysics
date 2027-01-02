---
title: Wave Properties of Particles
short_title: Chapter 7. Wave Properties of Particles
label: ch-wave-properties-of-particles
numbering:
  enumerator: "7.%s"
  heading_1: true
downloads:
  - id: ch-07-pdf
    title: Download chapter PDF
exports:
  # A standalone offprint of this chapter, for students who want to print
  # or work from one chapter. `chapter:` is a templates/book option: it
  # switches the class to article and starts the section counter, so the
  # reading sections stay numbered 7.1, 7.2 ... as in the full book.
  - id: ch-07-pdf
    format: pdf
    template: ../templates/book
    output: ../exports/ch-07-wave-properties-of-particles.pdf
    chapter: 7
---

+++ { "tags": ["no-pdf"] }

[Learning objectives](#goals-07) · [Summary](#review-07-summary) · [Check your understanding](#review-07-check) · [Conceptual questions](#review-07-questions) · [Problems](#review-07-problems) · [Before you move on](#check-07)

+++

```{admonition} What happens to a particle’s de Broglie wavelength if its momentum doubles?
:class: dropdown qp-review qp-chapter

It halves because the wavelength is Planck’s constant divided by momentum.
```

```{note} Learning Objectives

(goals-07)=
By the end of this chapter, you should be able to:

- State the de Broglie hypothesis and compute the de Broglie wavelength of a particle.
- Explain how the de Broglie hypothesis reinterprets the Bohr model's angular-momentum quantization condition as a standing-wave requirement.
- Describe the Davisson–Germer and G. P. Thomson experiments and explain why they confirm the de Broglie hypothesis, and describe how matter-wave interference has since been extended to atoms and large molecules.
- Explain wave–particle duality and complementarity, and describe how "which-path" information destroys interference.
- Construct a wave packet as a superposition of waves and relate its spatial and momentum spread; distinguish phase velocity from group velocity and show that group velocity equals particle velocity.
- State, derive qualitatively, and apply the Heisenberg uncertainty principle for position–momentum and energy–time.
- Use the uncertainty principle to estimate minimum energies and to explain why electrons cannot exist inside a nucleus.
```

### Introduction

[Chapter 6](#ch-particle-properties-of-waves) established that light, long understood as a wave, also behaves as a stream of particle-like quanta in its interactions with matter. In 1924, Louis de Broglie proposed the converse: that matter, long understood as composed of particles, should also exhibit wave behavior. This was not an experimental discovery but a bold symmetry argument, made in de Broglie's doctoral thesis, and it proved correct. This chapter develops the de Broglie hypothesis, the experiments that confirmed it, and its most important consequence: because a particle with a well-defined wavelength is necessarily spread out in space, position and momentum cannot both be known with unlimited precision. That trade-off, the Heisenberg uncertainty principle, is not a statement about the limits of measurement technique but a fundamental feature of nature, and it sets the stage for the wave mechanics developed in [Chapter 8](#ch-the-schrodinger-equation).

## Matter Waves: de Broglie and Experiment

### The de Broglie Hypothesis

[Chapter 6](#ch-particle-properties-of-waves) established that a photon carries momentum related to its wavelength by $p = h/\lambda$. De Broglie's proposal was to take this relation, turn it around, and apply it universally: **every material particle of momentum $p$ has an associated wavelength**

$$
\lambda = \frac{h}{p},
$$

now called the **de Broglie wavelength**. For a nonrelativistic particle of mass $m$ and speed $u$, $p = mu$, so $\lambda = h/mu$; more generally, for a particle accelerated from rest through a potential difference $V$, $K = eV = p^2/2m$ gives $p = \sqrt{2meV}$ and hence $\lambda = h/\sqrt{2meV}$. Because $h$ is so small, the de Broglie wavelength of ordinary macroscopic objects is utterly negligible — a $1\ \text{g}$ mass moving at $1\ \text{m/s}$ has $\lambda \sim 10^{-31}\ \text{m}$, far too small to produce any observable wave effect — which is why matter waves went unnoticed until physicists deliberately looked for them in systems where $\lambda$ is not negligible, such as low-energy electrons, whose small mass makes $\lambda$ comparable to atomic and crystal-lattice spacings for accessible kinetic energies.

:::{margin}
$h = 6.626\times10^{-34}\ \text{J}\cdot\text{s}$, the same constant from Chapter [6](#ch-particle-properties-of-waves)'s photon relations. It is often quoted instead as $\hbar \equiv h/2\pi = 1.055\times10^{-34}\ \text{J}\cdot\text{s}$, the form used later in this chapter for wave packets and the uncertainty principle.
:::

:::{admonition} Historical context
De Broglie's hypothesis first appeared not in a journal article but in his 1924 doctoral thesis, and his examiners at the Sorbonne were unsure what to make of a proposal with no direct experimental support. His advisor, Paul Langevin, sent a copy to Einstein for a second opinion; Einstein reportedly replied that de Broglie "has lifted a corner of the great veil" and urged that the thesis be taken seriously. De Broglie was awarded his doctorate, and the Nobel Prize in Physics followed just five years later, in 1929 — an unusually fast recognition for a hypothesis confirmed experimentally only in 1927 (see below).
:::

:::{tip}
Before computing a de Broglie wavelength, check whether the particle's kinetic energy $K$ is small or large compared to its rest energy $mc^2$. If $K \ll mc^2$ (true for the 100 eV electrons below, since $m_ec^2 = 511\ \text{keV}$), the nonrelativistic relations $p = mu$ or $p = \sqrt{2mK}$ are accurate; once $K$ becomes comparable to or larger than $mc^2$ (as for MeV-scale electrons or GeV-scale protons), $\lambda = h/p$ still holds, but $p$ must instead be found from the relativistic relation $E^2 = (pc)^2 + (mc^2)^2$.
:::

#### Worked Example: De Broglie Wavelength of an Accelerated Electron

An electron is accelerated from rest through a potential difference of $V = 100\ \text{V}$, a typical value in early electron-diffraction experiments. Its nonrelativistic momentum is

$$
p = \sqrt{2m_eeV} = \sqrt{2(9.11\times10^{-31}\ \text{kg})(1.60\times10^{-19}\ \text{C})(100\ \text{V})} = 5.40\times10^{-24}\ \text{kg}\cdot\text{m/s},
$$

so the de Broglie wavelength is

$$
\lambda = \frac{h}{p} = \frac{6.626\times10^{-34}\ \text{J}\cdot\text{s}}{5.40\times10^{-24}\ \text{kg}\cdot\text{m/s}} = 1.23\times10^{-10}\ \text{m} = 0.123\ \text{nm}.
$$

The energy gain is $eV=100\ \text{eV}$, only $\frac{100\ \text{eV}}{511000\ \text{eV}}\simeq2.0\times10^{-4}$ of the electron's rest energy. This justifies using $K=p^2/(2m_e)$. Solving for the magnitude gives the positive square root in the momentum calculation, with the energy in joules because the mass is in kilograms.

This convenient combination is often written $\lambda \approx (1.226\ \text{nm})\sqrt{(1\ \text{V})/V}$ for nonrelativistic electrons. The result, $0.123\ \text{nm}$, is comparable to the spacing between atomic planes in a crystal ($\sim 0.1$–$0.3\ \text{nm}$) — exactly the condition needed for the crystal to act as a diffraction grating for the electrons, as the next section describes.

```{figure} ../images/ch07-worked-voltage.svg
:label: fig:ch07:worked-voltage
:alt: The electron wavelength decreases as the inverse square root of voltage, passing through 0.123 nm at 100 V.

Quadrupling the voltage from $100$ to $400\ \text{V}$ halves the wavelength in the nonrelativistic regime.
```

```{animation} ch07-electron-wave
:label: fig:ch07:electron-wave
:aspect: 4:3
:alt: An electron wave is drawn across three crystal spacings of 0.20 nm each. Quadrupling the voltage halves the wavelength.

Use the crystal planes as a ruler. Start at 100 V and predict how many cycles will fit across the same distance at 400 V. The curve shows the real part of a plane wave at one instant. Its vertical displacement represents amplitude.
```

#### A Consistency Check: The Relativistic Origin of $\lambda = h/p$

De Broglie did not simply guess $\lambda = h/p$; he arrived at it by demanding consistency between the photon relations of [Chapter 6](#ch-particle-properties-of-waves) and the relativistic energy–momentum relation of [Chapter 3](#ch-relativistic-dynamics). A wave of frequency $f$ and phase speed $v_p$ has wavelength $\lambda = v_p/f$. Associating a particle of energy $E$ with a wave of frequency $f=E/h$ (the Planck–Einstein relation, extended by hypothesis to matter) and demanding that the resulting phase velocity be consistent with the particle's momentum $p$ via $E=pc^2/u$ (the relativistic relation between energy, momentum, and velocity established in [Chapter 3](#ch-relativistic-dynamics)) leads, after eliminating $f$ and $v_p$ in favor of $E$, $p$, and the particle's actual velocity $u$, directly to $\lambda = h/p$ — the same relation obtained by simply carrying the photon formula over to matter, but now derived from relativistic energy–momentum consistency rather than asserted by analogy alone. This is one reason de Broglie's hypothesis, though speculative, was taken seriously immediately: it was not an arbitrary guess but the unique relation consistent with treating matter and light on the same relativistic footing.

### The Davisson–Germer and G. P. Thomson Experiments

Direct confirmation came in 1927, when Clinton Davisson and Lester Germer, studying electron scattering from a nickel crystal (originally for an unrelated purpose), observed that the intensity of electrons scattered from the crystal surface showed sharp maxima at specific angles, depending on the electrons' kinetic energy — exactly the pattern expected from **diffraction** of a wave by the regularly spaced planes of atoms in the crystal, analogous to X-ray diffraction from a crystal lattice (Bragg diffraction). Measuring the angles of the diffraction maxima and applying the same diffraction condition used for X-rays,

$$
n\lambda = 2d\sin\theta,
$$

(with $d$ the crystal's known interplanar spacing and $\theta$ measured from the planes) allowed Davisson and Germer to extract an experimental wavelength for the electrons — and it agreed, to good precision, with the de Broglie wavelength $\lambda = h/p$ computed from the electrons' known kinetic energy [@davisson1927].

:::{margin}
This is the same **Bragg condition** used for X-ray diffraction from crystals: successive lattice planes reinforce a scattered wave only when the total path difference $2d\sin\theta$ between reflections off adjacent planes is a whole number of wavelengths. Davisson and Germer's result is exactly this condition, satisfied by an electron's matter wave instead of an X-ray photon.
:::

The experiment is reconstructed in {numref}`Figure %s <fig:ch07:davisson-germer-sim>`, where both sides of $n\lambda = 2d\sin\theta$ are under control: the electron gun's accelerating voltage, which fixes $p$ and hence $\lambda = h/p$, and the spacing of the target atoms, which fixes $d$. Raising the voltage shortens the wavelength and pulls the scattering maxima to smaller angles; widening the atomic spacing pushes them back out. Neither response is available to a stream of particles bouncing off a surface, and observing both is what settled the question.

```{phet-legacy} quantum-wave-interference/davisson-germer
:sim-name: Davisson–Germer: Electron Diffraction
:label: fig:ch07:davisson-germer-sim

Electrons scattering from a crystal surface, with the beam energy and the atomic spacing under control. What is drawn is the electron's wave; where it is detected is a single point.
```

```{video} https://www.youtube.com/watch?v=uvHc9etFt-A
:video-title: Davisson and Germer Experiment — Electron Diffraction
:label: fig:ch07:davisson-germer-video
:alt: An instructional reconstruction shows an electron gun, nickel crystal, movable detector, and the measured diffraction peak.

The historical apparatus and its intensity-versus-angle result, presented as the experimental bridge from de Broglie's hypothesis to measured electron diffraction.
```

That same year, working independently in Britain, George Paget Thomson fired higher-energy electrons through thin polycrystalline metal foils and observed concentric diffraction rings on a photographic plate — the electron analog of the ring patterns produced by X-ray diffraction through a powdered crystalline sample — providing an independent confirmation using a completely different experimental geometry. Thomson's result carries a particular irony: his father, J. J. Thomson, had won the 1906 Nobel Prize for discovering the electron and demonstrating that it is a particle with a definite charge-to-mass ratio; the son shared the 1937 Nobel Prize (with Davisson) for demonstrating that the very same particle also behaves as a wave — both experiments correct, neither in conflict with the other, once wave–particle duality is properly understood.

Electrons, unambiguously particles in every other respect (they have definite charge and mass, and leave localized tracks and point-like impacts on a detector), diffract like waves when their de Broglie wavelength is comparable to the spacing of the diffracting structure. The effect has since been confirmed for neutrons, atoms, and — in experiments beginning in the late 1990s — even large molecules: neutron diffraction is now a standard tool for probing crystal and magnetic structure (complementing X-ray diffraction, since neutrons, being uncharged, scatter primarily from nuclei rather than electron clouds), and a landmark 1999 experiment by Arndt, Zeilinger, and collaborators observed diffraction of $C_{60}$ "buckyball" molecules — each containing 60 carbon atoms, with a mass roughly $10^6$ times that of a single electron — through a microfabricated grating, with a measured de Broglie wavelength of only a few picometers, far smaller than the molecule itself, yet still large enough to produce a measurable diffraction pattern [@arndt1999]. Matter-wave interference is not a special property of electrons; it is a universal feature of quantum objects, observable whenever a system can be prepared with a de Broglie wavelength comparable to some accessible length scale. The same phenomenon is the operating principle of the electron microscope, whose resolution — set by the wavelength of the imaging "light," per ordinary diffraction limits ([Chapter 5](#ch-diffraction-of-light)) — can be far finer than any visible-light microscope because electron de Broglie wavelengths, as the worked example above shows, can be made far shorter than visible wavelengths simply by choosing a sufficiently large accelerating voltage.

:::{warning} Common Misconception: Only Tiny Particles Have a Wavelength
:class: qp-misconception

The relation $\lambda = h/p$ contains no size limit. Large objects differ from electrons in degree: their momentum is so great that $\lambda$ is far smaller than any slit or crystal spacing we could use to reveal it. Large objects also interact constantly with their surroundings, which destroys the coherence that interference requires. The $C_{60}$ experiment shows that a wavelength need not even be as large as the object itself.

**Check yourself.** A $0.15\ \text{kg}$ baseball travels at $40\ \text{m/s}$. Estimate its de Broglie wavelength. Would slowing it to $1\ \text{mm/s}$ make its diffraction observable?
:::

#### Neutron Interferometry

Because neutrons are electrically neutral, they can be split into two coherent beams and recombined using **neutron interferometers** built from a single, precisely machined crystal of silicon, without the beam-steering complications that an electron's charge would introduce in a magnetic or electric field. A landmark 1975 experiment by Colella, Overhauser, and Werner (the "COW experiment") used exactly this technique to observe a measurable phase shift between the two arms of a neutron interferometer when one arm was raised slightly in the Earth's gravitational field relative to the other — a direct demonstration that a quantum matter wave, not merely a mathematical bookkeeping device, is affected by gravity precisely as its de Broglie wavelength and the classical gravitational potential energy predict [@cow1975]. Neutron interferometry has since been used to test the sign and magnitude of gravitational and even rotational (Sagnac) phase shifts on matter waves with high precision, extending the reach of wave–particle duality from crystal diffraction to macroscopic-scale sensitivity to gravity itself.

```{animation} ch07-neutron-phase
:label: fig:ch07:neutron-phase
:aspect: 4:3
:alt: Raising one neutron path changes the fractions reaching detectors A and B in opposite directions.

Raise the upper arm of an ideal balanced interferometer. Over a horizontal length $L$, a height difference $h$ adds a phase lag of magnitude $m_nghL/(\hbar v)$ at neutron speed $v$. The paths are schematic and the connecting sections are assumed to contribute equally. Try halving the speed. What height now gives the same detector counts?
```

#### The Bohr Quantization Condition Revisited

The de Broglie hypothesis retroactively explains a feature of the 1913 Bohr model of the hydrogen atom (developed further in [Chapter 10](#ch-the-hydrogen-atom)) that Bohr himself had simply postulated without justification: that an orbiting electron's angular momentum is quantized in integer multiples of $\hbar$, $L = n\hbar$. If the electron in a circular orbit of radius $r$ is described by a de Broglie wave of wavelength $\lambda = h/p$, that wave can only form a consistent, single-valued standing pattern around the orbit if the orbit's circumference contains a whole number of wavelengths,

$$
2\pi r = n\lambda = \frac{nh}{p}, \qquad n = 1, 2, 3, \ldots,
$$

since otherwise the wave would interfere destructively with itself on successive trips around the loop and no stable pattern could persist. Rearranging, $pr = n\hbar$ — exactly Bohr's angular-momentum quantization condition, $L = n\hbar$, now derived (rather than assumed) from the requirement that an electron's matter wave close consistently on itself. This does not yet constitute a full theory (that requires the Schrödinger equation of Chapters [8](#ch-the-schrodinger-equation)–[9](#ch-quantum-mechanics-in-three-dimensions), applied to the hydrogen atom in [Chapter 10](#ch-the-hydrogen-atom)), but it shows that de Broglie's hypothesis was not an isolated curiosity: it directly explains why atomic angular momentum comes only in discrete multiples of $\hbar$, years before Schrödinger's wave equation made the connection rigorous.

Quantization by a closure condition is not a quantum idea, and it is easier to trust once it has been seen somewhere unmysterious. {numref}`Figure %s <fig:ch07:standing-wave-sim>` drives a column of air and sweeps the frequency: almost every frequency produces nothing, and at a discrete set of them the tube suddenly resonates, because only there does the wave returning from the far end arrive back in step with itself. Nothing is quantized about air. What is discrete is the set of wavelengths that a boundary condition permits — an integer count fitting into the available length — and de Broglie's contribution was to notice that an electron's wave going around an orbit is subject to a closure condition of exactly the same kind.

```{animation} ch03-standing-wave-formation
:figure: /images/ch07-standing-wave-formation.svg
:label: fig:ch07:standing-wave-formation
:alt: Oppositely traveling waves move through one another while their sum forms a stationary pattern with fixed nodes.

Two traveling waves moving in opposite directions add to a standing wave. The individual phases move, but the nodes remain fixed; boundary conditions can therefore select only wavelengths whose nodes land at the boundaries.
```

```{openlyceum} StandingWaves
:screen: 3
:label: fig:ch07:standing-wave-sim

Standing waves in a pipe. Sweep the drive frequency and the response is a set of sharp resonances at which a whole number of half-wavelengths fits between the ends; between them, the returning wave arrives out of step and cancels itself. The Bohr condition $2\pi r = n\lambda$ is the same statement for a wave that closes on a loop instead of between two ends.
```

#### Worked Example: Checking the Standing-Wave Condition for Hydrogen's Ground State

The Bohr model (developed further in [Chapter 10](#ch-the-hydrogen-atom)) gives the electron in hydrogen's $n=1$ orbit a radius $a_0 = 5.29\times10^{-11}\ \text{m}$ (the **Bohr radius**) and an orbital speed $v = 2.19\times10^6\ \text{m/s}$. Its de Broglie wavelength is

$$
\lambda = \frac{h}{m_ev} = \frac{6.626\times10^{-34}\ \text{J}\cdot\text{s}}{(9.11\times10^{-31}\ \text{kg})(2.19\times10^6\ \text{m/s})} = 3.32\times10^{-10}\ \text{m},
$$

while the orbit's circumference is $2\pi a_0 = 2\pi(5.29\times10^{-11}\ \text{m}) = 3.32\times10^{-10}\ \text{m}$ — the two agree to three significant figures, exactly confirming the standing-wave condition $2\pi r = n\lambda$ for $n=1$: the ground-state orbit's circumference is precisely one de Broglie wavelength.

Count the cycles around the orbit by forming $2\pi a_0/\lambda$. Substituting $\lambda=h/(m_ev)$ turns this into $m_eva_0/\hbar$. One complete cycle therefore gives $m_eva_0=\hbar$, the ground-state angular momentum condition in the Bohr model.

```{figure} ../images/ch07-worked-orbit.svg
:label: fig:ch07:worked-orbit
:alt: One cosine cycle spans 332 pm with identical crests at both endpoints.

Imagine cutting the Bohr orbit and laying it flat. Joining the ends brings the wave back to the same phase.
```

## Wave–Particle Duality and Wave Packets

### Wave–Particle Duality

The picture that emerges from Chapters [6](#ch-particle-properties-of-waves) and [7](#ch-wave-properties-of-particles) together is symmetric: light, ordinarily described as a wave, exhibits particle-like behavior (photoelectric effect, Compton scattering); matter, ordinarily described as particles, exhibits wave-like behavior (electron diffraction). Neither description is simply "wrong" and replaced by the other; rather, **both light and matter possess both wave and particle aspects**, and which aspect is manifest depends on the experiment performed. This is **wave–particle duality**, and its sharpest expression is Niels Bohr's **principle of complementarity**: the wave and particle descriptions are both necessary for a complete account of quantum behavior, both cannot be exhibited in full simultaneously by the same experimental arrangement, and neither alone is sufficient.

The double-slit experiment ([Chapter 4](#ch-interference-of-light)) makes this concrete. Even when electrons (or photons) are sent through the apparatus one at a time — far too infrequently for any two particles to interact or "interfere with each other" in transit — the individual, localized detection events recorded on a screen accumulate, after many particles, into the same interference fringe pattern predicted for a wave. Each particle arrives as a single, point-like click, exactly as a particle should; yet the *statistical distribution* of many such clicks builds up the wave-interference pattern, meaning each individual particle's behavior is governed by the same wave mathematics used for light, even though no two particles are present in the apparatus at once to "interfere" with each other in any classical sense. This experiment has been performed with electrons (originally by Claus Jönsson in 1961, and in a particularly clean single-particle-at-a-time form by Akira Tonomura and collaborators in 1989) and confirms the interference pattern exactly as quantum mechanics predicts.

That accumulation is the thing to watch, and it is what {numref}`Figure %s <fig:ch07:single-particle-sim>` reproduces. Fire particles one at a time and the screen records isolated, point-like hits in what looks at first like a random scatter; leave it running and the fringes emerge from the statistics of hits that were never anything but individual. The simulation also carries the which-path apparatus discussed next: a detector placed in the path of the wave function collapses it on each measurement, and the fringes go with it, while the individual hits go on looking exactly the same.

```{phet} quantum-wave-interference
:screen: 3
:label: fig:ch07:single-particle-sim

Single particles sent through a double slit, one at a time, with the detection screen accumulating hits. The wave function is displayed alongside the record of impacts: one object, propagating as a wave and detected as a particle.
```

:::{warning} Common Misconception: The Fringes Come from Particles Interfering with One Another
:class: qp-misconception

If that were so, the fringes would fade when the source was turned down until only one particle at a time crossed the apparatus. They do not. What interferes is the pair of probability amplitudes for *each* particle, one for each slit. A single particle still produces only one spot. The pattern appears because many independent particles are all governed by the same probability distribution.

**Check yourself.** You cut the rate of electrons to one hundredth and run the experiment one hundred times longer, so the total number detected is the same. How does the final pattern change?
:::

Crucially, if a measurement is added to the apparatus that determines *which* slit each particle actually passed through — "which-path" information — the interference pattern disappears entirely, replaced by the simple sum of the two single-slit patterns, exactly as if the particles were classical objects going through one slit or the other. The loss of interference is not limited to a literal momentum kick: a which-path detector can also mark the alternatives by entangling the particle with another degree of freedom, such as polarization or an internal detector state. Once those alternatives are distinguishable even in principle, their amplitudes no longer combine to produce interference; an uncertainty-principle momentum disturbance is one important realization, not the general explanation. It is tempting, but incorrect, to imagine that a photon or electron is "really" a tiny wave packet that sometimes behaves like a particle, or "really" a tiny particle that sometimes behaves like a wave; the two descriptions are complementary, and a full account of quantum behavior (developed starting in [Chapter 8](#ch-the-schrodinger-equation)) requires a mathematical object — the wave function — that reduces to particle-like or wave-like predictions depending on what is measured, without being fully captured by either classical picture on its own.

:::{warning} Common Misconception: Uncertainty Comes Only from Clumsy Measurements
:class: qp-misconception

The "measurement disturbs the momentum" language above is a useful first picture, but it is easy to over-read it as saying the uncertainty principle is merely a practical limitation of clumsy detectors that a sufficiently gentle measurement could someday evade. As the wave-packet discussion later in this chapter makes precise, the deeper reason is that a particle with a well-defined path through one specific slit cannot be described by a matter wave with a single well-defined wavelength; localizing the wave enough to carry which-path information *necessarily* broadens its spread in momentum. The trade-off lives in the mathematics of the wave itself, not in the clumsiness of any particular detector.

**Check yourself.** You prepare many electrons in the same state. You measure only the position of half of them and only the momentum of the other half, so no electron is measured twice. Must the spreads of the two sets of results still satisfy the uncertainty principle?
:::

```{video} https://www.youtube.com/watch?v=WIyTZDHuarQ
:video-title: Is This What Quantum Mechanics Looks Like?
:label: fig:ch07:pilot-wave-video
:alt: Silicone-oil droplets bouncing on a vibrating bath are guided by their own wave field, offered as a macroscopic analogy for wave-particle duality.

A macroscopic analogy — not a mechanism quantum mechanics itself uses — for how a single object might combine a definite, particle-like trajectory with a guiding wave, built from bouncing oil droplets rather than electrons.
```

:::{seealso}
[*Is Anything Real?*](https://www.youtube.com/watch?v=L45Q1_psDqk) (Vsauce) pushes the same question further: even the "solidity" that lets your hand feel a table is a quantum effect, ultimately traceable to the Pauli exclusion principle ([Chapter 11](#ch-many-electron-atoms)) rather than to any classical picture of matter as tiny solid billiard balls.
:::

#### Delayed Choice and the Quantum Eraser

A particularly striking variant, proposed by John Wheeler in 1978 and since realized experimentally, asks whether the decision to measure which-path information can be postponed until *after* a particle has, in some naive classical sense, "already passed" through the slits. In a **delayed-choice experiment**, the choice of whether to record which-path information (destroying the interference pattern) or to erase it before the particle is detected (restoring the interference pattern) is made only at the very last possible moment — in some realizations, only after the particle has already traversed the region of the slits. Experiments of this kind confirm quantum mechanics' prediction exactly: interference reappears in the appropriate measurement outcomes whenever the alternatives are made indistinguishable, regardless of when in the experiment that choice is made. A related arrangement, the **quantum eraser**, first correlates each particle with a "marker" that could reveal which path it took, then either reads that marker (destroying the interference pattern in the corresponding subset of detection events) or measures it in a basis that erases the path distinction (revealing interference only in appropriately sorted subsets). Neither experiment allows sending a signal backward in time or violates causality. If the marker result is ignored, the unconditional detection pattern remains interference-free; the fringes in a sorted subset become visible only after the corresponding marker records are compared. These results reinforce the same lesson as the ordinary double-slit experiment: a quantum system does not carry a hidden, predetermined trajectory waiting to be revealed, and complementarity is a statement about what information can coexist, not merely about the limits of measurement technology.

```{animation} ch07-quantum-eraser
:label: fig:ch07:quantum-eraser
:aspect: 4:3
:alt: Two complementary fringe patterns add to a smooth distribution identical to the unsorted pattern.

Each upper curve gives one marker group’s contribution to the screen counts. In the erasing basis, a peak in one group coincides with a trough in the other. Shift the relative phase and then read the path markers instead. Could an observer with only the combined counts tell which measurement was made?
```

### Wave Packets

To describe a localized particle in wave language, a single wave of definite wavelength $\lambda = h/p$ — which by its nature extends infinitely in space with constant amplitude — is not adequate, since it corresponds to a perfectly definite momentum but gives no information about *where* the particle is. A localized particle is instead represented by a **wave packet**: a superposition of many waves of slightly different wavelength (equivalently, different wave number $k = 2\pi/\lambda$), chosen so that they interfere constructively in some limited region $\Delta x$ and destructively (cancel) elsewhere. The mathematics of superposition (the same mathematics used for beats and Fourier synthesis of waveforms) requires that a packet localized to a narrow spatial region $\Delta x$ necessarily be built from a *broad* range of wave numbers $\Delta k$, and vice versa; the two spreads are inversely related, roughly

$$
\Delta x\, \Delta k \gtrsim 1,
$$

a purely mathematical fact about waves, true for sound pulses and water-wave packets just as much as for matter waves, with no quantum content yet.

```{animation} ch05-building-a-sawtooth
:figure: /images/ch07-fourier-synthesis.svg
:label: fig:ch07:fourier-synthesis
:alt: Successively larger sums of sinusoidal harmonics approach a sharply localized sawtooth waveform.

Fourier synthesis in a deliberately non-quantum setting. A single sinusoid is spread smoothly across the whole interval; adding a wider range of wave numbers builds sharper spatial structure. A wave packet uses the same mathematical mechanism, with coefficients chosen to make one localized pulse rather than a repeating sawtooth.
```

```{animation} ch08-beats
:figure: /images/ch07-two-frequency-envelope.svg
:label: fig:ch07:two-frequency-envelope
:alt: Two nearby sinusoidal frequencies are shown separately and as a sum with a slowly varying envelope.

The smallest possible packet uses only two nearby frequencies. Their rapidly oscillating sum is carried by a slow beat envelope, the elementary version of the group-velocity construction developed below.
```

The trade-off can be watched directly. {numref}`Figure %s <fig:ch07:wave-packet-sim>` builds a packet out of harmonic components whose amplitudes follow an adjustable envelope, and prints both widths as you work: narrow the spread $\sigma_k$ of contributing wave numbers and the packet in $x$ stretches out toward the infinite sinusoid of definite momentum; widen $\sigma_k$ and the packet contracts toward a spike, with the panel reporting $\sigma_x = 1/\sigma_k$ throughout. Switching the display from a function of space to a function of time turns the same relation into the energy–time form used later in this section.

```{phet} fourier-making-waves
:sim-name: Fourier: Making Waves
:screen: 3
:label: fig:ch07:wave-packet-sim

A wave packet and the Fourier components that build it, with the width in $k$ and the width in $x$ both displayed. Their product cannot be reduced: this is the classical wave theorem that becomes the uncertainty principle once $p = \hbar k$ is imposed.
```

Quantum mechanics enters when this relation is combined with the de Broglie relation $p = hk/2\pi = \hbar k$ (where $\hbar \equiv h/2\pi$), converting spread in wave number into spread in momentum, $\Delta p = \hbar\,\Delta k$, and giving

$$
\Delta x\,\Delta p \gtrsim \hbar.
$$

#### Phase Velocity and Group Velocity

A wave packet built from components of angular frequency $\omega(k)$ spread over a narrow range of $k$ can be shown, by adding two nearby component waves $\cos(kx-\omega t)$ and $\cos[(k+\Delta k)x - (\omega+\Delta \omega)t]$, to have an overall envelope that moves at the **group velocity**

$$
v_g = \frac{d\omega}{dk},
$$

which is, in general, different from the **phase velocity** $v_p = \omega/k$ at which the individual wave crests inside the envelope move.

:::{margin}
A mnemonic: the **group** velocity is the speed of the **group** — the envelope, the localized "blob" that carries the particle and any information — while the **phase** velocity is the speed of the individual **phase** fronts (the crests) sliding along underneath that envelope. Only the first one is a particle speed.
:::

For a nonrelativistic free particle, the de Broglie relations $p = \hbar k$ and $E = \hbar\omega$, combined with the nonrelativistic kinetic-energy relation $E = p^2/2m$, give

$$
\omega(k) = \frac{\hbar k^2}{2m},
$$ (eq:ch07:dispersion)

so that

$$
v_g = \frac{d\omega}{dk} = \frac{\hbar k}{m} = \frac{p}{m} = u,
$$

exactly the classical particle velocity — the wave packet's envelope, the physically observable, localized "blob" of probability, moves at precisely the speed a classical particle with the same momentum would have. The phase velocity, by contrast, is $v_p = \omega/k = \hbar k/2m = u/2$, exactly *half* the particle's actual speed: the individual crests inside the packet move at a different, less physically meaningful speed than the envelope itself, a reminder that it is the group velocity, not the phase velocity, that corresponds to the motion of the particle (and, for a light pulse in an ordinary, weakly dispersive medium, that closely tracks the speed at which energy and information travel — the two velocities can part ways near a strong absorption line, but that subtlety does not arise here).

:::{dropdown} Deriving the envelope speed from two superposed waves
The group-velocity formula $v_g = d\omega/dk$ can be seen directly by adding just two component waves of equal amplitude, wave numbers $k \pm \Delta k/2$, and angular frequencies $\omega \pm \Delta\omega/2$:

$$
\cos\!\left[\left(k+\tfrac{\Delta k}{2}\right)x - \left(\omega+\tfrac{\Delta\omega}{2}\right)t\right] + \cos\!\left[\left(k-\tfrac{\Delta k}{2}\right)x - \left(\omega-\tfrac{\Delta\omega}{2}\right)t\right].
$$

Using the sum-to-product identity $\cos A + \cos B = 2\cos\!\left(\tfrac{A+B}{2}\right)\cos\!\left(\tfrac{A-B}{2}\right)$ with $A$ and $B$ the two bracketed phases gives

$$
2\cos(kx-\omega t)\,\cos\!\left(\frac{\Delta k}{2}x - \frac{\Delta\omega}{2}t\right).
$$

The first factor is a rapidly oscillating carrier wave moving at the phase velocity $\omega/k$; the second factor is a slowly varying envelope — the "beat" pattern familiar from superposing two close sound frequencies — whose crests (where the cosine argument is constant) move at speed $\Delta\omega/\Delta k$. Adding more and more component waves in a narrow band around $k$ sharpens this beat pattern into a single, well-localized wave packet, and in the limit $\Delta k \to 0$ the envelope speed $\Delta\omega/\Delta k$ becomes exactly $d\omega/dk$, the group velocity used in the main text.
:::

```{animation} ch07-dispersion-slopes
:label: fig:ch07:dispersion-slopes
:aspect: 4:3
:alt: On a parabola the tangent is twice as steep as the line from the origin. On a straight line both slopes coincide.

In scaled units the two curves are $\omega=k^2$ for a nonrelativistic free particle and $\omega=k$ for light in vacuum. The blue line from the origin measures $\omega/k$. The dashed tangent measures $d\omega/dk$. Move the point along each curve. When do the slopes agree?
```

#### Wave Packet Spreading

The nonrelativistic dispersion relation in Equation {eq}`eq:ch07:dispersion` is not linear in $k$ (unlike the dispersion relation $\omega = ck$ for light in vacuum), which has a further consequence beyond fixing the group velocity: different Fourier components of a wave packet, corresponding to different momenta, travel at slightly different group velocities $v_g(k) = \hbar k/m$, since a component with larger $k$ (larger momentum) simply moves faster. A packet initially localized to a narrow width $\Delta x_0$ therefore does not maintain its shape as it propagates; because it necessarily contains a spread $\Delta k \sim 1/\Delta x_0$ of wave numbers (the same uncertainty relation used earlier in this section), and each component travels at a slightly different speed, the packet's spatial width grows with time — it **spreads**. A careful calculation shows the spreading time scale is of order $\tau \sim m(\Delta x_0)^2/\hbar$: a light particle (small $m$) confined to a very small initial region (small $\Delta x_0$) spreads apart quickly, while a macroscopic object's wave packet spreads on a time scale so astronomically long that the effect is entirely unobservable — one more reason, alongside the negligible de Broglie wavelength itself, that ordinary macroscopic objects appear to follow sharp, well-defined classical trajectories rather than visibly diffusing.

```{animation} ch07-packet-spreading
:label: fig:ch07:packet-spreading
:aspect: 4:3
:alt: The electron probability density broadens and falls in height while a proton packet of the same initial width changes very little.

Follow the center of a free Gaussian packet with initial position standard deviation $\sigma_0=0.20\ \text{nm}$. For an initially minimum-uncertainty packet, $\sigma(t)^2=\sigma_0^2+[\hbar t/(2m\sigma_0)]^2$. The purple interval extends one standard deviation to either side. Compare the two masses after 5 fs.
```

## The Heisenberg Uncertainty Principle

Werner Heisenberg (1927) elevated the wave-packet relation above to a fundamental principle governing all quantum systems [@heisenberg1927], stated precisely as

$$
\Delta x\, \Delta p_x \geq \frac{\hbar}{2},
$$

where $\Delta x$ and $\Delta p_x$ are, more precisely, statistical spreads (standard deviations) in simultaneous measurements of position and momentum made on identically prepared systems. The **Heisenberg uncertainty principle** states that these two spreads cannot both be made arbitrarily small: the more precisely a particle's position is known, the less precisely its momentum can be known, and conversely. This is not a statement about the clumsiness of measuring instruments, correctable in principle by better technology — it is a consequence of the wave nature of matter itself, as the wave-packet argument above shows: a particle simply *does not possess* simultaneously well-defined position and momentum, in the same sense that a wave pulse of well-defined wavelength cannot also be localized to a point.

:::{seealso}
[](#ch-the-schrodinger-equation) puts this wave-packet picture on rigorous footing: the wave function $\Psi(x,t)$ introduced there replaces the qualitative superposition argument of this chapter with an exact quantum-mechanical object, from which $\Delta x\,\Delta p_x \geq \hbar/2$ can be derived precisely rather than estimated.
:::

An analogous relation holds between energy and time,

$$
\Delta E\, \Delta t \geq \frac{\hbar}{2},
$$

where $\Delta t$ characterizes the time available to measure (or the lifetime of a state with) energy spread $\Delta E$. This relation, for instance, explains why an unstable state with a short lifetime $\Delta t$ (such as an excited atomic state, or an unstable particle) necessarily has an intrinsic spread, or "width," in its energy — and correspondingly in the frequency/wavelength of radiation it emits — that grows as its lifetime shrinks.

```{animation} ch04-response-curves
:figure: /images/ch07-resonance-linewidth.svg
:label: fig:ch07:resonance-linewidth
:alt: Three resonance curves show that stronger damping produces a lower, broader line while weaker damping produces a taller, narrower line.

Resonance makes linewidth visible. Long-lived, weakly damped oscillations have narrow frequency peaks; short-lived, strongly damped oscillations have broad peaks. Atomic line widths and unstable-particle decay widths express the same lifetime–bandwidth connection.
```

Stripped of $\hbar$, this is a theorem about signals rather than about quantum mechanics, and it applies to any wave one cares to measure — including the sound of one's own voice. {numref}`Figure %s <fig:ch07:bandwidth-sim>` runs a live spectrum of whatever the microphone hears: a sustained vowel, going on for a long $\Delta t$, resolves into sharp harmonic lines with small $\Delta f$, while a clipped consonant lasting a few milliseconds has no sharp lines at all, only a broad smear across the spectrum. No better microphone would fix this. A short signal does not *have* a well-defined frequency, exactly as a short-lived excited state does not have a well-defined energy.

```{openlyceum} WaveComposer
:label: fig:ch07:bandwidth-sim

Real-time spectrum analysis of a microphone signal. The duration of a sound and the sharpness of its spectrum trade off against each other, which is $\Delta E\,\Delta t \gtrsim \hbar/2$ with the $\hbar$ removed and the quantum mechanics along with it.
```

```{video} https://www.youtube.com/watch?v=MBnnXbOM5S4
:video-title: The more general uncertainty principle, regarding Fourier transforms
:label: fig:ch07:uncertainty-fourier-video
:alt: An animated derivation shows the position–momentum uncertainty relation as a general property of Fourier transform pairs.

A rigorous version of the "no better microphone would fix this" argument above: $\Delta x\,\Delta p_x \geq \hbar/2$ as one instance of a general Fourier-transform trade-off between any conjugate pair of variables.
```

```{video} https://www.youtube.com/watch?v=i2fSrTae-gQ
:video-title: What Is The Smallest Possible Thing?
:label: fig:ch07:smallest-thing-video
:alt: A tour of scale, from everyday objects down through atoms, nuclei, and the Planck length, framed around what "smallest" can even mean.

A sense of scale for the numbers in the worked examples that follow: how far down the uncertainty principle and quantum mechanics actually reach before a different kind of physics takes over.
```

#### Worked Example: Confining an Electron in a Nucleus

Could an electron exist bound inside an atomic nucleus, of radius $r \sim 5\times 10^{-15}\ \text{m}$? If so, the position uncertainty could be no larger than $\Delta x \sim r$, and the uncertainty principle then requires a momentum uncertainty of at least

$$
\Delta p \gtrsim \frac{\hbar}{2\,\Delta x} \approx \frac{1.055\times10^{-34}\ \text{J}\cdot\text{s}}{2(5\times10^{-15}\ \text{m})} \approx 1.1\times10^{-20}\ \text{kg}\cdot\text{m/s}.
$$

Test the nonrelativistic approximation before using it. A momentum of this size would give $p/m_e\approx1.2\times10^{10}\ \text{m/s}$, about $40c$. This impossible speed tells us to compare $pc$ with the electron's rest energy instead.

Converting to an energy via the (relativistic, since this momentum turns out to be large) relation $E \approx pc$ for $pc \gg mc^2$: $pc \approx (1.1\times10^{-20}\ \text{kg}\cdot\text{m/s})(3.0\times10^8\ \text{m/s}) \approx 3.3\times10^{-12}\ \text{J} \approx 21\ \text{MeV}$. An electron confined to nuclear dimensions would need kinetic energy of tens of MeV — far larger than the few-MeV binding energies available in nuclei ([Chapter 13](#ch-nuclear-physics)) — so such an electron could not remain bound; this is one of the historical arguments (alongside others involving nuclear spin and magnetic moment) that electrons are not constituents of the nucleus, correctly anticipating that beta decay ([Chapter 13](#ch-nuclear-physics)) must *create* an electron at the moment of decay rather than releasing one that was previously confined inside.

```{figure} ../images/ch07-worked-nucleus.svg
:label: fig:ch07:worked-nucleus
:alt: The confinement momentum times c is nearly 20 MeV, far above the rest energy of 0.511 MeV.

Using $\hbar c/(2r)$ before rounding gives $19.7\ \text{MeV}$. The large ratio explains why relativistic kinematics is essential.
```

#### Worked Example: The Scale of Atomic Energies

The uncertainty principle also correctly predicts the *order of magnitude* of atomic binding energies, without needing to solve the Schrödinger equation at all. An electron confined to an atom of radius $r \sim a_0 = 5.3\times10^{-11}\ \text{m}$ (the Bohr radius, derived properly in [Chapter 10](#ch-the-hydrogen-atom)) has, by the same reasoning as above, a minimum momentum uncertainty

$$
\Delta p \gtrsim \frac{\hbar}{2\,\Delta x} \approx \frac{1.055\times10^{-34}\ \text{J}\cdot\text{s}}{2(5.3\times10^{-11}\ \text{m})} \approx 1.0\times10^{-24}\ \text{kg}\cdot\text{m/s}.
$$

The momentum scale corresponds to a speed of about $(1.0\times10^{-24}\ \text{kg m/s})/(9.11\times10^{-31}\ \text{kg})=1.1\times10^6\ \text{m/s}$, less than $0.004c$. Increasing the confinement length from nuclear to atomic dimensions has reduced the momentum scale by roughly four orders of magnitude.

Since this is small enough that the electron remains nonrelativistic, its kinetic energy is $K \sim (\Delta p)^2/2m_e \approx (1.0\times10^{-24}\ \text{kg}\cdot\text{m/s})^2/[2(9.11\times10^{-31}\ \text{kg})] \approx 5.5\times10^{-19}\ \text{J} \approx 3.4\ \text{eV}$ — the right order of magnitude for atomic binding and ionization energies (a few to a few tens of eV), even though the precise numerical value requires the full machinery of Chapters [9](#ch-quantum-mechanics-in-three-dimensions)–[10](#ch-the-hydrogen-atom). This is a recurring pattern in quantum mechanics: the uncertainty principle alone, applied as an order-of-magnitude estimate, correctly anticipates the characteristic energy scale of a confined system, well before an exact calculation is carried out.

The two confinement estimates fall on opposite sides of the dashed line in {numref}`Figure %s <fig:ch07:worked-confinement>`. At nuclear dimensions even the lower bound on $\Delta p\,c$ exceeds $m_ec^2$.

```{figure} ../images/ch07-worked-confinement.svg
:label: fig:ch07:worked-confinement
:alt: The momentum bound times c falls inversely with confinement length, crossing the electron rest energy between nuclear and atomic dimensions.

The uncertainty bound $\hbar c/(2\Delta x)$ on logarithmic axes. Reducing the available distance by a factor of ten raises the bound by the same factor.
```

(review-07-summary)=
## Summary

- The **de Broglie hypothesis** assigns every particle of momentum $p$ a wavelength $\lambda = h/p$, extending the photon relation of [Chapter 6](#ch-particle-properties-of-waves) to all matter, and for an electron accelerated through voltage $V$ gives $\lambda \approx 1.226\ \text{nm}/\sqrt{V[\text{volts}]}$.
- Requiring an electron's de Broglie wave to form a consistent standing pattern around a circular orbit, $2\pi r = n\lambda$, reproduces the Bohr model's angular-momentum quantization $L = n\hbar$, previously an unexplained postulate.
- The **Davisson–Germer** and **G. P. Thomson** experiments confirmed matter waves directly: electrons diffract from a crystal lattice with a wavelength matching $\lambda = h/p$, exactly as X-rays do; matter-wave interference has since been observed for neutrons, atoms, and large molecules such as $C_{60}$.
- **Wave–particle duality** and Bohr's **complementarity principle**: light and matter both show wave and particle behavior; which is manifest depends on the experiment (as the single-particle double-slit experiment and the loss of fringes upon acquiring which-path information both show), and neither classical picture alone is complete.
- A localized particle is represented by a **wave packet**, a superposition of waves over a range of wave numbers $\Delta k$; its envelope moves at the **group velocity** $v_g = d\omega/dk$, which equals the particle's classical velocity, distinct from the **phase velocity** $v_p = \omega/k$ of the individual wave crests.
- The **Heisenberg uncertainty principle**, $\Delta x\,\Delta p_x \geq \hbar/2$ (and analogously $\Delta E\,\Delta t \geq \hbar/2$), is a fundamental limit on the simultaneous precision of conjugate quantities, rooted in the wave nature of matter, not a limitation of measuring instruments, and correctly predicts the order of magnitude of confinement energies from nuclear to atomic scales.

(review-07-check)=
## Check Your Understanding

Five short, auto-graded questions cycle within one compact activity. The set mixes multiple choice, true/false, drag-the-words, fill-in-the-blank, and mark-the-words formats, and opens on a wave-packet envelope.

:::{h5p} ch07-chapter-review
:label: check:ch07-chapter-review
:title: Chapter 7 interactive review

1. **Multiple choice, from a figure.** How does doubling a particle’s momentum change its de Broglie wavelength? Figure description: Two nearby matter-wave components and the envelope produced by their superposition. Choices: (A) It halves the wavelength. (B) It doubles the wavelength. (C) It quadruples the wavelength. (D) It leaves the wavelength unchanged.
2. **True or false.** For a free nonrelativistic particle, the group velocity of its wave packet equals the particle speed.
3. **Drag the words.** Complete the matter-wave relationships. Matter wavelength is ___. A localized particle requires a ___. Its envelope moves at the ___, while its individual crests move at the ___. (Terms: $\lambda$ = h/p; wave packet; group velocity; phase velocity; $\lambda$ = p/h; single plane wave.)
4. **Fill in the blanks.** Complete the wavelength and uncertainty comparisons. Doubling momentum makes $\lambda$ ___ as large; narrowing $\Delta x$ requires the momentum spread $\Delta p$ to become ___.
5. **Mark the words.** Mark the two experimental signatures of matter waves. “Electrons produce crystal diffraction peaks and individual particles build up a two-path interference pattern. A localized detector click is the particle-like part of the same experiment.”
:::

(review-07-questions)=
## Conceptual Questions

1. Why is electron diffraction evidence for a wave property rather than merely complicated particle scattering?

2. How does the standing-wave interpretation of the Bohr condition replace an arbitrary rule with a boundary condition?

3. Why does obtaining which-path information destroy a two-path interference pattern even if the detector does not appreciably push the particle?

4. A broad matter wave has a sharply defined momentum. Explain why it must be poorly localized.

5. Distinguish phase velocity from group velocity and identify which can carry a localized signal.

6. Why does a short-lived state have an intrinsic energy width even with a perfect spectrometer?

(review-07-problems)=
## Problems

:::{exercise}
:label: ex:wave-properties-of-particles:1

*(Straightforward)*

Find the de Broglie wavelength of (a) an electron with kinetic energy $54\ \text{eV}$ (as in the original Davisson–Germer experiment), (b) a proton with kinetic energy $1.0\ \text{MeV}$, and (c) a $0.145\ \text{kg}$ baseball moving at $40\ \text{m/s}$. Comment on which of these wavelengths could plausibly produce observable diffraction, and from what kind of structure.
:::

:::{solution} ex:wave-properties-of-particles:1
:label: sol:wave-properties-of-particles:1
:class: dropdown

For nonrelativistic particles, $\lambda=h/\sqrt{2mK}$.  For $54\ \text{eV}$ electrons, $\lambda=(1.226\ \text{nm})\sqrt{\frac{1\ \text{eV}}{54\ \text{eV}}}=0.167\ \text{nm}$.  For a $1.0\ \text{MeV}$ proton, $\lambda=2.86\times10^{-14}\ \text{m}=0.0286\ \text{pm}$.  For the baseball,

$$\lambda=\frac{6.626\times10^{-34}\ \text{J s}}{(0.145\ \text{kg})(40\ \text{m/s})}=1.14\times10^{-34}\ \text{m}.$$

```{figure} ../images/ch07-sol-debroglie-scale.svg
:label: fig:ch07:sol-debroglie-scale
:alt: Log-scale comparison of de Broglie wavelengths for a baseball, a 1 megaelectronvolt proton, and a 54 electronvolt electron, alongside reference lines for a typical nuclear diameter and a typical atomic diameter.

Seventy orders of magnitude separate the baseball's wavelength from the electron's. Only the electron's wavelength is comparable to a natural length scale (here, atomic spacing) and can therefore diffract observably.
```

Therefore, electron waves can diffract from atomic crystal planes, proton waves need nuclear-scale structure, and the baseball wavelength is far too small to observe diffraction.
:::

:::{exercise}
:label: ex:wave-properties-of-particles:2

*(Straightforward)*

In the Davisson–Germer experiment, a diffraction maximum for 54 eV electrons was observed at $\theta = 50°$ from a nickel crystal. Using $\lambda = h/p$ for the electrons' de Broglie wavelength and the Bragg condition $2d\sin\theta = n\lambda$ (first order, $n=1$), find the effective interplanar spacing $d$ of the nickel crystal consistent with this observation.
:::

:::{solution} ex:wave-properties-of-particles:2
:label: sol:wave-properties-of-particles:2
:class: dropdown

The $54\ \text{eV}$ electron wavelength from Problem 1 is $0.167\ \text{nm}$. First-order Bragg diffraction gives

$$d=\frac{\lambda}{2\sin50^\circ}=\frac{0.167\ \text{nm}}{2(0.766)}=0.109\ \text{nm}.$$

Therefore, the observed Davisson--Germer maximum corresponds to an effective nickel-plane spacing of $0.109\ \text{nm}$ under this Bragg-angle convention.
:::

:::{exercise}
:label: ex:wave-properties-of-particles:3

*(Straightforward)*

Using the worked-example formula $\lambda \approx 1.226\ \text{nm}/\sqrt{V[\text{volts}]}$, find the accelerating voltage needed to give electrons a de Broglie wavelength of exactly $0.0500\ \text{nm}$, comparable to a typical X-ray wavelength used in crystallography.
:::

:::{solution} ex:wave-properties-of-particles:3
:label: sol:wave-properties-of-particles:3
:class: dropdown

From $\lambda=1.226\ \text{nm}/\sqrt{V}$,

$$V=\left(\frac{1.226\ \text{nm}}{0.0500\ \text{nm}}\right)^2=6.01\times10^2\ \text{V}.$$

Therefore, electrons require an accelerating voltage of about $601\ \text{V}$ to have a $0.0500\ \text{nm}$ de Broglie wavelength.
:::

:::{exercise}
:label: ex:wave-properties-of-particles:4

*(Straightforward)*

A beam of thermal neutrons (kinetic energy $\approx k_BT$ at room temperature, $T \approx 300\ \text{K}$) is used for neutron diffraction studies of crystal structure. (a) Estimate the neutrons' typical kinetic energy in eV. (b) Find their de Broglie wavelength, given the neutron mass $m_n = 1.675\times10^{-27}\ \text{kg}$, and compare it to typical interatomic spacings.
:::

:::{solution} ex:wave-properties-of-particles:4
:label: sol:wave-properties-of-particles:4
:class: dropdown

The thermal energy is $K\sim k_BT=(1.381\times10^{-23}\ \text{J/K})(300\ \text{K})=4.14\times10^{-21}\ \text{J}=0.0259\ \text{eV}$.  Then

$$\lambda=\frac{h}{\sqrt{2m_nK}}=\frac{6.626\times10^{-34}\ \text{J s}}{\sqrt{2(1.675\times10^{-27}\ \text{kg})(4.14\times10^{-21}\ \text{J})}}=1.78\times10^{-10}\ \text{m}=0.178\ \text{nm}.$$

Therefore, room-temperature neutrons have about $0.026\ \text{eV}$ energy and $0.18\ \text{nm}$ wavelength, comparable to interatomic spacings and ideal for crystal diffraction.
:::

:::{exercise}
:label: ex:wave-properties-of-particles:5

*(Straightforward)*

Verify the claim in the text that a $C_{60}$ molecule (mass $\approx 1.2\times10^{-24}\ \text{kg}$) moving at a typical thermal beam speed of $200\ \text{m/s}$ has a de Broglie wavelength of a few picometers, and comment on why such a short wavelength, far smaller than the molecule's own diameter ($\approx 1\ \text{nm}$), can nonetheless produce an observable diffraction pattern from a grating with a period of order $100\ \text{nm}$.
:::

:::{solution} ex:wave-properties-of-particles:5
:label: sol:wave-properties-of-particles:5
:class: dropdown

The molecular momentum is $p=mv=(1.2\times10^{-24}\ \text{kg})(200\ \text{m/s})=2.4\times10^{-22}\ \text{kg m/s}$.  Thus

$$\lambda=\frac hp=\frac{6.626\times10^{-34}\ \text{J s}}{2.4\times10^{-22}\ \text{kg m/s}}=2.76\times10^{-12}\ \text{m}=2.76\ \text{pm}.$$

The grating period is much larger than this wavelength, but diffraction angles can still be measured and the molecule's center-of-mass wave can interfere.  Therefore, $C_{60}$ has a few-picometer de Broglie wavelength and can diffract from a nanostructured grating despite being physically larger than its wavelength.
:::

:::{exercise}
:label: ex:wave-properties-of-particles:6

*(Straightforward)*

Using the de Broglie standing-wave argument, show that an electron in a circular Bohr orbit with $n=1$ has an orbital circumference equal to exactly one de Broglie wavelength, and explain qualitatively (without calculation) why this is consistent with such an orbit being the atom's lowest-energy (ground) state.
:::

:::{solution} ex:wave-properties-of-particles:6
:label: sol:wave-properties-of-particles:6
:class: dropdown

The standing-wave condition is $2\pi r=n\lambda$.  For $n=1$, $2\pi r=\lambda$: exactly one de Broglie wavelength fits around the orbit, as shown in {numref}`Figure %s <fig:ch07:sol-bohr-standing-wave>`.  A shorter circumference would not close in phase, and the one-wavelength state has the smallest allowed momentum and kinetic energy.

```{figure} ../images/ch07-sol-bohr-standing-wave.svg
:label: fig:ch07:sol-bohr-standing-wave
:alt: A circular orbit traced by a wave whose amplitude completes exactly one full cycle around the circumference, shown both wrapped around the circle and unrolled into a single sine wave.

Left: the $n=1$ matter wave, wrapped around the orbit, closes on itself after exactly one wavelength. Right: the same wave unrolled into a line, showing $\lambda=2\pi r$ directly.
```

Therefore, the Bohr ground orbit corresponds to the lowest closed standing matter wave.
:::

:::{exercise}
:label: ex:wave-properties-of-particles:7

*(Straightforward)*

A proton is confined to a nucleus of diameter $1.0\times10^{-14}\ \text{m}$. Use the uncertainty principle to estimate the minimum kinetic energy the proton must have, and compare it (order of magnitude) to typical nuclear binding energies of several MeV per nucleon ([Chapter 13](#ch-nuclear-physics)).
:::

:::{solution} ex:wave-properties-of-particles:7
:label: sol:wave-properties-of-particles:7
:class: dropdown

Taking the confinement width $\Delta x$ to be the full nuclear diameter, $\Delta x\sim10^{-14}\ \text{m}$ (rather than the radius, as in the electron-in-a-nucleus worked example above — either choice only shifts the order-of-magnitude estimate by a factor of a few) gives the uncertainty-principle lower bound

$$
\Delta p\gtrsim\frac{\hbar}{2\Delta x}=5.3\times10^{-21}\ \text{kg}\cdot\text{m/s}.
$$

Here $\Delta p\,c\approx9.9\ \text{MeV}$ is much smaller than the proton rest energy $m_pc^2\approx938\ \text{MeV}$, so the nonrelativistic estimate is adequate. The corresponding minimum kinetic-energy scale is

$$
K\sim\frac{(\Delta p)^2}{2m_p}=\frac{(5.3\times10^{-21}\ \text{kg m/s})^2}{2(1.673\times10^{-27}\ \text{kg})}=8.3\times10^{-15}\ \text{J}=0.052\ \text{MeV}.
$$

The strict uncertainty-principle estimate is therefore a lower bound of roughly $0.05\ \text{MeV}$, below the several-MeV nuclear binding-energy scale. A particle-in-a-box estimate uses the stronger boundary-condition scale $p\sim\pi\hbar/L$ and gives a characteristic ground-state energy of order $2\ \text{MeV}$ for $L=10^{-14}\ \text{m}$, illustrating why the numerical result depends on the confinement geometry; the uncertainty estimate by itself should not be presented as a several-MeV requirement.
:::

:::{exercise}
:label: ex:wave-properties-of-particles:8

*(Straightforward)*

An excited atomic state has a mean lifetime of $\Delta t = 1.0\times10^{-8}\ \text{s}$. (a) Use the energy–time uncertainty relation to estimate the energy spread $\Delta E$ of this state, in eV. (b) If the state decays by emitting a photon of wavelength $500\ \text{nm}$, estimate the corresponding spread (linewidth) $\Delta\lambda$ in the emitted wavelength.
:::

:::{solution} ex:wave-properties-of-particles:8
:label: sol:wave-properties-of-particles:8
:class: dropdown

Using the common order-of-magnitude convention $\Delta E\sim\hbar/(2\Delta t)$,

$$\Delta E\sim\frac{\hbar}{2\Delta t}=\frac{1.055\times10^{-34}\ \text{J s}}{2(1.0\times10^{-8}\ \text{s})}=5.28\times10^{-27}\ \text{J}=3.29\times10^{-8}\ \text{eV}.$$

Since $E=hc/\lambda$, $|\Delta\lambda|\simeq\lambda^2\Delta E/(hc)$, giving $\Delta\lambda=(500\ \text{nm})^2(3.29\times10^{-8}\ \text{eV})/(1240\ \text{eV nm})=6.6\times10^{-6}\ \text{nm}$.

```{figure} ../images/ch07-sol-linewidth.svg
:label: fig:ch07:sol-linewidth
:alt: A Lorentzian-shaped emission line with its full width at half maximum marked between the two half-intensity points.

For exponential decay with mean lifetime $\tau=\Delta t$ to a stable lower state, the natural Lorentzian line has full width at half maximum $\hbar/\tau$. The uncertainty estimate above corresponds to the half-width, $\hbar/(2\tau)$.
```

Therefore, the lifetime implies an energy-spread estimate of about $3.3\times10^{-8}\ \text{eV}$ or $6.6\times10^{-6}\ \text{nm}$ in wavelength. The precise linewidth and its numerical factor depend on the line-shape and width convention; the uncertainty relation fixes the scale rather than a universal FWHM.
:::

:::{exercise}
:label: ex:wave-properties-of-particles:9

*(Moderate)*

A beam of electrons is passed through a single slit of width $a$. Using the single-slit diffraction condition (first minimum at $\sin\theta \approx \lambda/a$ for small angles) together with the de Broglie relation, express the transverse momentum spread $\Delta p_y$ imparted to the electrons (estimated from $p\sin\theta$) in terms of the slit width $a$, and show that $\Delta y\,\Delta p_y \sim h$ if $\Delta y \sim a$, consistent with the uncertainty principle.
:::

:::{solution} ex:wave-properties-of-particles:9
:label: sol:wave-properties-of-particles:9
:class: dropdown

At the first minimum, $\sin\theta\simeq\lambda/a$.  Thus

$$\Delta p_y\sim p\sin\theta=\frac h\lambda\frac\lambda a=\frac ha.$$

With $\Delta y\sim a$, $\Delta y\Delta p_y\sim a(h/a)=h$.  Therefore, single-slit diffraction gives the same position--momentum uncertainty scale required by the uncertainty principle.
:::

:::{exercise}
:label: ex:wave-properties-of-particles:10

*(Moderate)*

Explain, using the energy–time uncertainty relation, why a particle that is truly stable (infinite lifetime) can have a perfectly sharp rest energy $mc^2$, while an unstable particle cannot — and why particle physicists therefore quote both a mass and a "width" (in energy units) for unstable particles, a topic revisited in [Chapter 14](#ch-elementary-particles-and-the-standard-model).
:::

:::{solution} ex:wave-properties-of-particles:10
:label: sol:wave-properties-of-particles:10
:class: dropdown

For an infinite lifetime, $\Delta t\to\infty$, so the uncertainty lower bound $\Delta E\gtrsim\hbar/(2\Delta t)$ tends to zero.  An unstable state has finite lifetime and therefore nonzero energy width.  Therefore, stable particles can have sharp rest energies, while unstable particles must be described by both a central mass and a finite decay width.
:::

:::{exercise}
:label: ex:wave-properties-of-particles:11

*(Moderate)*

Verify the group-velocity calculation in the text: starting from $\omega(k) = \hbar k^2/2m$ (the nonrelativistic free-particle dispersion relation), compute $d\omega/dk$ explicitly and confirm that it equals $\hbar k/m = p/m$.
:::

:::{solution} ex:wave-properties-of-particles:11
:label: sol:wave-properties-of-particles:11
:class: dropdown

Differentiate directly:

$$v_g=\frac{d\omega}{dk}=\frac{d}{dk}\left(\frac{\hbar k^2}{2m}\right)=\frac{2\hbar k}{2m}=\frac{\hbar k}{m}=\frac pm.$$

Therefore, the nonrelativistic matter-wave group velocity equals the particle velocity.
:::

:::{exercise}
:label: ex:wave-properties-of-particles:12

*(Moderate)*

A relativistic free particle has energy $E = \sqrt{(pc)^2+(mc^2)^2}$ ([Chapter 3](#ch-relativistic-dynamics)). Using $E = \hbar\omega$ and $p = \hbar k$, show that the group velocity $v_g = d\omega/dk$ equals $pc^2/E$, and confirm that this reduces to the particle's actual (relativistic) velocity $u$ using the relation $u = pc^2/E$ established in [Chapter 3](#ch-relativistic-dynamics).
:::

:::{solution} ex:wave-properties-of-particles:12
:label: sol:wave-properties-of-particles:12
:class: dropdown

With $E=\hbar\omega$ and $p=\hbar k$,

$$v_g=\frac{d\omega}{dk}=\frac{dE}{dp}=\frac{d}{dp}\sqrt{p^2c^2+m^2c^4}=\frac{pc^2}{E}.$$

The relativistic momentum and energy relations give the same identity $u=pc^2/E$.  Therefore, the group velocity of a relativistic matter wave is exactly the particle's physical velocity $u$.
:::

:::{exercise}
:label: ex:wave-properties-of-particles:13

*(Moderate)*

Estimate, using the uncertainty principle in the same manner as the atomic-scale worked example, the characteristic kinetic energy of an electron confined to a quantum dot (a nanoscale semiconductor structure) of diameter $10\ \text{nm}$, and compare it in order of magnitude to the atomic-scale estimate found in the text.
:::

:::{solution} ex:wave-properties-of-particles:13
:label: sol:wave-properties-of-particles:13
:class: dropdown

For confinement to $L=10\ \text{nm}=10^{-8}\ \text{m}$, use the same uncertainty estimate as in the worked example, $\Delta p\sim\hbar/(2L)$. Then

$$K\sim\frac{(\Delta p)^2}{2m_e}=\frac{\hbar^2}{8m_eL^2}=\frac{(1.055\times10^{-34}\ \text{J s})^2}{8(9.109\times10^{-31}\ \text{kg})(10^{-8}\ \text{m})^2}=1.52\times10^{-23}\ \text{J}=9.5\times10^{-5}\ \text{eV}.$$

The atomic-scale worked example used the actual Bohr radius, $a_0 = 5.3\times10^{-11}\ \text{m} = 0.053\ \text{nm}$, as its confinement length, giving $K \approx 3.4\ \text{eV}$. The quantum dot's confinement length is therefore about $10\ \text{nm}/0.053\ \text{nm} \approx 190$ times larger, so its confinement energy should be smaller by roughly $190^2 \approx 3.6\times10^4$ — consistent with $3.4\ \text{eV}/(9.5\times10^{-5}\ \text{eV}) \approx 3.6\times10^4$.

For comparison, a one-dimensional infinite-well model gives $E_1=\pi^2\hbar^2/(2m_eL^2)\approx3.8\times10^{-3}\ \text{eV}$, a more representative characteristic scale for that geometry. The numerical factor depends on the confinement model, but the $1/L^2$ scaling — and the much smaller energy than at atomic dimensions — does not.
:::

:::{exercise}
:label: ex:wave-properties-of-particles:14

*(Moderate)*

A double-slit experiment is performed with electrons at a rate of one electron at a time, with a detector placed at one slit to determine which slit each electron passes through. (a) Explain, in terms of the uncertainty principle, why this which-path measurement necessarily disturbs the electron's momentum. (b) Estimate the momentum disturbance needed to determine, to within the slit width $a$, which of two slits separated by distance $d$ an electron passed through, and explain qualitatively why a disturbance of this size is enough to wash out an interference pattern with fringe spacing set by $d$.
:::

:::{solution} ex:wave-properties-of-particles:14
:label: sol:wave-properties-of-particles:14
:class: dropdown

Determining a slit position to uncertainty $\Delta y\sim a$ gives a transverse momentum spread of at least $\Delta p_y\gtrsim\hbar/(2a)$, or of order $h/a$ when only the diffraction scale is required. This corresponds to an angular spread of order $\lambda/a$; for the usual geometry $d\gtrsim a$, it is at least comparable to the fringe angle $\lambda/d$ and washes out the fringes. More generally, the detector can destroy interference by entangling the particle with a path marker without a substantial momentum kick: the essential condition is that the two paths become distinguishable, not that every which-path measurement impart the same mechanical disturbance.
:::

:::{exercise}
:label: ex:wave-properties-of-particles:15

*(Moderate)*

Explain why the phase velocity $v_p = \omega/k$ of a nonrelativistic free-particle matter wave, found in the text to be $u/2$, is not the speed of anything physically observable (in contrast with the group velocity), and why this is not a paradox.
:::

:::{solution} ex:wave-properties-of-particles:15
:label: sol:wave-properties-of-particles:15
:class: dropdown

For a nonrelativistic free particle, phase velocity is $v_p=\omega/k=(\hbar k/2m)=u/2$, while the wave packet and all information move at $v_g=d\omega/dk=u$.  Individual phase crests are not localized objects and cannot carry a signal.  {numref}`Figure %s <fig:ch07:sol-phase-group-velocity>` shows the same story in the relativistic setting of Problem 19, where the gap between the two velocities is even more dramatic.  Therefore, the phase velocity is not an observable propagation speed, so its difference from the group velocity is not paradoxical.
:::

:::{exercise}
:label: ex:wave-properties-of-particles:16

*(Moderate)*

Using the spreading time scale $\tau \sim m(\Delta x_0)^2/\hbar$ quoted in the text, estimate $\tau$ for (a) an electron initially localized to $\Delta x_0 = 1.0\times10^{-10}\ \text{m}$ (roughly an atomic diameter), and (b) a $1.0\ \text{mg}$ dust grain initially localized to $\Delta x_0 = 1.0\times10^{-6}\ \text{m}$. Comment on which of these spreading times could plausibly be observed in a laboratory measurement lasting a few seconds.
:::

:::{solution} ex:wave-properties-of-particles:16
:label: sol:wave-properties-of-particles:16
:class: dropdown

For the electron,

$$\tau\sim\frac{m(\Delta x_0)^2}{\hbar}=\frac{(9.109\times10^{-31}\ \text{kg})(10^{-10}\ \text{m})^2}{1.055\times10^{-34}\ \text{J s}}=8.6\times10^{-17}\ \text{s}.$$

For the dust grain, $\tau=(10^{-6}\ \text{kg})(10^{-6}\ \text{m})^2/\hbar=9.5\times10^{15}\ \text{s}\approx3\times10^8\ \text{yr}$.

```{figure} ../images/ch07-sol-spreading-time.svg
:label: fig:ch07:sol-spreading-time
:alt: Log-scale comparison of wavepacket spreading times for an electron and a dust grain, with reference lines at one second for a typical lab measurement and at the age of the universe.

The electron's wavepacket spreads in a fraction of a femtosecond, while the dust grain's spreading time dwarfs even the age of the universe; only the electron's spreading could ever appear in a real measurement.
```

Therefore, electron spreading is extremely rapid, whereas dust-grain spreading is unobservable during a seconds-long laboratory measurement.
:::

:::{exercise}
:label: ex:wave-properties-of-particles:17

*(Challenging)*

In a delayed-choice or quantum-eraser experiment, explain why the disappearance and reappearance of the interference pattern cannot be used to send information backward in time, even though the "choice" of whether which-path information is available may be made after the particle has passed through the slit region. (Hint: consider what an experimenter examining only the particles that land in a single, fixed detector region can and cannot know without also consulting the marker/eraser results.)
:::

:::{solution} ex:wave-properties-of-particles:17
:label: sol:wave-properties-of-particles:17
:class: dropdown

Without consulting the marker result, detections in any one output channel form an ordinary interference-free mixture; no observer can tell whether a later eraser choice was made.  Interference reappears only after sorting the already-recorded events into correlated subensembles using classical information from the marker/eraser measurement.  Therefore, quantum erasure changes conditional correlations, not past detection outcomes, and cannot transmit information backward in time.
:::

:::{exercise}
:label: ex:wave-properties-of-particles:18

*(Challenging)*

A beam of electrons, each with the same de Broglie wavelength $\lambda = h/p$, is used in a Davisson–Germer-type experiment. Explain, using the standing-wave condition of the "Bohr Quantization Condition Revisited" subsection as an analogy, why a diffraction condition $2d\sin\theta = n\lambda$ (rather than an arbitrary relation between $\theta$ and $\lambda$) is required for a diffraction maximum, drawing the parallel between constructive interference around a crystal lattice and constructive interference around a closed atomic orbit.
:::

:::{solution} ex:wave-properties-of-particles:18
:label: sol:wave-properties-of-particles:18
:class: dropdown

Waves reflecting from successive crystal planes differ in total path by $2d\sin\theta$: one extra segment on the way in and one on the way out. They reinforce only when this difference is an integer number of wavelengths, $2d\sin\theta=n\lambda$; otherwise their phases cancel in the sum. This is directly analogous to an atomic orbit, where a matter wave survives only when its circumference contains an integer number of wavelengths. Therefore, a diffraction maximum is a standing-wave condition imposed across the periodic crystal lattice.
:::

:::{exercise}
:label: ex:wave-properties-of-particles:19

*(Challenging)*

Verify the claim in the "Consistency Check" subsection that $E=pc^2/u$ for a relativistic particle, using $E=\gamma mc^2$ and $p=\gamma mu$ from [Chapter 3](#ch-relativistic-dynamics), and show that combining this with $E=hf$ and $\lambda = v_p/f$ (with $v_p$ the wave's phase velocity) gives a phase velocity $v_p = c^2/u$ greater than $c$ — then explain why this superluminal *phase* velocity does not violate relativity, referring to your answer to Problem 15 about which velocity is physically observable.
:::

:::{solution} ex:wave-properties-of-particles:19
:label: sol:wave-properties-of-particles:19
:class: dropdown

From $E=\gamma mc^2$ and $p=\gamma mu$,

$$\frac{pc^2}{u}=\frac{(\gamma mu)c^2}{u}=\gamma mc^2=E.$$

Combining $E=hf$ with $\lambda=v_p/f$ gives $E=hv_p/\lambda=pv_p$, so $v_p=E/p=c^2/u$.

```{figure} ../images/ch07-sol-phase-group-velocity.svg
:label: fig:ch07:sol-phase-group-velocity
:alt: Group velocity equal to the particle speed and phase velocity equal to c squared over the particle speed, plotted against particle speed over c, with the phase velocity exceeding c everywhere except at u equals c.

$v_g=u$ never exceeds $c$, while $v_p=c^2/u$ exceeds $c$ everywhere except at $u=c$ itself — yet their product is fixed at $c^2$, and only $v_g$ carries the particle or any information.
```

This can exceed $c$ because phase velocity carries neither a particle nor usable information; the group velocity remains $u<c$.  Therefore, superluminal phase velocity does not violate relativity.
:::

:::{exercise}
:label: ex:wave-properties-of-particles:20

*(Challenging)*

The neutron interferometry (COW) experiment detects a gravitationally induced phase shift between two paths of different height $\Delta h$ in a neutron interferometer of horizontal path length $L$. Explain qualitatively, using the de Broglie relation $\lambda = h/p$ and the fact that a neutron's kinetic energy (and hence its momentum and wavelength) changes very slightly with height in a gravitational field, why raising one arm of the interferometer changes the phase accumulated along that arm relative to the other.
:::

:::{solution} ex:wave-properties-of-particles:20
:label: sol:wave-properties-of-particles:20
:class: dropdown

Raising a neutron increases its gravitational potential energy and decreases its kinetic energy by the same small amount.  Its momentum therefore decreases and its de Broglie wavelength $\lambda=h/p$ increases slightly; over a finite path this changes the accumulated phase $2\pi L/\lambda$.  Therefore, paths at different heights acquire a measurable relative gravitational phase shift even though the energy change is very small.
:::

(check-07)=
## Before you move on

How does doubling momentum change the de Broglie wavelength?

Next · [The Schrödinger Equation](ch-08-the-schrodinger-equation.md)
