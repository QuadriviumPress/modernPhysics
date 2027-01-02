---
title: The Need for Relativity
short_title: Chapter 1. The Need for Relativity
label: ch-need-for-relativity
numbering:
  enumerator: "1.%s"
  heading_1: true
downloads:
  - id: ch-01-pdf
    title: Download chapter PDF
exports:
  # A standalone offprint of this chapter, for students who want to print
  # or work from one chapter. `chapter:` is a templates/book option: it
  # switches the class to article and starts the section counter, so the
  # reading sections stay numbered 1.1, 1.2 ... as in the full book.
  - id: ch-01-pdf
    format: pdf
    template: ../templates/book
    output: ../exports/ch-01-the-need-for-relativity.pdf
    chapter: 1
---

+++ { "tags": ["no-pdf"] }

[Learning objectives](#goals-01) · [Summary](#review-01-summary) · [Check your understanding](#review-01-check) · [Conceptual questions](#review-01-questions) · [Problems](#review-01-problems) · [Before you move on](#check-01)

+++

```{admonition} What speed would ordinary Galilean addition predict for a light pulse chased at half the speed of light?
:class: dropdown qp-review qp-chapter

Subtracting the observer’s speed would give half the speed of light. This prediction conflicts with the invariant vacuum light speed of special relativity.
```

```{note} Learning Objectives

(goals-01)=
By the end of this chapter, you should be able to:

- Explain why late-nineteenth-century physics appeared essentially complete, and identify the handful of unresolved puzzles that undid that picture.
- State the principle of relativity as it already existed in Newtonian mechanics, and explain why it does not, by itself, forbid a preferred frame for light.
- State the Galilean transformation and Galilean velocity-addition rule, and explain what they predict for the speed of light.
- Describe the luminiferous-ether hypothesis and the reasoning behind the Michelson–Morley experiment, and compute the fringe shift it predicted.
- Explain why the null result of the Michelson–Morley experiment could not be explained away within Newtonian mechanics and a stationary ether.
- Explain why the Kennedy–Thorndike experiment constrains length-only explanations of the null results and, together with independent clock tests, supports the linked space-and-time effects of Lorentz invariance.
- Describe the Fizeau experiment and explain why its result was equally difficult to accommodate within a simple ether picture.
- State Einstein's two postulates of special relativity and explain why they are jointly incompatible with Galilean relativity.
```

### Introduction

By the 1890s, many physicists believed their subject was nearly finished. Newtonian mechanics predicted the motion of planets, projectiles, and machinery with extraordinary precision; Maxwell's equations had unified electricity, magnetism, and optics into a single theory of the electromagnetic field and correctly predicted that light is an electromagnetic wave. A famous (if perhaps apocryphal) remark attributed to physicists of the era held that all that remained was to measure constants to more decimal places.

That confidence concealed a handful of loose threads. This chapter follows one of them: Maxwell's equations predict a definite speed for light, $c \approx 3.00\times10^{8}\ \text{m/s}$, but they do not say *relative to what* that speed is measured. Every other wave known to nineteenth-century physics — sound, water waves, waves on a string — is a disturbance in a material medium, and its speed is fixed relative to that medium, not relative to an observer. It was natural to assume light must be the same: a wave in some all-pervading substance, the *luminiferous ether*, with $c$ being its speed relative to the ether alone. Observers moving through the ether should then measure a different speed for light, just as a swimmer's speed relative to the shore depends on whether they swim with or against a current. Two experiments designed to detect this effect — one that stubbornly refused to find it, and one that found something stranger still — are where this chapter begins, before turning to the radical reinterpretation Einstein proposed for both results at once.

:::{margin}
Today $c$ is *defined* to be exactly $299{,}792{,}458\ \text{m/s}$; the meter itself is defined in terms of it. In 1890 it was instead a measured quantity, and Maxwell's equations gave no reason to expect it to be measured the same by every observer.
:::

## The Ether Hypothesis and Michelson–Morley

### The Principle of Relativity, Before Einstein

It is worth being precise about what was, and was not, already understood before 1905. Galileo had already argued, nearly three centuries earlier, that uniform motion is undetectable from the inside. In his *Dialogue Concerning the Two Chief World Systems* (1632), he imagined an observer sealed below the deck of a smoothly sailing ship, with no portholes: butterflies fly about the cabin, fish swim in a bowl, drops fall from a bottle into a jar beneath it. Galileo's point was that no mechanical experiment performed in that sealed cabin can tell you whether the ship is at rest in harbor or cruising at constant velocity across a calm sea. The butterflies do not pile up against the stern wall; the drops fall straight down into the jar exactly as they would in harbor. Only *changes* in the ship's velocity — a lurch, a turn — are detectable from inside, because those involve acceleration, and acceleration is not relative in the same way.

This is the **principle of relativity** applied to mechanics alone: the laws of mechanics take the same form in every inertial (non-accelerating) reference frame, so no mechanical experiment, performed entirely inside a closed laboratory, can determine that laboratory's velocity — only changes in velocity are detectable. Formally, this is exactly the content of the Galilean transformation worked out below: Newton's second law, $F = ma$, keeps the same form under $x' = x - vt$ for any constant $v$, because acceleration is unchanged by the transformation ($a' = a$, since $v$ is constant). Nothing about this principle was controversial in 1890; it was already a working assumption of every mechanic and astronomer.

What was *not* yet settled was whether this principle extended beyond mechanics — in particular, to light and electromagnetism. Maxwell's equations, unlike Newton's laws, single out a specific speed $c$ for electromagnetic waves, and by the reasoning of the Introduction above, a wave's speed is normally measured relative to its medium, not relative to an arbitrary observer. If light truly is a disturbance in a material ether, then Maxwell's equations should hold their simplest form only in the ether's own rest frame, and an observer moving relative to the ether — such as anyone standing on the surface of a planet orbiting the Sun — should be able to detect that motion optically, even though no *mechanical* experiment inside a closed lab could reveal it. The question the rest of this chapter pursues is empirical: can such motion actually be detected?

### Galilean Relativity and the Speed of Light

Newtonian mechanics is built on a specific rule for relating measurements made by observers moving relative to one another. Consider two reference frames, $S$ and $S'$, with $S'$ moving at constant velocity $v$ along the $x$-axis of $S$, and with their origins coinciding at $t = 0$. The *Galilean transformation* relates the coordinates of an event as measured in each frame:

$$
x' = x - vt, \qquad y' = y, \qquad z' = z, \qquad t' = t.
$$

Where does the minus sign in $x'=x-vt$ come from? In {numref}`Figure %s <fig:ch01:moving-origin>`, start at the moving origin $O'$ and measure the remaining distance to the event.

```{figure} ../images/ch01-moving-origin.svg
:label: fig:ch01:moving-origin
:alt: The distance x from O to an event is split into the displacement vt of the moving origin and the remaining distance x prime.

At time $t$, the origin of $S'$ has moved a distance $vt$ to the right. Both observers locate the same event, so $vt+x'=x$.
```

The last equation encodes an assumption so natural to everyday experience that it usually goes unstated: time flows identically for every observer, regardless of how they are moving. Differentiating the transformation for $x$ gives the familiar classical velocity-addition rule. If an object moves with velocity $u_x$ in frame $S$, its velocity in $S'$ is

$$
u_x' = u_x - v.
$$

This is the rule that lets you add your walking speed to a moving walkway, or a thrown ball's speed to the speed of the train from which it is thrown. Applied to light, it makes a sharp prediction: if light travels at speed $c$ relative to the ether, and Earth moves through the ether at orbital speed $v \approx 3\times 10^4\ \text{m/s}$, then an observer on Earth measuring light traveling in the same direction as Earth's motion should get $c - v$, and light traveling in the opposite direction should give $c + v$. The effect is small — about one part in $10^4$ — but with an interferometer sensitive enough to detect a shift in the interference pattern of order that size, it should be measurable.

:::{warning}
It is easy to mix up the sign in $u_x' = u_x - v$: the rule subtracts the *frame's* velocity from the object's velocity, not the other way around. A quick check that costs nothing: if $S'$ moves in the $+x$ direction relative to $S$ ($v>0$) and the object is at rest in $S$ ($u_x = 0$), it must appear to drift in the $-x$ direction in $S'$ ($u_x' = -v$), exactly as the ground appears to slide backward beneath a forward-moving train.
:::

The assumption hiding inside that argument is worth making explicit, because every wave known to nineteenth-century physics encouraged it. A wave is a disturbance of *something*, and that something fixes the frame in which the wave has its textbook speed: {numref}`Figure %s <fig:ch01:waves-sim>` runs one oscillating source as a ripple on water, as a sound wave in air, and as light. On the first two screens the medium can be put on display directly — the water surface, and the individual air molecules being pushed back and forth — and it is relative to that medium that the disturbance travels at its stated speed. The ether hypothesis is the assumption that the third screen works like the first two, and that the medium there is merely one nobody had yet managed to detect.

```{phet} waves-intro
:label: fig:ch01:waves-sim

A single oscillating source seen as a water wave, a sound wave, and a light wave. For water and sound the medium can be drawn on the screen, and it sets the frame in which the wave travels at its stated speed; light was expected to be no different, and the medium it was supposed to disturb was the ether.
```

### The Michelson–Morley Experiment

:::{admonition} Historical context
Albert Michelson, a graduate of the U.S. Naval Academy, built his first interferometer in 1881 (in Berlin, with support from Alexander Graham Bell) and refined it with Edward Morley at what is now Case Western Reserve University in 1887. Michelson went on to win the 1907 Nobel Prize in Physics — the first American laureate in the sciences — awarded for his precision optical instruments and the spectroscopic and metrological investigations he carried out with them, a body of work that included this interferometer but was not confined to it, even though the experiment's headline result was a *null* one.
:::

Albert Michelson (and later Michelson working with Edward Morley) built exactly such an interferometer. Its principle is to split a beam of light into two perpendicular paths, reflect each off a mirror, recombine the beams, and observe the resulting interference pattern. If Earth moves through the ether, the round-trip travel time along the path parallel to that motion should differ slightly from the round-trip time along the perpendicular path, because a "cross-stream" trip and an "upstream–downstream" trip through a moving medium take different times even when the two paths have equal length — the same effect that makes a boat crossing a river directly and returning take less time than traveling the same distance upstream and back. The predicted difference is small, but the interferometer was sensitive enough to detect a shift of a small fraction of a fringe, and the apparatus was mounted on a stone slab floating on mercury so that it could be rotated smoothly to swap the roles of the two arms.

#### Computing the Predicted Fringe Shift

The prediction can be made quantitative. Let both interferometer arms have length $L$, with the apparatus moving at speed $v$ through the ether, and suppose (for the moment) that one arm lies along the direction of motion and the other perpendicular to it. Light traveling down the parallel arm and back takes

$$
t_\parallel = \frac{L}{c-v} + \frac{L}{c+v} = \frac{2Lc}{c^2 - v^2} = \frac{2L}{c}\left(1 - \frac{v^2}{c^2}\right)^{-1},
$$

since it travels at $c-v$ relative to the apparatus going one way (against the ether wind) and $c+v$ coming back. Light traveling down the perpendicular arm and back must be aimed slightly upstream (in the ether frame) to compensate for the sideways drift of the apparatus, so that its actual path through the ether is the hypotenuse of a right triangle with leg $L$; a short calculation (directly analogous to the light-clock argument of [Chapter 2](#ch-special-relativity)) gives

$$
t_\perp = \frac{2L}{c}\left(1 - \frac{v^2}{c^2}\right)^{-1/2}.
$$

```{animation} ch01-ether-race
:aspect: 4:3
:label: fig:ch01:ether-race
:alt: Equal arms move to the right. The transverse pulse follows a triangular path and returns before the pulse traveling along the motion.

The stationary-ether hypothesis tested with an exaggerated speed $v=0.60c$. The beam splitter moves while the pulses travel. In units of $L/c$, the transverse pulse returns at $2.500$ and the longitudinal pulse at $3.125$. Why does the faster return leg fail to make up for the slower outward leg?
```

:::{tip}
When a small parameter like $v/c$ appears, expand *before* subtracting, not after. Here $t_\parallel$ and $t_\perp$ individually differ from $2L/c$ only at order $(v/c)^2$; keeping just one or two terms of the binomial series for each is exactly precise enough to see that they don't cancel completely, while still being simple enough to work with by hand. Trying to compute $t_\parallel - t_\perp$ exactly first, then approximating, obscures the very cancellation that makes the leading term of order $(v/c)^2$ rather than $(v/c)$.
:::

For $v \ll c$, both expressions can be expanded with the binomial approximation, $(1-x)^{-1} \approx 1+x$ and $(1-x)^{-1/2} \approx 1 + x/2$:

$$
t_\parallel - t_\perp \approx \frac{2L}{c}\left[\left(1+\frac{v^2}{c^2}\right) - \left(1+\frac{v^2}{2c^2}\right)\right] = \frac{Lv^2}{c^3}.
$$

Rotating the apparatus by $90°$ swaps the roles of the two arms, doubling the effect, so the predicted shift in the interference pattern, measured in units of fringes (one fringe corresponding to one extra wavelength $\lambda$ of path-length difference), is

$$
\Delta N = \frac{2(t_\parallel - t_\perp)c}{\lambda} = \frac{2Lv^2}{\lambda c^2}.
$$

:::{admonition} Self-check
Before moving on, check two things in words, not algebra:

- Which arm of the interferometer has the longer round-trip travel time in the ether picture, and why?
- Why does the first nonzero term in the fringe shift scale like $(v/c)^2$ instead of $v/c$?
:::

Plugging in the actual 1887 apparatus — effective arm length $L \approx 11\ \text{m}$ (achieved by multiple reflections), sodium light $\lambda \approx 590\ \text{nm}$, and Earth's orbital speed $v \approx 3.0\times10^4\ \text{m/s}$ — gives

$$
\Delta N = \frac{2(11\ \text{m})(3.0\times10^4\ \text{m/s})^2}{(590\times10^{-9}\ \text{m})(3.0\times10^8\ \text{m/s})^2} \approx 0.37\ \text{fringe},
$$

comfortably above the apparatus's sensitivity of about $0.01$ fringe — roughly a factor of $37$ in signal-to-noise. This is the calculation, worked in reverse from the design specifications, that told Michelson and Morley their apparatus was more than sensitive enough for the job.

To picture the predicted shift, follow the bright fringe at position 1 in {numref}`Figure %s <fig:ch01:fringe-displacement>`.

```{animation} ch01-fringe-displacement
:label: fig:ch01:fringe-displacement
:aspect: 4:3
:alt: The predicted peak shifts from 1 to 1.37 fringes as the arms exchange orientations relative to a hypothetical ether wind.

The stationary-ether prediction for equal arms. One horizontal unit separates adjacent bright fringes. Halfway through a quarter turn, the predicted shift is $0.185$ fringe. After $90^\circ$ it is $0.37$ fringe. The direction is illustrative. Neither curve represents measured data.
```

#### The Null Result

The prediction was unambiguous: rotating the apparatus should shift the fringe pattern by an amount corresponding to Earth's motion through the ether, roughly $0.4$ fringe in the original 1887 apparatus — well above its sensitivity of about $0.01$ fringe. The experiment was repeated at different times of day and during different seasons. If a stationary ether existed, Earth's rotation and orbital motion would continually change the direction—and generally also the magnitude—of the laboratory's velocity relative to it. A null result at one moment might therefore reflect an unfavorable orientation or an accidentally small projected velocity, but persistent null results could not. **No shift of the predicted size was ever observed, in any orientation, at any time of year.** The measured shift was consistent with zero and far smaller than the effect Galilean relativity plus a stationary ether required. Later, more sensitive repetitions of the experiment (through the twentieth century, using lasers and eventually rotating optical cavities) have pushed the upper bound on any such effect down by many more orders of magnitude, with the same result: none.

The beam-splitting layout that makes this comparison possible is shown in {numref}`Figure %s <fig:ch01:interferometer>`.

```{figure} ../images/ch01-michelson-morley.svg
:label: fig:ch01:interferometer
:alt: Schematic of a Michelson–Morley interferometer with perpendicular arms, mirrors, a beam splitter, and a hypothetical ether wind.

The Michelson–Morley arrangement. A beam is split into perpendicular paths and recombined; rotating the apparatus exchanges the arms that are parallel and perpendicular to the hypothesized ether wind. Original schematic by the author.
```

What a fraction of a fringe looks like, and how little it takes to produce one, can be checked directly in {numref}`Figure %s <fig:ch01:interferometry-sim>`. Translating one mirror by half a wavelength moves the pattern by one full fringe, so the $0.37$ fringe that Michelson and Morley were hunting corresponds to an optical path difference of $0.37\lambda \approx 0.22\ \mu\text{m}$, and to a mirror motion of half that — small, but on this display an unmistakable movement of the whole pattern rather than a subtle change of shape. That is why the null result was so hard to argue with.

```{openlyceum} InterferometryLab
:label: fig:ch01:interferometry-sim

The Michelson geometry that Michelson and Morley used, with the arms under direct control. The ether wind is not modeled — no experiment has ever needed it to be — but the instrument's response to a path-length difference between the arms is, and it is that response the 1887 apparatus was calibrated against.
```

```{video} https://www.youtube.com/watch?v=pTn6Ewhb27k
:video-title: Why No One Has Measured The Speed Of Light
:label: fig:ch01:speed-of-light-video
:alt: An explainer walks through one-way versus two-way light-speed measurements and the role of clock synchronization.

Every measurement of $c$, including Michelson and Morley's, is necessarily a round-trip measurement — a fact that turns out to matter for exactly the synchronization convention this chapter's null results depend on.
```

:::{warning} Common Misconception: The Michelson–Morley Experiment Failed
:class: qp-misconception

An experiment fails when it cannot answer the question it asks. This one answered clearly. The stationary-ether model predicted a shift of about $0.4$ fringe, the apparatus could detect about $0.01$ fringe, and no shift of the predicted size appeared. A null result with that much sensitivity is a measurement: it sets an upper limit on the effect and rules out models that predict anything larger.

**Check yourself.** Suppose the apparatus could detect only shifts larger than $1$ fringe, and again no shift was seen. What could you then conclude about the stationary ether?
:::

## Further Null Results: Kennedy–Thorndike and Fizeau

### A Second Null Result: The Kennedy–Thorndike Experiment

Michelson–Morley compared equal perpendicular arms while rotating the apparatus. In 1932, Roy Kennedy and Edward Thorndike used unequal arms and searched for changes as Earth's velocity relative to a hypothetical preferred frame varied. Their null result closed an important loophole in explanations based on length contraction alone and supported the linked transformation of lengths and clock rates required by Lorentz invariance.

:::{dropdown} Why unequal arms provide a different test

The surviving photograph in {numref}`Figure %s <fig:ch01:historical-apparatus>` shows the scale and mechanical character of the original apparatus described above.

```{figure} ../images/historical-michelson-morley-1887.avif
:label: fig:ch01:historical-apparatus
:alt: Historical photograph of the 1887 Michelson–Morley interferometer setup.

The Michelson–Morley apparatus at Case Western Reserve University, circa 1887. Find the common platform supporting both arms. Why rotate the whole apparatus together? Photograph attributed to Case Western Reserve University; public domain via Wikimedia Commons.
```

One gap in the Michelson–Morley result deserves attention before moving on, because the way it was closed illustrates how tightly interlocking the eventual relativistic explanation would have to be. The Michelson–Morley experiment used two arms of *equal* length, and looked only for a fringe shift as the whole apparatus was *rotated*. This design has a subtle limitation: a length contraction (the Fitzgerald–Lorentz contraction, discussed below in "Attempts to Save the Ether") of exactly the right amount would make $t_\parallel = t_\perp$ for *any* direction of the apparatus relative to the ether, since whichever arm happens to be aligned with the direction of motion at a given moment contracts by just enough to keep $t_\parallel$ equal to $t_\perp$ regardless of orientation — so rotating the equal-armed apparatus can never distinguish "no ether effects at all" from "an ether effect perfectly canceled by length contraction alone." It says nothing about whether the *round-trip time itself* depends on velocity through the ether, only about whether the two perpendicular round-trip times remain equal to each other.

Roy Kennedy and Edward Thorndike closed this gap in 1932 with a modified apparatus using two arms of substantially *unequal* length, $L_1 \ne L_2$. With unequal arms, length contraction alone can no longer guarantee $t_1 = t_2$ at all times of year: even if each arm individually contracts as $L\sqrt{1-v^2/c^2}$, the resulting *difference* $t_1 - t_2$ still depends on the apparatus's instantaneous speed $v$ through the hypothetical ether — a speed that changes over the course of a year as Earth's orbital velocity vector changes direction (and, if the solar system itself moves through the ether, also has a component that does not average to zero). A length-contraction-only patch, with no accompanying change in the rate at which clocks run, predicts a fringe shift that slowly drifts as the year progresses. None was observed, to a precision even finer than Michelson and Morley's original bound.

The Kennedy–Thorndike null result therefore rules out length contraction as a stand-alone patch within this class of ether models. More precisely, it constrains how lengths and the frequency of the light source transform with velocity; interpreted together with Michelson–Morley and independent clock-comparison experiments, it supports the linked length and time effects predicted by the Lorentz transformation. It does not, by itself, constitute a direct measurement of time dilation or uniquely derive the full transformation. This is a useful methodological lesson that recurs throughout physics: a single null result can usually be explained by more than one patch, and it typically takes a *family* of independent experiments, each closing off a different escape route, to establish a genuinely new theory.
:::

```{animation} ch01-seasonal-drift
:label: fig:ch01:seasonal-drift
:aspect: 4:3
:alt: Earth orbits the Sun as the length-only model predicts a seasonal fringe drift. The relativistic prediction stays at zero.

What changes when the arms have unequal lengths? For illustration, take 500 nm light, an orbital speed of 30 km/s and a hypothetical solar speed of 300 km/s in the orbital plane. Length contraction alone leaves a seasonal variation in the travel-time difference. Relativistic clock rates cancel that variation in the fringe count. The curves are predictions, not measured data.
```

### A Complication: The Fizeau Experiment

The ether's troubles did not begin with Michelson and Morley. Decades earlier, in 1851, Hippolyte Fizeau performed a related but distinct experiment: rather than looking for an effect of Earth's motion through vacuum, he measured the speed of light *inside a moving medium* — water flowing rapidly through a pipe. Splitting a light beam so that one part traveled with the flow and the other against it, then recombining them interferometrically, Fizeau could measure how much the water's motion changed the light's speed compared to light in stationary water, $c/n$ (where $n\approx1.33$ is water's refractive index).

```{figure} ../images/ch01-fizeau-paths.svg
:label: fig:ch01:fizeau-paths
:alt: Two light beams travel to the right through equal lengths of water. The upper stream flows right and the lower stream flows left.

Fizeau's measurement, simplified to show the two water paths. The beam traveling with the flow arrives first. What happens to the sign of the travel-time difference if both flows reverse?
```

:::{margin}
The refractive index $n$ is defined so that light travels at speed $c/n$ in a stationary medium; $n>1$ for every ordinary transparent material, so $c/n<c$.
:::

The naive, purely mechanical expectation — light as a stream of particles, or the water fully "dragging" the ether along with it, either of which would give ordinary Galilean addition — predicts a shift of exactly $v$, the full speed of the flowing water:

$$
u_{\text{naive}} = \frac{c}{n} + v.
$$

To first order in the water speed $v$, Fizeau measured something different, and reproducibly so:

$$
u_{\text{measured}} = \frac{c}{n} + v\left(1 - \frac{1}{n^2}\right).
$$

The water changes the measured speed of light, but only *partially* at this order — by a fraction $f = 1 - 1/n^2$ of its own speed, not the full speed $v$ predicted by simple addition, and not zero either. Augustin-Jean Fresnel had predicted this coefficient in 1818 using an ether model in which a transparent medium partially entrained the ether. The prediction matched Fizeau's measurement, but its physical interpretation required a specialized rule for the interaction between matter and ether.

:::{warning}
Do not read $c/n$ here as if Galilean subtraction had already been applied. That is the light speed in the water's rest frame; the moving-water term is a first-order correction on top of that baseline.
:::

:::{admonition} Self-check
If the water is at rest ($v=0$), what does the measured-speed formula reduce to?
What happens to the drag coefficient $1 - 1/n^2$ if $n=1$?
:::

Fizeau's result sat alongside the Michelson–Morley null result as a second, independent puzzle: whatever the ether was doing, it was not doing anything as simple as being either fully dragged along by matter or entirely undisturbed by it. As will become clear in [Chapter 2](#ch-special-relativity), once relativistic velocity addition replaces the Galilean rule, Fresnel's fractional drag coefficient emerges automatically — with no separate assumption about entrainment at all — as the leading term of $u_x = (u_x' + v)/(1 + u_x'v/c^2)$ evaluated at $u_x' = c/n$. What looked like an ad hoc patch to the ether model instead emerges, to first order in $v/c$, from relativistic kinematics.

:::{dropdown} Extracting the Fresnel coefficient from relativistic velocity addition
This chapter has not yet derived the relativistic velocity-addition formula — that is the work of [Chapter 2](#ch-special-relativity) — but it is worth seeing, in advance, exactly how the "unmotivated" Fresnel coefficient falls out of it, since the calculation is short. Substitute $u_x' = c/n$ (light's speed in water at rest) into $u_x = (u_x' + v)/(1 + u_x'v/c^2)$:

$$
u_x = \frac{\dfrac{c}{n} + v}{1 + \dfrac{v}{nc}}.
$$

For $v \ll c$, expand the denominator with $(1+x)^{-1} \approx 1 - x$:

$$
u_x \approx \left(\frac{c}{n} + v\right)\left(1 - \frac{v}{nc}\right)
\approx \frac{c}{n} + v - \frac{v}{n^2} + O(v^2)
= \frac{c}{n} + v\left(1 - \frac{1}{n^2}\right),
$$

where the cross term $v^2/(nc)$ from the first factor's $v$ times the second factor's $-v/(nc)$ has been dropped as second order in $v/c$. This reproduces Fizeau's measured formula to first order in $v/c$, with the fractional drag coefficient $f = 1 - 1/n^2$ appearing automatically — not as a separate hypothesis about how much ether a medium entrains, but as the leading correction to ordinary velocity addition once the relativistic addition rule is used in place of the Galilean one. Higher-precision treatments must also account for effects such as the variation of refractive index with wavelength.
:::

Fizeau is shown in a late-nineteenth-century portrait in {numref}`Figure %s <fig:ch01:fizeau-historical>`.

```{figure} ../images/historical-fizeau.avif
:label: fig:ch01:fizeau-historical
:alt: Historical portrait of physicist Hippolyte Fizeau.

Hippolyte Fizeau (1819–1896). Photograph by Charles Reutlinger; Académie des Sciences / Smithsonian Institution Libraries; public domain via Wikimedia Commons.
```

The three possibilities are summarized visually in {numref}`Figure %s <fig:ch01:fizeau>`: no drag, full Galilean drag, and the intermediate result actually observed.

```{figure} ../images/ch01-fizeau-velocity-addition.svg
:label: fig:ch01:fizeau
:alt: Moving water carries light by an amount between no drag and full Galilean drag, as described by the Fresnel coefficient.

Fizeau's moving-water result. The measured velocity is shifted by the Fresnel factor $1-1/n^2$, lying between the predictions of no drag and full Galilean addition. Original schematic by the author.
```

## Toward Einstein's Postulates

### Attempts to Save the Ether

The null result did not immediately convince anyone to abandon the ether; instead, it triggered a series of increasingly strained patches:

- **Ether drag.** Perhaps Earth drags the nearby ether along with it, so light near Earth's surface shows no relative motion. The simplest version—complete, uniform drag—conflicts with *stellar aberration*, the small annual shift in the apparent position of stars (about $20.5$ arcseconds, first measured by James Bradley in 1727). In the falling-rain analogy, complete local drag would make the incoming light share Earth's sideways motion and would remove the need to tilt the telescope, contrary to observation. Historically, more elaborate drag models were proposed to recover aberration, so aberration alone did not dispose of every possible ether theory; rather, it forced those theories to become substantially more complicated.
- **The Fitzgerald–Lorentz contraction.** George FitzGerald and, independently, Hendrik Lorentz proposed that objects moving through the ether physically contract along their direction of motion by just the factor needed to make the two arms of the interferometer take equal time, hiding the effect. Concretely, if a rod of ether-frame length $L_0$ oriented along the direction of motion instead has length $L_0\sqrt{1-v^2/c^2}$, then $t_\parallel$ recomputed with this shortened arm length equals $t_\perp$ exactly, and no fringe shift results, for any $v$. Lorentz went further, introducing a fictitious "local time" that varied with position in exactly the combination $t - vx/c^2$ that would, decades later, turn out to be the correct relativistic time coordinate. Taken on its own, however, this is an *ad hoc* fix — a contraction (and a local time) invented for the sole purpose of explaining away one null result, with the ether itself still doing the conceptual work of defining a single true rest frame. It turns out to contain a genuine piece of the truth, but only once it is derived from a deeper principle rather than posited to save a failing hypothesis, which is what Einstein did in 1905 ([Chapter 2](#ch-special-relativity)).
- **Emission theories.** Perhaps light simply travels at speed $c$ relative to its *source*, with no ether needed at all — a proposal in the spirit of a bullet's speed depending on the gun that fired it. De Sitter argued in 1913 that a simple version of this theory would badly distort observations of binary stars: light emitted while a star approached Earth would arrive faster than light emitted while it receded, potentially scrambling the apparent orbit. Such distortions are not observed, providing important evidence against simple ballistic theories. The historical argument was not conclusive by itself, because interactions with intervening matter might erase a source-dependent speed before the light reached Earth; laboratory and astronomical tests taken together provide the stronger case that light's vacuum speed is independent of its source.

#### Worked Example: Estimating the Aberration Angle

The stellar-aberration bullet above asserts a value of about $20.5$ arcseconds; it is worth seeing where a number of that size comes from, since the same reasoning about combining velocities recurs throughout this chapter. Consider a star directly "overhead," so that in the Sun's rest frame its light arrives traveling straight down (speed $c$, along $-y$) at a telescope. In the frame of Earth, which moves at orbital speed $v \approx 3.0\times10^4\ \text{m/s}$ in some direction in the $x$-$y$ plane perpendicular to the line of sight, ordinary (Galilean) velocity subtraction gives the light's velocity components as measured on Earth: still $-c$ along $y$, but now also $-v$ along $x$, exactly as raindrops falling straight down acquire an apparent forward velocity component for a runner moving beneath them. The apparent direction of arrival is tilted from vertical by an angle $\theta$ with

$$
\tan\theta = \frac{v}{c} = \frac{3.0\times10^4\ \text{m/s}}{3.0\times10^8\ \text{m/s}} = 1.0\times10^{-4}.
$$

Imagine following the light for a time $\Delta t$. The telescope moves sideways by $v\Delta t$ while the light descends by $c\Delta t$. These are the opposite and adjacent sides of the triangle measured from the vertical. Their ratio is independent of how long we follow the ray.

Compare the vertical and horizontal velocity components in {numref}`Figure %s <fig:ch01:aberration>` from the common starting point of the light vectors.

```{animation} ch01-aberration
:label: fig:ch01:aberration
:aspect: 4:3
:alt: The telescope moves right as light travels down. In the telescope frame the incoming ray slopes down and left.

Stellar aberration in the Galilean approximation. In the Sun's frame the telescope moves while the light crosses it. In Earth's frame the ray travels down and to the left, so the telescope points to the right. The exaggerated speed makes the geometry visible. Only the small-angle result is used for Earth's orbit.
```

:::{margin}
The ratio $v/c \sim 10^{-4}$ for Earth's orbital motion is the recurring small number of this chapter: it sets the size of the Michelson–Morley fringe shift, the aberration angle, and the fractional Galilean speed shift in Exercise 1 alike.
:::

Since this is a very small angle, $\theta \approx 1.0\times10^{-4}\ \text{rad}$. Converting to arcseconds (using $1\ \text{rad} = 206{,}265''$),

$$
\theta \approx (1.0\times10^{-4}\ \text{rad})\left(\frac{206{,}265''}{1\ \text{rad}}\right) \approx 20.6'',
$$

in close agreement with the historically measured value of $20.5''$. Because Earth's velocity vector sweeps around in a full circle over the course of a year (always perpendicular to the instantaneous direction to a star near the pole of the ecliptic), each such star traces out a small circle of this same angular radius on the sky annually — exactly the periodic wobble Bradley detected in 1727, long before anyone suspected the ether was in trouble.

Compare positions six months apart in {numref}`Figure %s <fig:ch01:worked-orbit>`. The two displacements point in opposite directions.

```{figure} ../images/ch01-worked-orbit.svg
:label: fig:ch01:worked-orbit
:alt: Four quarterly positions around a circle of radius 20.6 arcseconds and diameter 41.2 arcseconds.

Annual aberration for a star at the ecliptic pole. The largest change between observations is twice the aberration angle.
```

Each patch could account for the existing data but only by adding a new, unmotivated assumption, and no single patch accounted for *both* puzzles — the Michelson–Morley null result and the Fizeau partial-drag coefficient — without contradicting itself. What was needed was not another patch but a new starting point.

### Einstein's Postulates

In 1905, Einstein proposed to stop patching Galilean relativity and instead take the null result at face value, elevating it (together with the principle of relativity already implicit in mechanics, discussed above) to a postulate [@einstein1905relativity]. Special relativity rests on two statements:

1. **The principle of relativity.** The laws of physics take the same form in all inertial reference frames. No experiment performed entirely within a closed laboratory can distinguish one inertial frame from another.
2. **The constancy of the speed of light.** The speed of light in vacuum has the same value $c$ in every inertial reference frame, independent of the motion of the source or the observer.

The first postulate was not new — as Galileo's ship illustrates, it already held for Newtonian mechanics, where no mechanical experiment can detect uniform motion (this is why you cannot feel the constant-velocity phase of a smooth flight, and why the butterflies in Galileo's cabin fly about undisturbed). Einstein's step was to insist that this postulate apply to *all* of physics, electromagnetism included, so that no experiment of any kind — mechanical or optical — can distinguish inertial frames; there is no preferred, ether-defined rest frame for anything, including light. The second postulate is the one that clashes head-on with Galilean relativity: if $u_x' = u_x - v$ held for light as it does for baseballs, two observers in relative motion could not both measure the same speed $c$ for the same light beam. Taken together, the postulates require that time and space themselves — not just the "aether wind" — behave differently than Galilean relativity assumes.

:::{warning} Common Misconception: Light Needs a Material to Travel Through
:class: qp-misconception

Sound is a disturbance of air, so without air there is no sound. Light is a disturbance of the electric and magnetic fields themselves, and those fields can exist where there is no matter at all. The ether was introduced to give light a medium like every other wave, a substance filling even space that appears empty. Special relativity has no use for it: the speed $c$ belongs to every inertial frame, not to the rest frame of a substance.

**Check yourself.** A ringing bell in a glass jar falls silent as the air is pumped out, yet you can still see it. What does this show about light and air? Why would a nineteenth-century physicist not have accepted it as evidence against the ether?
:::

:::{admonition} Self-check
If two observers are moving relative to each other, can they both keep the Galilean velocity-addition rule *and* measure the same vacuum speed of light?
If not, which assumption has to change?
:::

This is a genuinely radical move. Rather than asking "what medium is light waving in?", Einstein asked what kinematics — what set of rules for relating space and time coordinates between observers — is consistent with light having the same speed for everyone. The answer is not the Galilean transformation but the *Lorentz transformation*, and working out its consequences — the relativity of simultaneity, time dilation, length contraction, and (as noted above) the Fizeau drag coefficient as a special case of velocity addition — is the subject of [Chapter 2](#ch-special-relativity).

```{animation} ch01-light-grids
:label: fig:ch01:light-grids
:aspect: 4:3
:alt: A transformed laboratory grid tilts behind two light rays. Only the Lorentz transformation keeps both rays at 45 degrees.

Follow two pulses emitted at the origin. The red dots mark the same pair of events on the rays in both diagrams. Increase the frame speed and watch the gray laboratory grid. Which transformation keeps both light speeds equal to $c$?
```

:::{seealso}
[](#ch-special-relativity) derives the Lorentz transformation from these two postulates and works out its consequences in detail — time dilation and length contraction (the effects this chapter's ether patches had to invent piecemeal), the relativity of simultaneity, and the relativistic velocity-addition formula used above to recover the Fizeau coefficient.
:::

Einstein was not working in a vacuum: Lorentz had already written down transformation equations of essentially the same mathematical form (motivated, as noted above, by fitting the Michelson–Morley and Fizeau data rather than by a physical principle), and Henri Poincaré, in the same year, independently emphasized that the principle of relativity should be regarded as an exact law of nature rather than an approximate consequence of ether dynamics, and showed that the Lorentz transformations form a mathematical group — a property essential for consistency, since applying two velocity boosts in succession must itself be equivalent to some single valid transformation. What distinguished Einstein's paper was not the equations themselves but their derivation: rather than reverse-engineering a transformation to fit the data, he started from the two postulates and showed that the Lorentz transformation is the *unique* kinematic consequence of taking them seriously, with time dilation, length contraction, and the relativity of simultaneity following as necessary theorems rather than independently adjustable assumptions.

It is worth appreciating just how much this single change in starting point accomplishes. The Michelson–Morley null result, stellar aberration, binary-star observations, and the Fizeau drag coefficient were separate empirical constraints that simple ether and emission models struggled to accommodate together. Relativistic kinematics provides a common framework for all four, without assigning light to a material medium or introducing a separate ether parameter for each result.

:::{warning} Common Misconception: Relativity Says That Everything Is Relative
:class: qp-misconception

Some quantities do depend on the observer: an object's velocity, the time between two events, the length of a moving rod. The theory is built, however, on what does *not* change. The laws of physics and the speed of light in vacuum are the same in every inertial frame, and [Chapter 2](#ch-special-relativity) adds the spacetime interval and the order of cause and effect to that list. The postulates are statements of invariance, and the relative quantities follow from them.

**Check yourself.** Two observers in uniform relative motion watch the same baseball and the same light pulse in vacuum. On which of the two speeds must they agree?
:::

(review-01-summary)=
## Summary

- The principle of relativity — that no mechanical experiment inside a closed laboratory can detect uniform motion — already applied to Newtonian mechanics before 1905 (Galileo's ship). What was not settled was whether it extended to optics and electromagnetism, where Maxwell's equations single out a specific speed $c$ naturally interpreted as a speed relative to a medium, the luminiferous ether.
- The Galilean transformation and its associated velocity-addition rule, $u_x' = u_x - v$, predict that an observer moving through the ether should measure a speed of light different from $c$, by an amount of order Earth's orbital speed; the predicted Michelson–Morley fringe shift is $\Delta N = 2Lv^2/(\lambda c^2) \approx 0.4$ fringe for the 1887 apparatus.
- The Michelson–Morley interferometer was sensitive enough to detect this predicted shift but found none, at any time of year or orientation: the speed of light showed no dependence on the observer's motion through the presumed ether.
- The Kennedy–Thorndike experiment, using unequal interferometer arms, constrained length-contraction-only explanations. Together with Michelson–Morley and independent clock tests, its null result supports the linked length and time effects of Lorentz invariance.
- The Fizeau experiment, measuring the speed of light in flowing water, found to first order a *partial* drag coefficient, $f = 1-1/n^2$ — neither the full entrainment nor the zero entrainment that simple ether pictures would predict. Relativistic velocity addition produces this coefficient naturally at first order in $v/c$.
- Proposed rescues of the ether hypothesis faced additional constraints: stellar aberration conflicts with simple complete-drag models, binary-star observations weigh against simple emission theories, and length contraction introduced solely to hide the Michelson–Morley effect was an incomplete patch. More elaborate models could evade individual objections, but only at the cost of additional assumptions.
- Einstein's 1905 postulates take the null result at face value: the laws of physics (postulate 1) and the speed of light in particular (postulate 2) are the same in every inertial frame. Together these are incompatible with the Galilean transformation and require a new kinematics, developed in [Chapter 2](#ch-special-relativity), which reproduces all of the results above — Michelson–Morley, aberration, binary-star timing, and the Fizeau coefficient — without any adjustable ether parameters.

(review-01-check)=
## Check Your Understanding

Five short, auto-graded questions cycle within one compact activity. The set mixes multiple choice, true/false, drag-the-words, fill-in-the-blank, and mark-the-words formats, and opens with the Michelson–Morley apparatus.

:::{h5p} ch01-chapter-review
:label: check:ch01-chapter-review
:title: Chapter 1 interactive review

1. **Multiple choice, from a figure.** Why are the Michelson–Morley interferometer’s two perpendicular arms essential to the ether-wind test? Figure description: Schematic of the Michelson–Morley interferometer with perpendicular light paths, a beam splitter, mirrors, and a detector. Choices: (A) Rotating the apparatus swaps the arms’ orientation relative to the proposed ether wind, so a directional travel-time difference would change. (B) They force light to travel faster in one arm than in the other. (C) They make one beam pass through water while the other remains in air. (D) They remove the need to compare the phases of the returning beams.
2. **True or false.** To first order in the water speed divided by c, relativistic velocity addition reproduces Fizeau’s partial-drag coefficient 1 − $1/n^2$.
3. **Drag the words.** Complete the contrast between Galilean kinematics and the optical null result. The Galilean rule gives $u'_x$ = ___. It therefore predicts an ___ for a moving laboratory, whereas Michelson–Morley found ___. Einstein instead required every inertial observer to measure the same vacuum light speed ___. (Terms: $u_x-v$; ether wind; no systematic fringe shift; c; $u_x+v$; complete ether drag.)
4. **Fill in the blanks.** Complete the comparison between the predicted and observed Michelson–Morley signals. For the 1887 apparatus, a stationary-ether model predicted about ___ fringe, while rotation produced ___ systematic fringe shift.
5. **Mark the words.** Mark the two statements that form Einstein’s postulates. “The laws of physics have the same form in every inertial frame, and the vacuum speed of light is the same for every inertial observer. An ether wind and absolute uniform motion are therefore not observable.”
:::

(review-01-questions)=
## Conceptual Questions

1. A sealed laboratory moves uniformly through space. Explain why no internal mechanical experiment can determine the laboratory's absolute speed.

2. Why would a stationary luminiferous ether single out one inertial frame, in conflict with the principle of relativity?

3. The Michelson interferometer compared two perpendicular light paths. Why was rotating the entire apparatus essential to the proposed ether-wind test?

4. Fizeau measured light in moving water. Why did partial dragging challenge both complete ether drag and a completely stationary ether?

5. Which assumption must fail if both Galilean velocity addition and invariant light speed cannot hold at once?

(review-01-problems)=
## Problems

:::{exercise}
:label: ex:need-for-relativity:1

*(Straightforward)*

Earth orbits the Sun at approximately $v = 3.0\times10^4\ \text{m/s}$. Using the (incorrect) Galilean velocity-addition rule, estimate the fractional difference $(c+v)/(c-v) - 1$ between the speed of light measured "downstream" and "upstream" of Earth's motion through a stationary ether. Compare your estimate to the sensitivity you would need in an experiment to detect it.
:::

:::{solution} ex:need-for-relativity:1
:label: sol:need-for-relativity:1
:class: dropdown

Let $\beta=v/c$.  The requested fractional difference is

$$
\frac{c+v}{c-v}-1
=\frac{1+\beta}{1-\beta}-1
=\frac{(1+\beta)-(1-\beta)}{1-\beta}
=\frac{2\beta}{1-\beta}.
$$

With $c=3.00\times10^8\ \text{m/s}$,

$$
\beta=\frac{3.0\times10^4\ \text{m/s}}{3.00\times10^8\ \text{m/s}}
=1.0\times10^{-4},
$$

so

$$
\frac{2\beta}{1-\beta}
=\frac{2.0\times10^{-4}}{0.9999}
=2.000\times10^{-4}.
$$

Therefore, Galilean addition predicts a fractional directional difference of about $2.0\times10^{-4}$, or $200\ \text{parts per million}$, so an experiment would need sensitivity appreciably better than $2\times10^{-4}$ in speed or travel time to detect it.
:::

:::{exercise}
:label: ex:need-for-relativity:2

*(Straightforward)*

A swimmer who swims at speed $u$ in still water crosses a river of width $L$ flowing at speed $v < u$. (a) Find the time to swim straight across and back if the swimmer aims to always move perpendicular to the bank as seen from the shore. (b) Find the time to swim a distance $L$ directly upstream and then back downstream. (c) Show the two times are unequal, and explain the analogy to the two arms of the Michelson–Morley interferometer.
:::

:::{solution} ex:need-for-relativity:2
:label: sol:need-for-relativity:2
:class: dropdown

For the cross-river trip, the swimmer must devote a velocity component $v$ upstream to cancel the current.  If $u_y$ is the shore-frame component across the river, then

$$
u^2=v^2+u_y^2,
\qquad
u_y=\sqrt{u^2-v^2}.
$$

Each crossing takes $L/u_y$, so

$$
t_\perp=2\frac{L}{\sqrt{u^2-v^2}}.
$$

For the upstream--downstream trip, the two shore-frame speeds are $u-v$ and $u+v$.  Thus

$$
t_\parallel=\frac{L}{u-v}+\frac{L}{u+v}
=\frac{L[(u+v)+(u-v)]}{(u-v)(u+v)}
=\frac{2Lu}{u^2-v^2}.
$$

Their ratio is

$$
\frac{t_\parallel}{t_\perp}
=\frac{2Lu/(u^2-v^2)}{2L/\sqrt{u^2-v^2}}
=\frac{u}{\sqrt{u^2-v^2}}>1
\quad (v>0).
$$

Therefore, the upstream--downstream trip takes longer than the cross-river trip; this is precisely the classical ether prediction that the interferometer arm parallel to an ether wind has a longer round-trip light time than the perpendicular arm.

```{figure} ../images/ch01-sol-river-arms.svg
:label: fig:ch01:sol-river-arms
:alt: Side-by-side river diagrams showing a swimmer's cross-river and upstream-downstream round trips.

The river-current construction makes the key geometric difference explicit: holding a shore-fixed transverse path leaves a reduced crossing speed, while the parallel path has unequal upstream and downstream speeds.
```
:::

:::{exercise}
:label: ex:need-for-relativity:3

*(Straightforward)*

Explain, in your own words, why a null result from a single run of the Michelson-Morley experiment would not have been convincing on its own, and why repeating it at different times of year strengthened the conclusion.
:::

:::{solution} ex:need-for-relativity:3
:label: sol:need-for-relativity:3
:class: dropdown

One null result could have occurred at an unlucky orientation, at a time when Earth's velocity happened to have a small component relative to a hypothetical ether, or because of a temporary instrumental error.  A stationary-ether model predicts that Earth's velocity relative to the ether changes in direction and magnitude over a day and, especially, over a year as Earth orbits the Sun.  Therefore, obtaining null results after rotating the apparatus and repeating the measurement at many times of year rules out those accidental explanations: the predicted signal should have changed, but it did not.
:::

:::{exercise}
:label: ex:need-for-relativity:4

*(Straightforward)*

Suppose light, rather than obeying Einstein's second postulate, were emitted at speed $c$ relative to its source (an "emission theory" of light), like a bullet fired from a moving gun. Explain qualitatively why light from the two stars of a binary system, observed from Earth over one orbital period, would arrive with systematically distorted timing under this theory, and why this distortion is not observed.
:::

:::{solution} ex:need-for-relativity:4
:label: sol:need-for-relativity:4
:class: dropdown

In a simple emission theory, light emitted while a star moves toward Earth would initially have a larger Earth-frame speed than light emitted while it moves away. During a binary orbit, successive signals emitted at different orbital phases would therefore have different travel times across the same enormous star--Earth distance. The apparent orbital timing would be systematically advanced for some phases and delayed for others, producing a distorted or scrambled orbit. Such distance-amplified distortions are not observed, which is strong evidence against the simple ballistic model assumed in the question. Historically, this argument alone could not exclude every modified emission theory, because interaction with intervening matter might erase the source-dependent speed.
:::

:::{exercise}
:label: ex:need-for-relativity:5

*(Moderate)*

Explain why the principle of relativity (postulate 1) already applied to Newtonian mechanics before 1905, and identify precisely what Einstein's second postulate adds that Newtonian mechanics did not have.
:::

:::{solution} ex:need-for-relativity:5
:label: sol:need-for-relativity:5
:class: dropdown

Newtonian mechanics already obeyed the first postulate because experiments involving forces, masses, and accelerations have the same form in every frame moving at constant velocity: $\vec F=m\vec a$ is unchanged by a Galilean transformation.  Einstein's second postulate adds the new empirical statement that every inertial observer also measures light in vacuum to have the same speed, $c=3.00\times10^8\ \text{m/s}$, independent of the source's or observer's motion.  This addition is absent from Newtonian mechanics and is incompatible with its velocity-addition rule.
:::

:::{exercise}
:label: ex:need-for-relativity:6

*(Moderate)*

Derive the fringe-shift formula $\Delta N = 2Lv^2/(\lambda c^2)$ by working through the steps in the text, and use it to estimate the fringe shift a modern Michelson–Morley-style apparatus with arm length $L = 4\ \text{km}$ (comparable to a gravitational-wave observatory) and $\lambda = 1064\ \text{nm}$ would predict for Earth's orbital speed, if a stationary ether existed. Comment on how much more sensitive such an apparatus is, in principle, than Michelson and Morley's original tabletop instrument.
:::

:::{solution} ex:need-for-relativity:6
:label: sol:need-for-relativity:6
:class: dropdown

For the parallel arm, classical velocity addition gives

$$
t_\parallel=\frac{L}{c-v}+\frac{L}{c+v}
=\frac{2Lc}{c^2-v^2}
=\frac{2L}{c}\left(1-\frac{v^2}{c^2}\right)^{-1}.
$$

For the perpendicular arm, the light's transverse speed is $\sqrt{c^2-v^2}$, so

$$
t_\perp=\frac{2L}{\sqrt{c^2-v^2}}
=\frac{2L}{c}\left(1-\frac{v^2}{c^2}\right)^{-1/2}.
$$

For $v\ll c$, use $(1-x)^{-1}\simeq1+x$ and $(1-x)^{-1/2}\simeq1+x/2$:

$$
t_\parallel-t_\perp
\simeq\frac{2L}{c}\left(\frac{v^2}{c^2}-\frac{v^2}{2c^2}\right)
=\frac{Lv^2}{c^3}.
$$

Rotation reverses the sign of this difference, so it doubles the change in optical path:

$$
\Delta N=\frac{2c(t_\parallel-t_\perp)}{\lambda}
=\frac{2Lv^2}{\lambda c^2}.
$$

For $L=4.00\times10^3\ \text{m}$, $\lambda=1064\times10^{-9}\ \text{m}$, $v=3.0\times10^4\ \text{m/s}$, and $c=3.00\times10^8\ \text{m/s}$,

$$
\Delta N=\frac{2(4.00\times10^3\ \text{m})(3.0\times10^4\ \text{m/s})^2}
 {(1064\times10^{-9}\ \text{m})(3.00\times10^8\ \text{m/s})^2}
=7.5\times10^1\ \text{fringes}.
$$

Therefore, a stationary ether would predict about $75$ fringes for this apparatus, about $\frac{75\ \text{fringes}}{0.37\ \text{fringes}}\simeq2.0\times10^2$ times the original 1887 predicted shift, before considering the much better readout precision of modern instruments.
:::

:::{exercise}
:label: ex:need-for-relativity:7

*(Moderate)*

A modern, high-precision version of the Michelson–Morley experiment finds an upper bound on any fringe shift roughly $10^{-5}$ times smaller than the shift of $0.4$ fringe originally predicted by Galilean relativity plus a stationary ether. If this bound were instead interpreted (incorrectly, but for the sake of the exercise) as an upper limit on Earth's residual speed through a stationary ether, using the same fringe-shift formula, what upper limit on that speed would it imply? Compare this to Earth's orbital speed.
:::

:::{solution} ex:need-for-relativity:7
:label: sol:need-for-relativity:7
:class: dropdown

The stated upper bound is

$$
\Delta N_{\max}=(0.4\ \text{fringe})(10^{-5})=4.0\times10^{-6}\ \text{fringe}.
$$

For a fixed apparatus, $\Delta N\propto v^2$.  Thus, comparing this bound with the original prediction at $v_\oplus=3.0\times10^4\ \text{m/s}$ gives

$$
\frac{\Delta N_{\max}}{0.4\ \text{fringe}}
=\left(\frac{v_{\max}}{v_\oplus}\right)^2
=10^{-5},
$$

and hence

$$
v_{\max}=(3.0\times10^4\ \text{m/s})\sqrt{10^{-5}}
=9.5\times10^1\ \text{m/s}.
$$

Therefore, under the deliberately incorrect ether interpretation, the residual ether speed would be below about $95\ \text{m/s}$, which is about $3.2\times10^2$ times smaller than Earth's orbital speed.

```{figure} ../images/ch01-sol-ether-shift-scale.svg
:label: fig:ch01:sol-ether-shift-scale
:alt: Logarithmic comparison of the 1887 predicted fringe shift, the predicted shift for a four kilometer apparatus, and a modern null upper bound.

The logarithmic scale separates the large stationary-ether prediction from the tiny experimental bound; for a fixed apparatus, the signal varies as $v^2$.
```
:::

:::{exercise}
:label: ex:need-for-relativity:8

*(Moderate)*

Using the Fizeau formula $u_{\text{measured}} = c/n + v(1-1/n^2)$, compute the predicted speed (in the lab frame) of light traveling through water ($n = 1.33$) flowing at $v = 7.0\ \text{m/s}$, both with and against the light's direction of travel. Find the difference between these two speeds, and compare it to the difference $2v$ that simple Galilean addition (full dragging) would predict.
:::

:::{solution} ex:need-for-relativity:8
:label: sol:need-for-relativity:8
:class: dropdown

The Fresnel coefficient for water is

$$
1-\frac{1}{n^2}=1-\frac{1}{(1.33)^2}=0.435.
$$

The speed of light in stationary water is

$$
\frac{c}{n}=\frac{3.00\times10^8\ \text{m/s}}{1.33}
=2.256\times10^8\ \text{m/s}.
$$

For water flowing with the light,

$$
u_+=\frac{c}{n}+v\left(1-\frac{1}{n^2}\right)
=2.256\times10^8\ \text{m/s}+(7.0\ \text{m/s})(0.435)
=225\,563\,912.8\ \text{m/s}.
$$

For water flowing against the light, the sign of $v$ reverses:

$$
u_-=225\,563\,906.7\ \text{m/s}.
$$

Thus $u_+-u_-=2(3.04\ \text{m/s})=6.09\ \text{m/s}$; this is smaller than the $2v=14.0\ \text{m/s}$ difference predicted by full Galilean dragging.
:::

:::{exercise}
:label: ex:need-for-relativity:9

*(Moderate)*

Jupiter orbits the Sun at an orbital speed of about $v = 1.3\times10^4\ \text{m/s}$. If an astronomer stationed on Jupiter observed the same "overhead" star discussed in the worked example on aberration, using the same reasoning, what angular radius (in arcseconds) would that astronomer measure for the star's annual aberration ellipse? Explain why the ratio of your answer to Earth's $20.5''$ depends only on the ratio of the two planets' orbital speeds.
:::

:::{solution} ex:need-for-relativity:9
:label: sol:need-for-relativity:9
:class: dropdown

For a small aberration angle, $\tan\theta\simeq\theta=v/c$, so the aberration angle is proportional to orbital speed.  Therefore

$$
\theta_J=\theta_\oplus\frac{v_J}{v_\oplus}
=(20.5\ \text{arcsec})\frac{1.3\times10^4\ \text{m/s}}{3.0\times10^4\ \text{m/s}}
=8.9\ \text{arcsec}.
$$

Therefore, the astronomer on Jupiter would measure an annual aberration ellipse with an angular radius of about $8.9\ \text{arcsec}$, and the ratio to Earth's angle depends only on $v_J/v_\oplus$ because the common factor $1/c$ cancels.
:::

:::{exercise}
:label: ex:need-for-relativity:10

*(Challenging)*

Explain why an ether model in which Earth *fully* drags the surrounding ether along with it (proposed to explain the Michelson–Morley null result) is inconsistent with the existence of stellar aberration, using the falling-rain analogy described in the text: a person standing still under vertically falling rain gets wet only from directly above, while a person running through the rain must tilt an umbrella forward to stay dry. What would "full ether drag" have to imply about the umbrella, if starlight is the falling rain and Earth's atmosphere is analogous to the region being dragged?
:::

:::{solution} ex:need-for-relativity:10
:label: sol:need-for-relativity:10
:class: dropdown

Starlight behaves like the falling rain: because Earth moves sideways while the light enters the telescope, the telescope must be tilted slightly into the apparent direction from which the light arrives.  Full ether drag near Earth would make the local ether, and hence the starlight's propagation direction relative to Earth, move along with Earth.  In the rain analogy, it would make the rain in the dragged region fall exactly vertically for the runner, so the umbrella would never need a forward tilt.  Therefore, full ether drag predicts zero stellar aberration, whereas the observed nonzero annual aberration rules it out.
:::

:::{exercise}
:label: ex:need-for-relativity:11

*(Challenging)*

Explain, in your own words, why the original Michelson–Morley design (equal-length arms, apparatus rotated) cannot by itself distinguish "no ether effects" from "an ether effect exactly canceled by a velocity-dependent length contraction." Then explain why making the two arms unequal in length (Kennedy–Thorndike) closes this loophole.
:::

:::{solution} ex:need-for-relativity:11
:label: sol:need-for-relativity:11
:class: dropdown

With equal arms, a hypothesized length contraction can shorten whichever arm is instantaneously parallel to the ether wind by exactly the amount needed to make its longer classical light time equal to the perpendicular-arm time.  After a $90^\circ$ rotation the other equal arm contracts by the same rule, so the experiment still gives no difference; an equal-arm null result therefore cannot distinguish this cancellation from no ether effect at all.  With unequal arms, $L_1\ne L_2$, the two light times retain a difference whose size depends on Earth's speed through the ether, even if each parallel length contracts.  Therefore, an annual change in the hypothetical ether speed would produce a Kennedy--Thorndike fringe drift unless time-rate changes accompany the length contraction, and the observed absence of that drift closes the loophole.
:::

:::{exercise}
:label: ex:need-for-relativity:12

*(Challenging)*

Suppose (contrary to fact) that the Kennedy–Thorndike experiment *had* detected a fringe drift over the course of a year, of a size consistent with length contraction being the *only* relativistic effect (i.e., with clocks ticking at the same rate in every frame). Explain qualitatively why this outcome would have been logically consistent with the original Michelson–Morley null result, even though it would have been inconsistent with the time dilation and Lorentz transformation developed in [Chapter 2](#ch-special-relativity).
:::

:::{solution} ex:need-for-relativity:12
:label: sol:need-for-relativity:12
:class: dropdown

A length-contraction-only theory could make the two equal Michelson--Morley arms have equal round-trip times at every orientation, so the original rotation experiment could still have produced its observed null result.  However, for unequal Kennedy--Thorndike arms, that same theory leaves a velocity-dependent difference in travel time because the arms have different lengths; Earth's changing speed relative to the ether would then create a yearly fringe drift.  Therefore, the hypothetical drift would be consistent with the original equal-arm null result but would show that clock rates do not transform with the compensating time-dilation factor required by the Lorentz transformation, contradicting special relativity.
:::

(check-01)=
## Before you move on

Which prediction of classical velocity addition conflicts with the behavior of light?

Next · [Special Relativity](ch-02-special-relativity.md)
