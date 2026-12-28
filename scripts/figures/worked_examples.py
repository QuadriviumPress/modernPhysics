"""Diagrams for intermediate steps in the in-text worked examples."""

import numpy as np
from matplotlib.patches import Circle, Rectangle

from figstyle import BLUE, GRAY, GREEN, LIGHT, PURPLE, RED, save, use_style
from relativity import arrow, drawing, graph, label


def annual_motion():
    fig, ax = drawing(10, 4.6)
    ax.add_patch(Circle((4, 2.3), 1.8, fill=False, color=BLUE, lw=2))
    for x, y, text, dx, dy in [(1, 0, "Start", .7, 0), (0, 1, "3 months", 0, .35),
                               (-1, 0, "6 months", -.93, 0), (0, -1, "9 months", 0, -.35)]:
        ax.plot(4+1.8*x, 2.3+1.8*y, "o", color=BLUE)
        label(ax, 4+1.8*x+dx, 2.3+1.8*y+dy, text)
    ax.plot(4, 2.3, "+", color=GRAY, ms=11)
    arrow(ax, (4, 2.3), (5.8, 2.3), RED, "<->")
    label(ax, 4.88, 2.65, "20.6″", RED)
    arrow(ax, (8.1, .5), (8.1, 4.1), GREEN, "<->")
    ax.hlines([.5, 4.1], 5, 8.3, color=LIGHT, ls=":")
    label(ax, 8.95, 2.3, "41.2″", GREEN)
    save(fig, "ch01-worked-orbit")


def redshift():
    fig, ax = graph("Wavelength (nm)", "", 700, 2.7)
    ax.set(xlim=(640, 700), yticks=[.6, 2], yticklabels=["Observed", "At rest"])
    for y, x, color in [(2, 656.3, BLUE), (.6, 682, RED)]:
        ax.axhline(y, color=LIGHT)
        ax.vlines(x, y-.28, y+.28, color=color, lw=4)
        ax.text(x+1, y+.16, f"{x:.1f} nm", color=color)
        ax.vlines(x, min(y, 1.3), max(y, 1.3), color=color, ls=":")
    arrow(ax, (656.3, 1.3), (682, 1.3), GREEN, "<->")
    label(ax, 669, 1.49, "25.7 nm", GREEN)
    save(fig, "ch02-worked-redshift")


def electron():
    fig, ax = drawing(10, 3)
    h = 7*.511/np.sqrt(2.511**2-.511**2)
    ax.plot([.4, 7.4], [.5, .5], color=BLUE)
    ax.plot([7.4, 7.4], [.5, .5+h], color=RED)
    ax.plot([.4, 7.4], [.5, .5+h], color=GREEN)
    ax.plot([7.16, 7.16, 7.4], [.5, .74, .74], color=GRAY, lw=1)
    label(ax, 4, .16, "$pc = 2.458$ MeV", BLUE)
    label(ax, 4, 1.72, "$E = 2.511$ MeV", GREEN, rotation=np.degrees(np.arctan(h/7)))
    label(ax, 8.75, 1.25, "$mc^2$"+"\n0.511 MeV", RED)
    save(fig, "ch03-worked-triangle")


def slit_sums():
    fig, ax = drawing(12, 5)
    for x, p in [(1.8, 1), (5.1, 2), (9.2, 5)]:
        label(ax, x, 4.52, f"Phase step {72*p}°")
        pts = np.r_[0j, np.cumsum(np.exp(2j*np.pi*p*np.arange(5)/5))]
        pts -= (pts.real.max()+pts.real.min())/2 + 1j*(pts.imag.max()+pts.imag.min())/2
        pts = pts*(1.05 if p == 5 else 1.52) + x + 2.5j
        for a, b in zip(pts, pts[1:]):
            arrow(ax, (a.real, a.imag), (b.real, b.imag), GREEN if p == 5 else BLUE)
        label(ax, x, .36, "Five times the field" if p == 5 else "Zero field")
    save(fig, "ch04-worked-phasors")


def central_width():
    fig, ax = graph("Screen position (cm)", "Relative intensity", 6, 1.35)
    y = np.linspace(-6, 6, 1201)
    ax.set(xlim=(-6, 6), xticks=[-5.8, -2.9, 0, 2.9, 5.8], yticks=[0, .5, 1])
    ax.plot(y, np.sinc(y/2.9)**2, color=BLUE)
    ax.vlines([-2.9, 2.9], 0, 1.17, colors=RED, ls="--")
    arrow(ax, (-2.9, 1.14), (2.9, 1.14), GREEN, "<->")
    label(ax, 0, 1.25, "5.80 cm", GREEN)
    save(fig, "ch05-worked-width")


def partition(name, total, left, heading, first, second):
    fig, ax = drawing(10, 2.7)
    mid = 10*left/total
    arrow(ax, (0, 1.92), (10, 1.92), GRAY, "<->")
    label(ax, 5, 2.34, heading)
    for x, width, color, text in [(0, mid, BLUE, first), (mid, 10-mid, GREEN, second)]:
        ax.add_patch(Rectangle((x, .1), width, 1.44, facecolor=color, alpha=.12))
        ax.plot([x, x+width], [1.54]*2, color=color, lw=3)
        label(ax, x+width/2, .81, text, color)
    save(fig, name)


def confinement():
    fig, ax = graph(r"Position uncertainty  $\Delta x$ (m)", r"Lower bound on $\Delta p\,c$ (MeV)", 1e-9, 100)
    ax.set(xscale="log", yscale="log", xlim=(1e-15, 1e-9), ylim=(5e-5, 150))
    x = np.geomspace(1e-15, 1e-9)
    ax.plot(x, 197.3e-15/(2*x), color=BLUE)
    ax.axhline(.511, ls="--", color=GRAY)
    label(ax, 1e-11, 1.1, "Electron rest energy")
    for x, text in [(5e-15, "Nucleus"), (5.3e-11, "Atom")]:
        y = 197.3e-15/(2*x)
        ax.plot(x, y, "o", color=RED)
        ax.annotate(text, (x, y), xytext=(8, 6), textcoords="offset points", color=RED)
    save(fig, "ch07-worked-confinement")


def barrier():
    fig, ax = drawing(10, 4)
    ax.fill_between([2.5, 7.5], .4, 3, color=LIGHT, alpha=.45)
    ax.plot([0, 2.5, 2.5, 7.5, 7.5, 10], [.4, .4, 3, 3, .4, .4], color=BLUE)
    ax.axhline(1.25, ls="--", color=RED)
    label(ax, 1.2, 1.65, "Alpha energy", RED)
    arrow(ax, (4, 1.25), (4, 3), GREEN, "<->")
    label(ax, 5.55, 2.1, "20 MeV", GREEN)
    arrow(ax, (2.5, 3.35), (7.5, 3.35), GRAY, "<->")
    label(ax, 5, 3.75, "7 fm")
    label(ax, 1.2, .8, "Inside")
    label(ax, 8.8, .8, "Outside")
    save(fig, "ch08-worked-barrier")


def box():
    fig, ax = graph("Contribution to ground-state energy (meV)", "", 19, 2.65)
    ax.set(ylim=(-.55, 2.55), yticks=[0, 1, 2], yticklabels=["z   10 nm", "y     5 nm", "x     5 nm"])
    for y, length in enumerate([10, 5, 5]):
        value = 376/length**2
        ax.barh(y, value, height=.5, color=GREEN if y == 0 else BLUE)
        ax.text(value+.3, y, f"{value:.2f}", va="center", color=GRAY)
    save(fig, "ch09-worked-box")


def balmer():
    fig, ax = drawing(10, 5)
    for n, y in [("2", .5), ("3", 2.72), ("4", 3.5), (r"\infty", 4.5)]:
        ax.hlines(y, 1.6, 9.6, color=LIGHT)
        label(ax, .83, y, f"$n={n}$")
    for x, y, color, text in [(2.4, 2.72, RED, "656.3 nm"), (6.5, 4.5, PURPLE, "364.6 nm")]:
        arrow(ax, (x, y), (x, .5), color)
        label(ax, x+1.4, 1.65, text, color)
    save(fig, "ch10-worked-balmer")


def chromium():
    fig, ax = drawing(11, 3.7)
    label(ax, 5.6, 3.35, "Five 3d orbitals")
    label(ax, 9.6, 3.35, "4s")
    for y, n, text in [(2.4, 4, "Naive order"), (.85, 5, "Observed")]:
        label(ax, 1.15, y, text)
        for j, x in enumerate([3.2, 4.4, 5.6, 6.8, 8, 9.6]):
            ax.add_patch(Rectangle((x-.5, y-.55), 1, 1.1, fill=False, edgecolor=GRAY))
            if j < n or j == 5:
                dx = -.18 if j == 5 and n == 4 else 0
                arrow(ax, (x+dx, y-.4), (x+dx, y+.4), BLUE)
                if dx:
                    arrow(ax, (x-dx, y+.4), (x-dx, y-.4), RED)
    save(fig, "ch11-worked-chromium")


def xenon():
    fig, ax = drawing(10, 4.9)
    for x, title, dy in [(2.5, "Tilted view", .63), (7.5, "Looking down the axis", 1.1)]:
        label(ax, x, 4.56, title)
        for i in [-1, 1]:
            for j in [-1, 1]:
                ax.plot([x, x+1.1*i], [2.1, 2.1+dy*j], color=BLUE, zorder=0)
                label(ax, x+1.1*i, 2.1+dy*j, "F", BLUE, bbox=dict(fc="white", ec="none", pad=2))
        label(ax, x, 2.1, "Xe", bbox=dict(fc="white", ec="none", pad=3))
    for sign in [-1, 1]:
        y = 2.1+1.65*sign
        ax.plot([2.5, 2.5], [2.1, y], ":", color=PURPLE, zorder=0)
        ax.plot([2.39, 2.61], [y, y], "o", color=PURPLE)
        label(ax, 3.65, y, "Lone pair", PURPLE)
    save(fig, "ch12-worked-xenon")


def dating():
    fig, ax = graph("Time since death (years)", "Activity remaining (%)", 9500, 105)
    t = np.linspace(0, 9500)
    ax.plot(t, 100*2**(-t/5730), color=BLUE)
    ax.set(xticks=[0, 3190, 5730, 9000], yticks=[0, 25, 50, 68, 100])
    for pct, color, text in [(68, RED, "Wood sample"), (50, GREEN, "One half-life")]:
        age = -5730*np.log2(pct/100)
        ax.plot([0, age, age], [pct, pct, 0], "--", color=color)
        ax.plot(age, pct, "o", color=color)
        ax.text(age+180, pct+3, text, color=color)
    save(fig, "ch13-worked-dating")


if __name__ == "__main__":
    use_style()
    annual_motion()
    redshift()
    electron()
    slit_sums()
    central_width()
    partition("ch06-worked-cesium", 4.96, 2.14, "Incident photon   4.96 eV",
              "Work function\n2.14 eV", "Maximum kinetic energy\n2.82 eV")
    confinement()
    barrier()
    box()
    balmer()
    chromium()
    xenon()
    dating()
    partition("ch14-worked-pion", 279.7, 135, "Beam kinetic energy at threshold   279.7 MeV",
              "Pion rest energy\n135.0 MeV", "Motion of the three products\n144.7 MeV")
