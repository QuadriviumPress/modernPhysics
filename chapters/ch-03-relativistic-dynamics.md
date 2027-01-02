---
title: Relativistic Dynamics
short_title: Chapter 3. Relativistic Dynamics
label: ch-relativistic-dynamics
numbering:
  enumerator: "3.%s"
  heading_1: true
downloads:
  - id: ch-03-pdf
    title: Download chapter PDF
exports:
  # A standalone offprint of this chapter, for students who want to print
  # or work from one chapter. `chapter:` is a templates/book option: it
  # switches the class to article and starts the section counter, so the
  # reading sections stay numbered 3.1, 3.2 ... as in the full book.
  - id: ch-03-pdf
    format: pdf
    template: ../templates/book
    output: ../exports/ch-03-relativistic-dynamics.pdf
    chapter: 3
---

+++ { "tags": ["no-pdf"] }

[Learning objectives](#goals-03) · [Summary](#review-03-summary) · [Check your understanding](#review-03-check) · [Conceptual questions](#review-03-questions) · [Problems](#review-03-problems) · [Before you move on](#check-03)

+++

```{admonition} Can a particle with zero rest mass carry momentum?
:class: dropdown qp-review qp-chapter

Yes. A photon carries momentum equal to its energy divided by the speed of light.
```

```{note} Learning Objectives

(goals-03)=
By the end of this chapter, you should be able to:

- Explain why the Newtonian definition of momentum, $p = mu$, is not conserved in all inertial frames once the Lorentz transformation replaces the Galilean transformation, and derive the corrected, relativistic definition from a symmetric elastic-collision thought experiment.
- Apply the relativistic expressions for momentum, kinetic energy, and total energy.
- Use the mass–energy relation $E = mc^2$ and the energy–momentum invariant $E^2 = (pc)^2 + (mc^2)^2$.
- Distinguish rest mass, relativistic momentum, kinetic energy, and total energy, and apply these to problems involving massive particles and photons.
- Represent energy and momentum as components of a single four-vector, and use conservation of this four-vector to analyze collisions, decays, and annihilation events.
- Transform to the center-of-momentum frame of a collision and compute threshold energies for particle-production reactions.
- Recognize the low-speed (Newtonian) and high-speed (ultrarelativistic) limits of the relativistic energy and momentum expressions.
- Explain why the combination of momentum blowing up as $u \to c$ and the causality argument of [Chapter 2](#ch-special-relativity) together rule out faster-than-light material particles.
```

### Introduction

[Chapter 2](#ch-special-relativity) replaced the Galilean transformation with the Lorentz transformation, because only the latter is consistent with the invariance of the speed of light. But momentum and energy in Newtonian mechanics are defined and conserved using Galilean kinematics: $p = mu$, conserved because Newton's third law and Galilean-invariant forces guarantee it in every Galilean frame. Once the underlying kinematics changes, the old definitions of momentum and energy no longer transform consistently between inertial frames, and a collision that conserves Newtonian momentum in one frame will not, in general, conserve it in another frame related by a Lorentz transformation. This chapter derives the corrected definitions — relativistic momentum and relativistic energy — that *are* conserved in every inertial frame, assembles them into a single four-component object whose conservation law captures both at once, and works out their most important consequences: mass and energy are, up to a conversion factor $c^2$, the same quantity, and a whole new class of practical calculations — threshold energies for particle production — becomes possible.

## Relativistic Momentum

### Deriving Relativistic Momentum

Rather than simply asserting the corrected formula, it is worth seeing exactly where it comes from, because the argument is a direct descendant of the light-clock argument used to derive time dilation in [Chapter 2](#ch-special-relativity), and it makes clear that the correction is forced on us by the Lorentz transformation, not chosen for convenience.

Consider two identical particles, $A$ and $B$, each of rest mass $m$, in an idealized elastic scattering event. Choose the incoming and outgoing velocities so that the $x$ components are unchanged while each particle's $y$ component reverses sign. In frame $S$, let $B$'s transverse speed be $w_0$. Let $S'$ move at speed $v$ along the $x$-axis relative to $S$, and choose $S'$ so that $A$ has no $x'$ motion. In $S'$, let $A$'s transverse speed be the same $w_0$. Because $\Delta y = \Delta y'$ while $\Delta t = \gamma(v)\left(\Delta t' + v\Delta x'/c^2\right) = \gamma(v)\Delta t'$ for $A$ with $\Delta x' = 0$, the transverse speed measured in $S$ is reduced by a factor of $\gamma(v)$:

$$
u_y(A) = \frac{w_0}{\gamma(v)}, \qquad \text{as measured in } S.
$$

Compare the vertical arrows in {numref}`Figure %s <fig:ch03:bounce-components>`. The particles have equal masses, yet their transverse speeds in $S$ differ.

```{animation} ch03-bounce-components
:label: fig:ch03:bounce-components
:aspect: 4:3
:alt: A moves horizontally in S and B moves horizontally in S prime. The particle with horizontal motion has the smaller vertical speed. Both vertical velocities reverse at contact.

The same bounce in two frames, each with its own clock set to zero at contact. For $v=0.60c$ and $w_0=0.50c$, the transverse speed of $A$ in $S$ is $w_0/\gamma=0.40c$, while $B$ moves vertically at $0.50c$. Which particle has the smaller transverse speed in $S'$? The dotted diagonals in the velocity diagrams show the resultants.
```

In $S$, $A$ therefore has an $x$ component $v$ and a $y$ component $-w_0/\gamma(v)$ before the bounce, while $B$ has a $y$ component $+w_0$. After the bounce, both $y$ components reverse sign. Writing the momentum of a particle moving at speed $u$ as $p = m(u)\,u$, for some as-yet-undetermined function $m(u)$ that reduces to the particle's ordinary mass at $u=0$, conservation of $y$ momentum says that the incoming and outgoing transverse momenta are equal. Since the outgoing total is the negative of the incoming total, each must be zero; hence

$$
m\big(u(A)\big)\, |u_y(A)| \;-\; m\big(u(B)\big)\, |u_y(B)| \;=\; 0,
$$

where $u(A)$ and $u(B)$ denote the total (not just transverse) speeds of $A$ and $B$ in frame $S$. Substituting the magnitudes $|u_y(A)| = w_0/\gamma(v)$ and $|u_y(B)| = w_0$, and canceling the common factor of $w_0$,

$$
\frac{m\big(u(A)\big)}{\gamma(v)} = m\big(u(B)\big).
$$

Finally, take the limit $w_0 \to 0$: in this limit, $B$'s transverse motion vanishes entirely, so $u(B) \to 0$ and $m(u(B)) \to m(0) \equiv m$, the particle's ordinary rest mass. Meanwhile $A$'s transverse velocity component also vanishes, leaving $A$ moving purely along $x$ at the frame's relative velocity, so $u(A) \to v$. The boxed relation becomes

$$
\frac{m(v)}{\gamma(v)} = m \quad \Longrightarrow \quad m(v) = \gamma(v)\, m,
$$

for *arbitrary* $v$, since $v$ was the (otherwise unconstrained) relative speed of the two frames. In other words, momentum conservation across inertial frames, together with the Lorentz transformation's effect on transverse velocities, forces the "effective mass" $m(u)$ appearing in $p = m(u)u$ to be exactly $\gamma(u)m$ — not simply $m$, as Newtonian mechanics assumed. This is the relativistic momentum derived below; unlike the Newtonian formula, it is exactly the definition needed to make momentum conservation frame-independent, consistent with the Lorentz transformation of [Chapter 2](#ch-special-relativity).

### Relativistic Momentum

The result of the argument above is

$$
\vec p = \gamma m \vec u = \frac{m\vec u}{\sqrt{1 - u^2/c^2}},
$$

where $m$ is the particle's **rest mass** — an intrinsic, frame-independent property of the particle, equal to the mass measured by an observer at rest relative to it — and $u$ is the particle's speed in the frame in question. For $u \ll c$, $\gamma \to 1$ and this reduces to the Newtonian $\vec p = m\vec u$. As $u \to c$, however, $\gamma \to \infty$, so $p \to \infty$ as well: **a finite force acting for a finite time supplies only a finite impulse, whereas reaching the speed of light would require an unbounded impulse and work.** This is the precise dynamical reason no massive object can reach or exceed $c$, complementing the kinematic argument of [Chapter 2](#ch-special-relativity) (relativistic velocity addition never produces $u \ge c$ from sub-light inputs).

:::{warning} Common Misconception: A Particle's Mass Grows as It Speeds Up
:class: qp-misconception

Many older textbooks (and Einstein himself, in some early writing) call the combination $\gamma m$ the particle's "relativistic mass," treating $p = m_{\text{rel}}u$ as formally identical to the Newtonian formula with an ordinary, speed-dependent mass substituted in. Modern usage in physics avoids this language: $m$ denotes only the single, frame-independent **rest mass**, and the factor of $\gamma$ is understood to belong to the *kinematics* of momentum and energy, not to a literally growing mass. "Relativistic mass" also fails to generalize cleanly — it does not, for instance, correctly describe how a moving object's inertia to *transverse* versus *longitudinal* forces differs — so treat it as a historical notational convenience at best, not a physical mass increase.

**Check yourself.** An accelerator raises a proton's total energy from $2\ \text{GeV}$ to $4\ \text{GeV}$. Which of these change: $E$, $p$, $\gamma$, $m$?
:::

#### Worked Example: Testing $p = \gamma m u$ Against Data

The formula $\vec p = \gamma m \vec u$ is not merely a theoretical nicety; it has been tested directly by measuring the momentum and speed of fast electrons and protons independently — momentum from the radius of curvature in a known magnetic field ($p = qBr$), speed from time-of-flight over a measured distance. Measurements of this kind confirm $p/(mu) = \gamma(u)$ across a wide range of speeds and rule out the Newtonian prediction $p/(mu) = 1$ at appreciable fractions of $c$. For a proton with $u = 0.60c$, for instance, $\gamma = 1/\sqrt{1-0.36} = 1.25$, so the relativistic momentum is $25\%$ larger than the Newtonian formula predicts.

```{figure} ../images/ch03-worked-track.svg
:label: fig:ch03:worked-track
:alt: A proton moving right curves downward in a magnetic field pointing out of the page. Its radius determines momentum.

Measure the curvature and the transit time independently. This lets us test the momentum law without assuming it in the speed measurement.
```

To put the measurement on the graph, divide $p=|q|Br$ by $mc$ for a track perpendicular to the field. At the measured speed the two predictions for this dimensionless number are $u/c=0.60$ and $\gamma u/c=1.25(0.60)=0.75$. The fractional increase relative to the Newtonian value is $(0.75-0.60)/0.60=0.25$.

The proton example gives the two marked points in {numref}`Figure %s <fig:ch03:momentum-speed>`. Dividing momentum by $mc$ lets us use the same graph for any massive particle.

```{figure} ../images/ch03-momentum-speed.svg
:label: fig:ch03:momentum-speed
:alt: Relativistic momentum bends upward from the Newtonian straight line. At speed 0.6c the two momenta are 0.75 and 0.60 in units of mc.

At $u=0.60c$, the ratio of the two heights is $0.75/0.60=1.25$. As $u$ approaches $c$, the Newtonian prediction approaches $mc$ while the relativistic momentum grows without bound.
```

:::{tip}
Before reaching for $\vec p = \gamma m\vec u$ or $K = (\gamma-1)mc^2$ in a problem, check where the given speed sits relative to $c$. If $u/c \lesssim 0.1$ or so, $\gamma \approx 1 + \tfrac12(u/c)^2$ is within about $0.5\%$ of unity, and the Newtonian formulas $p \approx mu$ and $K \approx \tfrac12mu^2$ are an excellent, much simpler approximation. If instead $u$ is a substantial fraction of $c$ — or if a kinetic energy $K$ is given that turns out to be comparable to or larger than the rest energy $mc^2$ — the relativistic expressions are mandatory; the worked example at the end of this chapter shows just how badly the Newtonian formula fails once $K \gtrsim mc^2$.
:::

## Relativistic Energy

A parallel argument — demanding that the work-energy theorem, $dK = \vec F\cdot d\vec x$, hold with the relativistic force $\vec F = d\vec p/dt$ — leads to the relativistic kinetic energy

$$
K = \gamma mc^2 - mc^2 = (\gamma - 1)mc^2.
$$

:::{dropdown} Deriving $K = (\gamma-1)mc^2$ from the work-energy theorem
Start from the definition of kinetic energy as the work done accelerating a particle from rest to speed $u$ along a straight line:

$$
K = \int F\,dx = \int \frac{dp}{dt}\,dx = \int \frac{dp}{dt}\,u\,dt = \int u\,dp,
$$

using $dx = u\,dt$. With $p = \gamma m u = mu/\sqrt{1-u^2/c^2}$, differentiating with respect to $u$ gives

$$
\frac{dp}{du} = m\left[\frac{1}{\sqrt{1-u^2/c^2}} + \frac{u^2/c^2}{(1-u^2/c^2)^{3/2}}\right] = \frac{m}{(1-u^2/c^2)^{3/2}} = \gamma^3 m,
$$

so $dp = \gamma^3 m\,du$, and

$$
K = \int_0^u u'\,\gamma^3(u') m\,du' = m\int_0^u \frac{u'\,du'}{(1-u'^2/c^2)^{3/2}}.
$$

Substituting $s = 1 - u'^2/c^2$, $ds = -2u'\,du'/c^2$, the integral becomes elementary:

$$
K = mc^2\int_{1}^{1-u^2/c^2} \left(-\tfrac12\right)s^{-3/2}\,ds = mc^2\Big[s^{-1/2}\Big]_{1}^{1-u^2/c^2} = mc^2\left(\frac{1}{\sqrt{1-u^2/c^2}} - 1\right),
$$

which is exactly $K = (\gamma - 1)mc^2$ — confirming, by direct integration of the relativistic work-energy theorem, the result quoted in the main text.
:::

Work also has a geometric interpretation. For motion along a straight line, each small increase $dp$ in momentum adds $dK=u\,dp$ to the kinetic energy. In {numref}`Figure %s <fig:ch03:work-area>`, this is the area of a narrow vertical strip under the curve.

```{animation} ch03-work-area
:label: fig:ch03:work-area
:aspect: 4:3
:alt: The highlighted strip adds to the shaded area under the speed curve. At momentum four thirds mc the speed is 0.8c and the area is two thirds in rest-energy units.

From rest to $p=4mc/3$, the speed reaches $0.80c$ and the shaded area gives $K/(mc^2)=2/3$, in agreement with $\gamma=5/3$. Compare successive strips of width $mc/3$. Why does each add more energy even as the curve flattens?
```

It is useful to expand this for $u \ll c$ using the binomial approximation $\gamma \approx 1 + \tfrac{1}{2}u^2/c^2 + \cdots$:

$$
K \approx \left(1 + \frac{1}{2}\frac{u^2}{c^2}\right)mc^2 - mc^2 = \frac{1}{2}mu^2,
$$

recovering the familiar Newtonian kinetic energy as the low-speed limit — a necessary consistency check, since Newtonian mechanics is extremely well tested at everyday speeds.

:::{margin}
The binomial approximation $(1-x)^n \approx 1 + nx$ for small $x$, used here with $n=-1/2$ and $x = u^2/c^2$, recurs throughout relativity whenever a low-speed limit is needed; keeping the next term, $\gamma \approx 1 + \tfrac12(u/c)^2 + \tfrac38(u/c)^4$, is what quantifies exactly how good the Newtonian approximation is at a given speed.
:::

The kinetic energy expression separates naturally into two terms: $\gamma mc^2$, and a constant $mc^2$ subtracted off. Einstein's insight was to take both terms seriously as *energy*, not just their difference. Define the **total energy**

$$
E = \gamma mc^2,
$$

and the **rest energy**

$$
E_0 = mc^2.
$$

Then $K = E - E_0$: kinetic energy is the energy *above and beyond* the energy $mc^2$ a particle possesses simply by virtue of having rest mass $m$, even at rest ($u=0$, $\gamma=1$). This is the celebrated **mass–energy equivalence**: rest mass is a form of energy, convertible (in principle and, in nuclear and particle processes, routinely in practice) into other forms of energy, and vice versa. The conversion factor $c^2 \approx 9\times 10^{16}\ \text{m}^2/\text{s}^2$ is enormous, which is why converting even a small amount of rest mass releases a very large amount of energy — the physical basis of the energy released in nuclear fission and fusion, examined in [Chapter 13](#ch-nuclear-physics).

:::{warning} Common Misconception: Only Nuclear Reactions Change Mass
:class: qp-misconception

The relation $E_0 = mc^2$ applies to every kind of energy. A system at rest that gives up energy $\Delta E$ loses mass $\Delta E/c^2$, whether the source is a nucleus, a chemical bond, or a compressed spring. Warming $1\ \text{kg}$ of water by $1\ \text{K}$ takes about $4.2\ \text{kJ}$ and adds about $5\times10^{-14}\ \text{kg}$. Nuclear reactions are special only because they release a much larger fraction of the rest energy, enough for the change in mass to be measured easily.

**Check yourself.** A candle burns inside a sealed, perfectly insulated box that lets neither matter nor energy escape. Does the mass of the box and its contents change while the candle burns? What happens to that mass if the box is then allowed to cool to its original temperature?
:::

At what speed does kinetic energy first exceed rest energy? Look for the change between the top two bars in {numref}`Figure %s <fig:ch03:energy-budget>`.

```{figure} ../images/ch03-energy-budget.svg
:label: fig:ch03:energy-budget
:alt: Each bar starts with one unit of rest energy. Kinetic energy rises from zero to 0.25, 0.67 and 1.50 units as speed increases.

Each bar gives the total energy of the same particle at a different speed. The two contributions are equal when $\gamma-1=1$, or $u=(\sqrt{3}/2)c\approx0.866c$. Values are rounded.
```

:::{admonition} Historical context
Einstein did not present $E=mc^2$ in his main June 1905 relativity paper; it appeared in a short follow-up note submitted that September, "Does the Inertia of a Body Depend Upon Its Energy Content?", which asked what happens to a body's mass when it emits energy as radiation. Einstein's argument there — analyzing a body emitting two equal light pulses in opposite directions, as measured in two different frames — concluded that a body losing energy $L$ must lose mass $L/c^2$, and he suggested, remarkably prescient for 1905, that this might one day be tested with radioactive salts like those Marie and Pierre Curie were studying. The clean experimental confirmation, precisely measuring the mass deficit of a nucleus against the kinetic energy released in its reactions, would not come until nuclear physics matured decades later.
:::

:::{seealso}
[](#ch-nuclear-physics) uses mass–energy equivalence to compute nuclear binding energies and the energy released in fission and fusion reactions — the direct, large-scale application of the $E=mc^2$ relation introduced here.
:::

## Four-Vectors and Threshold Energies

### The Energy–Momentum Four-Vector

Momentum and energy are not independent; eliminating $u$ and $\gamma$ between $\vec p = \gamma m\vec u$ and $E = \gamma mc^2$ gives the **energy–momentum invariant**,

$$
E^2 = (pc)^2 + (mc^2)^2,
$$ (eq:ch03:energy-momentum)

a relation that holds for every particle, in every inertial frame.

:::{margin}
Because $pc$ has units of energy, particle physicists routinely quote momentum in units of $\text{MeV}/c$ (or $\text{GeV}/c$) rather than $\text{kg}\cdot\text{m/s}$ — a momentum of $500\ \text{MeV}/c$ means simply that multiplying by $c$ gives an energy of $500\ \text{MeV}$. Watch for this unit throughout the worked examples and problems below.
:::

This is directly analogous to the invariant spacetime interval $(\Delta s)^2 = c^2\Delta t^2 - \Delta x^2$ of [Chapter 2](#ch-special-relativity), and the analogy is not superficial: just as $(ct, x, y, z)$ can be assembled into a single spacetime-displacement four-vector that transforms under a Lorentz boost according to the Lorentz transformation, the quadruple $(E/c, p_x, p_y, p_z)$ can be assembled into a single **energy–momentum four-vector**,

$$
p^\mu = \left(\frac{E}{c},\, p_x,\, p_y,\, p_z\right),
$$

which transforms from one inertial frame to another by exactly the same Lorentz transformation rule used for $(ct,x,y,z)$ in [Chapter 2](#ch-special-relativity) (with $ct \to E/c$ and $x \to p_x$). Its invariant magnitude is

$$
\left(\frac{E}{c}\right)^2 - p_x^2 - p_y^2 - p_z^2 = (mc)^2,
$$

which is precisely the energy–momentum relation in Equation {eq}`eq:ch03:energy-momentum`, rearranged; the rest mass $m$ plays the same role for the energy–momentum four-vector that the invariant interval plays for the spacetime-displacement four-vector — a quantity every observer computes to be the same, regardless of the frame in which $E$ and $\vec p$ individually are measured. For a massive particle, the energy–momentum four-vector is proportional to its four-velocity. Its component ratio therefore gives the ordinary velocity, $v_x = p_xc^2/E$ (and similarly for the other components). A slower particle has a larger ratio of $E/c$ to its momentum, as this expression requires.

The relation can be read geometrically as a right triangle, as shown in {numref}`Figure %s <fig:ch03:energy-momentum>`: the total-energy term is the hypotenuse, while rest energy and momentum provide the two legs.

```{figure} ../images/ch03-energy-momentum.svg
:label: fig:ch03:energy-momentum
:alt: Right-triangle diagram showing total energy E as the hypotenuse and mc squared and pc as the legs.

The energy–momentum relation as a right triangle: $E^2=(pc)^2+(mc^2)^2$. Original schematic by the author.
```

{numref}`Figure %s <fig:ch03:energy-momentum-sim>` makes the triangle live. Choose a particle and set its speed, momentum, kinetic energy or total energy; the triangle reshapes itself, tall and thin near rest ($E \approx mc^2$) and long and flat at high speed ($E \approx pc$), and the point on the right rides the particle's *mass shell*, the hyperbola $E^2 - (pc)^2 = (mc^2)^2$. Now let an observer move past the particle. Energy and momentum both change, but the point only slides along the same hyperbola: the rest mass is the one number every observer agrees on.

```{openlyceum} RelativisticDynamics
:screens: 2
:label: fig:ch03:energy-momentum-sim

The energy–momentum triangle, the energy bar beside Newton's $\tfrac12 mu^2$, and the $(pc, E)$ plane with the mass shell and the light line $E = pc$. A moving observer slides the point along the hyperbola; for a photon the shift is the relativistic Doppler factor of [Chapter 2](#ch-special-relativity).
```

Three limits of the energy–momentum relation are worth committing to memory:

- **Massive particle at rest** ($p = 0$): $E = mc^2$, the rest energy alone.
- **Massless particle** ($m = 0$), such as a photon: $E = pc$. Massless particles carry momentum and energy but no rest energy, and — consistent with the momentum argument above, which forbids a *massive* particle from reaching $u=c$ — they travel at exactly $c$ in every inertial frame.
- **Ultrarelativistic massive particle** ($pc \gg mc^2$, equivalently $K \gg mc^2$): $E \approx pc$ and $u \approx c$. The massless relation is therefore also an excellent approximation for a sufficiently energetic massive particle.

How can two observers disagree about the direction of motion yet agree on the energy? Compare the two opposite velocities in {numref}`Figure %s <fig:ch03:mass-shell>` for a particle moving along the $x$-axis.

```{animation} ch03-mass-shell
:label: fig:ch03:mass-shell
:aspect: 4:3
:alt: A point moves along the positive-energy hyperbola as the observer changes speed. Energy is smallest in the particle rest frame.

Measure the observer's velocity relative to the particle's rest frame. At $v=\pm0.80c$ the particle has $p_x=\mp4mc/3$ and $E=5mc^2/3$. At $v=0$ it has $E=mc^2$. The dashed lines show the photon relation. Check that $E^2-(p_xc)^2$ stays equal to $m^2c^4$.
```

The energy–momentum relation is often more convenient than working with $u$ and $\gamma$ directly, particularly for high-energy particles and for photons, where speed is fixed at $c$ and carries no information about energy.

#### Why the Four-Vector Formalism Earns Its Keep

The payoff of packaging $(E/c, \vec p)$ as a single object is that **the energy–momentum four-vector is exactly conserved in every collision or decay, in every inertial frame, component by component** — precisely because the underlying, separately-conserved quantities (in every frame) are energy and the three components of momentum. This means a conservation calculation can be carried out entirely by four-vector addition: add up the four-vectors of everything going into a collision, add up the four-vectors of everything coming out, and set the two sums equal, four components at a time. Because the four-vector's magnitude, $(E/c)^2 - p^2 = (mc)^2$, is invariant, this magnitude can be computed in *whichever* frame is most convenient — often a frame in which one particle is initially at rest, or the frame in which the total three-momentum is zero (the subject of the next section) — and the resulting relation between energies and masses will hold in every other frame as well.

**Electron–positron annihilation**, revisited: consider an electron and a positron (each of mass $m$), both essentially at rest, annihilating. Charge conservation alone would permit $e^- + e^+ \to \gamma$ (a single photon), but the four-vector of the initial state is $(2mc, 0,0,0)$ (both particles at rest, energies $mc^2$ each, zero total momentum), while any single photon's four-vector must satisfy $E=pc$, i.e., have nonzero momentum magnitude $p=E/c$ for any positive energy — it cannot have zero momentum unless its energy is also zero. A single outgoing photon is therefore impossible; conservation of the energy–momentum four-vector, not merely of energy or momentum separately, requires at least two photons for a purely photonic final state. In the two-photon case, the photons emerge back-to-back with equal energies $mc^2$ so that their momenta cancel. This is the same conclusion reached by separate energy and momentum arguments in [Problem 3](#ex:relativistic-dynamics:3) below, but the four-vector language makes clear that both conservation laws are really a single, unified statement, and this is exactly the physical process (positron annihilation, producing two back-to-back $511\ \text{keV}$ gamma rays) exploited in medical positron-emission tomography (PET) scans to locate a radioactive tracer inside the body.

Both rows of {numref}`Figure %s <fig:ch03:annihilation>` account for the full $1.022\ \text{MeV}$ of initial energy. Add the momentum arrows in each row to see which outcome is possible.

```{figure} ../images/ch03-annihilation.svg
:label: fig:ch03:annihilation
:alt: One photon carries all the energy to the right. Two photons with half that energy travel in opposite directions and their momenta cancel.

An isolated electron and positron annihilate at rest. Arrow lengths represent photon momenta. A single photon would carry away a net momentum of $1.022\ \text{MeV}/c$. Two oppositely directed $511\ \text{keV}$ photons conserve both energy and momentum.
```

```{animation} ch03-light-box
:aspect: 4:3
:label: fig:ch03:light-box
:alt: Two photons of equal energy reflect simultaneously from opposite walls. Their momenta cancel while their energies add.

**Can two massless photons have a nonzero system mass?** Two photons of energy $E$ each travel in opposite directions and reflect simultaneously from ideal mirrors. Their total momentum is zero, so the pair has invariant mass $M=2E/c^2$. This excludes the walls. Doubling both photon energies leaves each photon massless. What happens to $M$?
```

### Center-of-Momentum Frame and Threshold Energies

:::{margin}
The CM frame is sometimes called the "center-of-mass frame," a holdover from Newtonian mechanics; in relativity, "center-of-momentum" is the more accurate name, since it is defined by zero total momentum, not by any geometric mass-weighted position.
:::

Many practical problems in nuclear and particle physics — will one particle collision produce a new particle, or not? — are most easily solved by transforming to the **center-of-momentum (CM) frame**: the unique inertial frame in which the total three-momentum of a system is zero. Because $(E/c)^2 - p^2$ is Lorentz-invariant, the *total* invariant mass of a system of particles,

$$
(Mc^2)^2 \equiv E_{\text{total}}^2 - (p_{\text{total}}c)^2,
$$

is the same number whether computed in the lab frame or in the CM frame — but in the CM frame, where $p_{\text{total}} = 0$ by definition, it simplifies to $Mc^2 = E_{\text{total,CM}}$: the total CM-frame energy alone. This invariant $M$ determines whether a reaction is kinematically possible: by conservation of the energy-momentum four-vector, a reaction that produces a set of final-state particles with total rest mass $\sum m_f$ is only possible if the *available* energy in the CM frame is at least $\left(\sum m_f\right)c^2$ — i.e., if $M \ge \sum m_f$. Other conservation laws and interaction probabilities can still forbid or suppress a reaction. The **threshold** condition is $M = \sum m_f$ exactly, corresponding, for massive final-state particles, to all of them being at rest relative to the CM frame (and hence relative to each other), with no leftover kinetic energy to spare.

The CM frame is not a relativistic invention, and it is worth recovering the non-relativistic intuition before leaning on it. {numref}`Figure %s <fig:ch03:collision-sim>` runs elastic and inelastic collisions in one and two dimensions, with the center of mass drawn on the screen and a momentum diagram beside it. Whatever the pucks do, that marker glides on at constant velocity — the collision cannot touch it, because the internal forces cancel in pairs — which is what makes its rest frame a natural place to do the bookkeeping. Choose the masses and velocities so that the marker stands still, and the momentum diagram shows what has been bought: two arrows equal and opposite before the collision, two arrows equal and opposite after it, however much kinetic energy was lost in between. The relativistic version below keeps that structure exactly, replacing $m\vec u$ by $\gamma m \vec u$ and the total mass by the invariant $M$; what changes is that $M$ is no longer the sum of the parts.

```{phet} collision-lab
:label: fig:ch03:collision-sim

Classical collisions with the center of mass and the momentum vectors displayed. The center of mass moves at a velocity no collision can change, elastic or not, which is what makes its rest frame a natural place to do the bookkeeping — and what carries over, with $\gamma m\vec u$ in place of $m\vec u$, to the relativistic threshold calculations of this section.
```

{numref}`Figure %s <fig:ch03:relativistic-collision-sim>` is that relativistic version. Two bodies meet at a single event and leave it elastically or stuck together, and the collision can be viewed from the lab, from the center-of-momentum frame, or from a frame moving at any speed. Bars compare the totals before and after. Start from the symmetric collision used above to derive $\vec p = \gamma m \vec u$ and turn on Newton's $\sum m\vec u$: its $y$ component changes in the collision, in frame $S$ and in frame $S'$ alike, while $\sum \gamma m \vec u$ and $\sum E$ are conserved in every frame. Make the bodies stick and the composite comes out heavier than the two pieces, kinetic energy having become rest energy.

```{openlyceum} RelativisticDynamics
:screens: 3
:label: fig:ch03:relativistic-collision-sim

Relativistic collisions viewed from any inertial frame, with before-and-after totals for $\sum\gamma m\vec u$, $\sum E$, rest energy and kinetic energy, and optionally Newton's $\sum m\vec u$. The presets reproduce this section's derivation, the less-than-$90^\circ$ opening angle of equal masses with the target at rest, and a head-on collision that sticks.
```

Suppose two identical particles stick together and no energy escapes as radiation. In {numref}`Figure %s <fig:ch03:sticking>` the total momentum vanishes, so the final object must be at rest. Where did the initial kinetic energy go?

```{animation} ch03-sticking
:label: fig:ch03:sticking
:aspect: 4:3
:alt: Two equal masses approach at 0.60c each. Each has total energy 1.25 times its rest energy. The stationary composite has mass 2.50 times either initial mass.

At $0.60c$ per particle, the incoming kinetic energy of $0.50mc^2$ becomes internal energy of the composite, increasing its mass above $2m$. The invariant mass of the **whole system** is $2.50m$ both before and after the collision. Change the speed to see how the energy fractions change.
```

:::{warning} Common Misconception: A System's Mass Is the Sum of Its Particles' Masses
:class: qp-misconception

Mass is invariant, but it is not additive. The mass of a system follows from its *total* energy and *total* momentum, $(Mc^2)^2 = E_{\text{tot}}^2 - (p_{\text{tot}}c)^2$, so internal motion and interaction energy both count. A box of hot gas has more mass than the same box of gas when cold, and a bound nucleus has less mass than its separated protons and neutrons.

**Check yourself.** Two photons each have energy $E$. What is the mass of the two-photon system if they travel in the same direction? What if they travel in opposite directions?
:::

#### Worked Example: The Threshold for Antiproton Production

In 1955, the Bevatron at Berkeley was built specifically to search for the antiproton, via the reaction

$$
p + p \to p + p + p + \bar p,
$$

a proton beam striking a stationary proton (in a hydrogen target), producing an additional proton–antiproton pair. (Baryon number and charge are each automatically conserved by this reaction; nothing prevents it kinematically once enough energy is available.) What is the minimum, or *threshold*, kinetic energy the beam proton must have, in the lab frame, where the target proton is at rest?

Why use the center-of-momentum frame? At threshold there is just enough energy in that frame to supply the four rest energies. Any relative motion would cost additional energy. In the laboratory the incoming beam carries momentum, so even at threshold the four particles must travel together to carry that momentum away.

Let $m$ be the proton (and antiproton) rest mass, $m_1 = m_2 = m$ for beam and target, and let $M = 4m$ be the total rest mass of the four final-state particles, all momentarily at rest in the CM frame at threshold. The invariant $M^2c^4 = E_{\text{total}}^2 - (p_{\text{total}}c)^2$ can be computed in the lab frame, where the target is at rest ($E_2 = mc^2$, $p_2 = 0$) and the beam proton has energy $E_1$ and momentum $p_1$:

$$
(4mc^2)^2 = (E_1 + mc^2)^2 - (p_1c)^2 = E_1^2 + 2E_1mc^2 + m^2c^4 - (p_1c)^2.
$$

Using $E_1^2 - (p_1c)^2 = (mc^2)^2$ (the beam proton's own invariant), this simplifies to

$$
16m^2c^4 = m^2c^4 + 2E_1mc^2 + m^2c^4 \quad \Longrightarrow \quad E_1 = 7mc^2.
$$

The threshold *kinetic* energy is $K_1 = E_1 - mc^2 = 6mc^2$. With $mc^2 = 938\ \text{MeV}$ for the proton, this is $K_1 = 6(938\ \text{MeV}) = 5.6\ \text{GeV}$ — dramatically larger than the naive $2mc^2 = 2(938\ \text{MeV}) = 1.9\ \text{GeV}$ one might have guessed from simply counting the rest-mass energy of the new particle pair. The extra factor of three arises because, in the lab frame, the newly created particles must all share the *same* velocity as the CM frame itself (since at threshold they are at rest *in* the CM frame, which is itself moving relative to the lab), so a substantial fraction of the beam's kinetic energy is unavoidably "wasted" maintaining the overall forward motion of the collision products rather than being converted into new rest mass. The Bevatron was deliberately designed to reach a beam energy of $6.2\ \text{GeV}$, comfortably above this threshold, and the antiproton was discovered there later that same year by Owen Chamberlain, Emilio Segrè, and collaborators.

```{figure} ../images/ch03-worked-beam.svg
:label: fig:ch03:worked-beam
:alt: One third of the incident kinetic energy creates the pair and two thirds goes into motion.

At the fixed-target threshold all four products move together in the laboratory. Their combined kinetic energy is twice the cost of the new pair.
```

This "wasted energy" problem is exactly why modern particle physics favors **colliders**, in which two beams travel toward each other and collide head-on. If the beam and target in the reaction above were replaced by two protons of equal and opposite momentum (so that the lab frame *is* the CM frame), the threshold condition becomes simply $2E_1 = 4mc^2$, i.e., $K_1 = mc^2$ per beam — six times less kinetic energy required per proton than the fixed-target case, precisely because no energy needs to be spent maintaining a net forward CM velocity.

To compare the total kinetic energy supplied by the accelerators, count **both** beams in a collider. Follow the horizontal line in {numref}`Figure %s <fig:ch03:threshold-curves>` to the two threshold points.

```{figure} ../images/ch03-threshold-curves.svg
:label: fig:ch03:threshold-curves
:alt: The center-of-momentum energy reaches four proton rest energies at a total incident kinetic energy of two units for opposing beams and six units for a fixed target.

Antiproton production requires $E_{\rm CM}=4mc^2$ at threshold. Equal opposing beams supply a total kinetic energy of $2mc^2$, one $mc^2$ per proton. A single beam striking a stationary proton must supply $6mc^2$. The ratio of the total kinetic energies is three.
```

The contrast between the two arrangements is summarized in {numref}`Figure %s <fig:ch03:collider>`.

```{animation} ch03-fixed-target-collider
:label: fig:ch03:collider
:aspect: 4:3
:alt: The fixed-target system carries momentum forward. Opposing equal beams have zero net momentum, leaving more energy for new particles.

Give both experiments the same total kinetic energy $K$, split equally between beams in the collider. The energy available for new particles is the center-of-momentum energy beyond the original $2mc^2$. In the animation, the bars show this surplus and the purple markers track the centers of momentum after impact. How much of $K$ remains available to create additional mass?
```

The same comparison, for every reaction in this chapter and a few more, is in {numref}`Figure %s <fig:ch03:thresholds-sim>`. Go to threshold and the products sit still in the center-of-momentum frame while, in the lab, they all move off together: the beam's leftover kinetic energy is locked up in the motion of the center of momentum. Switch from a fixed target to a collider and the threshold drops, from $5.6\ \text{GeV}$ to $938\ \text{MeV}$ per beam for the antiproton, and from about $44\ \text{GeV}$ to $105\ \text{MeV}$ for $e^+e^- \to \mu^+\mu^-$.

```{openlyceum} RelativisticDynamics
:screens: 4
:label: fig:ch03:thresholds-sim

Threshold energies on a fixed target and in a head-on collider. The reaction is drawn before and after in the lab and in the center-of-momentum frame; a meter compares the available energy $\sqrt{s}$ with the rest energy of the products; and a chart plots $\sqrt{s}$ against the kinetic energy supplied. Annihilation into a single photon is impossible at any energy, as argued above.
```

The historical setting of this threshold calculation is shown in {numref}`Figure %s <fig:ch03:bevatron-historical>`: the Bevatron was built in the 1950s to reach the energies needed to discover the antiproton.

```{figure} ../images/historical-bevatron.avif
:label: fig:ch03:bevatron-historical
:alt: Historical photograph of the interior of the Bevatron accelerator building at Lawrence Berkeley National Laboratory.

Interior of the former Bevatron building at Lawrence Berkeley National Laboratory. What does the size of the hall suggest about the bending radius of high-momentum protons in a fixed magnetic field? Photograph by Daniel Parks, 2010; CC BY 2.0 via Wikimedia Commons. The photograph shows the surviving facility structure, not the operating 1955 machine.
```

### Aside: Why There Are No Faster-Than-Light Massive Particles

[Chapter 2](#ch-special-relativity) argued, from causality alone, that no signal or influence can travel faster than $c$ without permitting effects to precede their causes in some valid inertial frame. This chapter's momentum formula, $p = \gamma m u$, gives an independent, purely dynamical reason a *massive* particle in particular can never reach or exceed $c$: as $u \to c^-$, $\gamma \to \infty$, so accelerating a massive particle arbitrarily close to $c$ requires arbitrarily large — and, at $u=c$ itself, literally infinite — momentum and energy. No finite amount of work can supply this, so $c$ is a strict, unreachable asymptote for any object with $m>0$, approached but never attained no matter how long or how powerfully it is accelerated.

{numref}`Figure %s <fig:ch03:accelerate-sim>` runs the argument as a race. A constant force pushes an electron along a 20 m track beside a light pulse and beside the electron Newton would predict. Both theories agree that the momentum grows as $p = Ft$; Newton's electron passes the light pulse within a few nanoseconds, the real one closes on it but never passes. The second chart is W. Bertozzi's 1964 test: electrons of kinetic energy $0.5$–$15\ \text{MeV}$ timed over an $8.4\ \text{m}$ flight path, whose speeds follow the relativistic curve, not Newton's straight line.

```{openlyceum} RelativisticDynamics
:screens: 1
:label: fig:ch03:accelerate-sim

An electron or proton under a constant force, raced against a light pulse and its Newtonian prediction, with speed (or momentum) against time and speed squared against kinetic energy, including Bertozzi's measurements. A button stops at the worked example below: an electron accelerated through $2.00\ \text{MV}$ reaches $u = 0.979c$, not Newton's $2.8c$.
```

It is sometimes asked whether a hypothetical particle might simply be *born* moving faster than $c$, without ever having to accelerate through $c$ — such a hypothetical particle is called a **tachyon**. Formally, applying the energy–momentum relation at $u>c$ gives a spacelike four-momentum, so the invariant mass-squared would be negative (often described informally as an "imaginary rest mass"). This is not the rest mass of an ordinary particle, and no such particle has been observed. More importantly, a tachyon would connect spacelike-separated events ([Chapter 2](#ch-special-relativity)) — and the causality argument there shows that *some* inertial observer would measure any spacelike-connecting signal to travel backward in time, arriving before it was sent. Thus the mass–energy relation excludes faster-than-light motion for ordinary massive particles, while the light-cone argument gives a separate causal reason that controllable faster-than-light signals cannot exist.

### Worked Example: An Electron Accelerated Through a Potential Difference

An electron (rest energy $m c^2 = 0.511\ \text{MeV}$) is accelerated from rest through a potential difference of $2.00\ \text{MV}$, gaining kinetic energy $K = eV = 2.00\ \text{MeV}$.

For an electron moving toward higher potential, the change in electric potential energy is $\Delta U=(-e)\Delta V$. Energy conservation gives $K=-\Delta U=e\Delta V$. The units follow directly from the definition of the electron volt. Each volt of potential rise adds one electron volt of kinetic energy.

**Total energy:** $E = K + mc^2 = 2.00\ \text{MeV} + 0.511\ \text{MeV} = 2.511\ \text{MeV}$.

**Momentum:** from $E^2 = (pc)^2 + (mc^2)^2$,

$$
pc = \sqrt{E^2 - (mc^2)^2} = \sqrt{(2.511\ \text{MeV})^2 - (0.511\ \text{MeV})^2} = 2.458\ \text{MeV},
$$

so $p = 2.458\ \text{MeV}/c$.

**Speed:** from $E = \gamma mc^2$, $\gamma = E/mc^2 = (2.511\ \text{MeV})/(0.511\ \text{MeV}) = 4.914$, and $u = c\sqrt{1 - 1/\gamma^2} = 0.979c$.

There is a second way to find the speed. Since $p=\gamma mu$ and $E=\gamma mc^2$, the ratio of the base to the hypotenuse in {numref}`Figure %s <fig:ch03:worked-triangle>` is $pc/E=u/c=\frac{2.458\ \text{MeV}}{2.511\ \text{MeV}}=0.979$.

```{figure} ../images/ch03-worked-triangle.svg
:label: fig:ch03:worked-triangle
:alt: A right triangle has legs of 2.458 and 0.511 MeV and a hypotenuse of 2.511 MeV.

The energy–momentum relation drawn as a right triangle. All three lengths have energy units.
```

Note that a Newtonian calculation of the speed from $K = \tfrac12 mu^2$ would give $u = c\sqrt{2K/mc^2} = c\sqrt{2(2.00\ \text{MeV})/(0.511\ \text{MeV})} \approx 2.8c$ — an unphysical result exceeding $c$, and a sharp reminder that the Newtonian kinetic-energy formula must not be used once $K$ is comparable to or larger than $mc^2$.

Trace the last two marked points in {numref}`Figure %s <fig:ch03:electron-voltage>`. Quadrupling the accelerating voltage quadruples the kinetic energy, yet the speed increases by only about $13\%$.

```{figure} ../images/ch03-electron-voltage.svg
:label: fig:ch03:electron-voltage
:alt: An electron starting from rest reaches 0.548c at 0.10 megavolts, 0.863c at 0.50 megavolts and 0.979c at 2.00 megavolts.

Electron speed for acceleration from rest through a potential difference of magnitude $V$. The energy gain $eV$ raises $\gamma$ linearly with voltage, while $u=c\sqrt{1-\gamma^{-2}}$ approaches the dashed line ever more slowly.
```

(review-03-summary)=
## Summary

- Because momentum must be conserved in every inertial frame under the Lorentz transformation, the correct definition is $\vec p = \gamma m\vec u$, not the Newtonian $m\vec u$. This can be derived by analyzing a symmetric elastic collision in two frames related by a boost: requiring conservation of transverse momentum, together with the Lorentz-transformation rule for transverse velocities, forces a moving particle's effective inertia to scale as $\gamma(u)m$.
- As $u \to c$, $p \to \infty$, which is why no massive particle can reach the speed of light; this is confirmed directly by measurements of $p/(mu)$ for fast electrons and protons, which match $\gamma(u)$ and rule out the Newtonian prediction of $1$.
- Relativistic kinetic energy is $K = (\gamma - 1)mc^2$, which reduces to $\tfrac12 mu^2$ for $u \ll c$.
- **Total energy** $E = \gamma mc^2$ and **rest energy** $E_0 = mc^2$ satisfy $K = E - E_0$: mass is a form of energy (mass–energy equivalence), convertible to and from other forms of energy.
- The **energy–momentum invariant** $E^2 = (pc)^2 + (mc^2)^2$ holds for all particles in all frames; it reduces to $E = mc^2$ for a particle at rest and to $E = pc$ for a massless particle such as a photon, which necessarily travels at $c$.
- For an ultrarelativistic massive particle with $pc \gg mc^2$, the same invariant gives $E \approx pc$ and $u \approx c$.
- Energy and momentum combine into a single **energy–momentum four-vector**, $p^\mu = (E/c, p_x, p_y, p_z)$, which transforms like $(ct,x,y,z)$ under a Lorentz boost and whose invariant magnitude is the rest mass, $(E/c)^2 - p^2 = (mc)^2$. Conservation of energy and momentum together is equivalent to conservation of this single four-vector.
- The **center-of-momentum (CM) frame** is the frame in which total momentum is zero; the invariant total mass $M$ of a system, computed from $M^2c^4 = E_{\text{total}}^2 - (p_{\text{total}}c)^2$, sets the **threshold** condition, $M = \sum m_f$, for whether a reaction producing a given set of final-state particles is energetically possible, and fixed-target reactions require substantially more beam kinetic energy than head-on collider reactions to reach the same threshold.
- Combining the divergence of $p=\gamma m u$ as $u\to c$ with the causality argument of [Chapter 2](#ch-special-relativity) rules out faster-than-light motion for ordinary massive particles and shows why controllable faster-than-light signals would create causal paradoxes.
- Newtonian expressions for momentum and kinetic energy are the $u \ll c$ (equivalently $K \ll mc^2$) limit of the relativistic expressions and must not be used when this condition fails.

(review-03-check)=
## Check Your Understanding

Five short, auto-graded questions cycle within one compact activity. The set mixes multiple choice, true/false, drag-the-words, fill-in-the-blank, and mark-the-words formats, and opens on the energy–momentum diagram.

:::{h5p} ch03-chapter-review
:label: check:ch03-chapter-review
:title: Chapter 3 interactive review

1. **Multiple choice, from a figure.** For a massless particle, what happens to the energy–momentum triangle shown above? Figure description: Right triangle with legs pc and mc squared and hypotenuse E, illustrating the invariant energy–momentum relation. Choices: (A) The rest-energy leg becomes zero, so the relation reduces to E = pc. (B) The momentum leg becomes zero, so the relation reduces to E = $mc^2$. (C) All three sides remain nonzero and equal. (D) The total-energy side becomes zero while momentum remains nonzero.
2. **True or false.** For the same total beam energy, a fixed-target experiment makes as much center-of-momentum energy available for new particles as a head-on collider.
3. **Drag the words.** Complete the relativistic momentum and energy relations. A massive particle has momentum p = ___, kinetic energy K = ___, and total energy E = ___. A massless photon obeys E = ___. (Terms: $\gamma mu$; $(\gamma$ − $1)mc^2$; $\gamma mc^2$; pc; mu; $mc^2$.)
4. **Fill in the blanks.** Evaluate the energy of a particle moving at 0.6c. At u = 0.6c, $\gamma$ = ___, so the kinetic energy is ___ $mc^2$.
5. **Mark the words.** Mark the frame and system property used most directly in a threshold calculation. “In the center-of-momentum frame the total momentum is zero, and the system’s invariant mass determines which final-state rest masses can be created.”
:::

(review-03-questions)=
## Conceptual Questions

1. Why does applying a constant force fail to accelerate a massive particle through the speed of light?

2. Distinguish total energy, rest energy, and kinetic energy for a relativistic particle.

3. Why is rest mass invariant even though energy and momentum depend on the observer?

4. In a two-particle collision, why is the center-of-momentum frame especially useful for threshold calculations?

5. A photon has zero rest mass but nonzero momentum. Explain why this is consistent with the energy–momentum relation.

6. Why must momentum as well as energy be conserved when predicting whether a reaction is possible?

(review-03-problems)=
## Problems

:::{exercise}
:label: ex:relativistic-dynamics:1

*(Straightforward)*

A proton (rest energy $938\ \text{MeV}$) moves at $u = 0.900c$. Find (a) $\gamma$, (b) its total energy $E$, (c) its kinetic energy $K$, and (d) its momentum $p$ (in $\text{MeV}/c$).
:::

:::{solution} ex:relativistic-dynamics:1
:label: sol:relativistic-dynamics:1
:class: dropdown

The Lorentz factor is

$$
\gamma=\frac{1}{\sqrt{1-(0.900)^2}}=2.294.
$$

The total energy is

$$
E=\gamma mc^2=(2.294)(938\ \text{MeV})=2.15\times10^3\ \text{MeV}.
$$

The kinetic energy is

$$
K=E-mc^2=(2.15\times10^3\ \text{MeV})-(938\ \text{MeV})
=1.21\times10^3\ \text{MeV}.
$$

Finally,

$$
p=\gamma m u=\gamma\frac{u}{c}\frac{mc^2}{c}
=(2.294)(0.900)\frac{938\ \text{MeV}}{c}
=1.94\times10^3\ \text{MeV}/c.
$$

Therefore, the proton has $\gamma=2.294$, $E=2.15\times10^3\ \text{MeV}$, $K=1.21\times10^3\ \text{MeV}$, and $p=1.94\times10^3\ \text{MeV}/c$.
:::

:::{exercise}
:label: ex:relativistic-dynamics:2

*(Straightforward)*

Find the speed at which a particle's relativistic kinetic energy is 10% larger than the Newtonian prediction $\tfrac12 mu^2$. (Hint: compute $K_{\text{rel}}/K_{\text{Newt}}$ as a function of $u/c$ and solve numerically or by successive approximation.)
:::

:::{solution} ex:relativistic-dynamics:2
:label: sol:relativistic-dynamics:2
:class: dropdown

Write $\beta=u/c$.  The ratio is

$$
\frac{K_\mathrm{rel}}{K_\mathrm{Newt}}
=\frac{(\gamma-1)mc^2}{\tfrac12 m\beta^2c^2}
=\frac{2(\gamma-1)}{\beta^2}.
$$

For a $10\%$ difference, set this ratio equal to $1.10$.  Since $\beta^2=1-1/\gamma^2$,

$$
\frac{2(\gamma-1)}{1-1/\gamma^2}=1.10
\quad\Longrightarrow\quad
\frac{2\gamma^2}{\gamma+1}=1.10.
$$

Thus

$$
2\gamma^2-1.10\gamma-1.10=0,
\qquad
\gamma=1.06597,
$$

where the positive root was chosen.  Hence

$$
\beta=\sqrt{1-\frac{1}{\gamma^2}}
=0.346.
$$

Therefore, the relativistic kinetic energy is $10\%$ larger than the Newtonian prediction at $u\approx0.346c=1.04\times10^8\ \text{m/s}$.
:::

:::{exercise}
:label: ex:relativistic-dynamics:3

*(Straightforward)*

In electron–positron annihilation, an electron and a positron (each of rest energy $0.511\ \text{MeV}$), both essentially at rest, annihilate into two photons. (a) Use conservation of energy to find the energy of each photon, assuming they emerge with equal energies. (b) Use conservation of momentum to explain why the two photons must travel in exactly opposite directions.
:::

:::{solution} ex:relativistic-dynamics:3
:label: sol:relativistic-dynamics:3
:class: dropdown

Initially, both particles are essentially at rest, so their total energy is their combined rest energy:

$$
E_i=(0.511\ \text{MeV})+(0.511\ \text{MeV})=1.022\ \text{MeV}.
$$

If the two photons have equal energy $E_\gamma$, energy conservation gives

$$
2E_\gamma=1.022\ \text{MeV},
\qquad E_\gamma=0.511\ \text{MeV}.
$$

The initial total momentum is zero.  Each photon has momentum magnitude $p_\gamma=E_\gamma/c$, so two equal nonzero momentum vectors can sum to zero only if they point in opposite directions.  Therefore, the annihilation produces two photons of energy $0.511\ \text{MeV}$ each, traveling in exactly opposite directions.

```{figure} ../images/ch03-sol-two-body-conservation.svg
:label: fig:ch03:sol-two-body-conservation
:alt: Diagrams of electron-positron annihilation and pion decay showing two products traveling in opposite directions.

For any two-body process whose parent is at rest, momentum conservation fixes the products to have equal and opposite momenta. The right panel also previews the geometry used in the next solution.
```
:::

:::{exercise}
:label: ex:relativistic-dynamics:4

*(Straightforward)*

A pion at rest (rest energy $139.6\ \text{MeV}$) decays into a muon (rest energy $105.7\ \text{MeV}$) and a muon neutrino (treat as massless). Using conservation of energy and momentum together with $E^2 = (pc)^2+(mc^2)^2$, find the kinetic energy of the muon produced.
:::

:::{solution} ex:relativistic-dynamics:4
:label: sol:relativistic-dynamics:4
:class: dropdown

The pion is initially at rest, so its total momentum is zero.  The muon and massless neutrino must therefore have equal and opposite momentum magnitude $p$.  Their energies are

$$
E_\mu=\sqrt{(pc)^2+(105.7\ \text{MeV})^2},
\qquad E_\nu=pc.
$$

Energy conservation gives

$$
139.6\ \text{MeV}=E_\mu+pc.
$$

Substitute $pc=139.6\ \text{MeV}-E_\mu$ into the muon's energy relation:

$$
E_\mu^2=(139.6\ \text{MeV}-E_\mu)^2+(105.7\ \text{MeV})^2.
$$

Expanding and canceling $E_\mu^2$ yields

$$
2(139.6\ \text{MeV})E_\mu=(139.6\ \text{MeV})^2+(105.7\ \text{MeV})^2,
$$

so

$$
E_\mu=\frac{(139.6\ \text{MeV})^2+(105.7\ \text{MeV})^2}{2(139.6\ \text{MeV})}
=109.8\ \text{MeV}.
$$

Therefore, the muon's kinetic energy is $K_\mu=109.8\ \text{MeV}-105.7\ \text{MeV}=4.1\ \text{MeV}$.

The pion-decay panel in {numref}`Figure %s <fig:ch03:sol-two-body-conservation>` shows why the muon and neutrino use the same momentum magnitude $p$ in the energy calculation.
:::

:::{exercise}
:label: ex:relativistic-dynamics:5

*(Moderate)*

Show algebraically that $E^2 = (pc)^2 + (mc^2)^2$ follows from $\vec p = \gamma m \vec u$ and $E = \gamma mc^2$ by eliminating $u$ (use $\gamma^2(1 - u^2/c^2) = 1$).
:::

:::{solution} ex:relativistic-dynamics:5
:label: sol:relativistic-dynamics:5
:class: dropdown

Starting with the definitions,

$$
E^2=(\gamma mc^2)^2=\gamma^2m^2c^4
$$

and

$$
(pc)^2=(\gamma mu c)^2=\gamma^2m^2u^2c^2.
$$

Subtracting gives

$$
\begin{aligned}
E^2-(pc)^2
&=\gamma^2m^2c^4-\gamma^2m^2u^2c^2\\
&=\gamma^2m^2c^4\left(1-\frac{u^2}{c^2}\right)\\
&=m^2c^4,
\end{aligned}
$$

because $\gamma^2(1-u^2/c^2)=1$.  Therefore, rearranging gives $E^2=(pc)^2+(mc^2)^2$.
:::

:::{exercise}
:label: ex:relativistic-dynamics:6

*(Moderate)*

The Sun radiates energy at a rate of about $3.8\times10^{26}\ \text{W}$. Use mass–energy equivalence to estimate the rate, in kg/s, at which the Sun is losing mass. Compare this rate, sustained for $4.6$ billion years, to the Sun's mass of about $2.0\times10^{30}\ \text{kg}$, and comment on whether this loss is significant over the Sun's lifetime so far.
:::

:::{solution} ex:relativistic-dynamics:6
:label: sol:relativistic-dynamics:6
:class: dropdown

Mass--energy equivalence gives $P=(\Delta m/\Delta t)c^2$, so

$$
\frac{\Delta m}{\Delta t}=\frac{P}{c^2}
=\frac{3.8\times10^{26}\ \text{J/s}}{(3.00\times10^8\ \text{m/s})^2}
=4.2\times10^9\ \text{kg/s}.
$$

The elapsed time is

$$
t=(4.6\times10^9\ \text{yr})\left(3.156\times10^7\ \text{s/yr}\right)
=1.45\times10^{17}\ \text{s}.
$$

At the stated constant rate, the lost mass would be

$$
\Delta m=(4.2\times10^9\ \text{kg/s})(1.45\times10^{17}\ \text{s})
=6.1\times10^{26}\ \text{kg}.
$$

Its fraction of the Sun's mass is

$$
\frac{\Delta m}{M_\odot}=\frac{6.1\times10^{26}\ \text{kg}}{2.0\times10^{30}\ \text{kg}}
=3.1\times10^{-4}=0.031\%.
$$

Therefore, the Sun loses about $4.2\times10^9\ \text{kg}$ each second to radiation, but this amounts to only about $0.031\%$ of its present mass over $4.6$ billion years and is not significant for its lifetime so far.
:::

:::{exercise}
:label: ex:relativistic-dynamics:7

*(Moderate)*

Fill in the missing step in the derivation of relativistic momentum: starting from the requirement $m(u(A))\,u_y(A) = m(u(B))\,w_0$ and the transverse-velocity relation $u_y(A) = w_0/\gamma(v)$, verify that taking $w_0 \to 0$ gives $u(A) \to v$ and $u(B) \to 0$, and hence that $m(v) = \gamma(v)\,m$.
:::

:::{solution} ex:relativistic-dynamics:7
:label: sol:relativistic-dynamics:7
:class: dropdown

Substitution of $u_y(A)=w_0/\gamma(v)$ into transverse-momentum conservation gives

$$
m(u(A))\frac{w_0}{\gamma(v)}=m(u(B))w_0.
$$

For nonzero $w_0$, cancel $w_0$:

$$
\frac{m(u(A))}{\gamma(v)}=m(u(B)).
$$

As $w_0\to0$, particle $B$ has only its vanishing transverse motion, so $u(B)\to0$ and $m(u(B))\to m(0)=m$.  Particle $A$ has $u_x(A)=v$ and $u_y(A)=w_0/\gamma(v)\to0$, so

$$
u(A)=\sqrt{v^2+\left[\frac{w_0}{\gamma(v)}\right]^2}\longrightarrow v.
$$

Consequently,

$$
\frac{m(v)}{\gamma(v)}=m,
\qquad m(v)=\gamma(v)m.
$$

Therefore, the momentum law required by this limiting collision argument is $\vec p=\gamma m\vec u$.
:::

:::{exercise}
:label: ex:relativistic-dynamics:8

*(Moderate)*

Two identical lumps of putty, each of rest mass $m$ and speed $u = 0.60c$ (in the lab frame), collide head-on and stick together, forming a single composite lump at rest in the lab frame. (a) Using conservation of the energy–momentum four-vector, find the rest mass $M$ of the resulting composite lump, in terms of $m$. (b) Explain why $M \ne 2m$, and identify what has happened to the "missing" (or "extra") mass–energy.
:::

:::{solution} ex:relativistic-dynamics:8
:label: sol:relativistic-dynamics:8
:class: dropdown

For $u=0.60c$,

$$
\gamma=\frac{1}{\sqrt{1-(0.60)^2}}=1.25.
$$

Each lump has energy $E=\gamma mc^2=1.25mc^2$.  Their momenta are equal and opposite, so the total initial four-vector is

$$
\left(\frac{E_\mathrm{tot}}{c},p_\mathrm{tot}\right)
=\left(\frac{2(1.25mc^2)}{c},0\right)
=\left(\frac{2.50mc^2}{c},0\right).
$$

The composite is at rest, so its four-vector is $(Mc,0)$; conservation gives

$$
Mc^2=2.50mc^2,
\qquad M=2.50m.
$$

Therefore, the stuck-together lump has rest mass $2.50m$, not $2m$; the extra $0.50mc^2$ is the original kinetic energy retained as internal energy, such as heat and deformation, in the composite.
:::

:::{exercise}
:label: ex:relativistic-dynamics:9

*(Moderate)*

A physicist wants to create a hypothetical new particle $X$, of rest mass $m_X = 10m_p$ (ten proton masses), via the fixed-target reaction $p + p \to p + p + X$, firing a proton beam at a stationary proton target. (a) Find the threshold beam kinetic energy, in units of $m_pc^2$, using the method of the worked example. (b) Find the threshold beam kinetic energy per proton if, instead, two beams of equal and opposite momentum collide head-on. (c) Compute the ratio of your two answers, and comment on why collider experiments are favored for producing very massive particles.
:::

:::{solution} ex:relativistic-dynamics:9
:label: sol:relativistic-dynamics:9
:class: dropdown

At threshold, the final particles are at rest relative to one another in the CM frame, so their total rest mass is

$$
M=2m_p+m_X=2m_p+10m_p=12m_p.
$$

For a stationary target, the initial invariant is

$$
M^2c^4=(E_b+m_pc^2)^2-(p_bc)^2
=2m_p^2c^4+2E_bm_pc^2,
$$

where $E_b^2-(p_bc)^2=m_p^2c^4$ was used.  Set this equal to $(12m_pc^2)^2$:

$$
144m_p^2c^4=2m_p^2c^4+2E_bm_pc^2,
$$

so

$$
E_b=71m_pc^2,
\qquad K_b=E_b-m_pc^2=70m_pc^2.
$$

For equal and opposite collider beams, the lab is the CM frame, and threshold requires

$$
2E_b=12m_pc^2,
\qquad E_b=6m_pc^2,
\qquad K_b=5m_pc^2
$$

per proton.  The ratio is

$$
\frac{70m_pc^2}{5m_pc^2}=14.
$$

Therefore, the fixed-target threshold is $70m_pc^2$ of kinetic energy, the collider threshold is $5m_pc^2$ per beam proton, and colliders require fourteen times less kinetic energy per incident proton because the CM has no net forward motion.

```{figure} ../images/ch03-sol-threshold-comparison.svg
:label: fig:ch03:sol-threshold-comparison
:alt: Comparison of a fixed-target collision with a head-on collider collision, showing center-of-momentum motion only in the fixed-target case.

In a fixed-target experiment, much of the beam energy remains as forward center-of-momentum motion; in a collider, that energy is available to create new rest mass.
```
:::

:::{exercise}
:label: ex:relativistic-dynamics:10

*(Challenging)*

In an idealized absorption reaction, a photon of energy $E_\gamma$ collides head-on with a stationary electron of rest mass $m$ and is absorbed, forming a single recoiling particle of rest mass $M$. Use four-vector conservation to express $M$ in terms of $m$, $E_\gamma$, and $c$. What is the particle's momentum in the lab frame?
:::

:::{solution} ex:relativistic-dynamics:10
:label: sol:relativistic-dynamics:10
:class: dropdown

The initial photon and electron have total momentum $p_\gamma=E_\gamma/c$ in the photon direction, so the final particle must recoil with that momentum. The invariant mass of the one-particle final state follows from the initial four-vector:

$$
\begin{aligned}
M^2c^4&=(mc^2+E_\gamma)^2-(p_\gamma c)^2\\
&=(mc^2+E_\gamma)^2-E_\gamma^2\\
&=m^2c^4+2mc^2E_\gamma.
\end{aligned}
$$

Thus

$$
M=\sqrt{m^2+\frac{2mE_\gamma}{c^2}}.
$$

Therefore, the final particle has momentum $p=E_\gamma/c$ and rest mass $M=\sqrt{m^2+2mE_\gamma/c^2}$. Its total energy is $mc^2+E_\gamma$, as required by energy conservation.
:::

:::{exercise}
:label: ex:relativistic-dynamics:11

*(Challenging)*

A tachyon is hypothesized to have real, finite energy and momentum despite traveling at $u = 1.5c$. (a) Show that the relation $E^2 = (pc)^2 + (mc^2)^2$ can only be satisfied for $u>c$ if $m^2 < 0$. (b) Explain, using the light-cone argument of [Chapter 2](#ch-special-relativity), why even setting aside the issue in (a), a signal carried by such a particle would create a causality paradox for some inertial observer.
:::

:::{solution} ex:relativistic-dynamics:11
:label: sol:relativistic-dynamics:11
:class: dropdown

For a particle with finite nonzero energy, $p=Eu/c^2$, so the invariant becomes

$$
m^2c^4=E^2-(pc)^2
=E^2-\left(\frac{Eu}{c}\right)^2
=E^2\left(1-\frac{u^2}{c^2}\right).
$$

At $u=1.5c$,

$$
m^2c^4=E^2(1-2.25)=-1.25E^2<0,
$$

so $m^2<0$.  Such a signal connects spacelike-separated events.  For a spacelike separation, a Lorentz transformation can reverse the order of emission and reception, so some inertial observer would see the signal arrive before it was sent; combining such signals between suitably moving observers permits a reply to reach the sender before the original message.  Therefore, a tachyon requires negative mass squared in this formalism and would permit a causality paradox even apart from that problem.
:::

:::{exercise}
:label: ex:relativistic-dynamics:12

*(Challenging)*

Verify the claim in the worked example on antiproton production that a naive estimate of $2mc^2$ (simply the rest-energy cost of the new proton–antiproton pair) undercounts the true threshold kinetic energy of $6mc^2$. Do this by computing the speed of the center-of-momentum frame at threshold (i.e., the velocity of the frame in which the total momentum is zero) as a fraction of $c$, and explain qualitatively, in terms of this CM-frame velocity, where the "extra" energy beyond $2mc^2$ goes.
:::

:::{solution} ex:relativistic-dynamics:12
:label: sol:relativistic-dynamics:12
:class: dropdown

At threshold the incident proton has $E_b=7mc^2$ and the stationary target has energy $mc^2$, so

$$
E_\mathrm{tot}=8mc^2.
$$

The beam momentum follows from its invariant:

$$
p_bc=\sqrt{E_b^2-m^2c^4}
=\sqrt{(7mc^2)^2-(mc^2)^2}
=\sqrt{48}\,mc^2=4\sqrt3\,mc^2.
$$

The CM frame moves at $V=c^2p_\mathrm{tot}/E_\mathrm{tot}$, hence

$$
V=\frac{c^2(4\sqrt3\,mc)}{8mc^2}
=\frac{\sqrt3}{2}c
=0.866c.
$$

The final four-particle system has rest energy $4mc^2$ but lab energy $8mc^2$; its Lorentz factor in the lab is $\gamma_\mathrm{CM}=8mc^2/(4mc^2)=2$, consistent with $V=0.866c$.  Therefore, the naive $2mc^2$ counts only the new pair's rest energy, whereas the additional $4mc^2$ of the $6mc^2$ beam kinetic energy is unavoidable kinetic energy of the entire final system moving at $0.866c$ in the lab.

The fixed-target panel of {numref}`Figure %s <fig:ch03:sol-threshold-comparison>` illustrates this forward-moving final center of mass.
:::

(check-03)=
## Before you move on

How does relativistic kinetic energy behave at speeds much smaller than the speed of light?

Next · [Interference of Light](ch-04-interference-of-light.md)
