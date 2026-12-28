"""In-text figures for the three relativity chapters."""

import matplotlib.pyplot as plt
import numpy as np
from matplotlib.patches import Arc

from figstyle import COLORS, TYPE, BLUE, RED, GREEN, GRAY, LIGHT, PURPLE, save, use_style


def drawing(width, height):
    fig, ax = plt.subplots(figsize=(7, 7 * height / width))
    ax.set(xlim=(0, width), ylim=(0, height), aspect="equal")
    ax.axis("off")
    return fig, ax


def arrow(ax, start, end, color, style="-|>"):
    ax.annotate("", end, start, arrowprops=dict(
        arrowstyle=style, color=color, lw=2, shrinkA=0, shrinkB=0))


def label(ax, x, y, text, color=GRAY, **kwargs):
    ax.text(x, y, text, color=color, ha="center", va="center", **kwargs)


def graph(xlabel, ylabel, xmax, ymax):
    fig, ax = plt.subplots(figsize=(6.6, 3.6))
    ax.set(xlabel=xlabel, ylabel=ylabel, xlim=(0, xmax), ylim=(0, ymax))
    ax.grid(color=LIGHT, lw=.6, alpha=.65)
    ax.set_axisbelow(True)
    return fig, ax


def origins():
    fig, ax = drawing(10, 3)
    for x, name in [(1, r"$O$"), (4, r"$O'$"), (9, "Event")]:
        ax.plot([x, x], [.55, 2.15], ":", color=GRAY, lw=1)
        ax.plot(x, 1.45, "o", color=RED if x == 9 else GRAY)
        label(ax, x, 2.55, name)
    for a, b, y, text, color in [(1, 4, 1.45, "$vt$", GREEN),
                                 (4, 9, 1.45, "$x'$", BLUE),
                                 (1, 9, .55, "$x$", PURPLE)]:
        arrow(ax, (a, y), (b, y), color, "<->")
        label(ax, (a+b)/2, y + (.34 if y > 1 else -.33), text, color)
    save(fig, "ch01-moving-origin")


def fringes():
    fig, ax = graph("Position in fringe spacings", "Relative intensity", 2.5, 1.45)
    x = np.linspace(0, 2.5, 800)
    for shift, color, ls, name in [(0, BLUE, "-", "Before rotation"),
                                   (.37, RED, "--", "Ether prediction after rotation")]:
        ax.plot(x, np.cos(np.pi*(x-shift))**2, ls, color=color, label=name)
        ax.vlines(1+shift, 1, 1.18, color=color, lw=1)
    arrow(ax, (1, 1.11), (1.37, 1.11), GRAY, "<->")
    label(ax, 1.185, 1.22, "0.37")
    ax.set_yticks([0, .5, 1])
    ax.legend(loc="upper center", ncol=2)
    save(fig, "ch01-fringe-displacement")


def aberration():
    fig, ax = drawing(9, 5)
    arrow(ax, (4, 4.6), (4, .6), BLUE)
    arrow(ax, (4, .6), (2, .6), GREEN)
    arrow(ax, (4, 4.6), (2, .6), RED)
    ax.add_patch(Arc((4, 4.6), 3, 3, theta1=270-np.degrees(np.arctan(.5)),
                     theta2=270, color=GRAY))
    label(ax, 3.58, 2.78, r"$\theta$")
    label(ax, 3, .26, "$-v$", GREEN)
    label(ax, 4.4, 2, "$-c$", BLUE)
    label(ax, 1.55, 2.55, "Light in the\nEarth frame", RED)
    label(ax, 6.45, 3.35, "Light in the\nSun frame", BLUE)
    arrow(ax, (5.45, 1.35), (7.45, 1.35), GREEN)
    label(ax, 6.45, .87, "Earth’s motion", GREEN)
    save(fig, "ch01-aberration")


def radar():
    fig, ax = drawing(10, 5.5)
    for x, name in [(3, "Amy"), (7, "Mirror")]:
        ax.plot([x, x], [.15, 4.85], color=LIGHT, lw=3)
        label(ax, x, 5.24, name)
    ax.plot([3, 7], [2.5, 2.5], "--", color=GRAY, lw=1)
    for a, b in [((3, .5), (7, 2.5)), ((7, 2.5), (3, 4.5))]:
        arrow(ax, a, b, BLUE)
    for x, y, text in [(3, .5, r"Send  $t_1$"), (7, 2.5, r"Reflect  $t_2$"),
                       (3, 4.5, r"Receive  $t_3$")]:
        ax.plot(x, y, "o", color=RED)
        label(ax, x + (1.35 if x == 7 else -1.35), y, text)
    label(ax, 5, 2.83, "Same time", fontsize=TYPE["tick"])
    for y in [.5, 2.5]:
        arrow(ax, (2.55, y+.06), (2.55, y+1.94), GREEN, "<->")
        label(ax, 1.74, y+1, "$D/c$", GREEN)
    save(fig, "ch02-radar-time")


def rod():
    fig, ax = graph("Position  $x'$  (m)", "Time coordinate  $ct'$  (m)", 7, 4)
    t = np.linspace(0, 4)
    for x, name, color in [(2.7, "Left end", BLUE), (6.7, "Right end", RED)]:
        ax.plot(x-.6*t, t, color=color, lw=2.5, label=name)
        ax.plot(x-1.2, 2, "o", color=color)
    arrow(ax, (1.55, 2), (5.45, 2), GREEN, "<->")
    label(ax, 3.5, 2.34, "$L = 4$ m", GREEN)
    ax.legend(loc="upper center", bbox_to_anchor=(.5, 1.17), ncol=2)
    ax.set_xticks(np.arange(.5, 7, 1))
    save(fig, "ch02-rod-endpoints")


def doppler():
    fig, ax = graph("Source speed  $v/c$", r"Frequency ratio  $f_{\rm obs}/f_0$", .8, 3.2)
    b = np.linspace(0, .8, 300)
    factor = np.sqrt((1+b)/(1-b))
    ax.axhline(1, color=GRAY, lw=1, ls=":")
    for ratio, name, color, ls in [(factor, "Approaching", BLUE, "-"),
                                   (1/factor, "Receding", RED, "--")]:
        ax.plot(b, ratio, ls, color=color, label=name, lw=2.4)
        y = np.interp(.6, b, ratio)
        ax.plot(.6, y, "o", color=color)
        label(ax, .6, y+.24, f"{y:.2g}", color)
    ax.legend()
    save(fig, "ch02-doppler-ratios")


def bounce():
    fig, axes = plt.subplots(2, 2, figsize=(7.6, 5.2))
    for row, frame in enumerate(["S", "S′"]):
        for col, sign in enumerate([-1, 1]):
            ax = axes[row, col]
            ax.set(xlim=(-2.35, 2.35), ylim=(-1.9, 1.9), aspect="equal")
            ax.axis("off")
            ax.set_title(frame + (" · Before" if sign < 0 else " · After"))
            for name, color, x, y in [("A", BLUE, -1, .6), ("B", RED, 1, -.6)]:
                moving = (name == "A") == (row == 0)
                dx = (-1.2*x) if moving else 0
                dy = (.8 if moving else 1) * sign * np.sign(y)
                x0 = x - dx/2
                y0 = y - dy/2
                if moving:
                    arrow(ax, (x0, y0), (x0+dx, y0), color)
                    ax.plot([x0, x0+dx], [y0, y0+dy], ":", color=color)
                arrow(ax, (x0+dx, y0), (x0+dx, y0+dy), color)
                label(ax, x0+.28*np.sign(x), y0, name, color, weight="bold")
                label(ax, x0+dx+(.65 if moving else -.55)*np.sign(x), y + (.98 * np.sign(y) if moving else 0), "0.40c" if moving else "0.50c", color)
    save(fig, "ch03-bounce-components")


def momentum():
    fig, ax = graph("Particle speed  $u/c$", "Momentum  $p/(mc)$", 1, 3.2)
    b = np.linspace(0, .955, 500)
    ax.plot(b, b/np.sqrt(1-b*b), color=BLUE, label="Relativistic", lw=2.5)
    ax.plot(b, b, "--", color=RED, label="Newtonian")
    for y, color, offset in [(.75, BLUE, (-52, 19)), (.6, RED, (14, -20))]:
        ax.plot(.6, y, "o", color=color)
        ax.annotate(f"{y:.2f}", (.6, y), xytext=offset, textcoords="offset points",
                    color=color, arrowprops=dict(arrowstyle="-", color=color))
    ax.legend()
    save(fig, "ch03-momentum-speed")


def energy():
    fig, ax = plt.subplots(figsize=(6.6, 3.2))
    gamma = np.array([1, 1.25, 5/3, 2.5])
    y = np.arange(len(gamma))
    ax.barh(y, np.ones_like(y), color=BLUE, height=.66, label="Rest energy")
    ax.barh(y, gamma-1, left=1, color=GREEN, height=.66, label="Kinetic energy")
    for i, g in enumerate(gamma):
        label(ax, .5, i, "1", "white")
        if g > 1:
            label(ax, (1+g)/2, i, f"{g-1:.2f}", "white", fontsize=TYPE["tick"])
    ax.set_yticks(y, [f"{b:.3g}" for b in np.sqrt(1-gamma**-2)])
    ax.set(xlabel="Energy in units of $mc^2$", ylabel="Speed  $u/c$")
    ax.legend(loc="lower center", bbox_to_anchor=(.5, 1), ncol=2)
    save(fig, "ch03-energy-budget")


def threshold():
    fig, ax = graph(r"Total incident kinetic energy  $K_{\rm in}/(mc^2)$",
                    r"CM energy  $E_{\rm CM}/(mc^2)$", 7, 5)
    k = np.linspace(0, 7)
    ax.plot(k, 2+k, color=BLUE, lw=2.4, label="Equal opposing beams")
    ax.plot(k, np.sqrt(4+2*k), "--", color=RED, lw=2.4, label="Fixed target")
    ax.axhline(4, color=GRAY, lw=1, ls=":")
    label(ax, 4.38, 4.28, "Production threshold")
    for x, color in [(2, BLUE), (6, RED)]:
        ax.vlines(x, .85, 4, color=color, ls=":", lw=1.6)
        ax.plot(x, 4, "o", color=color)
    ax.legend(loc="lower center", ncol=2)
    save(fig, "ch03-threshold-curves")


def work_area():
    fig, ax = graph("Momentum  $p/(mc)$", "Speed  $u/c$", 2, 1.05)
    q = np.linspace(0, 2, 601)
    speed = q / np.sqrt(1 + q**2)
    ax.fill_between(q, speed, where=q <= 4/3, color=COLORS["work"])
    ax.plot(q, speed, color=BLUE, lw=2.5)
    ax.hlines(.8, 0, 4/3, color=GRAY, ls=":", lw=1.2)
    ax.vlines(4/3, 0, .8, color=GREEN, lw=1.6)
    ax.plot(4/3, .8, "o", color=BLUE)
    ax.set_xticks([0, .5, 1, 4/3, 2], ["0", "0.5", "1", "$4/3$", "2"])
    label(ax, .84, .3, "$K/(mc^2)=2/3$", GREEN)
    ax.axhline(1, color=GRAY, ls="--", lw=1)
    save(fig, "ch03-work-area")


def mass_shell():
    fig, ax = graph(r"Signed momentum  $p_x/(mc)$", "Energy  $E/(mc^2)$", 3, 3.4)
    ax.set_xlim(-3, 3)
    q = np.linspace(-3, 3, 601)
    ax.plot(q, np.sqrt(1 + q**2), color=BLUE, lw=2.5, label="Massive particle")
    ax.plot(q, abs(q), "--", color=RED, label=r"Light  $E=|p_x|c$")
    for x, text in [(-4/3, "$-0.8c$"), (0, "At rest"), (4/3, "$+0.8c$")]:
        y = np.sqrt(1+x*x)
        ax.plot(x, y, "o", color=BLUE)
        label(ax, x, y+.38, text, BLUE)
    ax.legend(loc="upper center", bbox_to_anchor=(.5, 1.18), ncol=2)
    save(fig, "ch03-mass-shell")


def annihilation():
    fig, ax = drawing(12, 5.2)
    for y, title in [(3.65, "One photon"), (1.15, "Two photons")]:
        label(ax, 1.45, y, title, weight="bold")
        ax.plot(7, y, "o", color=GRAY, ms=6)
    ax.axhline(2.4, color=LIGHT, lw=1)
    for y, end, energy in [(3.65, 11, "1.022 MeV"), (1.15, 5, "511 keV"),
                           (1.15, 9, "511 keV")]:
        arrow(ax, (7, y), (end, y), RED if y > 2 else BLUE)
        label(ax, (7+end)/2, y+.45, energy)
    label(ax, 7, 3.1, r"$p_{\rm total}=1.022$ MeV$/c$", RED)
    label(ax, 7, .5, r"$p_{\rm total}=0$", BLUE)
    save(fig, "ch03-annihilation")


def sticking():
    fig, ax = drawing(12, 5.3)
    for y, title in [(3.85, "Before"), (1.25, "After")]:
        label(ax, 1.15, y, title, weight="bold")
    ax.axhline(2.55, color=LIGHT, lw=1)
    for x, end, sign in [(3.4, 6.2, "+"), (10.6, 7.8, "-")]:
        arrow(ax, (x, 3.85), (end, 3.85), BLUE)
        ax.plot(x, 3.85, "o", color=BLUE, ms=27)
        label(ax, x, 3.85, "$m$", "white")
        label(ax, (x+end)/2, 4.31, f"${sign}0.60c$", BLUE)
        label(ax, x, 3.06, "$E=1.25mc^2$")
    ax.plot(7, 1.25, "o", ms=40, color=GREEN)
    label(ax, 7, 1.25, "$M$", "white")
    label(ax, 4.5, 1.25, "At rest", GREEN)
    label(ax, 9.7, 1.25, "$Mc^2=2.50mc^2$", GREEN)
    save(fig, "ch03-sticking")


def electron_voltage():
    fig, ax = graph("Accelerating voltage (MV)", "Electron speed  $u/c$", 2.2, 1.23)
    voltage = np.linspace(0, 2.2, 1001)
    gamma = 1 + voltage/.511
    speed = np.sqrt(1 - gamma**-2)
    ax.plot(voltage, speed, color=BLUE, lw=2.5)
    ax.axhline(1, color=GRAY, ls="--", lw=1.2)
    label(ax, .38, 1.1, "Speed of light")
    for v, offset in [(.1, (32, -25)), (.5, (20, -42)), (2, (-60, -45))]:
        u = np.sqrt(1 - (1+v/.511)**-2)
        ax.plot(v, u, "o", color=BLUE)
        ax.annotate(f"{v:.2f} MV\n{u:.3f}$c$", (v, u), xytext=offset,
                    textcoords="offset points", color=BLUE, ha="center",
                    arrowprops=dict(arrowstyle="-", color=BLUE))
    save(fig, "ch03-electron-voltage")


if __name__ == "__main__":
    use_style()
    origins()
    fringes()
    aberration()
    radar()
    rod()
    doppler()
    bounce()
    momentum()
    energy()
    threshold()
    work_area()
    mass_shell()
    annihilation()
    sticking()
    electron_voltage()
