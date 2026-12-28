"""Numerical and schematic diagrams for the remaining in-text calculations."""

import numpy as np
from matplotlib.patches import Rectangle
from figstyle import BLUE, RED, GREEN, GRAY, LIGHT, PURPLE, save, use_style
from relativity import drawing, graph, label, arrow
from worked_examples import partition


def bars(name, axis, rows):
    fig, ax = graph(axis, "", 1, len(rows))
    y = np.arange(len(rows))[::-1] + .5
    values = np.array([v for _, v in rows])
    width = max(abs(values))
    ax.set(xlim=(min(0, min(values)-.24*width), 1.26*width),
           yticks=y, yticklabels=[k for k, _ in rows])
    ax.grid(axis="y", visible=False)
    ax.axvline(0, color=GRAY, lw=1)
    for i, (v, h) in enumerate(zip(values, y)):
        color = RED if v < 0 else (BLUE, GREEN, PURPLE)[i % 3]
        ax.barh(h, v, height=.48, color=color)
        ax.text(v+np.sign(v)*width*.025, h, f"{v:g}", color=color,
                va="center", ha="left" if v > 0 else "right")
    save(fig, name)


def curve(name, xlabel, ylabel, x, y, points, log=False):
    fig, ax = graph(xlabel, ylabel, max(x), max(y)*1.17)
    ax.set_xlim(min(x), max(x))
    if min(y) < 0:
        ax.set_ylim(bottom=min(y)*1.1)
    if log:
        ax.set_yscale("log")
        ax.set_ylim(min(y)*.6, max(y)*2)
    ax.plot(x, y, color=BLUE)
    for a, b, text in points:
        ax.plot(a, b, "o", color=RED, clip_on=False)
        # Put the label on the side where the curve falls away.
        right = np.interp(a-.001, x, y) < np.interp(a+.001, x, y)
        if "moseley" in name or "voltage" in name or "order" in name:
            right = a > (max(x)+min(x))/2
        if log:
            right = False
        ax.annotate(text, (a, b), xytext=(0, 21) if "order" in name else (-10 if right else 10, 14),
                    textcoords="offset points", ha="center" if "order" in name else ("right" if right else "left"), color=RED)
    save(fig, name)


def ledger(name, headings, rows):
    """Align signed contributions with their totals."""
    fig, ax = drawing(12, 1.05*(len(rows)+1))
    for i, row in enumerate([headings, *rows]):
        y = 1.05*(len(rows)-i+.5)
        if i:
            ax.axhline(y+.52, color=LIGHT, lw=1)
        for j, text in enumerate(row):
            label(ax, (j+.5)*12/len(row), y, text,
                  GRAY if not i else (BLUE, PURPLE, RED, GREEN)[j],
                  weight="bold" if not i else "normal")
        if i:
            symbols = {"screen": ("−", "="), "kaon": ("+", "="),
                       "bonds": ("−", "→")}
            operation = symbols.get(name.split("-")[-1])
            if operation:
                for x, op in zip([6, 9], operation):
                    label(ax, x, y, op, GRAY)
            else:
                label(ax, 3.6, y, "→", GRAY)
    save(fig, name)


def relativity():
    b = np.linspace(0, .8, 200)
    curve("ch02-worked-order", "Frame speed / c", "Time of event 2 (µs)",
          b, (1-2*b)/np.sqrt(1-b*b), [(.5, 0, "Simultaneous"), (.6, -.25, "−0.25 µs")])
    n = np.linspace(1, 2, 200)
    curve("ch02-worked-drag", "Refractive index", "Fraction of flow speed added",
          n, 1-n**-2, [(1.33, 1-1/1.33**2, "Water   0.435")])
    fig, ax = drawing(10, 4)
    ax.plot([.6, 2.8], [2, 2], color=BLUE)
    t = np.linspace(0, np.pi*.72, 100)
    ax.plot(2.8+1.6*np.sin(t), .4+1.6*np.cos(t), color=BLUE)
    arrow(ax, (.7, 2), (2.6, 2), BLUE)
    label(ax, 1.6, 2.4, "Proton", BLUE)
    arrow(ax, (2.8, .4), (4.4, .4), RED, "<->")
    label(ax, 3.6, .12, "$r$", RED)
    label(ax, 3.1, 3, "⊙     ⊙     ⊙", GRAY)
    label(ax, 3.1, 3.65, "Field out of page")
    label(ax, 7.4, 2.65, "From curvature", BLUE)
    label(ax, 7.4, 2, "$p=|q|Br$", BLUE)
    label(ax, 7.4, .92, "From flight time", GREEN)
    label(ax, 7.4, .32, "$u=$ distance / time", GREEN)
    save(fig, "ch03-worked-track")
    partition("ch03-worked-beam", 6, 2, "Beam kinetic energy   $6mc^2$",
              "New pair\n$2mc^2$", "Motion of four particles\n$4mc^2$")


def interference():
    x = np.linspace(0, 1250, 501)
    fig, ax = graph("Extra path (nm)", "Wave displacement (relative)", 1250, 1.25)
    ax.set(ylim=(-1.25, 1.55), xticks=np.arange(0, 1251, 250))
    for n, text, color, ls in [(1, "Air", BLUE, "-"), (1.33, "Water", GREEN, "--")]:
        ax.plot(x, np.cos(2*np.pi*n*x/500), ls, color=color, label=text)
    ax.legend(ncol=2, loc="upper center")
    save(fig, "ch04-worked-cycles")
    fig, ax = graph("Bright order", "Position (mm)", 3, 22)
    m = np.arange(-3, 4)
    ax.set(xlim=(-3.5, 3.5), ylim=(-22, 22), xticks=m, yticks=6.5*m)
    ax.plot(m, 6.5*m, "o-", color=BLUE)
    ax.plot([0, 1, 1], [0, 0, 6.5], color=RED)
    label(ax, 1.85, 3.25, "6.50 mm", RED)
    save(fig, "ch04-worked-slope")
    fig, ax = graph("Screen position (mm)", "", 30, 2)
    ax.set(xlim=(-30, 30), yticks=[], xticks=[-25, 0, 25])
    ax.axvspan(-25, 25, color=LIGHT, alpha=.4)
    for j in range(-4, 5):
        color = BLUE if abs(j) <= 3 else RED
        ax.vlines(j*6.552, .4, 1.35, color=color, lw=3)
        label(ax, j*6.552, 1.6, str(j), color)
    save(fig, "ch04-worked-orders")
    fig, ax = graph("Screen position (mm)", "", 21, 2)
    ax.set(xlim=(-21, 21), yticks=[.5, 1.5], yticklabels=["Water", "Air"])
    for y, d, color in [(.5, 6.552/1.33, GREEN), (1.5, 6.552, BLUE)]:
        ax.vlines(np.arange(-4, 5)*d, y-.32, y+.32, color=color, lw=3)
    save(fig, "ch04-worked-immersion")
    bars("ch04-worked-coherence", "Length (mm)",
         [("Sodium coherence", .6), ("Path difference", 100), ("Laser coherence", 200)])
    x = np.linspace(-3.276, 3.276, 300)
    curve("ch04-worked-half", "Screen position (mm)", "Relative intensity", x,
          np.cos(np.pi*x/6.552)**2, [(-1.638, .5, "−1.64"), (1.638, .5, "+1.64")])
    for name, n, base, back in [
            ("soap", "1.33", "Air", "No flip"),
            ("coating", "1.38", "Glass", "Half-cycle flip")]:
        fig, ax = drawing(11, 4.5)
        ax.axhspan(1, 2.85, color=LIGHT, alpha=.5)
        ax.hlines([1, 2.85], 0, 11, color=GRAY)
        label(ax, .85, 3.65, "Air")
        label(ax, 1, 1.85, f"n = {n}")
        label(ax, .85, .48, base)
        arrow(ax, (2.1, 4.3), (3, 2.85), BLUE)
        arrow(ax, (3, 2.85), (3.9, 4.3), RED)
        ax.plot([3, 4, 5], [2.85, 1, 2.85], color=GREEN)
        arrow(ax, (5, 2.85), (5.9, 4.3), GREEN)
        label(ax, 8.4, 3.7, "Front: half-cycle flip", RED)
        label(ax, 8.4, 1.95, "Travel: half a cycle", GREEN)
        label(ax, 8.4, .48, "Back: "+back.lower(), GREEN)
        save(fig, "ch04-worked-"+name)
    fig, ax = drawing(11, 3.5)
    ax.plot([.5, 9], [.9, .9], color=BLUE)
    ax.plot([.5, 9], [.9, 3], color=BLUE)
    ax.vlines(9, .9, 3, color=RED, lw=5)
    label(ax, 9.99, 2, "50.1 µm", RED)
    label(ax, 5, .44, "10.0 cm")
    for m in [0, 85, 170]:
        x = .5+8.5*m/170
        ax.vlines(x, .9, .9+2.1*m/170, ls=":", color=GRAY)
        label(ax, x+.35, 1.32+2.1*m/170, f"m = {m}")
    save(fig, "ch04-worked-wedge")
    for name, left, right, top, bottom in [
            ("mirror", "Old position", "New position", "Outward   +0.353 mm", "Return   +0.353 mm"),
            ("cell", "Entrance", "Exit", "Outward   −14.6 µm", "Return   −14.6 µm")]:
        fig, ax = drawing(10, 3.6)
        for x, text in [(1.6, left), (8.4, right)]:
            ax.vlines(x, .25, 2.8, color=GRAY, lw=2)
            label(ax, x, 3.18, text)
        arrow(ax, (1.6, 2), (8.4, 2), BLUE)
        arrow(ax, (8.4, .95), (1.6, .95), GREEN)
        label(ax, 5, 2.4, top, BLUE)
        label(ax, 5, .53, bottom, GREEN)
        save(fig, "ch04-worked-"+name)


def diffraction():
    x = np.linspace(400, 1000, 301)
    fig, ax = graph("Slit width (nm)", r"Required $\sin\theta_1$", 1000, 1.6)
    ax.set_xlim(400, 1000)
    ax.axhspan(1, 1.6, color=LIGHT, alpha=.5)
    ax.plot(x, 580/x, color=BLUE)
    ax.plot(580, 1, "o", color=RED)
    label(ax, 790, 1.35, "No physical angle")
    label(ax, 525, .84, "580 nm", RED)
    save(fig, "ch05-worked-limit")
    x = np.linspace(-6, 6, 1501)
    fig, ax = graph(r"$d\sin\theta/\lambda$", "Relative intensity", 6, 1.1)
    ax.set(xlim=(-6, 6), xticks=range(-6, 7))
    ax.plot(x, np.sinc(x/5)**2, "--", color=GREEN)
    ax.plot(x, np.sinc(x/5)**2*np.cos(np.pi*x)**2, color=BLUE)
    ax.plot([-5, 5], [0, 0], "x", color=RED, ms=10, clip_on=False)
    save(fig, "ch05-worked-missing")
    x = np.linspace(300, 1500, 500)
    curve("ch05-worked-sodium", "Illuminated lines", "Minimum separation (nm)",
          x, 589/x, [(982, 589/982, "982 lines")])
    for name, angles, title in [("grating", [0, 14.48, 30, 48.59, 90], "Order"),
                                ("bragg", [22.5, 49.95], "Order")]:
        fig, ax = drawing(10, 5)
        ax.axhline(.45, color=LIGHT)
        ax.vlines(1, .45, 4.7, color=LIGHT)
        for i, angle in enumerate(angles):
            a = np.deg2rad(angle)
            end = (1+4*np.cos(a), .45+4*np.sin(a))
            arrow(ax, (1, .45), end, BLUE)
            j = i+int(name == "bragg")
            label(ax, end[0]+.36, end[1], str(j), BLUE)
            label(ax, 7.75, 1+i*.76, f"{title} {j}     {angle:.1f}°")
        save(fig, "ch05-worked-"+name)
    x = np.linspace(0, 450, 200)
    curve("ch05-worked-moon", "Distance (thousand km)", "Resolvable separation (m)",
          x, .28*x, [(384, 107.52, "Moon")])
    bars("ch05-worked-seeing", "Angular separation (arcseconds)",
         [("Diffraction", .058), ("Atmospheric blur", 1)])


def particles():
    x = np.linspace(200, 2000, 600)
    y = x**-5/np.expm1(1.4388e7/(5778*x))
    curve("ch06-worked-sun", "Wavelength (nm)", "Relative spectral radiance",
          x, y/y.max(), [(502, 1, "502 nm")])
    x = np.linspace(30, 120, 300)
    curve("ch06-worked-cutoff", "Accelerating voltage (kV)", "Minimum wavelength (pm)",
          x, 1240/x, [(80, 15.5, "15.5 pm")])
    x = np.linspace(0, 180, 300)
    curve("ch06-worked-compton", "Scattering angle (degrees)", "Wavelength increase (pm)",
          x, 2.426*(1-np.cos(np.deg2rad(x))), [(60, 1.213, "1.21 pm")])
    partition("ch06-worked-pair", 3, 1.022, "Photon energy   3.00 MeV",
              "Two rest energies\n1.022 MeV", "Shared kinetic energy\n1.978 MeV")
    x = np.linspace(25, 400, 300)
    curve("ch07-worked-voltage", "Accelerating voltage (V)", "Wavelength (nm)",
          x, 1.226/np.sqrt(x), [(100, .1226, "100 V"), (400, 1.226/np.sqrt(400), "400 V")])
    x = np.linspace(0, 332, 400)
    fig, ax = graph("Distance around orbit (pm)", "Relative wave amplitude", 332, 1.2)
    ax.set(ylim=(-1.2, 1.2), xticks=[0, 83, 166, 249, 332])
    ax.plot(x, np.cos(2*np.pi*x/332), color=BLUE)
    ax.plot([0, 332], [1, 1], "o", color=RED, clip_on=False)
    save(fig, "ch07-worked-orbit")
    bars("ch07-worked-nucleus", "Energy (MeV)",
         [("Rest energy", .511), ("Momentum scale × c", 19.73)])


def quantum():
    x = np.linspace(0, 1, 401)
    fig, ax = graph("Position / well width", "Density × well width", 1, 2.25)
    y = 2*np.sin(np.pi*x)**2
    for mask, color in [(x <= .5, BLUE), (x >= .5, GREEN)]:
        ax.fill_between(x[mask], y[mask], color=color, alpha=.22)
        ax.plot(x[mask], y[mask], color=color)
    for a in [.32, .68]:
        label(ax, a, .65, "50%")
    save(fig, "ch08-worked-mean")
    x = np.linspace(0, 1, 501)
    k = np.sqrt(1-x)
    curve("ch08-worked-reflection", "Step height / incident energy", "Reflected fraction",
          x, ((1-k)/(1+k))**2, [(.5, .02944, "2.94%")])
    x = np.linspace(0, .24, 201)
    curve("ch08-worked-current", "Increase in gap (nm)", "Current / initial current",
          x, np.exp(-20.4*x), [(.1, np.exp(-2.04), "0.13")])
    fig, ax = graph("Position spread (m)", "", 1e-11, 2)
    ax.set(xscale="log", xlim=(1e-19, 1e-10), yticks=[.5, 1.5], yticklabels=["Spring", "CO"])
    for a, y, text in [(2.3e-18, .5, "2.3 attometers"), (3.4e-12, 1.5, "3.4 pm")]:
        ax.plot(a, y, "o", color=BLUE)
        label(ax, a, y+.25, text)
    save(fig, "ch08-worked-spread")
    fig, ax = drawing(10, 5.6)
    ax.vlines(3, .1, 5.5, color=GRAY)
    for m in range(-2, 3):
        a = np.sqrt(6-m*m)
        arrow(ax, (3, 2.8), (3+a, 2.8+m), BLUE)
        ax.hlines(2.8+m, 3, 3+a, ls=":", color=GRAY)
        label(ax, 2.4, 2.8+m, str(m))
        label(ax, 7.5, 2.8+m, f"{np.degrees(np.arccos(m/np.sqrt(6))):.1f}°", GREEN)
    label(ax, 2.25, 5.36, r"$m_\ell$")
    label(ax, 7.5, 5.36, "Angle to z")
    save(fig, "ch09-worked-projections")


def atoms():
    ledger("ch10-worked-helium", ["Ion or atom", "Ionization (eV)", "Peak radius (pm)"],
           [["H", "13.6", "52.9"], ["He⁺", "54.4", "26.45"]])
    x = np.linspace(0, 1, 400)
    fig, ax = graph("Distance along beam (m)", "Deflection (mm)", 1, 1)
    ax.set_ylim(-1, 1)
    ax.axvspan(0, .5, color=LIGHT, alpha=.4)
    y = np.where(x < .5, 1.12*x*x, .28+1.12*(x-.5))
    for sign, color in [(1, BLUE), (-1, GREEN)]:
        ax.plot(x, sign*y, color=color)
    label(ax, .25, .72, "Magnet")
    label(ax, .78, 0, "Drift")
    save(fig, "ch10-worked-drift")
    fig, ax = drawing(10, 4.5)
    ax.hlines(2.25, .5, 2.6, color=GRAY)
    label(ax, 1.55, 1.8, "Zero field")
    for m in [-1, 0, 1]:
        y = 2.25+1.55*m
        ax.plot([2.6, 4.6], [2.25, y], ":", color=GRAY)
        ax.hlines(y, 4.6, 7, color=BLUE)
        label(ax, 8.55, y, f"{14*m} GHz", BLUE)
    save(fig, "ch10-worked-zeeman")
    bars("ch10-worked-fine", "Splitting (µeV)", [("Estimate", 180), ("Measured", 45)])
    ledger("ch11-worked-screen", ["Atom", "Charge Z", "Shielding", "Effective Z"],
           [["Na", "11", "8.80", "2.20"], ["Cl", "17", "10.90", "6.10"]])
    fig, ax = drawing(10, 5)
    for j, text in enumerate(["2s", "2p", "After removal"]):
        label(ax, [2.2, 5, 8.6][j], 4.65, text)
    for i, (atom, n, final) in enumerate([("Be⁺", 0, "2s¹"), ("B⁺", 0, "2s²"),
                                          ("N⁺", 2, "2p²"), ("O⁺", 3, "2p³")]):
        y = 3.8-i
        label(ax, .7, y, atom)
        label(ax, 8.6, y, final)
        for j, a in enumerate([2.2, 4, 5, 6]):
            ax.add_patch(Rectangle((a-.43, y-.38), .86, .76, fill=False, edgecolor=GRAY))
            count = (1 if i == 0 else 2) if j == 0 else int(n >= j)
            for k in range(count):
                pos = a + (.16 if k else -.16)
                h = -.29 if k else .29
                arrow(ax, (pos, y-h), (pos, y+h), GREEN if count == 1 else BLUE)
    save(fig, "ch11-worked-removal")
    x = np.linspace(26, 31, 100)
    curve("ch11-worked-moseley", "Atomic number", "Frequency (10¹⁸ Hz)",
          x, 1.94*((x-1)/28)**2, [(28, 1.804, "Ni"), (29, 1.94, "Cu")])
    x = np.linspace(300, 1500, 301)
    curve("ch11-worked-thermal", "Temperature (K)", "Upper / lower population",
          x, np.exp(-1.79/(8.617e-5*x)), [(300, 8.5e-31, "Room temperature")], True)


def molecules():
    fig, ax = drawing(10, 5)
    for i, (text, count, electrons) in enumerate([
            ("σ 2s", 1, 2), ("σ* 2s", 1, 2), ("σ 2p", 1, 2),
            ("π 2p", 2, 2), ("π* 2p", 2, 1), ("σ* 2p", 1, 0)]):
        y = .18+.79*i
        label(ax, 1.5, y+.26, text)
        for a in ([5] if count == 1 else [4, 6]):
            ax.hlines(y, a-.75, a+.75, color=GRAY)
            for j in range(electrons):
                x = a+.34*j-.17
                arrow(ax, (x, y+.06+.53*j), (x, y+.59-.53*j), RED if electrons == 1 else BLUE)
        label(ax, 8.6, y+.26, f"{count*electrons} e⁻")
    save(fig, "ch12-worked-oxygen")
    ledger("ch12-worked-bonds", ["Molecule", "Bonding", "Antibonding", "Bond order"],
           [["N₂", "8", "2", "3"], ["N₂⁺", "7", "2", "2.5"],
            ["O₂", "8", "4", "2"], ["O₂⁺", "8", "3", "2.5"]])
    bars("ch12-worked-boiling", "Boiling point (°C)",
         [("Butane", -1), ("Acetone", 56), ("Hydrogen sulfide", -60), ("Water", 100)])
    fig, ax = graph("Offset from band center (cm⁻¹)", "", 14, 1.5)
    ax.set(xlim=(-14, 14), xticks=np.arange(-3, 4)*3.85, yticks=[])
    for sign, color, branch in [(-1, BLUE, "P"), (1, GREEN, "R")]:
        ax.vlines(sign*np.arange(1, 4)*3.85, 0, 1, color=color, lw=3)
        label(ax, sign*7.7, 1.25, branch+" branch", color)
    save(fig, "ch12-worked-lines")


def nuclei():
    bars("ch13-worked-iron", "Contribution to binding energy (MeV)",
         [("Volume", 868), ("Surface", -245.9), ("Coulomb", -122.3),
          ("Asymmetry", -6.6), ("Pairing", 1.7)])
    x = np.linspace(0, 3500, 200)
    curve("ch13-worked-radium", "Elapsed time (years)", "Radium activity (GBq)",
          x, 36.6*2**(-x/1600), [(1600, 18.3, "18.3 GBq"), (3200, 9.15, "9.15 GBq")])
    for name, a, b, left, right in [
            ("uranium", 4, 234, "Alpha   4.20 MeV", "Thorium   0.07 MeV"),
            ("fusion", 1, 4, "Neutron   14.1 MeV", "Alpha   3.5 MeV")]:
        fig, ax = drawing(10, 3.6)
        arrow(ax, (5, 2.1), (1, 2.1), BLUE)
        arrow(ax, (5, 2.1), (9, 2.1), GREEN)
        label(ax, 2.6, 2.65, left, BLUE)
        label(ax, 7.4, 2.65, right, GREEN)
        label(ax, 5, 3.3, "Equal momentum magnitudes")
        split = 10*b/(a+b)
        ax.hlines(.97, 0, split, color=BLUE, lw=10)
        ax.hlines(.97, split, 10, color=GREEN, lw=10)
        label(ax, 5, .36, "Shares of kinetic energy")
        save(fig, "ch13-worked-"+name)


def particle_physics():
    fig, ax = drawing(10, 4)
    for y, direction, text, color in [(2.85, 1, "Gravity", BLUE), (1, -1, "Electric force", RED)]:
        label(ax, 5, y+.58, text, color)
        for x, sign in [(2.5, 1), (7.5, -1)]:
            arrow(ax, (x, y), (x+direction*sign*1.92, y), color)
            ax.plot(x, y, "o", color=color, ms=17)
            label(ax, x, y, "+", "white")
    save(fig, "ch14-worked-forces")
    fig, ax = drawing(11, 4.5)
    for start, end in [((.4, 2), (3, 2)), ((3, 2), (5, 3.8)),
                       ((7, 2), (9.4, 3.8)), ((7, 2), (9.4, .4))]:
        arrow(ax, start, end, BLUE)
    arrow(ax, (3, 2), (7, 2), RED)
    label(ax, 1, 2.45, "n")
    label(ax, 5.4, 3.8, "p")
    label(ax, 5, 2.45, "W⁻", RED)
    label(ax, 10, 3.8, "e⁻")
    label(ax, 10, .4, r"$\bar\nu_e$")
    label(ax, 3, 1.48, "1")
    label(ax, 7, 1.48, "2")
    save(fig, "ch14-worked-vertices")
    fig, ax = drawing(15, 8)
    arrow(ax, (1, 6.5), (13.4, 6.5), GRAY)
    arrow(ax, (13.4, 6.5), (13.4, 1.4), GRAY)
    arrow(ax, (1, 6.5), (13.4, 1.4), BLUE)
    arrow(ax, (13.4, .95), (1, 6.05), RED)
    label(ax, 7.2, 7.2, "+12.4")
    label(ax, 14.2, 4, "−5.1")
    label(ax, 8.6, 4.6, "Visible", BLUE, rotation=-22)
    label(ax, 6, 2.9, "Missing", RED, rotation=-22)
    save(fig, "ch14-worked-transverse")
    x = np.linspace(0, 7, 250)
    fig, ax = graph("Distance (km)", "Fraction surviving", 7, 1.1)
    for length, name, ls, color in [(2.44, "Lab lifetime", "-", BLUE), (.637, "Without dilation", "--", RED)]:
        ax.plot(x, np.exp(-x/length), ls, color=color, label=name)
        ax.plot(length, np.exp(-1), "o", color=color)
    ax.legend()
    save(fig, "ch14-worked-lifetime")
    ledger("ch14-worked-kaon", ["Quantity", "Up", "Antistrange", "Total"],
           [["Charge / e", "+2/3", "+1/3", "+1"], ["Baryon no.", "+1/3", "−1/3", "0"],
            ["Strangeness", "0", "+1", "+1"]])
    fig, ax = drawing(11, 4)
    for y, start, end, text in [(2.9, "No strange quarks", r"$d\bar s$  and  $uds$", "Create a pair"),
                                 (1, "$uds$", r"$uud$  and  $d\bar u$", "Weak decay")]:
        label(ax, 1.8, y, start, BLUE)
        arrow(ax, (3.65, y), (7.3, y), GRAY)
        label(ax, 5.48, y+.44, text)
        label(ax, 9.15, y, end, GREEN)
    save(fig, "ch14-worked-strange")


if __name__ == "__main__":
    use_style()
    relativity()
    interference()
    diffraction()
    particles()
    quantum()
    atoms()
    molecules()
    nuclei()
    particle_physics()
