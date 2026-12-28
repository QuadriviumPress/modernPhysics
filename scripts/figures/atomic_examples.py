"""Worked examples in matter waves and atomic physics, chapters 7–11."""
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle, Wedge
from matplotlib.colors import to_rgb
import numpy as np

from figstyle import WIDTH, BLUE, RED, PURPLE, GRAY, GREEN, LIGHT, ORANGE, save, use_style
from relativity import arrow, drawing, graph, label


def electrons():
    fig, axes = plt.subplots(2, 1, sharex=True, figsize=(7, 3.6), layout="constrained")
    x = np.linspace(0, .6, 1001)
    for ax, V in zip(axes, [100, 400]):
        w = 1.226/np.sqrt(V)
        for a in [0, .2, .4, .6]:
            ax.axvline(a, color=PURPLE, ls=":", lw=1)
        ax.plot(x, np.cos(2*np.pi*x/w), color=BLUE)
        ax.set(yticks=[], xticks=[0, .2, .4, .6], title=f"{V} V    ·    λ = {w:.4f} nm")
    axes[1].set_xlabel("Position (nm)")
    save(fig, "ch07-electron-wave")


def dispersion():
    fig, axes = plt.subplots(1, 2, figsize=(7, 3.4), layout="constrained")
    k = np.linspace(0, 2, 201)
    for ax, p, name in zip(axes, [2, 1], ["Free particle", "Light in vacuum"]):
        ax.plot(k, k**p, color=GRAY)
        ax.plot([0, 1], [0, 1], color=BLUE, lw=3, label="From origin")
        x = np.array([.55, 1.7])
        ax.plot(x, 1+p*(x-1), "--", color=RED, label="Tangent")
        ax.plot(1, 1, "o", color=PURPLE)
        ax.set(xlim=(0, 2), ylim=(0, 4), xlabel="k", ylabel="ω", title=name)
    axes[1].legend()
    save(fig, "ch07-dispersion-slopes")


def well():
    fig, axes = plt.subplots(1, 2, figsize=(7, 3.2), layout="constrained")
    x = np.linspace(0, 1, 401)
    for ax, n in zip(axes, [1, 2]):
        y = 2*np.sin(n*np.pi*x)**2
        ax.fill_between(x, 0, y, where=x<=.5, color=LIGHT)
        ax.plot(x, y, color=BLUE)
        ax.axvline(.5, color=PURPLE, ls="--")
        ax.set(title=f"n = {n}   ·   shaded area = ½", xlabel="Position / L",
               ylabel="Density × L", xlim=(0, 1), ylim=(0, 2.1), xticks=[0, .5, 1])
    save(fig, "ch08-well-area")


def flux():
    fig, ax = graph("Step height / incident energy", "Ratio to incident wave", 1, 4.1)
    x = np.linspace(0, .99999, 1001)
    speed = np.sqrt(1-x)
    density = 4/(1+speed)**2
    for y, c, name in [(density, BLUE, "Density"), (speed, PURPLE, "Speed"), (speed*density, GREEN, "Flux")]:
        ax.plot(x, y, color=c, label=name, ls={BLUE: "-", PURPLE: "--", GREEN: ":"}[c])
    ax.legend()
    save(fig, "ch08-step-flux")


def nodes():
    fig, axes = plt.subplots(1, 3, figsize=(7.6, 3.1), layout="constrained")
    t = np.degrees(np.arccos(1/np.sqrt(3)))
    for ax, name, f, angles in zip(axes, ["s", r"$p_z$", r"$d_{z^2}$"],
            [lambda c: 1, lambda c: c, lambda c: (3*c*c-1)/2], [[], [90], [t, 180-t]]):
        # Opaque, overlapping sectors prevent hairline seams in SVG viewers.
        for i in range(1 if name == "s" else 180):
            a = f(np.sin(np.radians(2*i+1)))
            rgb = np.array(to_rgb(BLUE if a>=0 else ORANGE))
            color = 1-abs(a)*(1-rgb)
            end = 360 if name == "s" else 2*i+3
            ax.add_patch(Wedge((0, 0), 1, 2*i if name == "s" else 2*i-1, end, fc=color, lw=0))
        ax.add_patch(plt.Circle((0, 0), 1, fill=False, color=GRAY, lw=WIDTH["guide"]))
        for angle in angles:
            v = np.radians(angle)
            ax.plot([-np.sin(v), np.sin(v)], [-np.cos(v), np.cos(v)], "--", color=GRAY, lw=1.5)
        ax.text(0, 1.06, "z", ha="center")
        ax.set(aspect="equal", xlim=(-1.1, 1.1), ylim=(-1.1, 1.25), title=name)
        ax.axis("off")
    save(fig, "ch09-angular-nodes")


def counting():
    fig, ax = drawing(14, 6)
    label(ax, 3.5, 5.5, "Cartesian basis", weight="bold")
    label(ax, 10.5, 5.5, "Spherical basis", weight="bold")
    for z in range(4):
        y = 4.5-z
        label(ax, 1.25, y, f"$n_z={z}$")
        for x in range(4-z):
            label(ax, 2.8+1.12*x, y, f"{x}{3-z-x}{z}", BLUE if z%2==0 else PURPLE)
    for l, y in [(3, 4), (1, 2)]:
        label(ax, 8, y, f"ℓ = {l}")
        for m in range(-l, l+1):
            label(ax, 11.4+.68*m, y, str(m), GREEN)
    ax.axvline(7, color=LIGHT)
    label(ax, 3.6, .5, "4 + 3 + 2 + 1 = 10")
    label(ax, 10.6, .5, "7 + 3 = 10")
    save(fig, "ch09-shell-count")


def ions():
    fig, ax = graph("Radius (Bohr radii)", "Probability per Bohr radius", 4, 1.8)
    x = np.linspace(0, 4, 801)
    for Z, name, c in [(1, "H", GRAY), (2, "He⁺", BLUE), (3, "Li²⁺", PURPLE)]:
        ax.plot(x, 4*Z**3*x*x*np.exp(-2*Z*x), color=c, ls={1: "--", 2: "-", 3: ":"}[Z], label=f"{name}   ·   {13.6*Z*Z:.1f} eV")
        ax.plot(1/Z, 4*Z*np.exp(-2), "o", color=c)
    ax.legend(title="Ionization energy")
    save(fig, "ch10-ion-scaling")


def silver():
    fig, ax = graph("Distance along beam (m)", "Deflection (mm)", 1, 1.12)
    ax.set_ylim(-1.12, 1.12)
    ax.axvspan(0, .5, color=LIGHT, alpha=.4)
    x = np.linspace(0, 1, 301)
    L = np.minimum(.5, x)
    z = 1000*9.274e-24*10/(1.79e-25*480**2)*L*(x-L/2)
    for s, c in [(1, BLUE), (-1, RED)]:
        ax.plot(x, s*z, color=c)
        ax.plot([.5, 1], s*z[[150, 300]], "o", color=c, clip_on=False)
    label(ax, .25, .9, "Magnet")
    label(ax, .72, .9, "Free drift")
    label(ax, .76, 0, "480 m/s, 10 T/m")
    save(fig, "ch10-silver-beam")


def slater():
    fig, ax = plt.subplots(figsize=(7.2, 4), layout="constrained")
    z = np.arange(11, 19)
    same = .35*(z-11)
    for y, base, color, name in [(2, 0, BLUE, "1s"), (6.8, 2, GREEN, "2s, 2p"),
                                  (same, 8.8, PURPLE, "Other 3s, 3p"), (z-8.8-same, 8.8+same, LIGHT, "Effective charge")]:
        ax.bar(z, y, bottom=base, color=color, label=name)
    ax.set(xticks=z, xticklabels="Na Mg Al Si P S Cl Ar".split(), ylabel="Charge in units of e")
    ax.legend(ncol=4, loc="lower center", bbox_to_anchor=(.5, 1))
    save(fig, "ch11-slater-screening")


def dips():
    fig, ax = drawing(14, 7)
    for x, species in [(0, [("Be", 2, 0), ("B", 2, 1)]), (7, [("N", 2, 3), ("O", 2, 4)])]:
        label(ax, x+2.2, 6.1, "2s")
        label(ax, x+4.9, 6.1, "2p")
        for j, (name, s, p) in enumerate(species):
            y = 4.6-2.55*j
            label(ax, x+.8, y, name, weight="bold")
            for k, n in enumerate([s, min(1, p)+int(p==4), int(p>=2), int(p>=3)]):
                cx = x+2.2 if k==0 else x+3.8+1.1*(k-1)
                ax.add_patch(Rectangle((cx-.55, y-.77), 1.1, 1.54, ec=GRAY, fc="none"))
                for a in range(n):
                    q = cx+(.22 if a else -.22)
                    sign = -1 if a else 1
                    removed = (k==0 and not p and a==1) or (k==1 and p and a==n-1)
                    arrow(ax, (q, y-.51*sign), (q, y+.51*sign), RED if removed else BLUE)
    ax.axvline(7, color=LIGHT)
    label(ax, 3.5, .55, "First 2p electron")
    label(ax, 10.5, .55, "First 2p pair")
    save(fig, "ch11-ionization-dips")


if __name__ == "__main__":
    use_style()
    for draw in [electrons, dispersion, well, flux, nodes, counting, ions, silver, slater, dips]:
        draw()
