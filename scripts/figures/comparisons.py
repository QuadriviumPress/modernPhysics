"""Printable views of the interactive comparisons and hologram geometry."""
import numpy as np
import matplotlib.pyplot as plt
from matplotlib.patches import Arc

from figstyle import TYPE, COLORS, WIDTH, DASH, BLUE, GREEN, RED, GRAY, PURPLE, LIGHT, save, use_style
from relativity import arrow, drawing, graph, label


def seasonal():
    fig, ax = graph("Time (months)", "Change in fringe count", 12, .55)
    m = np.linspace(0, 12, 241)
    ax.set(ylim=(-.55, .68), xticks=range(0, 13, 2))
    ax.plot(m, .4*np.cos(np.pi*m/6), color=RED, label="Length contraction only")
    ax.axhline(0, color=GREEN, ls="--", label="Special relativity")
    ax.legend(ncol=2, loc="upper center")
    save(fig, "ch01-seasonal-drift")


def grids():
    fig, axes = plt.subplots(1, 2, figsize=(7, 3.7))
    for ax, lorentz in zip(axes, [False, True]):
        def plot(x, t, color=LIGHT, lw=WIDTH["guide"]):
            X, T = (1.25*(x-.6*t), 1.25*(t-.6*x)) if lorentz else (x-.6*t, t)
            ax.plot(X, T, color=color, lw=lw)
            if color == BLUE:
                ax.plot(X[-1], T[-1], "o", color=RED)
        u = np.array([-12, 12])
        for i in range(-8, 9):
            plot(i, u)
            plot(u, np.full_like(u, i))
        ax.axvline(0, color=GRAY, lw=1)
        for s in [-1, 1]:
            t = np.array([0, 1.4])
            plot(s*t, t, BLUE, 2)
        ax.set(aspect="equal", xlim=(-3.1, 3.1), ylim=(0, 3.3), xlabel="x′", ylabel="ct′",
               title=("Lorentz" if lorentz else "Galilean") + " at 0.6c")
    save(fig, "ch01-light-grids")


def twins():
    fig, ax = plt.subplots(figsize=(5, 4.2))
    ax.plot([0, 0], [0, 10], color=BLUE, lw=3, label="Alice")
    ax.plot([0, 4, 0], [0, 5, 10], color=RED, lw=2, label="Bob")
    for t in [1.8, 8.2]:
        ax.plot([0, 4], [t, 5], "--", color=PURPLE)
        ax.plot(0, t, "o", color=PURPLE)
        ax.text(-.4, t, f"{t} yr", color=PURPLE, ha="right", va="center")
    ax.text(4.4, 5, "Turnaround", color=RED, va="center")
    ax.set(aspect="equal", xlim=(-3, 10), ylim=(-.3, 10.4), xlabel="Position (light-years)",
           ylabel="Earth time (years)", xticks=[0, 4])
    ax.legend(loc="upper right")
    save(fig, "ch02-turnaround")


def launch():
    fig, ax = graph("Distance after one lab second (light-seconds)", "", 1.32, 3.6)
    ax.axvline(1, color=PURPLE, ls="--")
    ax.text(1, 3.27, "Light", ha="center", color=PURPLE)
    ax.set(yticks=[.6, 1.6, 2.6], yticklabels=["Ship", "Relativistic", "Galilean"])
    for i, (x, color) in enumerate(zip([.6, 1.2/1.36, 1.2], [GRAY, BLUE, RED])):
        arrow(ax, (0, i+.6), (x, i+.6), color)
        ax.text(x-.08, i+.79, f"{x:.3f}", ha="right", color=color)
    save(fig, "ch02-velocity-addition")


def balance():
    fig, ax = graph("Position (fringe periods)", "Intensity / I₀", 3, 4.2)
    x = np.linspace(0, 3, 601)
    y = 2 + 2*np.cos(2*np.pi*x)
    ax.fill_between(x, 2, y, where=y>2, color=COLORS["excess"], label="Excess")
    ax.fill_between(x, 2, y, where=y<2, color=COLORS["deficit"], label="Deficit")
    ax.plot(x, y, color=BLUE)
    ax.axhline(2, color=GRAY, lw=WIDTH["axis"], dashes=DASH["dashed"], label="Mean = 2")
    ax.legend(loc="lower center", bbox_to_anchor=(.5, 1), ncol=3)
    save(fig, "ch04-fringe-balance")


def coating():
    fig, ax = graph("Vacuum wavelength (nm)", "Reflectance (%)", 700, 5)
    ax.set_xlim(400, 700)
    w = np.linspace(400, 700, 301)
    ax.axhline(100*(.52/2.52)**2, color=GRAY, ls="--", label="Bare glass")
    for n, color in [(1.38, BLUE), (np.sqrt(1.52), GREEN)]:
        a, b = (1-n)/(1+n), (n-1.52)/(n+1.52)
        z = np.exp(1j*np.pi*550/w)
        ax.plot(w, 100*abs((a+b*z)/(1+a*b*z))**2, color=color,
                label=f"n = {n:.3f},  t = {550/(4*n):.1f} nm")
    ax.legend(loc="center right", bbox_to_anchor=(1, .64))
    save(fig, "ch04-coating")


def orders():
    fig, axes = plt.subplots(2, 1, figsize=(7, 4.7), sharex=True, layout="constrained")
    m = np.linspace(-6, 6, 1201)
    for ax, ratio in zip(axes, [5, 2.5]):
        env = np.sinc(m/ratio)**2
        ax.plot(m, env*np.cos(np.pi*m)**2, color=BLUE)
        ax.plot(m, env, "--", color=PURPLE)
        ax.plot([-5, 5], [0, 0], "x", ms=9, mew=2, color=RED)
        ax.set(xticks=range(-6, 7), ylim=(-.09, 1.1), ylabel="Relative intensity")
        ax.text(-5.7, .78, f"d/a = {ratio}", color=PURPLE)
    axes[-1].set_xlabel(r"Order coordinate $d\sin\theta/\lambda$")
    save(fig, "ch05-missing-orders")


def hologram():
    fig, ax = drawing(15, 7)
    ax.axvline(7.5, color=LIGHT)
    for x, replay in [(0, False), (7.5, True)]:
        label(ax, x+3.75, 6.6, "Reconstruction" if replay else "Recording", weight="bold")
        label(ax, x+2.1, 5.85, "Reference beam", BLUE)
        for y in [1.65, 2.4, 3.15, 3.9]:
            arrow(ax, (x+1.65, y+1.48), (x+4.6, y), BLUE)
        ax.plot([x+4.65]*2, [1, 5.4], color=PURPLE, lw=5)
        for y in np.linspace(1.1, 5.3, 22):
            ax.plot([x+4.57, x+4.73], [y, y], color="white", lw=WIDTH["guide"])
        label(ax, x+4.65, .5, "Hologram" if replay else "Film", PURPLE)
        origin = (x+.85, 2.05)
        ax.plot(*origin, "o", mec=RED, mfc="white" if replay else RED, ms=9)
        label(ax, x+1.55, 1.03, "Virtual point" if replay else "Object point", RED)
        for slope in [-.15, .05, .25]:
            hit = (x+4.65, 2.05+3.8*slope)
            if replay:
                ax.plot([origin[0], hit[0]], [origin[1], hit[1]], ":", color=RED)
                arrow(ax, hit, (x+7.15, 2.05+6.3*slope), GREEN)
            else:
                arrow(ax, origin, hit, RED)
        for r in ([4.45, 5.12, 5.79] if replay else [1.35, 2.02, 2.69]):
            ax.add_patch(Arc(origin, 2*r, 2*r, theta1=-9, theta2=15,
                             color=GREEN if replay else RED, lw=1.2))
        label(ax, x+6.08, 4.9, "Restored\nwave" if replay else "Recorded\nfringes",
              GREEN if replay else PURPLE, fontsize=TYPE["tick"])
    save(fig, "ch05-holography")


def cutoff():
    fig, ax = graph("Wavelength (pm)", "Relative energy per unit wavelength", 75, 1.15)
    w = np.linspace(1, 75, 801)
    for v, color in [(40, BLUE), (80, RED)]:
        cut = 1239.842/v
        x = w/cut
        ax.plot(w, np.maximum(x-1, 0)/x**4/(27/256), color=color, label=f"{v} kV")
        ax.axvline(cut, color=color, ls=":", lw=1)
        ax.text(cut-1, .16, f"{cut:.1f} pm", rotation=90, ha="right", color=color)
    ax.legend()
    save(fig, "ch06-xray-cutoff")


def pair():
    fig, ax = drawing(12, 5)
    p = np.sqrt(1.25**2-1.022**2)
    label(ax, 6, 4.55, "Momentum (MeV/c) for a 1.25 MeV photon", weight="bold")
    for y, name in [(3.65, "Photon"), (2.25, "Vacuum"), (.85, "With nucleus")]:
        label(ax, 1.55, y, name)
        if y > 3:
            arrow(ax, (3.3, y), (11.3, y), BLUE)
            continue
        x = 3.3+8*p/1.25
        arrow(ax, (3.3, y), (x, y), GREEN)
        label(ax, 5.45, y+.44, f"Pair {p:.3f}", GREEN)
        if y > 2:
            ax.plot([x, 11.3], [y, y], "--", color=RED)
            label(ax, 9.6, y+.44, f"Gap {1.25-p:.3f}", RED)
        else:
            arrow(ax, (x, y), (11.3, y), PURPLE)
            label(ax, 9.6, y+.44, f"Recoil {1.25-p:.3f}", PURPLE)
    save(fig, "ch06-pair-recoil")


if __name__ == "__main__":
    use_style()
    for scene in [seasonal, grids, twins, launch, balance, coating, orders, hologram, cutoff, pair]:
        scene()
