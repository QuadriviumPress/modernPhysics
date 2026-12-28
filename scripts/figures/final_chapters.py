"""Molecular, nuclear and particle physics figures for chapters 12–14."""
import matplotlib.pyplot as plt
import numpy as np
from matplotlib.patches import Circle
from figstyle import BLUE, RED, GREEN, PURPLE, GRAY, LIGHT, save, use_style
from relativity import arrow, drawing, graph, label


def bonds():
    fig, axes = plt.subplots(1, 2, figsize=(7.6, 3.6), layout="constrained")
    x, y = np.meshgrid(np.linspace(-3.4, 3.4, 241), np.linspace(-2.7, 2.7, 201))
    a, b = np.hypot(x+1, y), np.hypot(x-1, y)
    for ax, name, psi in zip(axes, ["σ overlap", "π overlap"],
                             [np.exp(-a)+np.exp(-b), y*(np.exp(-a)+np.exp(-b))]):
        ax.contourf(x, y, psi/abs(psi).max(), levels=np.linspace(-1, 1, 13), cmap="RdBu")
        ax.plot([-1, 1], [0, 0], "ko", ms=4)
        if name.startswith("π"):
            ax.axhline(0, ls="--", color=GRAY, lw=1)
        ax.set(title=name, aspect="equal")
        ax.axis("off")
    save(fig, "ch12-sigma-pi")


def density():
    fig, ax = graph("Position along bond (Bohr radii)", "Relative density", 4, 1)
    x = np.linspace(-4, 4, 801)
    ax.set_xlim(-4, 4)
    for s, c, name in [(1, BLUE, "Bonding"), (-1, RED, "Antibonding")]:
        overlap = np.exp(-2)*(1+2+4/3)
        y = (np.exp(-abs(x+1))+s*np.exp(-abs(x-1)))**2/(2*(1+s*overlap))
        ax.plot(x, y, color=c, label=name)
        ax.axvline(s, color=GRAY, ls=":", lw=1)
    ax.legend(loc="upper center", ncol=2)
    save(fig, "ch12-molecular-density")


def ionization():
    fig, ax = drawing(15, 6)
    for x, name in [(1.8, "Species"), (5.2, "Bonding"), (9, "Antibonding"), (13, "Bond order")]:
        label(ax, x, 5.4, name, weight="bold")
    for i, (name, b, a) in enumerate([("N₂", 8, 2), ("N₂⁺", 7, 2), ("O₂", 8, 4), ("O₂⁺", 8, 3)]):
        y = 4.35-1.12*i
        label(ax, 1.8, y, name)
        for x, n, color in [(5.2, b, BLUE), (9, a, RED)]:
            for j in range(8):
                ax.plot(x+.37*(j-3.5), y, "o", color=color if j<n else LIGHT, ms=6)
        label(ax, 13, y, f"{(b-a)/2:g}", GREEN)
    save(fig, "ch12-ionization")


def isotope():
    fig, ax = graph("Time (H₂ periods)", "Extension / initial extension", 3, 1.45)
    ax.set_ylim(-1.1, 1.45)
    t = np.linspace(0, 3, 601)
    for m, name, c in [(1, "H₂", BLUE), (2, "HD", PURPLE), (3, "HT", GREEN)]:
        ax.plot(t, np.cos(2*np.pi*t*np.sqrt((1+m)/(2*m))), label=name, color=c, ls={1: "-", 2: "--", 3: ":"}[m])
    ax.legend(ncol=3, loc="upper center")
    save(fig, "ch12-isotope-stretch")


def size():
    fig, ax = drawing(14, 7)
    for x, A, c in [(3.5, 12, GRAY), (10, 96, BLUE)]:
        r = 1.2*np.cbrt(A)
        ax.add_patch(Circle((x, 3.5), .43*r, ec=c, fc="#e5eff8", lw=2))
        arrow(ax, (x, 3.5), (x+.43*r, 3.5), c)
        label(ax, x, 6.5, f"A = {A}", c, weight="bold")
        label(ax, x, .55, f"R = {r:.2f} fm", c)
    save(fig, "ch13-nuclear-size")


def decay():
    fig, ax = graph("Time (half-lives)", "Surviving nuclei", 5, 104)
    t = np.linspace(0, 5, 301)
    ax.plot(t, 100*2**(-t), "--", color=GREEN, label="Expected count")
    # Same inverse-CDF samples as in the interactive.
    for seed, c in [(1, BLUE), (2, RED)]:
        times = []
        name = f"Sample {seed}"
        for _ in range(100):
            seed = (1664525*seed+1013904223) % 2**32
            times.append(-np.log2((seed+.5)/2**32))
        ax.step([0]+sorted(times), np.arange(100, -1, -1), where="post", color=c, lw=1.2, label=name)
    ax.legend()
    save(fig, "ch13-decay-sample")


def recoil():
    fig, ax = drawing(14, 5.5)
    label(ax, 7, 4.95, "Uranium-238 at rest before decay", weight="bold")
    for x, s, name, c, ms, A in [(4, -1, "Thorium-234", BLUE, 25, 4), (10, 1, "Alpha", RED, 11, 234)]:
        ax.plot(x, 3.5, "o", color=c, ms=ms)
        arrow(ax, (x+.55*s, 3.5), (x+2.8*s, 3.5), c)
        label(ax, x, 2.5, name, c)
        label(ax, x, 1.7, f"{4.27*A/238:.3f} MeV", c)
    x = 1+12*4/238
    ax.plot([1, x], [.65, .65], color=BLUE, lw=10, solid_capstyle="butt")
    ax.plot([x, 13], [.65, .65], color=RED, lw=10, solid_capstyle="butt")
    save(fig, "ch13-alpha-recoil")


def chain():
    fig, ax = drawing(16, 9)
    for x, s in [(4, 1), (12, -1)]:
        label(ax, x, 8.5, "p + p", BLUE, weight="bold")
        arrow(ax, (x, 8.05), (x, 6.85), GRAY)
        label(ax, x-1.8, 7.5, "e⁺ + νₑ", RED)
        label(ax, x, 6.35, "²H + p", BLUE, weight="bold")
        arrow(ax, (x, 5.85), (x, 4.7), GRAY)
        label(ax, x-1.3, 5.3, "γ", RED)
        label(ax, x, 4.2, "³He", GREEN, weight="bold")
        arrow(ax, (x, 3.7), (8-0.25*s, 2.45), GREEN)
    label(ax, 8, 1.95, "⁴He + 2p", PURPLE, weight="bold")
    label(ax, 8, .65, "Six protons supplied, two returned, four consumed")
    save(fig, "ch13-pp-chain")


def momentum():
    fig, ax = plt.subplots(figsize=(7, 3.9))
    ax.set(aspect="equal", xlim=(-16, 16), ylim=(-8, 8), xlabel="x momentum (GeV/c)",
           ylabel="y momentum (GeV/c)")
    ax.axhline(0, color=GRAY, lw=1)
    ax.axvline(0, color=GRAY, lw=1)
    for s, name, c in [(1, "Visible", BLUE), (-1, "Missing", RED)]:
        x, y = 12.4*s, -5.1*s
        ax.plot([x, x, 0], [0, y, y], "--", lw=1, color=c)
        arrow(ax, (0, 0), (x, y), c)
        label(ax, 8*s, -6.6*s, f"{name} ({x:g}, {y:g})", c)
    save(fig, "ch14-missing-momentum")


def flight():
    fig, ax = graph("Distance (km)", "Fraction surviving", 8, 1.05)
    x = np.linspace(0, 8, 501)
    gamma = 1+300/105.7
    base = .66*np.sqrt(1-1/gamma**2)
    ax.plot(x, np.exp(-x/(base*gamma)), color=BLUE, label="With time dilation")
    ax.plot(x, np.exp(-x/base), "--", color=RED, label="Without dilation")
    ax.plot(base*gamma, np.exp(-1), "o", color=BLUE)
    ax.legend(title="Muon kinetic energy 300 MeV")
    save(fig, "ch14-muon-flight")


def quarks():
    fig, ax = drawing(14, 8)
    for x, name in zip([1.6, 5, 8.2, 10.5, 12.8], ["Particle", "Valence", "Q/e", "B", "S"]):
        label(ax, x, 7.45, name, weight="bold")
    rows = [("π⁺", r"u\bar d", 1, 0, 0), ("K⁺", r"u\bar s", 1, 0, 1),
            ("K⁰", r"d\bar s", 0, 0, 1), ("p", "uud", 1, 1, 0),
            ("n", "udd", 0, 1, 0), ("Λ⁰", "uds", 0, 1, -1),
            (r"$\bar p$", r"\bar u\bar u\bar d", -1, -1, 0)]
    for i, (name, content, q, b, s) in enumerate(rows):
        y = 6.45-i*.95
        for x, value in zip([1.6, 5, 8.2, 10.5, 12.8], [name, "$"+content+"$", q, b, s]):
            label(ax, x, y, str(value), BLUE if x==5 else GRAY)
    save(fig, "ch14-quark-sums")


def associated():
    fig, ax = drawing(15, 7)
    for y, name, initial, final, change in [
            (5, "Associated production", "π⁻ + p", "K⁰ + Λ⁰", "0 → (+1) + (−1)"),
            (1.7, "Weak decay", "Λ⁰", "p + π⁻", "−1 → 0 + 0")]:
        label(ax, 4.3, y+1.1, name, weight="bold")
        label(ax, 2, y, initial, BLUE)
        arrow(ax, (3.4, y), (5.1, y), GRAY)
        label(ax, 6.6, y, final, PURPLE)
        label(ax, 11.5, y, change, GREEN if y==5 else RED)
        label(ax, 11.5, y+1.1, "Strangeness")
    ax.axhline(3.4, color=LIGHT)
    save(fig, "ch14-associated-production")


if __name__ == "__main__":
    use_style()
    for draw in [bonds, density, ionization, isotope, size, decay, recoil, chain, momentum, flight, quarks, associated]:
        draw()
