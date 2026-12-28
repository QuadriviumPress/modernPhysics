"""Print figures for matter waves, bound states and atomic transitions."""
import numpy as np
import matplotlib.pyplot as plt
from scipy.special import eval_hermite, factorial

from figstyle import WIDTH, DASH, BLUE, RED, GREEN, PURPLE, GRAY, LIGHT, use_style, save
from relativity import drawing, arrow, label, graph


def gravity():
    fig, ax = graph("Height difference (mm)", "Detection probability", 5, 1.05)
    h = np.linspace(0, 5, 401)
    phase = 1.675e-27*9.81*.05*h*.001/(1.055e-34*2000)
    ax.plot(h, np.cos(phase/2)**2, color=GREEN, label="Detector A")
    ax.plot(h, np.sin(phase/2)**2, "--", color=PURPLE, label="Detector B")
    ax.legend(loc="lower center", bbox_to_anchor=(.5, 1), ncol=2, title="Neutron speed 2000 m/s")
    save(fig, "ch07-neutron-phase")


def eraser():
    fig, axes = plt.subplots(2, 1, sharex=True, figsize=(6.8, 4.2), layout="constrained")
    x = np.linspace(-1, 1, 801)
    env = np.exp(-4*x*x)
    for sign, color, name in [(1, BLUE, "A"), (-1, RED, "B")]:
        axes[0].plot(x, env*(1+sign*np.cos(6*np.pi*x))/2, color=color, label=name, ls="-" if sign == 1 else "--")
    axes[1].plot(x, env, color=GREEN, label="A + B")
    for ax in axes:
        ax.set(xticks=[], ylabel="Relative counts", yticks=[0, 1], ylim=(0, 1.1))
        ax.legend()
    axes[1].set_xlabel("Screen position")
    save(fig, "ch07-quantum-eraser")


def packet():
    fig, ax = graph("Distance from packet center (nm)", "Probability density (1/nm)", 2.5, 2.2)
    ax.set_xlim(-2.5, 2.5)
    x = np.linspace(-2.5, 2.5, 801)
    for t, c in zip([0, 1, 5], [GRAY, BLUE, PURPLE]):
        s = np.hypot(.2, .11577*t/.4)
        ax.plot(x, np.exp(-.5*(x/s)**2)/(np.sqrt(2*np.pi)*s), color=c, label=f"Electron, {t} fs")
    ax.legend()
    save(fig, "ch07-packet-spreading")


def phase():
    fig, axes = plt.subplots(1, 3, figsize=(7.5, 3), layout="constrained", sharey=True)
    x = np.linspace(0, 1, 401)
    a = np.sin(2*np.pi*x)
    for ax, t, name in zip(axes, [0, np.pi/4, np.pi/2], ["0", "π/4", "π/2"]):
        ax.axhline(0, color=LIGHT)
        ax.plot(x, a*np.cos(t), color=BLUE, label="Real")
        ax.plot(x, -a*np.sin(t), "--", color=RED, label="Imaginary")
        ax.plot(x, a*a, color=GREEN, label="Density")
        ax.set(title="Et/ℏ = "+name, xlabel="Position / L", xticks=[0, .5, 1])
    axes[1].legend(ncol=3, loc="upper center", bbox_to_anchor=(.5, -.26))
    save(fig, "ch08-stationary-phase")


def microscope():
    fig, ax = graph("Extra tip separation (nm)", "Current / initial current", .2, 1.05)
    x = np.linspace(0, .2, 401)
    ax.plot(x, np.exp(-20.5*x), color=GREEN)
    for d in [.1, .2]:
        y = np.exp(-20.5*d)
        ax.plot(d, y, "o", color=RED, clip_on=False)
        ax.text(d-.006, y+.12, f"{100*y:.1f}%", ha="right", color=RED)
    ax.set_xticks(np.arange(5)*.05)
    save(fig, "ch08-stm-gap")


def correspondence():
    fig, axes = plt.subplots(1, 2, figsize=(7.5, 3.5), sharey=True, layout="constrained")
    edges = np.arange(-8, 9)/5
    classical = np.diff(np.arcsin(np.clip(edges, -1, 1)))/np.pi
    for ax, n in zip(axes, [0, 50]):
        a = np.sqrt(2*n+1)
        x = (edges[:-1, None]+(np.arange(64)+.5)/320)*a
        prob = np.exp(-x*x)*eval_hermite(n, x)**2/(2.**n*factorial(n)*np.sqrt(np.pi))
        ax.bar(edges[:-1]+.055, prob.sum(axis=1)*a/320, .09, color=BLUE, label="Quantum")
        ax.bar(edges[:-1]+.145, classical, .09, color=RED, label="Classical")
        for t in [-1, 1]:
            ax.axvline(t, color=GRAY, ls=":", lw=1)
        ax.set(title=f"n = {n}", xlabel="Position / amplitude", xticks=[-1, 0, 1], ylim=(0, .31))
    axes[0].set_ylabel("Probability in bin")
    axes[1].legend(loc="upper center", ncol=2)
    save(fig, "ch08-oscillator-bins")


def splitting():
    fig, axes = plt.subplots(1, 2, figsize=(7.6, 3.6), sharey=True, layout="constrained")
    z = np.linspace(5, 10, 301)
    for ax, y, panel in zip(axes, (5, 7), ("a", "b")):
        ax.set(xlim=(5, 10), ylim=(30, 100), xlabel=r"Height $L_z$ (nm)")
        ax.set_title(rf"({panel})  $L_y = {y}$ nm", loc="left")
        ax.plot(z, 376*(4/25+1/y**2+1/z**2), color=BLUE, label="211 and 121" if y == 5 else "211")
        if y == 7:
            ax.plot(z, 376*(1/25+4/y**2+1/z**2), color=PURPLE,
                    dashes=DASH["dotted"], label="121")
        ax.plot(z, 376*(1/25+1/y**2+4/z**2), color=RED,
                lw=WIDTH["secondary"], dashes=DASH["dashed"], label="112")
        ax.legend(loc="upper right", ncol=1 if y == 5 else 3, columnspacing=.7, handlelength=1.6)
    axes[0].set_ylabel("Energy (meV)")
    save(fig, "ch09-box-splitting")


def barrier():
    fig, ax = graph("Radius (Bohr radii)", "Effective potential (Hartree)", 12, .62)
    ax.set_ylim(-.56, .62)
    r = np.linspace(.05, 12, 1201)
    for l, c in enumerate([GRAY, BLUE, RED, GREEN]):
        ax.plot(r, -1/r+l*(l+1)/(2*r*r), color=c, label=f"ℓ = {l}")
    ax.legend(ncol=2)
    save(fig, "ch09-centrifugal")


def shell():
    fig, axes = plt.subplots(2, 1, sharex=True, figsize=(6.6, 4), layout="constrained")
    r = np.linspace(0, 5, 501)
    for ax, y, c, name in zip(axes, [np.exp(-2*r), 4*r*r*np.exp(-2*r)], [BLUE, GREEN],
                               ["Relative local density", "Radial probability per Bohr radius"]):
        ax.plot(r, y, color=c, label=name)
        ax.axvline(1, color=GRAY, ls=":")
        ax.set(xlim=(0, 5), ylim=(0, 1.1*y.max()))
        ax.legend()
    axes[1].fill_between(r, 0, y, where=r<=1, color=LIGHT)
    axes[1].text(2.1, .34, "32.3% inside one Bohr radius", color=GREEN)
    axes[1].set_xlabel("Radius (Bohr radii)")
    save(fig, "ch10-shell-probability")


def selection():
    fig, ax = drawing(14, 6.6)
    for i, (a, b, dl, dm, allowed) in enumerate([
            ("2p, 0", "1s, 0", -1, 0, True), ("2s, 0", "1s, 0", 0, 0, False),
            ("3d, 2", "2p, 1", -1, -1, True), ("3d, 2", "2p, 0", -1, -2, False),
            ("3d, 0", "1s, 0", -2, 0, False), ("4p, −1", "1s, 0", -1, 1, True)]):
        y = 4.95-.86*i
        label(ax, 1.8, y, a)
        label(ax, 5.25, y, b)
        label(ax, 7.6, y, str(dl))
        label(ax, 9.4, y, str(dm))
        label(ax, 12, y, "Allowed" if allowed else "Forbidden", GREEN if allowed else RED)
        if allowed:
            arrow(ax, (2.8, y), (4.2, y), GREEN)
        else:
            ax.plot([2.8, 4.2], [y, y], "--", color=RED)
    for x, name in [(1.8, "Initial, m"), (5.25, "Final, m"), (7.6, "Δℓ"), (9.4, "Δm"), (12, "Dipole")]:
        label(ax, x, 6, name, weight="bold")
    save(fig, "ch10-dipole-rules")


def vacancy():
    fig, ax = drawing(15, 6.5)
    levels = {"K": 1, "L": 3.6, "M": 4.9}
    for i, (a, b, name) in enumerate([("L", "K", "Kα"), ("M", "K", "Kβ"), ("M", "L", "Lα")]):
        x = 2.8+5*i
        label(ax, x, 5.95, name, weight="bold", fontsize=14)
        for shell, y in levels.items():
            ax.plot([x-1.55, x+1.55], [y, y], color=GRAY)
            label(ax, x-2.05, y, shell)
        ax.plot(x, levels[a], "o", color=BLUE, ms=9)
        ax.plot(x, levels[b], "o", mec=RED, mfc="white", mew=2, ms=9)
        arrow(ax, (x, levels[a]-.22), (x, levels[b]+.23), BLUE)
        label(ax, x, .33, a+" → "+b)
    save(fig, "ch11-xray-vacancy")


def inversion():
    fig, ax = drawing(14, 7)
    for x, four in [(3.3, False), (10.3, True)]:
        label(ax, x, 6.55, "Four levels" if four else "Three levels", weight="bold")
        lower = 2.6 if four else 1.3
        for y, n in [(5.6, 0), (4.35, 30), (1.3, 70)]+([(2.6, 0)] if four else []):
            ax.plot([x-2.4, x+2], [y, y], color=GRAY)
            ax.plot([x-2.4, x-2.4+.044*n], [y+.13, y+.13], color=BLUE, lw=4)
            label(ax, x+2.58, y, str(n), BLUE)
        arrow(ax, (x-1.9, 1.55), (x-1.9, 5.5), PURPLE)
        arrow(ax, (x+1.45, 5.5), (x+1.45, 4.65), GRAY)
        arrow(ax, (x, 4.25), (x, lower+.3), RED)
        if four:
            arrow(ax, (x+1.45, 2.5), (x+1.45, 1.6), GRAY)
        label(ax, x, .48, "ΔN = +30" if four else "ΔN = −40", GREEN if four else GRAY)
    save(fig, "ch11-laser-inversion")


if __name__ == "__main__":
    use_style()
    for draw in [gravity, eraser, packet, phase, microscope, correspondence, splitting,
                 barrier, shell, selection, vacancy, inversion]:
        draw()
