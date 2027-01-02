---
title: Special Relativity
short_title: Chapter 2. Special Relativity
label: ch-special-relativity
numbering:
  enumerator: "2.%s"
  heading_1: true
downloads:
  - id: ch-02-pdf
    title: Download chapter PDF
exports:
  # A standalone offprint of this chapter, for students who want to print
  # or work from one chapter. `chapter:` is a templates/book option: it
  # switches the class to article and starts the section counter, so the
  # reading sections stay numbered 2.1, 2.2 ... as in the full book.
  - id: ch-02-pdf
    format: pdf
    template: ../templates/book
    output: ../exports/ch-02-special-relativity.pdf
    chapter: 2
---

+++ { "tags": ["no-pdf"] }

[Learning objectives](#goals-02) · [Summary](#review-02-summary) · [Check your understanding](#review-02-check) · [Conceptual questions](#review-02-questions) · [Problems](#review-02-problems) · [Choosing the proper time](#worked-02) · [Before you move on](#check-02)

+++

```{admonition} Whose clock measures proper time between two events?
:class: dropdown qp-review qp-chapter

A clock present at both events measures the proper time along its path.
```

```{note} Learning Objectives

(goals-02)=
By the end of this chapter, you should be able to:

- Derive and apply the relativity of simultaneity from Einstein's postulates, and describe an operational procedure for synchronizing clocks within a single frame.
- Derive and apply time dilation, including the concept of proper time.
- Derive and apply length contraction, including the concept of proper length.
- Use the Lorentz transformation to relate the space and time coordinates of an event in two inertial frames.
- Apply the relativistic velocity-addition formula, show that it never yields a result exceeding $c$, and use it to explain the Fizeau drag coefficient of [Chapter 1](#ch-need-for-relativity).
- Construct and interpret simple spacetime diagrams, including the light cone and its role in cause and effect.
- Explain the resolution of the twin paradox in terms of the asymmetry between inertial and non-inertial motion.
- Derive and apply the relativistic Doppler effect.
- Explain why magnetism can be understood as a relativistic consequence of length contraction acting on electric fields.
```

### Introduction

[Chapter 1](#ch-need-for-relativity) established that Einstein's two postulates — the equivalence of all inertial frames, and the invariance of the speed of light — are incompatible with the Galilean transformation. This chapter works out what *does* follow from the postulates: a new set of rules relating space and time measurements between observers in relative motion, called the Lorentz transformation. Its consequences are strange by the standards of everyday experience — moving clocks run slow, moving objects are measured as shortened, and two events that are simultaneous for one observer need not be simultaneous for another — but they are not arbitrary. Each follows directly, and only, from insisting that every inertial observer measures the same speed $c$ for light.

Throughout, an **event** is something that happens at a definite place and a definite time — a flashbulb going off, a particle passing a marker — specified by four coordinates $(x, y, z, t)$ in a given reference frame. Two different inertial observers, in relative motion, will in general assign different coordinates to the same event; the question this chapter answers is exactly how those coordinate sets are related.

## Simultaneity, Time Dilation, and Length Contraction

(quick-review-1)=
### The Relativity of Simultaneity

Consider a train car moving at constant velocity $v$ relative to the ground, with a light source at its exact center. When the source flashes, light travels outward in all directions at speed $c$ — in *every* inertial frame, by the second postulate.

To an observer sitting at the center of the car, the light reaches the front and back walls simultaneously, since both walls are equidistant from the source and light travels at the same speed $c$ in both directions in the car's own frame.

To an observer standing on the ground watching the car go by, the situation is different. In the ground frame, light still travels at speed $c$ in both directions — but the back wall of the car is moving *toward* the point where the backward-going light was emitted, while the front wall is moving *away* from the point where the forward-going light was emitted. So light reaches the back wall first. The two arrivals, simultaneous in the car's frame, are **not** simultaneous in the ground frame.

This is not a measurement error or a signal-delay artifact to be corrected for — it is a genuine disagreement about which events are simultaneous, forced on us by the requirement that both observers measure the same speed $c$ for the same light pulses. **Simultaneity is relative to the observer's frame of motion**, not an absolute, frame-independent relation between events. This single fact is the seed from which time dilation and length contraction both grow.

The basic geometry is shown in {numref}`Figure %s <fig:ch02:simultaneity>`. The two flashes are simultaneous in the train frame, but the moving observer travels toward the front flash and away from the rear flash.

```{animation} ch02-relativity-of-simultaneity
:label: fig:ch02:simultaneity
:alt: A moving train with flashes at its ends and a ground observer at the midpoint, illustrating different judgments of simultaneity.

Simultaneity depends on the observer's frame. The diagram is schematic: the ground observer is at the midpoint, while the train observer moves toward the front flash. Original schematic by the author.
```

#### An Operational Procedure for Synchronizing Clocks

The train example shows *that* simultaneity depends on the observer's frame, but it is worth being explicit about *how* an observer within a single frame decides that two clocks, at different locations, are synchronized in the first place — otherwise "simultaneous in the car's frame" is just as vague a phrase as "simultaneous" was before Einstein.

Here is one way to do it, entirely within a single inertial frame $S$. An observer, Amy, sits at a fixed location with a clock. At some time $t_1$ (her own clock reading), she sends a light pulse toward a distant mirror a known distance away. The pulse reflects and returns to her at time $t_3$. Because light travels at the same speed $c$ in both directions (postulate 2), the pulse must have reached the mirror at the midpoint time,

$$
t_2 = \frac{t_1 + t_3}{2}.
$$

Read {numref}`Figure %s <fig:ch02:radar-time>` from bottom to top. Which reading on Amy's clock is simultaneous with the reflection?

```{animation} ch02-radar-time
:label: fig:ch02:radar-time
:aspect: 4:3
:alt: A pulse leaves Amy at zero microseconds, reaches a mirror at one microsecond and returns at two. The reflection is simultaneous with the midpoint on Amy’s clock.

With Amy and the mirror at rest $D=300\ \text{m}$ apart, each leg takes $D/c=1.00\ \mu\text{s}$. Follow the horizontal line from the reflection event back to Amy's clock. Why does it intersect her worldline before she receives the pulse?
```

Amy can use this fact to synchronize a second clock, placed at the mirror's location: she instructs whoever is stationed there to set their clock to read $t_2$ at the moment the light pulse arrives. Any two clocks synchronized this way — by "radar," bouncing a light signal and splitting the round-trip time evenly — will agree with each other and with any other pair of clocks in the same frame synchronized by the same method. (An equivalent, more homely method: synchronize two clocks side by side, then separate them by moving them apart *very slowly*; since relativistic effects on a moving clock's rate are of order $v^2/c^2$, they can be made as small as desired by transporting the clocks slowly enough.)

This procedure defines, unambiguously, a notion of "simultaneous" *within* a single inertial frame — but it is frame-dependent by construction, because it relies on the frame in which the observer doing the synchronizing is at rest. An observer in a second frame $S'$, moving relative to $S$, will synchronize clocks by the identical procedure applied within $S'$, and — as the train example already showed — the two resulting sets of "simultaneous" clocks will not agree with each other. Both sets of clocks are perfectly well synchronized, each within its own frame; there is simply no frame-independent fact about which distant events are simultaneous with a given event here and now.

### Time Dilation

Consider a **light clock**: two mirrors facing each other, separated by a distance $L$, with a single light pulse bouncing between them. In the frame where the clock is at rest, one "tick" — one round trip — takes

$$
\Delta t_0 = \frac{2L}{c}.
$$

This time, measured in the frame where the clock does not move, is called the **proper time** between the two events (pulse leaves the bottom mirror; pulse returns to the bottom mirror) — the time measured by a clock present at both events, at the same location.

Now view the same clock from a frame in which it moves at speed $v$ perpendicular to the line joining the mirrors. In this frame, between emission and return the light pulse must travel not just up and down but also sideways with the clock, tracing a diagonal path. Since light still travels at speed $c$ in this frame (postulate 2), and the diagonal path is longer than $2L$, the round trip must take *longer* as measured here. Writing $\Delta t$ for the round-trip time in this frame, the pulse travels a horizontal distance $v\Delta t$ while covering the diagonal distance $c\Delta t$, and by the Pythagorean theorem applied to each mirror-to-mirror leg,

$$
\left(\frac{c\Delta t}{2}\right)^2 = L^2 + \left(\frac{v\Delta t}{2}\right)^2.
$$

Substituting $L = c\Delta t_0/2$ and solving for $\Delta t$ gives

$$
\Delta t = \frac{\Delta t_0}{\sqrt{1 - v^2/c^2}} \equiv \gamma\, \Delta t_0,
$$

where the **Lorentz factor**

$$
\gamma \equiv \frac{1}{\sqrt{1 - v^2/c^2}}
$$

is greater than or equal to $1$ for any $v < c$, and grows without bound as $v \to c$. This is **time dilation**: a clock moving at speed $v$ relative to an observer is measured by that observer to run slow, ticking out $\Delta t = \gamma \Delta t_0$ of the observer's own time for every $\Delta t_0$ of proper time it displays. The effect is symmetric — each of two observers in relative motion sees the *other's* clock as running slow, since each is equally entitled to regard themselves as at rest. Although derived here for a light clock, time dilation applies to time itself, and hence to every physical process — mechanical clocks, radioactive decay rates, biological aging — since two different physical clocks, built differently, must stay in agreement in every frame or their disagreement could be used to detect absolute motion, contradicting postulate 1.

:::{margin}
The dimensionless ratio $\beta \equiv v/c$ is standard shorthand throughout relativity; the Lorentz factor is then simply $\gamma = 1/\sqrt{1-\beta^2}$, and $\beta \to 1$ is the same limit as $v \to c$.
:::

The two clocks of that argument run side by side in {numref}`Figure %s <fig:ch02:light-clock-sim>`: one at rest in the laboratory, one gliding past at a speed you set, with the moving pulse's zigzag path drawn in. Nothing in the simulation makes the moving clock tick slowly by fiat. Both pulses travel at $c$; the moving one simply has a longer path to cover between reflections, and the two tick counts drift apart by exactly the factor $\gamma$ computed above.

```{openlyceum} SpecialRelativity
:screen: 1
:label: fig:ch02:light-clock-sim

A light clock at rest beside an identical one moving at $\beta = v/c$, with the diagonal light path and both tick counts displayed. The other screens of this simulation return in the sections that follow — an interactive Minkowski diagram, the ladder-and-barn paradox (an application of length contraction), the twin paradox, and the relativistic Doppler effect, each one screen further along.
```

Time dilation is not a hypothesis awaiting confirmation; it is routinely observed. Muons created by cosmic rays in the upper atmosphere have a mean lifetime, at rest, of about $2.2\ \mu\text{s}$ — long enough, at nearly the speed of light, to travel only a few hundred meters before decaying, far short of the several kilometers to Earth's surface. Yet large numbers of these muons are detected at sea level. In Earth's frame, the muons' internal "clock" — the process governing decay — runs slow by the factor $\gamma$, extending their mean range by that same factor, which is exactly what is observed. (This effect was confirmed with precision in a classic 1941 experiment by Bruno Rossi and David Hall, comparing muon flux measured at the top of Mount Washington in New Hampshire to the flux at a lower elevation.)

:::{warning} Common Misconception: Time Dilation Is an Optical Illusion
:class: qp-misconception

What you *see* depends on how long light takes to reach you. Time dilation is what remains after every observer has corrected for that delay, using synchronized clocks at the places where the events occur. The muons show that the effect is physical: whether a muon reaches the ground before decaying cannot depend on how light travels to anyone's eye.

**Check yourself.** A clock flies straight toward you, flashing once per second of its own time. Each flash has a shorter distance to cover than the one before. Can the flashes *arrive* more often than once per second even though the moving clock is *measured* to run slow?
:::

#### The Twin Paradox

Time dilation invites an apparent paradox that is worth confronting directly. Suppose Alice stays on Earth while her twin Bob boards a spaceship, accelerates to a large fraction of $c$, travels to a distant star, turns around, and returns to Earth. From Alice's perspective, Bob's clock runs slow throughout the trip (by the factor $\gamma$), so Bob should be younger than Alice when he returns. But motion is relative — can't Bob equally well claim that *he* was at rest the whole time, and that it was Alice, receding and then approaching, whose clock ran slow? If so, each twin should conclude the other has aged less, which is a genuine contradiction: when they are reunited at the same place, they can directly compare clocks, and only one answer can be correct.

The resolution is that the situation is **not** symmetric between the twins, and the asymmetry is exactly the thing time dilation was derived for: proper time is measured by a clock that is present at both endpoint events, without changing inertial frames in between. Alice never leaves a single inertial frame. Bob does not: he must decelerate, reverse course, and re-accelerate at the turnaround point (and again to land back on Earth), and no inertial frame is present at all three key moments of his trip — departure, turnaround, and return — the way Alice's single frame is present at both departure and return. Time dilation, as derived above, compares proper time in one frame to elapsed time in *a single other* inertial frame; it does not directly apply to a clock that switches frames partway through. When the trip is analyzed correctly — by computing the proper time elapsed along each twin's actual worldline in a single, fixed inertial frame (say, Earth's) — Bob's path necessarily accumulates less proper time than Alice's straight, inertial path between the same two events, essentially because his path involves a nonzero, non-inertial detour that always makes his elapsed proper time work out to be shorter, not the same. Bob really is younger when he returns, and both twins, correctly accounting for Bob's acceleration, agree on this.

The physical content of the paradox's resolution is this: there is no contradiction, because *only Bob* can locally detect (with an accelerometer, for instance) that he underwent a change of inertial frame. That detectable asymmetry is exactly what breaks the naive symmetry argument and picks out which twin's elapsed time is shorter.

:::{warning} Common Misconception: The Turnaround Acceleration Causes the Whole Age Difference
:class: qp-misconception

Bob's acceleration tells us *which* twin changed inertial frames. It does not by itself set *how much* less he ages. That depends on his speed along his entire path, so lengthening the coasting legs increases the age difference even if the turnaround is identical. An ideal clock's rate in a given inertial frame depends on its speed, not on its acceleration. Muons circulating in storage rings confirm this: despite enormous accelerations, their lifetimes are extended by the factor $\gamma$ expected from their speed alone.

**Check yourself.** Two travelers coast at the same speed and make identical, very brief turnarounds, but one goes twice as far before turning back. How do their age differences with the twin at home compare?
:::

```{animation} ch02-turnaround
:label: fig:ch02:turnaround
:aspect: 4:3
:alt: Alice stays at Earth. Bob travels four light-years at 0.8c and returns. The two simultaneity lines at turnaround meet Earth at 1.8 and 8.2 years.

Bob travels at $0.8c$ on each leg. Step across year 5 and follow the purple line to the Earth clock that Bob considers simultaneous with his present event. His change of frame changes that assignment from 1.8 to 8.2 years. Alice’s clock runs continuously. At reunion Alice has aged ten years and Bob six.
```

```{video} https://www.youtube.com/watch?v=ERgwVm9qWKA
:video-title: Special Relativity and the Twin Paradox
:label: fig:ch02:twin-paradox-video
:alt: A walkthrough of the twin paradox using spacetime diagrams to show why the traveling twin ages less.

A visual companion to the argument above, tracking each twin's worldline through the turnaround to show exactly where the apparent symmetry breaks.
```

### Length Contraction

Time dilation has a companion effect for lengths. Consider a rod of length $L_0$ at rest along the $x$-axis of frame $S$; call $L_0$ the **proper length** — the length measured in the frame where the rod is at rest. How long is this rod as measured by an observer in frame $S'$, moving at speed $v$ relative to $S$ along the rod's length?

:::{tip}
Before substituting into $\Delta t = \gamma\Delta t_0$ or $L = L_0/\gamma$, identify explicitly which observer measures the *proper* quantity: $\Delta t_0$ belongs to whichever frame has both events happen at the same location, and $L_0$ belongs to whichever frame the object is at rest in. Every other frame's value is obtained from that one by multiplying or dividing by $\gamma$ — never the reverse — and mixing up which frame is "proper" is the most common source of a factor-of-$\gamma$ error in these problems.
:::

To measure a moving rod's length, an observer must record the positions of both ends *at the same instant* in their own frame. Consider the muon example again, now from the muon's own rest frame, in which Earth's atmosphere rushes past at speed $v$. During the muon's mean proper lifetime $\Delta t_0$, a layer of atmosphere of thickness $L=v\Delta t_0$ passes it. In Earth's frame, that same layer is at rest, so its proper thickness is $L_0=v\Delta t$, where $\Delta t=\gamma\Delta t_0$ is the muon's mean lifetime in that frame. Therefore,

$$
L = v\Delta t_0 = \frac{v \Delta t}{\gamma} = \frac{L_0}{\gamma},
$$

or

$$
L = \frac{L_0}{\gamma} = L_0\sqrt{1 - v^2/c^2}.
$$

This is **length contraction**: an object of proper length $L_0$, measured by an observer relative to whom it moves at speed $v$ along its own length, is found to have length $L = L_0/\gamma \le L_0$. Only lengths *along* the direction of relative motion contract; lengths perpendicular to the motion are unaffected (a consequence one can show is required for consistency between the two observers' descriptions of, e.g., a rod passing through a ring). Note the resemblance to the Fitzgerald–Lorentz contraction of [Chapter 1](#ch-need-for-relativity) — the same formula, but now derived as a necessary consequence of the postulates rather than invented to hide a null result.

Try measuring a $5.0\ \text{m}$ rod in {numref}`Figure %s <fig:ch02:rod-endpoints>`. In $S'$ the rod moves to the left at $0.60c$. Choose any horizontal line and read off both endpoint positions.

```{animation} ch02-rod-endpoints
:label: fig:ch02:rod-endpoints
:aspect: 4:3
:alt: A horizontal line intersects the two endpoint worldlines at positions 1.5 and 5.5 meters when ct prime is 2 meters. Their separation stays at 4 meters.

Each sloping line tracks one end of the rod. Online, drag the horizontal line or use the arrow keys on the time control. At $ct'=2.0\ \text{m}$ the length is $5.5\ \text{m}-1.5\ \text{m}=4.0\ \text{m}$. At $ct'=4.0\ \text{m}$, which two positions give the same length?
```

:::{dropdown} Why transverse lengths cannot contract
The light-clock argument also rules out a transverse contraction. Let a light clock have mirror separation $L_0$ perpendicular to the relative motion. In the clock's rest frame its proper tick time is $\Delta t_0=2L_0/c$. Suppose, temporarily, that the separation perpendicular to the motion were $kL_0$ in a frame where the clock moves at speed $v$. In that frame,

$$
\left(\frac{c\Delta t}{2}\right)^2
 = \left(\frac{v\Delta t}{2}\right)^2+(kL_0)^2.
$$

Using the already established time-dilation result $\Delta t=\gamma\Delta t_0$ and $\Delta t_0=2L_0/c$ gives $k^2=\gamma^2(1-v^2/c^2)=1$. Therefore $k=1$: $y'=y$ and $z'=z$, as the Lorentz transformation states directly. Only the component parallel to the relative motion contracts.
:::

:::{warning} Common Misconception: Length Contraction Is What a Camera Would Show
:class: qp-misconception

Length contraction is a statement about a *measurement* — the positions of both ends of an object recorded simultaneously in the observer's frame — not a statement about what a fast-moving object would look like in an instantaneous photograph. A photograph also encodes differences in light-travel time from different parts of the object to the camera, and properly accounting for those shows that a rapidly moving object appears *rotated* rather than simply flattened (the Terrell–Penrose effect). "Measured length" and "visual appearance" are genuinely different questions, easy to conflate but with different answers.

**Check yourself.** A camera records light that *arrives* at a single instant. If the two ends of a moving rod are at different distances from the camera, did the light in the photograph leave both ends at the same time?
:::

#### Application: Bell's Spaceship Paradox

Length contraction raises a subtle question about rigid bodies that is worth working through carefully, since getting it wrong is a common source of confusion. Consider two identical spaceships, initially at rest a fixed distance $L_0$ apart in some frame $S$, connected by a taut string of exactly that length. At $t=0$ (in $S$), both ships fire identical engines, executing identical acceleration profiles, so that at every later instant in $S$ each ship has exactly the same velocity as the other. Does the string, stretched between them, break?

The naive answer is "no": since both ships always move identically, the distance between them, measured in $S$, never changes from $L_0$. To see what the string must do, imagine cutting both engines at the same lab time. Once the ships are coasting, they share an inertial rest frame. Their separation in that frame is their proper separation, so the lab measures $L_0=L_{\text{rest}}/\gamma$. The string must therefore span $L_{\text{rest}}=\gamma L_0$, even though its relaxed length is only $L_0$. If the ships follow their prescribed paths, a string that cannot stretch far enough will snap.

The paradox dissolves once it is clear that "the two ships have identical velocity at every instant of $S$-time" is a statement *specific to frame $S$*; it does not mean the ships are relatively at rest, nor does it mean the string, whose integrity depends on physics internal to its own rest frame, experiences no strain. This scenario (due to John Bell, 1976, who reported that it caused genuine disagreement even among professional physicists at CERN) is a useful check on intuition: length contraction is a real, physical effect with real, physical (and sometimes destructive) consequences for extended objects undergoing acceleration, not merely a bookkeeping artifact of coordinate choices.

```{animation} ch02-bell-ships
:aspect: 4:3
:label: fig:ch02:bell-ships
:alt: The ships stay one initial length apart in the lab. After coasting at 0.60c their separation in their common rest frame is 1.25 initial lengths.

Suppose both engines shut off at the same **lab time** and the ships then coast. Their lab separation stays $L_0$. In the final inertial frame of the ships, their separation is $\gamma L_0$. At $0.60c$ the string would need to stretch by $25\%$. If the string could stretch by only $10\%$ before breaking, would it survive this trip?
```

## The Lorentz Transformation and Causality

### The Lorentz Transformation

Time dilation and length contraction are special cases of a general coordinate transformation between inertial frames, replacing the Galilean transformation of [Chapter 1](#ch-need-for-relativity). For frame $S'$ moving at velocity $v$ along the common $x$-$x'$ axis relative to frame $S$, with origins coinciding at $t = t' = 0$, the **Lorentz transformation** is

$$
x' = \gamma(x - vt), \qquad y' = y, \qquad z' = z, \qquad t' = \gamma\left(t - \frac{vx}{c^2}\right).
$$

The inverse transformation (from $S'$ back to $S$) has the same form with $v \to -v$:

$$
x = \gamma(x' + vt'), \qquad t = \gamma\left(t' + \frac{vx'}{c^2}\right).
$$

Two features are worth noting. First, in the limit $v \ll c$, $\gamma \to 1$ and the $vx/c^2$ term becomes negligible, and the Lorentz transformation reduces to the Galilean transformation — special relativity does not discard Newtonian kinematics but contains it as the low-speed limit. Second, the time coordinate $t'$ depends on *both* $t$ and $x$: two events at different locations $x$ that are simultaneous ($t_1 = t_2$) in frame $S$ are, in general, *not* simultaneous in $S'$ unless they also share the same $x$ — a direct, quantitative statement of the relativity of simultaneity derived qualitatively above.

A quantity that has the same value in every inertial frame is called a **Lorentz invariant**. The most important one is the *spacetime interval* between two events,

$$
(\Delta s)^2 = c^2(\Delta t)^2 - (\Delta x)^2 - (\Delta y)^2 - (\Delta z)^2,
$$

which every inertial observer computes to be the same number, even though $\Delta t$ and $\Delta x$ individually differ between frames. This invariance can be verified directly by substituting the Lorentz transformation. The interval plays the same role for spacetime that ordinary Euclidean distance, $d^2 = \Delta x^2 + \Delta y^2$, plays for a plane: it is unchanged by a change of coordinates (there, a rotation of axes; here, a Lorentz "boost" to a new inertial frame), even though the individual coordinate differences are not.

#### Worked Example: Applying the Lorentz Transformation

:::{margin}
Multiplying a time by $c$ converts it to a length ($c\,\Delta t$), which is why spacetime-interval and Lorentz-transformation calculations are often easiest with both space and time expressed in meters, as in the worked example below.
:::

Two events occur in frame $S$: event 1 at $(x_1, t_1) = (0, 0)$, and event 2 at $(x_2, t_2) = (600\ \text{m}, 1.00\ \mu\text{s})$. Frame $S'$ moves at $v = 0.60c$ relative to $S$. Find the coordinates of both events in $S'$, and verify that the interval is the same in both frames.

Before calculating, compare the two terms in $ct'_2=\gamma(ct_2-vx_2/c)$. Light travels $300\ \text{m}$ in the given microsecond, while $(v/c)x_2=360\ \text{m}$. The difference is negative, so we should expect event 2 to precede event 1 in $S'$.

First, $\gamma = 1/\sqrt{1-0.36} = 1/\sqrt{0.64} = 1.25$. Event 1 is at the shared origin, so $(x_1', t_1') = (0,0)$ trivially. For event 2,

$$
\begin{aligned}
x_2' &= \gamma(x_2 - vt_2) = 1.25\left[600\ \text{m} - (0.60)(3.00\times10^8\ \text{m/s})(1.00\times10^{-6}\ \text{s})\right] \\
&= 1.25(600\ \text{m} - 180\ \text{m}) = 525\ \text{m},
\end{aligned}
$$

$$
\begin{aligned}
t_2' &= \gamma\left(t_2 - \frac{vx_2}{c^2}\right) = 1.25\left[1.00\times10^{-6}\ \text{s} - \frac{(0.60)(600\ \text{m})}{3.00\times10^8\ \text{m/s}}\right] \\
&= 1.25(1.00\times10^{-6}\ \text{s} - 1.20\times10^{-6}\ \text{s}) = -0.25\ \mu\text{s}.
\end{aligned}
$$

In $S$, the interval is $(\Delta s)^2 = c^2(\Delta t)^2 - (\Delta x)^2 = (300\ \text{m})^2 - (600\ \text{m})^2 = -270{,}000\ \text{m}^2$ (using $c\,\Delta t = 300\ \text{m}$). In $S'$, $c\,\Delta t' = (3.00\times10^8\ \text{m/s})(-0.25\times10^{-6}\ \text{s}) = -75\ \text{m}$, so $(\Delta s')^2 = (-75\ \text{m})^2 - (525\ \text{m})^2 = 5625\ \text{m}^2 - 275{,}625\ \text{m}^2 = -270{,}000\ \text{m}^2$ — the same value, confirming invariance. Note also that $t_2' < 0$: event 2 occurs *before* event 1 in $S'$, even though event 2 occurs after event 1 in $S$. This is only possible because, as the next section shows, the interval between these two events is spacelike.

```{figure} ../images/ch02-worked-order.svg
:label: fig:ch02:worked-order
:alt: The transformed time crosses zero at half the speed of light and reaches minus 0.25 microseconds at 0.60c.

The crossing marks the frame in which both events are simultaneous. Faster frames in this direction reverse their order.
```

```{animation} ch02-event-order
:aspect: 4:3
:label: fig:ch02:event-order
:alt: Event 2 occurs after event 1 in the lab, simultaneously at frame speed 0.50c, and before it at 0.60c.

Change the observer's speed while keeping the two events fixed. At $v=0.50c$, both occur at $t'=0$. At $0.60c$, event 2 occurs $0.25\ \mu\text{s}$ earlier than event 1. The interval remains $-270{,}000\ \text{m}^2$. Why can neither event cause the other?
```

### Light Cones and Causality

Einstein's 1905 paper introduced the two postulates that resolved the experimental tension [@einstein1905relativity]; a later portrait of Einstein is included in {numref}`Figure %s <fig:ch02:einstein-historical>`.

```{figure} ../images/historical-einstein-1921.avif
:width: 45%
:label: fig:ch02:einstein-historical
:alt: Historical portrait photograph of Albert Einstein in 1921.

Albert Einstein in 1921. Photograph by Underwood & Underwood; public domain via Wikimedia Commons.
```

The Lorentz transformation permits the *order* of two events to reverse between frames, as the worked example above just demonstrated — but only for certain pairs of events, and understanding which pairs is essential to understanding why relativity does not undermine cause and effect.

:::{margin}
A handy number for quick estimates: light travels almost exactly $1\ \text{ft}$ (about $0.30\ \text{m}$) in $1\ \text{ns}$, so a light-travel time in nanoseconds converts to a distance in feet at a glance.
:::

Classify any two events by the sign of the interval between them, $(\Delta s)^2 = c^2(\Delta t)^2 - (\Delta x)^2 - (\Delta y)^2 - (\Delta z)^2$:

- **Timelike** separation, $(\Delta s)^2 > 0$: more time separates the events than would be needed for a signal traveling at or below $c$ to get from one to the other. Equivalently, $|\Delta x|/|\Delta t| < c$. A material particle, which travels slower than $c$, can pass through both events, so one event can causally influence the other.
- **Spacelike** separation, $(\Delta s)^2 < 0$: the events are separated by more space than light could cross in the available time, $|\Delta x|/|\Delta t| > c$. No signal, of any kind consistent with the postulates, can connect them; neither event can be the cause of the other.
- **Lightlike** (or null) separation, $(\Delta s)^2 = 0$: the events lie exactly on each other's light cone, connectible only by a signal moving at precisely $c$.

Because $(\Delta s)^2$ is Lorentz-invariant, every inertial observer agrees on which of these three categories a given pair of events falls into, even though they may disagree on $\Delta t$ and $\Delta x$ individually. This is the resolution of the apparent puzzle in the worked example above: event 2 was found to occur *before* event 1 in $S'$ despite occurring after it in $S$, but a direct calculation shows the interval between them, $-270{,}000\ \text{m}^2$, is negative — the events are spacelike separated. Indeed, light would need $|\Delta x|/c = 2.0\ \mu\text{s}$ to cross the $600\ \text{m}$ separation, longer than the $\Delta t = 1.0\ \mu\text{s}$ between the events. Because no signal could have traveled from event 1 to event 2 in the first place, no observer's disagreement about their time-ordering creates any physical contradiction: neither event could possibly have caused the other, in any frame.

The full set of events timelike-separated from a given event $x$ and in its future is called $x$'s **future light cone**; the analogous set in the past is its **past light cone**. Events in $x$'s future light cone are exactly the events $x$ could causally influence; events in its past light cone are exactly the events that could have influenced $x$. All observers agree on the light cone structure of any event, because it is built entirely from the invariant interval.

This structure is what protects causality in relativity. **If two events are timelike separated, every inertial observer agrees on their order** (the earlier one always is measured to occur first, in every frame) — only the *time interval* between them, not their order, is frame-dependent. Order can only reverse between frames, as in the worked example, for spacelike-separated events — and by construction, no causal signal can link spacelike-separated events anyway, since that would require traveling faster than $c$. If it were somehow possible to send a signal faster than $c$ — a hypothetical "subspace radio" — that signal would connect two spacelike-separated events, and by the argument above there would exist a frame in which the signal is received *before* it is sent, an unambiguous violation of cause and effect. This is the deep reason the speed limit $c$ is not merely an engineering inconvenience but is woven into the logical structure of the theory: **no particle, signal, or influence of any kind can propagate faster than $c$ without permitting effects to precede their causes** in some valid inertial frame.

### Velocity Addition

If a particle moves with velocity $u_x'$ along the $x'$-axis of frame $S'$, and $S'$ moves at velocity $v$ relative to $S$, what velocity $u_x$ does the particle have in $S$? Differentiating the Lorentz transformation (or applying it to two nearby events along the particle's path) gives the **relativistic velocity-addition formula**:

$$
u_x = \frac{u_x' + v}{1 + \dfrac{u_x' v}{c^2}}.
$$

For $u_x', v \ll c$, the denominator is nearly $1$ and this reduces to the familiar Galilean rule $u_x \approx u_x' + v$. But for $u_x' = c$ (light propagating in the $+x'$ direction), the formula gives

$$
u_x = \frac{c + v}{1 + v/c} = c,
$$

for *any* $v < c$ — exactly consistent with the second postulate: adding any sub-light velocity to $c$ still gives $c$. More generally, if $|u_x'|<c$ and $|v|<c$, then $|u_x|<c$ always: no combination of sub-light velocities, added relativistically, ever reaches or exceeds $c$.

```{animation} ch02-velocity-addition
:label: fig:ch02:velocity-addition
:aspect: 4:3
:alt: A projectile launched at 0.6c from a ship moving at 0.6c moves at 0.882c in the lab. Galilean addition puts it ahead of light.

The ship passes the origin and launches a projectile forward alongside a flash of light. Compare the two predictions for the projectile’s position at the same lab time. Choose light as the projectile to test the limiting case.
```

#### Worked Example: Explaining the Fizeau Coefficient

[Chapter 1](#ch-need-for-relativity) described Fizeau's 1851 measurement of light's speed in flowing water, which showed a puzzling *partial* drag coefficient $f = 1-1/n^2$ rather than full or zero entrainment. This is now straightforward to explain, with no separate assumption about the ether at all. Let $S$ be the lab frame and $S'$ the frame of the flowing water, moving at speed $v \ll c$ relative to the lab. In the water's own rest frame, light travels at the ordinary speed for that medium, $u_x' = c/n$. By the velocity-addition formula, the speed measured in the lab is

$$
u_x = \frac{c/n + v}{1 + \dfrac{(c/n)v}{c^2}} = \frac{c/n + v}{1 + v/(nc)}.
$$

Since $v \ll c$, expand the denominator using $(1+x)^{-1} \approx 1 - x$ for small $x = v/(nc)$:

$$
u_x \approx \left(\frac{c}{n} + v\right)\left(1 - \frac{v}{nc}\right) \approx \frac{c}{n} + v - \frac{v}{n^2} + O(v^2/c) = \frac{c}{n} + v\left(1 - \frac{1}{n^2}\right),
$$

dropping the term of order $v^2/c$, which is negligible for the modest flow speeds ($\sim$few m/s) used in the experiment. This is exactly Fizeau's measured result, with the drag coefficient $f = 1-1/n^2$ emerging directly from relativistic velocity addition applied to ordinary light propagation in a moving medium — no partial ether entrainment need be assumed at all.

To see which product matters, multiply the correction $-v/(nc)$ by each term in the numerator. Multiplication by $c/n$ gives $-v/n^2$, of the same order as the flow speed itself. Multiplication by $v$ gives $-v^2/(nc)$, smaller than $v$ by the tiny factor $v/(nc)$. Keeping only the numerator's correction would predict full drag.

```{figure} ../images/ch02-worked-drag.svg
:label: fig:ch02:worked-drag
:alt: The drag coefficient increases from zero at index one to 0.75 at index two.

For water with $n=1.33$, each meter per second of flow adds about $0.435\ \text{m/s}$ to the downstream speed to first order.
```

:::{seealso}
[](#ch-need-for-relativity) works through Fizeau's original 1851 measurement and the ad hoc Fresnel drag coefficient it required under the ether hypothesis, along with the Michelson–Morley and Kennedy–Thorndike null results that motivated Einstein's postulates in the first place.
:::

## Doppler Effect, Spacetime Diagrams, and Magnetism

### The Relativistic Doppler Effect

The classical Doppler effect — the pitch of an ambulance siren rising as it approaches and falling as it recedes — arises from the finite travel time of successive wave crests to a stationary observer. Light shows an analogous effect, but with a relativistic correction on top of it, because the *source's clock itself* runs slow according to the observer, an effect with no classical counterpart at all.

It is worth being precise about what the classical effect does and does not depend on, because the difference is the whole point. {numref}`Figure %s <fig:ch02:classical-doppler-sim>` is the acoustic case, with the source and the observer independently movable. Move the source toward a stationary listener at speed $u$ and the received frequency is $f_0/(1 - u/v_s)$; leave the source alone and move the *listener* toward it at the same $u$ and the answer is $f_0(1 + u/v_s)$ instead. The two disagree at second order in $u/v_s$, and they must: the air is a medium, the medium picks out a frame, and "which one is really moving" is a question sound can answer. Light has no such medium, so the formula derived below can depend on the relative velocity and on nothing else — and that constraint alone is nearly enough to fix it.

```{openlyceum} DopplerEffect
:label: fig:ch02:classical-doppler-sim

The *classical* Doppler effect, for sound in air. Drag the source and the observer independently and compare the shift produced by moving one against the shift produced by moving the other; the asymmetry between the two cases is the signature of a medium, and it is what disappears in the relativistic formula.
```

Consider a source emitting light of proper frequency $f_0$ (the frequency measured by an observer at rest relative to the source), receding directly away from an observer at speed $v$. Two effects combine:

1. **Time dilation** of the source's own clock, as measured by the observer: successive wave crests are emitted at intervals of $\gamma \Delta t_0$ in the observer's frame, rather than $\Delta t_0 = 1/f_0$, purely because the moving source's clock runs slow.
2. **Light travel time**, which increases from one crest to the next because the source is receding, stretching the effective interval further by an additional factor.

Carrying out this calculation ([Problem 14](#ex:special-relativity:14) outlines the steps) gives the **relativistic Doppler formula** for a source receding directly away from the observer:

$$
f_{\text{obs}} = f_0\sqrt{\frac{1 - v/c}{1 + v/c}}, \qquad \text{(receding)}
$$

with the source's speed $v$ measured relative to the observer; a source approaching directly gives the same formula with $v \to -v$, i.e.,

$$
f_{\text{obs}} = f_0\sqrt{\frac{1 + v/c}{1 - v/c}}, \qquad \text{(approaching)}.
$$

At a fixed speed, reversing the direction of motion turns the frequency ratio into its reciprocal. The marked points in {numref}`Figure %s <fig:ch02:doppler-ratios>` show what this means at $0.60c$.

```{figure} ../images/ch02-doppler-ratios.svg
:label: fig:ch02:doppler-ratios
:alt: Both frequency ratios start at one. At 0.6 times the speed of light, the approaching source has ratio 2 and the receding source has ratio 0.5.

Longitudinal Doppler shifts for light. At $v=0.60c$ the observer receives twice the emitted frequency during approach and half the emitted frequency during recession.
```

For $v \ll c$, expanding to first order in $v/c$ recovers $f_{\text{obs}} \approx f_0(1 \mp v/c)$, the same leading-order shift familiar from the classical (sound) Doppler effect. The distinctively relativistic feature appears at *second* order and in a special geometric case: even a source moving **perpendicular** to the line of sight at the instant of emission — for which there is no classical Doppler shift at all, since the source is neither approaching nor receding — shows a purely relativistic **transverse Doppler shift**,

$$
f_{\text{obs}} = \frac{f_0}{\gamma},
$$

a direct consequence of time dilation alone, with no light-travel-time contribution. This effect was confirmed with high precision by Ives and Stilwell (1938), who measured the frequency of light emitted by fast-moving hydrogen atoms viewed from the side, finding exactly the $1/\gamma$ shift predicted by time dilation and none of the shift a purely classical (source-frame) Doppler picture would have predicted.

The relativistic Doppler effect is not a laboratory curiosity. The cosmological redshift of light from distant galaxies is also a redshift, conventionally written $1+z \equiv f_0/f_{\text{obs}}$, but it must be calculated using the expansion of spacetime rather than by applying this special-relativistic formula to arbitrarily distant galaxies. The same special-relativistic physics, applied to radio signals rather than light, is a correction that must be built into GPS satellite transmissions alongside the time-dilation correction already discussed.

#### Worked Example: Redshift from a Receding Galaxy

A distant galaxy's hydrogen emission line, with rest-frame (proper) wavelength $\lambda_0 = 656.3\ \text{nm}$, is observed at $\lambda_{\text{obs}} = 682.0\ \text{nm}$. Find the galaxy's recession speed.

The observed wavelength is longer, so the observed frequency is lower. As a check on the size of the answer, the fractional increase in wavelength is $\frac{682.0\ \text{nm}-656.3\ \text{nm}}{656.3\ \text{nm}}=0.0392$. For slow recession the Doppler formula gives approximately this value for $v/c$. We can now see how much the exact Doppler result differs.

Since $f = c/\lambda$, the frequency ratio is $f_{\text{obs}}/f_0 = \lambda_0/\lambda_{\text{obs}} = (656.3\ \text{nm})/(682.0\ \text{nm}) = 0.9623$. Setting this equal to $\sqrt{(1-v/c)/(1+v/c)}$ and squaring gives $0.9260 = (1-v/c)/(1+v/c)$. Solving for $v/c$:

$$
0.9260(1+v/c) = 1 - v/c \implies v/c(1 + 0.9260) = 1 - 0.9260 \implies v/c = \frac{0.0740}{1.9260} = 0.0384,
$$

so $v \approx 0.038c \approx 1.15\times 10^7\ \text{m/s}$, receding.

The horizontal separation in {numref}`Figure %s <fig:ch02:worked-redshift>` measures the change in wavelength. Dividing it by the rest wavelength gives the fractional shift used in our estimate.

```{figure} ../images/ch02-worked-redshift.svg
:label: fig:ch02:worked-redshift
:alt: The same line moves from 656.3 nm at rest to 682.0 nm in the observed spectrum, an increase of 25.7 nm.

The line moves toward longer wavelengths. Its frequency therefore decreases.
```

### Spacetime Diagrams

A useful way to visualize these effects is a **spacetime diagram**: a plot with $x$ on the horizontal axis and $ct$ (rather than $t$, so both axes share units of length) on the vertical axis, drawn in a chosen frame $S$. A particle at rest at some fixed $x$ traces a vertical line (its **worldline**); a light ray traces a line at $45°$, since $x = ct$. An observer moving at speed $v$ in frame $S$ has a worldline tilted from vertical by an angle $\theta$ with $\tan\theta = v/c$.

:::{admonition} Historical context
The spacetime diagram itself is due to Hermann Minkowski, one of Einstein's former mathematics professors, who recast special relativity in this geometric language in a famous 1908 address: "Henceforth space by itself, and time by itself, are doomed to fade away into mere shadows, and only a kind of union of the two will preserve an independent reality." Minkowski's reformulation changed none of the 1905 theory's predictions, but it revealed the Lorentz transformation as nothing more exotic than a rotation of axes in a four-dimensional spacetime — a perspective that became indispensable for general relativity a decade later.
:::

In frame $S'$, that same moving observer's own $x'$ and $ct'$ axes are *not* perpendicular in the diagram as drawn in $S$: the $ct'$ axis coincides with the observer's own worldline, while the $x'$ axis — the locus of events simultaneous with the origin in $S'$ — tilts up from the $x$-axis by the same angle $\theta$ that the $ct'$ axis tilts from the $ct$-axis. This tilted-axis picture is a direct graphical statement of the relativity of simultaneity: the set of events an $S'$-observer calls "now" is not the same as the set an $S$-observer calls "now." Reading distances off a spacetime diagram requires care (the Lorentz-transformed axes are not orthogonal in the Euclidean sense), but the picture makes clear that simultaneity, not merely elapsed time, is the coordinate that differs between frames.

The light cone of the previous section appears naturally on such a diagram: the two $45°$ lines through any event $x$ divide the diagram into the future (above both lines), the past (below both lines), and two "elsewhere" regions (spacelike-separated from $x$), to either side. As a frame's axes tilt with increasing relative speed $v$, they close in like a pair of scissors toward — but, for any $v<c$, never quite reaching — the $45°$ light-cone lines themselves. This is the geometrical statement that no continuous process of acceleration can bring a massive object's worldline from a slope less steep than $45°$ to one that equals or exceeds it: velocities do not simply add in relativity, and the speed $c$ is a genuine asymptote, never attained.

The causal regions and their light-speed boundaries are shown in {numref}`Figure %s <fig:ch02:light-cone>`.

```{figure} ../images/ch02-light-cone.svg
:label: fig:ch02:light-cone
:alt: Spacetime diagram with ct vertical, x horizontal, and light rays forming a cone that separates future, past, and elsewhere regions.

The light cone divides events into the causal future, causal past, and spacelike-separated “elsewhere.” Its $45°$ boundaries are the worldlines of light in units where the horizontal coordinate is $x$ and the vertical coordinate is $ct$. Original schematic by the author.
```

The simulation in {numref}`Figure %s <fig:ch02:sr-sim>` draws these diagrams live. Sliding the
relative speed tilts the $x'$ and $ct'$ axes toward the light cone exactly as
described above, and dragging an event shows how its coordinates — and, on the
other screens, the reading of a moving light clock and the aging of the
traveling twin — change between frames.

```{openlyceum} SpecialRelativity
:label: fig:ch02:sr-sim

Special relativity in five screens: a moving light clock, an interactive
Minkowski diagram, the ladder-and-barn paradox, the twin paradox, and the
relativistic Doppler effect. Set the relative speed and watch the tilted axes
close on the $45°$ light-cone lines without ever reaching them.
```

### Application: Magnetism as a Relativistic Effect

It may seem that special relativity, having explained a handful of subtle high-precision optical experiments, is otherwise disconnected from everyday electromagnetism. In fact one of the most familiar phenomena in electromagnetism — magnetism itself — can be understood as a direct consequence of length contraction applied to electric charge.

Consider an idealized long wire with equal positive and negative linear charge densities moving in opposite directions along the wire, so that the wire's *net* charge density is zero in the lab frame. In that frame the wire carries a current. A test charge moving parallel to the wire can therefore experience a magnetic force, even though the wire produces no net electric field outside it. In the frame in which the two charge species move at equal and opposite speeds, their density changes by the same length-contraction factor, so their charge densities still cancel. If the test charge is moving in this frame, the magnetic field accounts for its force.

Now view the same situation from a frame in which the test charge is at rest (equivalently, an observer moving alongside it). By relativistic velocity addition, the two species of charge carriers in the wire no longer move at equal speeds relative to this observer—one is sped up and the other slowed down. Because length contraction depends on speed, their charge densities are no longer equal: the wire acquires a net linear charge density in this frame and therefore an electric field. That electric field produces the same physical deflection of the test charge that the magnetic field produced in the original frame; electric and magnetic fields have mixed under the change of frame.

Both descriptions—magnetic force in one frame and electric force from a net charge density in another—refer to the same underlying physical event, and both observers must agree on the test charge's worldline. Requiring this agreement forces the electric and magnetic fields to mix under a change of frame, consistently with the Lorentz transformation. In this setup, magnetism is the part of the electromagnetic interaction that appears when charges and the observer are in relative motion; electric and magnetic fields are not separate forces but frame-dependent components of one electromagnetic field. This unification is one of the clearest illustrations that relativity is not a remote, exotic correction confined to particle accelerators and GPS satellites, but a structural feature of the electromagnetic force that operates, imperceptibly, in every electric motor and every compass needle.

The simulation in {numref}`Figure %s <fig:ch02:magnetism-sim>` lets you change frames continuously, with a slider that carries the observer from the lab frame to the frame in which the test charge is at rest. Before moving it, predict what acts on the charge at the far end: there it has no velocity, so whatever the magnetic field may be, the magnetic force is zero. As the slider moves, the two rows of charge contract by different amounts, the wire acquires a net charge, and the electric force grows as the magnetic force fades. The magnetic *field* does not vanish; only the force does. Compare the total force at the two ends as well. It is larger in the charge's frame, by $\gamma_u = 1/\sqrt{1-u^2/c^2}$ for a charge moving at speed $u$ in the lab, because the two frames measure time differently. What the observers agree on is the motion: release the charge, and every frame records the same distance from the wire at each reading of the charge's own clock.

```{openlyceum} RelativisticMagnetism
:screens: 1,2
:screen: 1
:label: fig:ch02:magnetism-sim
:placeholder: /images/simulations/relativistic-magnetism-1-2.png
:alt: Two rows of opposite charge seen from the test charge's rest frame. The negative row is more closely spaced than the positive row, and the force on the test charge is entirely electric.

One wire and one test charge, seen from any frame between the lab and the charge's own rest frame. The first screen uses the two oppositely moving rows of charge described above. The second repeats the argument for a copper wire, where the electrons drift at about $0.1\ \text{mm/s}$: for a test charge moving at that same speed, the imbalance is only about one part in $10^{25}$. For faster charges the force becomes appreciable because even a tiny fraction multiplies an enormous amount of mobile charge, more than $10^4\ \text{C}$ in each meter of wire.
```

```{video} https://www.youtube.com/watch?v=1TKSfAkWWN0
:video-title: How Special Relativity Makes Magnets Work
:label: fig:ch02:relativity-magnetism-video
:alt: An animated derivation shows length contraction of moving charge densities producing a net field responsible for magnetism.

A frame-by-frame animated version of the length-contraction argument above, with the current-carrying wire drawn explicitly in both frames.
```

(review-02-summary)=
## Summary

- Because both postulates must hold simultaneously, two events simultaneous in one inertial frame are, in general, not simultaneous in another: **simultaneity is relative**. Simultaneity within a single frame can be defined operationally by radar synchronization: bounce a light signal off a distant clock and assign it the round-trip midpoint time.
- A clock moving at speed $v$ relative to an observer runs slow by the Lorentz factor $\gamma = 1/\sqrt{1-v^2/c^2}$: $\Delta t = \gamma\, \Delta t_0$, where $\Delta t_0$ is the **proper time**, measured in the clock's own rest frame. This is **time dilation**, confirmed directly by observations such as cosmic-ray muon decay (Rossi–Hall, 1941).
- The **twin paradox** is resolved by recognizing that the traveling twin's worldline is not inertial throughout the trip (it includes acceleration at turnaround), breaking the naive symmetry between the twins; the twin who departs from and returns to a single inertial frame ages more.
- An object of proper length $L_0$ (measured in its own rest frame) has length $L = L_0/\gamma$ as measured by an observer relative to whom it moves along its length. This is **length contraction**; only lengths along the direction of motion are affected.
- **Bell's spaceship paradox** shows that length contraction has real physical consequences: two spaceships accelerating identically, as measured in a common frame $S$, maintain constant separation in $S$, but a string connecting them experiences increasing strain and eventually breaks, because the string's own proper length would have to grow to keep pace with the ships' increasing length-contraction relative to $S$.
- The **Lorentz transformation**, $x' = \gamma(x-vt)$, $t' = \gamma(t - vx/c^2)$, replaces the Galilean transformation and reduces to it for $v \ll c$. The spacetime interval $(\Delta s)^2 = c^2\Delta t^2 - \Delta x^2 - \Delta y^2 - \Delta z^2$ is the same in every inertial frame.
- Pairs of events are classified as **timelike** ($(\Delta s)^2>0$), **spacelike** ($(\Delta s)^2<0$), or **lightlike** ($(\Delta s)^2=0$) separated; all observers agree on this classification and on the time-order of timelike-separated events, which is what prevents faster-than-light signaling from creating causal paradoxes.
- Velocities combine via $u_x = (u_x' + v)/(1 + u_x'v/c^2)$, which reduces to Galilean addition at low speed, never produces a result at or above $c$ when combining sub-light speeds, and reproduces the Fizeau drag coefficient $f = 1-1/n^2$ as its low-speed limit for light in a moving medium.
- The **relativistic Doppler effect**, $f_{\text{obs}} = f_0\sqrt{(1\mp v/c)/(1\pm v/c)}$ for direct recession/approach, combines the classical light-travel-time shift with time dilation of the source's clock; even purely transverse motion produces a shift, $f_{\text{obs}} = f_0/\gamma$, confirmed by the Ives–Stilwell experiment.
- Spacetime diagrams represent these effects graphically: a moving observer's axes of space and time are both tilted, by an equal angle, relative to a "stationary" observer's axes, and the light cone through any event marks the boundary of what that event can causally affect or be affected by.
- **Magnetism can be understood as a relativistic effect**: length contraction, applied unequally to the two oppositely-moving charge species in a current-carrying wire as seen from different frames, converts what looks like a purely magnetic force in one frame into a purely electric force (from a net charge density) in another.

(review-02-check)=
## Check Your Understanding

Five short, auto-graded questions cycle within one compact activity. The set mixes multiple choice, true/false, drag-the-words, fill-in-the-blank, and mark-the-words formats, and opens by reading a spacetime diagram.

:::{h5p} ch02-chapter-review
:label: check:ch02-chapter-review
:title: Chapter 2 interactive review

1. **Multiple choice, from a figure.** A second event lies in the region labeled “elsewhere,” outside the origin’s light cone. How is it separated from the origin? Figure description: Spacetime diagram showing the future and past light cones, timelike regions inside them, and spacelike regions outside them. Choices: (A) Spacelike: different inertial frames may reverse the event order, but no sub-light signal can connect the events. (B) Timelike: every inertial frame must agree that it occurs after the origin. (C) Lightlike: only a light signal can connect it to the origin. (D) Simultaneous in every inertial frame.
2. **True or false.** The proper time between two events is measured by one clock that is present at both events.
3. **Drag the words.** Complete the three central transformation rules. A moving clock accumulates ___ proper time, a moving object contracts ___, and all inertial observers calculate the same ___. The separate time and space differences are ___. (Terms: less; along the direction of motion; spacetime interval; frame dependent; more; in every direction.)
4. **Fill in the blanks.** Evaluate the Lorentz factor and length contraction at 0.8c. At v = 0.8c, $\gamma$ = ___, so a moving object’s length is ___ of its proper length.
5. **Mark the words.** Mark the two features that every inertial observer agrees on. “Observers agree on the spacetime interval and on an event pair’s classification as timelike, spacelike, or lightlike; they need not agree on the separate distance, elapsed time, or simultaneity.”
:::

(review-02-questions)=
## Conceptual Questions

1. Two clocks are synchronized in one frame. Why need observers moving relative to that frame not agree that they are synchronized?

2. Time dilation is reciprocal: each inertial observer says the other's clock runs slow. Explain why this is not a contradiction.

3. Why is length contraction stated only for the dimension parallel to relative motion?

4. A spaceship moves at $0.9c$. Why can neither ordinary addition nor any sequence of boosts make its measured speed exceed $c$?

5. What feature of a spacetime diagram distinguishes a possible causal influence from a spacelike separation?

6. Explain why the twin scenario is not symmetric once one twin turns around.

(review-02-problems)=
## Problems

:::{exercise}
:label: ex:special-relativity:1

*(Straightforward)*

A spaceship passes Earth at $v = 0.80c$. A clock on the ship ticks off exactly $1.00\ \text{s}$ of proper time between two events at the same location on the ship. (a) What time interval between these two events is measured by an observer on Earth? (b) What is $\gamma$ for this speed?
:::

:::{solution} ex:special-relativity:1
:label: sol:special-relativity:1
:class: dropdown

The Lorentz factor is

$$
\gamma=\frac{1}{\sqrt{1-v^2/c^2}}
=\frac{1}{\sqrt{1-(0.80)^2}}
=\frac{1}{\sqrt{0.36}}
=1.67.
$$

Because the $1.00\ \text{s}$ interval is proper time, Earth measures

$$
\Delta t=\gamma\Delta t_0=(1.67)(1.00\ \text{s})=1.67\ \text{s}.
$$

Therefore, $\gamma=1.67$, and the Earth observer measures a time interval of $1.67\ \text{s}$.
:::

:::{exercise}
:label: ex:special-relativity:2

*(Straightforward)*

A meter stick at rest in frame $S'$ is oriented entirely along the direction of relative motion. If $S'$ moves at $v = 0.60c$ relative to $S$, what length is the stick measured to have in $S$?
:::

:::{solution} ex:special-relativity:2
:label: sol:special-relativity:2
:class: dropdown

The meter stick's proper length is $L_0=1.00\ \text{m}$.  Its Lorentz factor is

$$
\gamma=\frac{1}{\sqrt{1-(0.60)^2}}
=\frac{1}{0.800}=1.25.
$$

Since it is parallel to the motion,

$$
L=\frac{L_0}{\gamma}
=\frac{1.00\ \text{m}}{1.25}
=0.800\ \text{m}.
$$

Therefore, frame $S$ measures the moving meter stick to be $0.800\ \text{m}$ long.
:::

:::{exercise}
:label: ex:special-relativity:3

*(Straightforward)*

Two events occur at the same time $t=0$ in frame $S$, at positions $x_1 = 0$ and $x_2 = 300\ \text{m}$. Frame $S'$ moves at $v = 0.50c$ relative to $S$ along the $x$-axis, with origins coinciding at $t=t'=0$. Use the Lorentz transformation to find $t_1'$ and $t_2'$, and confirm that the two events are not simultaneous in $S'$.
:::

:::{solution} ex:special-relativity:3
:label: sol:special-relativity:3
:class: dropdown

For $v=0.50c$,

$$
\gamma=\frac{1}{\sqrt{1-(0.50)^2}}=1.1547.
$$

The time transformation is $t'=\gamma(t-vx/c^2)$.  For event 1,

$$
t_1'=1.1547\left[0\ \text{s}-\frac{(0.50c)(0\ \text{m})}{c^2}\right]=0\ \text{s}.
$$

For event 2,

$$
\begin{aligned}
t_2'&=1.1547\left[0\ \text{s}-\frac{(0.50)(3.00\times10^8\ \text{m/s})(300\ \text{m})}
 {(3.00\times10^8\ \text{m/s})^2}\right]\\
&=-5.77\times10^{-7}\ \text{s}.
\end{aligned}
$$

Therefore, $t_1'=0\ \text{s}$ and $t_2'=-5.77\times10^{-7}\ \text{s}$, so the event at $x=300\ \text{m}$ occurs earlier in $S'$ and the events are not simultaneous there.
:::

:::{exercise}
:label: ex:special-relativity:4

*(Straightforward)*

A cosmic-ray muon is created at an altitude of $15\ \text{km}$, moving straight down at $v = 0.998c$. Its proper mean lifetime is $2.2\ \mu\text{s}$. (a) Using time dilation, find the mean lifetime as measured in Earth's frame, and the mean distance the muon travels before decaying in that frame. (b) Working instead in the muon's rest frame, use length contraction to find the depth of the $15\ \text{km}$ atmospheric layer as the muon measures it, and show your two calculations of whether the muon is likely to reach the ground agree.
:::

:::{solution} ex:special-relativity:4
:label: sol:special-relativity:4
:class: dropdown

First calculate the Lorentz factor:

$$
\gamma=\frac{1}{\sqrt{1-(0.998)^2}}=15.8.
$$

In Earth's frame, the mean lifetime is

$$
\tau=\gamma\tau_0=(15.8)(2.2\ \mu\text{s})=34.8\ \mu\text{s}.
$$

The corresponding mean travel distance is

$$
\begin{aligned}
d&=v\tau=(0.998)(3.00\times10^8\ \text{m/s})(34.8\times10^{-6}\ \text{s})\\
&=1.04\times10^4\ \text{m}=10.4\ \text{km}.
\end{aligned}
$$

In the muon's rest frame, the atmosphere is length-contracted:

$$
L'=\frac{L_0}{\gamma}=\frac{15.0\ \text{km}}{15.8}=0.948\ \text{km}.
$$

The ground approaches at $0.998c$, so the muon-frame time to the ground is

$$
t'=\frac{0.948\times10^3\ \text{m}}{(0.998)(3.00\times10^8\ \text{m/s})}
=3.17\ \mu\text{s}.
$$

Therefore, the Earth-frame mean range is $10.4\ \text{km}$, less than $15\ \text{km}$, and equivalently the ground takes $3.17\ \mu\text{s}$ to arrive in the muon frame, longer than the $2.2\ \mu\text{s}$ mean proper lifetime. Quantitatively, both frames predict the same survival fraction,

$$
P(\text{reach ground})=e^{-15.0\ \text{km}/10.4\ \text{km}}
  =e^{-3.17\ \mu\text{s}/2.2\ \mu\text{s}}
  \approx 0.24.
$$

Reaching the ground is therefore not typical, but is quite possible for this surviving fraction of muons.

```{figure} ../images/ch02-sol-muon-frames.svg
:label: fig:ch02:sol-muon-frames
:alt: Side-by-side diagrams of a muon crossing the atmosphere in the Earth frame and the muon frame.

Time dilation in the Earth frame and length contraction in the muon frame describe the same physical crossing, with matching survival conclusion.
```
:::

:::{exercise}
:label: ex:special-relativity:5

*(Straightforward)*

Two spaceships approach each other, each moving at speed $0.75c$ relative to Earth, in opposite directions. (a) What speed does an observer on one ship measure for the other ship, using relativistic velocity addition? (b) Explain why simply adding $0.75c + 0.75c$ would give an unphysical answer, and identify which postulate this would violate.
:::

:::{solution} ex:special-relativity:5
:label: sol:special-relativity:5
:class: dropdown

Take one ship to have $v=+0.75c$ and the other $u=-0.75c$ in the Earth frame.  The speed magnitude measured from the first ship is

$$
|u'|=\left|\frac{u-v}{1-uv/c^2}\right|
=\left|\frac{-0.75c-0.75c}{1-(-0.75)(0.75)}\right|
=\frac{1.50c}{1.5625}
=0.960c.
$$

Therefore, either ship measures the other to approach at $0.960c$; ordinary addition would give $1.50c$, an unphysical speed that would violate Einstein's second postulate that every inertial observer measures light at $c$ and no sublight velocity combination exceeds it.
:::

:::{exercise}
:label: ex:special-relativity:6

*(Moderate)*

Sketch a spacetime diagram (axes $x$ and $ct$) in the rest frame $S$ of a laboratory. Draw the worldline of a particle at rest at $x = 2\ \text{m}$, the worldline of a particle moving at $v = 0.5c$ starting from the origin, and the worldline of a light pulse emitted from the origin at $t=0$. Identify the angle each worldline makes with the vertical axis.
:::

:::{solution} ex:special-relativity:6
:label: sol:special-relativity:6
:class: dropdown

On axes with $ct$ vertical and $x$ horizontal, the object at rest has $x=2\ \text{m}$ for every $t$, so its worldline is vertical and makes an angle $0^\circ$ with the vertical axis.  The moving particle obeys

$$
x=vt=(0.5c)t=0.5(ct),
$$

so its angle $\theta$ from vertical obeys $\tan\theta=\Delta x/\Delta(ct)=0.5$, giving $\theta=26.6^\circ$.  The light pulse obeys $x=ct$, so $\tan\theta=1$ and $\theta=45.0^\circ$.  Therefore, the requested sketch contains a vertical line at $x=2\ \text{m}$, a $26.6^\circ$-from-vertical line from the origin for the massive particle, and a $45.0^\circ$-from-vertical light ray from the origin.

```{figure} ../images/ch02-sol-worldline-angles.svg
:label: fig:ch02:sol-worldline-angles
:alt: Spacetime diagram with a stationary worldline, a particle moving at half the speed of light, and a light ray.

On equal $x$ and $ct$ scales, a worldline's angle from the vertical directly encodes $v/c$.
```
:::

:::{exercise}
:label: ex:special-relativity:7

*(Moderate)*

Twin Bob leaves Earth at $v = 0.80c$, travels to a star $8.0$ light-years away (in Earth's frame), immediately turns around, and returns at the same speed. (a) How much time elapses on Earth, according to Alice? (b) How much proper time elapses for Bob over the whole round trip? (c) Explain, referring specifically to Bob's turnaround, why it is Bob and not Alice who ages less, even though each twin sees the other's clock running slow during the constant-velocity legs of the trip.
:::

:::{solution} ex:special-relativity:7
:label: sol:special-relativity:7
:class: dropdown

In Alice's frame, each leg lasts

$$
t_\mathrm{leg}=\frac{8.0\ \text{light-years}}{0.80c}=\frac{8.0\ \text{light-years}}{0.80\ \text{light-years/year}}=10.0\ \text{years},
$$

so Alice's elapsed time is $20.0\ \text{years}$.  At $0.80c$, $\gamma=1.67$, and Bob's proper time is

$$
\tau_B=\frac{20.0\ \text{years}}{1.67}=12.0\ \text{years}.
$$

Therefore, Alice ages $20.0\ \text{years}$ while Bob ages $12.0\ \text{years}; Bob, unlike Alice, changes inertial frames at turnaround, so the apparent symmetry between their constant-velocity observations does not apply to the full trip.

```{figure} ../images/ch02-sol-twin-worldlines.svg
:label: fig:ch02:sol-twin-worldlines
:alt: Earth-frame spacetime diagram of Alice remaining on Earth and Bob traveling to a star and returning.

Bob's kinked worldline identifies the turnaround—the event that makes the two twins' complete histories physically different.
```
:::

:::{exercise}
:label: ex:special-relativity:8

*(Moderate)*

Two events are separated by $\Delta x = 5.0\times10^{8}\ \text{m}$ and $\Delta t = 1.0\ \text{s}$ in frame $S$. (a) Determine whether the interval between them is timelike, spacelike, or lightlike. (b) If it is spacelike, explain why no observer's disagreement about which event happened first can create a causality paradox. (c) Find the speed $v$ (as a fraction of $c$) of a frame $S'$ in which the two events are simultaneous, if such a frame exists.
:::

:::{solution} ex:special-relativity:8
:label: sol:special-relativity:8
:class: dropdown

The interval is

$$
\begin{aligned}
(\Delta s)^2&=c^2\Delta t^2-\Delta x^2\\
&=(3.00\times10^8\ \text{m/s})^2(1.0\ \text{s})^2-(5.0\times10^8\ \text{m})^2\\
&=-1.6\times10^{17}\ \text{m}^2.
\end{aligned}
$$

It is negative, so the separation is spacelike.  Simultaneity in $S'$ requires

$$
0=\Delta t'=\gamma\left(\Delta t-\frac{v\Delta x}{c^2}\right),
\qquad
v=\frac{c^2\Delta t}{\Delta x}
=\frac{(3.00\times10^8\ \text{m/s})^2(1.0\ \text{s})}{5.0\times10^8\ \text{m}}
=0.600c.
$$

Therefore, the events are spacelike separated and a frame moving at $0.600c$ makes them simultaneous; their order can reverse without a causality paradox because no light-speed-or-slower signal can connect them.
:::

:::{exercise}
:label: ex:special-relativity:9

*(Moderate)*

Light travels through a block of glass with refractive index $n = 1.50$ moving at $v = 20\ \text{m/s}$ relative to the lab, in the same direction as the light. Using the relativistic velocity-addition formula (not the approximation), find the light's speed in the lab frame, and compare the result to the Fizeau-formula approximation $c/n + v(1-1/n^2)$.
:::

:::{solution} ex:special-relativity:9
:label: sol:special-relativity:9
:class: dropdown

In the glass rest frame the light speed is $u'=c/n=2.00\times10^8\ \text{m/s}$.  Exact velocity addition gives

$$
\begin{aligned}
u&=\frac{u'+v}{1+u'v/c^2}
=\frac{2.00\times10^8\ \text{m/s}+20\ \text{m/s}}
 {1+(2.00\times10^8\ \text{m/s})(20\ \text{m/s})/(3.00\times10^8\ \text{m/s})^2} \\
&=2.00000011111\times10^8\ \text{m/s}.
\end{aligned}
$$

The Fizeau approximation gives

$$
\frac{c}{n}+v\left(1-\frac{1}{n^2}\right)
=2.00\times10^8\ \text{m/s}+(20\ \text{m/s})\left(1-\frac{1}{2.25}\right)
=2.00000011111\times10^8\ \text{m/s}.
$$

Therefore, both methods give $u\approx2.00000011111\times10^8\ \text{m/s}$ (an increase of $11.1\ \text{m/s}$); their difference is below $10^{-6}\ \text{m/s}$ at this speed because the omitted terms are of order $(v/c)^2$.
:::

:::{exercise}
:label: ex:special-relativity:10

*(Moderate)*

A wire carries equal and opposite densities of positive and negative charge moving at $\pm 0.90c$ relative to the lab frame (an exaggerated, but illustrative, speed), with the wire electrically neutral in the lab frame. (a) Qualitatively explain, using length contraction, why an observer moving alongside one species of charge carrier would measure a net charge density on the wire. (b) Explain why this observer must nonetheless agree with the lab-frame observer about whether a nearby test charge, initially at rest in the observer's frame, accelerates toward or away from the wire.
:::

:::{solution} ex:special-relativity:10
:label: sol:special-relativity:10
:class: dropdown

In the lab the positive and negative linear charge densities cancel, so the wire is neutral.  An observer moving alongside one species sees that species at rest but sees the other species moving at a different relativistic relative speed.  Because moving charge separations along the wire are length-contracted by different factors, the two charge densities no longer have equal magnitudes in that frame, and the observer therefore measures a net charge density and an electric field.  Therefore, the test charge has an electric force in that observer's frame, while the lab observer describes the same physical acceleration using the transformed electric and magnetic fields; the two descriptions must agree because they are related by the Lorentz transformation.
:::

:::{exercise}
:label: ex:special-relativity:11

*(Moderate)*

A spacecraft recedes directly from Earth at $v = 0.60c$, transmitting a radio signal at proper frequency $f_0 = 100.0\ \text{MHz}$. (a) What frequency does a receiver on Earth measure? (b) If the same spacecraft instead approached Earth at the same speed, what frequency would be measured? (c) Explain why the approaching and receding frequencies are not simply related by $f_0(1\pm v/c)$, i.e., why they are not symmetric about $f_0$ the way the low-speed (classical) approximation would suggest.
:::

:::{solution} ex:special-relativity:11
:label: sol:special-relativity:11
:class: dropdown

For recession,

$$
f_\mathrm{rec}=f_0\sqrt{\frac{1-v/c}{1+v/c}}
=(100.0\ \text{MHz})\sqrt{\frac{1-0.60}{1+0.60}}
=50.0\ \text{MHz}.
$$

For approach, the signs interchange:

$$
f_\mathrm{app}=(100.0\ \text{MHz})\sqrt{\frac{1+0.60}{1-0.60}}
=200.0\ \text{MHz}.
$$

Therefore, Earth receives $50.0\ \text{MHz}$ from the receding spacecraft and $200.0\ \text{MHz}$ from the approaching one; the shifts are not the classical $f_0(1\pm v/c)$ because time dilation changes the emitted crest spacing in addition to the changing light-travel distance.
:::

:::{exercise}
:label: ex:special-relativity:12

*(Challenging)*

A star's light source moves in a circular orbit, at speed $v = 0.30c$, around a companion too dim to see, so that at one point in the orbit its velocity is purely transverse to the line of sight to Earth. (a) Find the fractional frequency shift, $(f_0 - f_{\text{obs}})/f_0$, expected at that instant from the transverse Doppler effect alone. (b) Explain why this shift is always a redshift (lower observed frequency), regardless of the direction of the transverse motion, unlike the ordinary (longitudinal) Doppler shift, which can be a redshift or blueshift depending on direction.
:::

:::{solution} ex:special-relativity:12
:label: sol:special-relativity:12
:class: dropdown

For transverse motion, $f_\mathrm{obs}=f_0/\gamma$.  Here

$$
\gamma=\frac{1}{\sqrt{1-(0.30)^2}}=1.0483,
\qquad
\frac{f_\mathrm{obs}}{f_0}=\frac{1}{1.0483}=0.9539.
$$

Thus

$$
\frac{f_0-f_\mathrm{obs}}{f_0}=1-0.9539=0.0461=4.61\%.
$$

Therefore, the transverse Doppler shift is a $4.61\%$ redshift, because time dilation always makes the moving source's clock run slow; reversing a purely transverse velocity does not change $v^2$ or $\gamma$, whereas reversing longitudinal motion changes whether successive crests are emitted closer to or farther from the observer.
:::

:::{exercise}
:label: ex:special-relativity:13

*(Challenging)*

In Bell's spaceship paradox, both ships execute identical acceleration profiles as measured in frame $S$, so that their $S$-frame separation stays fixed at $L_0$. Explain why an observer riding along with either ship would nonetheless measure the *other* ship to be receding, at least for part of the trip, and connect this to the reason the connecting string comes under increasing tension. (You do not need to compute the tension quantitatively — a clear qualitative argument, referencing length contraction of the string versus the fixed $S$-frame separation of the ships, is sufficient.)
:::

:::{solution} ex:special-relativity:13
:label: sol:special-relativity:13
:class: dropdown

Although the ships keep the same separation $L_0$ in frame $S$, the instantaneous rest frame of either accelerating ship changes continuously.  In each such momentary rest frame, the other ship is not generally at rest at the same separation: relativity of simultaneity assigns the two ships' simultaneous positions differently, and the other ship is seen to recede during part of the acceleration.  A string that would be unstressed in a common instantaneous rest frame requires a larger proper length as the ships gain speed, while its endpoints are constrained to remain only $L_0$ apart in $S$.  Therefore, the string is stretched beyond its natural proper length and develops increasing tension, eventually breaking if it is not strong enough.
:::

:::{exercise}
:label: ex:special-relativity:14

*(Challenging)*

Outline the derivation of the relativistic Doppler formula for direct recession, by combining (a) the time-dilation factor $\gamma$ for the interval between successive wave crests as emitted, and (b) the classical light-travel-time stretching factor $(1+v/c)$ that arises because the source recedes an additional distance $v\Delta t$ between emitting successive crests. Show that multiplying these two factors and using $\Delta t_{\text{obs}} = \gamma(1+v/c)\Delta t_0$ reproduces $f_{\text{obs}} = f_0\sqrt{(1-v/c)/(1+v/c)}$.
:::

:::{solution} ex:special-relativity:14
:label: sol:special-relativity:14
:class: dropdown

Let $\Delta t_0=1/f_0$ be the proper interval between emitted crests.  Time dilation makes the Earth-frame emission interval $\Delta t=\gamma\Delta t_0$.  During that interval a receding source moves an additional distance $v\Delta t$, adding a propagation delay $v\Delta t/c$, so

$$
\Delta t_\mathrm{obs}=\Delta t+\frac{v\Delta t}{c}
=\gamma\Delta t_0\left(1+\frac{v}{c}\right).
$$

Using $\gamma=1/\sqrt{(1-v/c)(1+v/c)}$ gives

$$
\frac{\Delta t_\mathrm{obs}}{\Delta t_0}
=\frac{1+v/c}{\sqrt{(1-v/c)(1+v/c)}}
=\sqrt{\frac{1+v/c}{1-v/c}}.
$$

Since frequency is the reciprocal of period,

$$
f_\mathrm{obs}=\frac{1}{\Delta t_\mathrm{obs}}
=f_0\sqrt{\frac{1-v/c}{1+v/c}}.
$$

Therefore, combining time dilation with the extra light-travel time produces the relativistic Doppler formula for direct recession.
:::

(worked-02)=
## Choosing the proper time

**Quick reference** — For uniform motion, $\Delta t=\gamma\Delta\tau$ with $\gamma=1/\sqrt{1-v^2/c^2}$. The same clock records both events in its rest frame.

```{admonition} Worked example
**Problem** — A clock moving at $0.60c$ ticks off 8.0 microseconds. How much time passes in the lab?

**Strategy** — Use the moving clock’s own reading as the proper time.

**Solution** — The factor is $1/\sqrt{1-0.36}=1.25$, giving 10 microseconds in the lab.

**Check** — The lab interval is longer and the ratio approaches one as the speed approaches zero.
```

```{warning} Common mistake
The word “lab” does not identify the proper frame. Ask where the two events occur at one position.
```

**Explore further** — See [relativistic mechanics](https://quadriviumpress.com/variationalPrinciples/ch-17-relativistic-mechanics/) in *Variational Principles in Classical Mechanics*.

(check-02)=
## Before you move on

Draw two events and identify a frame in which one clock can record both.

Next · [Relativistic Dynamics](ch-03-relativistic-dynamics.md)
