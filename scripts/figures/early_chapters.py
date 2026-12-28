"""New explanatory diagrams for the moving-water, diffraction and photon sections."""
import matplotlib.pyplot as plt
from matplotlib.patches import Circle, Rectangle
import numpy as np

from photoelectric import stopping_voltage
from figstyle import WIDTH, TYPE, BLUE, RED, GREEN, PURPLE, GRAY, LIGHT, save, use_style


def arrow(ax, start, end, color=GRAY, bend=0):
    ax.annotate("", end, start, arrowprops=dict(
        arrowstyle="-|>", color=color, lw=WIDTH["primary"], shrinkA=0, shrinkB=0,
        connectionstyle=f"arc3,rad={bend}"))


def fizeau():
    fig, ax = plt.subplots(figsize=(8, 3.4))
    ax.set(xlim=(-1, 11), ylim=(-2.3, 2.3))
    ax.axis("off")
    for sign, color, name in [(1, BLUE, "With the flow"), (-1, RED, "Against the flow")]:
        y = sign * 1.25
        ax.add_patch(Rectangle((2, y-.45), 6, .9, fc="#eaf5fb", ec=LIGHT))
        ax.plot([1, 1, 9, 9], [0, y, y, 0], color=color)
        arrow(ax, (4, y), (6, y), color)
        arrow(ax, (5-sign, y+.27), (5+sign, y+.27), GREEN)
        ax.text(3, y+.21, "Water", color=GREEN, ha="center", fontsize=TYPE["tick"])
        ax.text(5, y+sign*.68, name, color=color, ha="center", va="center")
    for x, name in [(1, "Split"), (9, "Recombine")]:
        ax.plot([x-.18, x+.18], [-.18, .18], color=GRAY, lw=4)
        ax.text(x, -.48, name, ha="center", bbox=dict(fc="white", ec="none", pad=1))
    arrow(ax, (-.9, 0), (.85, 0))
    arrow(ax, (9.15, 0), (10.9, 0))
    ax.text(5, 0, "Equal lengths of moving water", ha="center", va="center")
    save(fig, "ch01-fizeau-paths")


def uncertainty():
    fig, axes = plt.subplots(2, 2, figsize=(8, 4.3), width_ratios=[1, 3], sharex="col")
    plt.rcParams["path.simplify"] = False
    q = np.linspace(-5, 5, 1501)
    for (slit, plot), width, name, color in zip(axes, [1, .5], ["a", "a/2"], [BLUE, RED]):
        slit.set(xlim=(-1, 1), ylim=(-1, 1))
        slit.axis("off")
        for s in [-1, 1]:
            slit.plot([0, 0], [s*width/2, s], color=GRAY, lw=7, solid_capstyle="butt")
        arrow(slit, (-.9, 0), (.9, 0), color)
        slit.annotate("", (.3, width/2), (.3, -width/2),
                      arrowprops=dict(arrowstyle="<->", color=GRAY, shrinkA=0, shrinkB=0))
        slit.text(.48, .15, f"${name}$", color=color)
        plot.plot(q, np.sinc(width*q)**2, color=color)
        for s in [-1, 1]:
            plot.axvline(s/width, ls=":", lw=1, color=GRAY)
            plot.plot(s/width, 0, "o", color=color, clip_on=False)
        plot.set(xlim=(-5, 5), ylim=(0, 1.05), xticks=range(-5, 6), yticks=[0, 1])
    axes[0, 0].set_title("Slit")
    axes[0, 1].set_title("Relative intensity (peak = 1)")
    axes[1, 1].set_xlabel(r"Transverse momentum  $p_y$  in units of $h/a$")
    save(fig, "ch05-momentum-spread")


def ladders():
    fig, axes = plt.subplots(1, 2, figsize=(8, 4), sharey=True)
    for ax, step, color in zip(axes, [.5, 5], [BLUE, RED]):
        levels = np.arange(0, 5.1, step)
        ax.set(xlim=(-.42, 1.08), ylim=(-.28, 5.32), xticks=[0, .5, 1],
               xlabel=r"Population relative to $n=0$", title=rf"$hf = {step:g}\,k_BT$")
        ax.hlines(levels, -.35, -.08, color=GRAY)
        ax.barh(levels, np.exp(-levels), height=.17, color=color)
        ax.text(-.21, step+.13, "n = 1", ha="center", fontsize=9)
        ax.text(np.exp(-step)+.05, step, f"{np.exp(-step):.2g}", color=color, va="center")
        ax.axvline(0, color=LIGHT, lw=WIDTH["guide"])
    axes[0].set_ylabel(r"Energy in units of $k_BT$")
    save(fig, "ch06-mode-populations")


def stopping():
    cutoff = round(stopping_voltage(250, 2.14), 2)
    fig, (ax, plot) = plt.subplots(1, 2, figsize=(9, 3.9), gridspec_kw={"wspace": .35})
    ax.set(xlim=(0, 10), ylim=(0, 10))
    ax.axis("off")
    for x, name in [(2, "Emitter (+)"), (8, "Collector (−)")]:
        ax.plot([x, x], [3.8, 8], lw=5, color=GRAY)
        ax.text(x, 8.5, name, ha="center")
        ax.plot([x, x, 5], [3.8, 1.6, 1.6], color=GRAY, lw=WIDTH["secondary"])
    ax.add_patch(Circle((3.4, 1.6), .53, ec=GRAY, fc="white", zorder=3))
    ax.text(3.4, 1.6, "A", va="center", ha="center", zorder=4)
    ax.add_patch(Rectangle((5.45, .98), 1.6, 1.24, ec=GRAY, fc="white", zorder=3))
    ax.text(6.25, 1.6, "+  −", ha="center", va="center", zorder=4)
    ax.text(6.25, .1, "1.50 V", ha="center")
    arrow(ax, (5, 9.65), (2.1, 7.45), PURPLE)
    ax.text(5.25, 9.5, "250 nm", color=PURPLE)
    arrow(ax, (2.1, 6.65), (7.9, 6.65), BLUE)
    ax.text(4.9, 7, "Fast electron", ha="center", color=BLUE)
    arrow(ax, (2.1, 5.85), (2.1, 4), RED, -1.25)
    ax.text(4, 4.8, "Slow electron", color=RED)
    v = np.linspace(0, cutoff, 200)
    for gain, color, style, name in [(2, BLUE, "-", "Brighter"), (1, RED, "--", "Dimmer")]:
        def current(x):
            return gain * (1-x/cutoff)**1.5
        plot.plot(v, current(v), style, color=color)
        plot.plot(1.5, current(1.5), "o", color=color)
        plot.text(.43, current(.43)+.16, name, color=color)
    plot.axvline(1.5, color=GRAY, ls=":", lw=1, zorder=0)
    plot.plot(cutoff, 0, "ko", clip_on=False)
    plot.annotate("Cutoff", (cutoff, 0), (2.45, .74), ha="center", arrowprops=dict(arrowstyle="-|>"))
    plot.set(xlim=(0, 3.1), ylim=(0, 2.2), xticks=[0, 1.5, cutoff], yticks=[0, 1, 2],
             xlabel="Retarding voltage magnitude (V)", ylabel="Photocurrent (relative units)")
    save(fig, "ch06-stopping-potential")


def cascade():
    fig, ax = plt.subplots(figsize=(8, 3))
    ax.set(xlim=(-.7, 10.7), ylim=(-.5, 4.6))
    ax.axis("off")
    points = [(0, 2), (2, 3), (4, 1), (6, 3), (8, 1)]
    for i, (x, y) in enumerate(points):
        ax.plot([x-.35, x+.35], [y, y], color=GRAY, lw=5)
        ax.text(x, y+(.55 if y >= 2 else -.65),
                ["Cathode", "Dynode 1", "Dynode 2", "Dynode 3", "Anode"][i], ha="center")
        if i:
            start = points[i-1]
            arrow(ax, start, (x, y), BLUE)
            ax.text(x-1, 1.55 if i == 1 else 2.55, str(4**(i-1))+" e⁻", color=BLUE, ha="center")
    arrow(ax, (-.6, .55), (0, 1.95), PURPLE)
    ax.text(-.6, .15, "hf", color=PURPLE)
    ax.plot([8.5, 9, 9.3, 9.6, 10.5], [1, 1, 3, 1, 1], color=GREEN)
    ax.text(9.65, 3.55, "Pulse", color=GREEN, ha="center")
    save(fig, "ch06-photomultiplier")


if __name__ == "__main__":
    use_style()
    fizeau()
    uncertainty()
    ladders()
    stopping()
    cascade()
