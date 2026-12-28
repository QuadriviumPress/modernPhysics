"""Print comparisons for the relativity, optics and photon animations."""
import numpy as np
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle
from scipy.special import j0

from figstyle import TYPE, WIDTH, DASH, BLUE, GREEN, RED, GRAY, PURPLE, LIGHT, save, use_style
from relativity import arrow, drawing, label


def ether():
    fig, ax = drawing(12, 5)
    for x in [1, 4, 4.75]:
        ax.plot([x, x], [.65, 2.65], color=LIGHT, lw=1)
    ax.plot([1, 2.5, 4], [.65, 2.65, .65], color=RED, lw=WIDTH["primary"], dashes=DASH["dashed"])
    arrow(ax, (1, .45), (6, .45), BLUE)
    arrow(ax, (6, .2), (4.75, .2), BLUE)
    label(ax, 3.5, 3.7, r"Ether model at $v=0.60c$", weight="bold")
    label(ax, 2.5, 2.98, "Mirror", RED)
    label(ax, 1, 1.55, "Start")
    label(ax, 5.55, 1.1, "Mirror", BLUE)
    for y, t, color, name in [(2.65, 2.5, RED, "Across"), (1.35, 3.125, BLUE, "Along")]:
        ax.plot([7, 7+t], [y,y], lw=6, color=color)
        label(ax, 8, y+.43, name, color)
        label(ax, 11, y, f"{t:.3f}", color)
    label(ax, 9.25, 3.7, r"Return time ($L/c$)", weight="bold")
    save(fig, "ch01-ether-race")


def bell():
    fig, ax = drawing(12, 4.6)
    for y, length, name in [(3.65, 4, "Lab"), (1.7, 5, "Coasting frame")]:
        label(ax, 2, y, name)
        for x in [4, 4+length]:
            ax.plot(x, y, ">", color=BLUE, ms=16)
        ax.plot([4, 4+length], [y,y], color=RED, lw=2)
        label(ax, 4+length/2, y+.52, r"$L_0$" if length == 4 else r"$1.25L_0$", RED)
    ax.plot([4,8], [.7,.7], color=GRAY, ls="--")
    label(ax, 2,.7,"Relaxed string")
    save(fig, "ch02-bell-ships")


def order():
    fig, axes = plt.subplots(1, 3, figsize=(8, 3.5), sharey=True)
    for ax, b in zip(axes, [0, .5, .6]):
        x, t = np.array([600-300*b, 300-600*b])/np.sqrt(1-b*b)
        ax.axhline(0, color=GRAY, lw=1)
        ax.axvline(0, color=GRAY, lw=1)
        ax.plot([x,x], [0,t], ":", color=PURPLE)
        ax.plot(0,0,"o", color=BLUE)
        ax.plot(x,t,"o", color=RED)
        ax.text(20, 30, "1", color=BLUE)
        ax.text(x, t+30 if t >= 0 else t-55, "2", color=RED, ha="center")
        ax.set(xlim=(-70,700), ylim=(-170,400), title=f"v/c = {b:.2f}",
               xlabel=r"$x'$ (m)", xticks=[0,300,600])
    axes[0].set_ylabel(r"$ct'$ (m)")
    save(fig, "ch02-event-order")


def light_box():
    fig, ax = drawing(12, 4.2)
    ax.add_patch(Rectangle((.5,1.1), 7, 2.7, ec=GRAY, fc="none", lw=2))
    for y, start, end, color, sign in [(3.1,1.2,4.2,BLUE,"+"),(1.8,6.8,3.8,RED,"−")]:
        arrow(ax, (start,y), (end,y), color)
        label(ax, 5.5 if sign == "+" else 2.4, y, sign+"E/c", color)
    label(ax, 9.8, 3.2, "Photon pair", weight="bold")
    label(ax, 9.8, 2.45, r"$p_{\rm total}=0$")
    label(ax, 9.8, 1.6, r"$M=2E/c^2$", PURPLE)
    label(ax, 4, .54, "Ideal reflecting walls")
    save(fig, "ch03-light-box")


def air_gap():
    fig, axes = plt.subplots(2, 2, figsize=(7.3, 4.4), height_ratios=[1,3])
    x = np.linspace(-1,1,401)
    X, Y = np.meshgrid(x,x)
    for i, (title, t, field) in enumerate([
        ("Air wedge", x+1, X+1), ("Newton’s rings", 2*x*x, 2*(X*X+Y*Y))]):
        ax = axes[0,i]
        ax.plot(x, t, color=BLUE)
        ax.axhline(0, color=GRAY, lw=3)
        ax.set_title(title)
        ax.axis("off")
        axes[1,i].imshow(np.sin(2*np.pi*field/.55)**2, cmap="gray", interpolation="none", vmin=0, vmax=1)
        axes[1,i].axis("off")
    save(fig, "ch04-air-gap")


def spatial():
    fig, axes = plt.subplots(3, 1, figsize=(7,3.3), layout="constrained")
    q = np.linspace(-3,3,1000)
    for ax,w,name in zip(axes,[0,1,.05],["Point source","Extended source","Through a pinhole"]):
        pattern = .5*(1 + np.sinc(w)*np.cos(2*np.pi*q))
        ax.imshow(pattern[None,:], aspect="auto", cmap="inferno", vmin=0, vmax=1)
        ax.axis("off")
        ax.set_title(name + f" · contrast {np.sinc(w):.1%}", fontsize=TYPE["label"])
    save(fig, "ch04-spatial-coherence")


def fresnel():
    q = np.linspace(-4,4,701)
    u = np.linspace(-.5,.5,801)
    fig, axes = plt.subplots(3,1,figsize=(7,4.8),sharex=True,layout="constrained")
    for ax,F in zip(axes,[8,1,1/64]):
        phase = np.pi*(F*u**2-2*q[:,None]*u)
        intensity = abs(np.trapezoid(np.exp(1j*phase), u, axis=1))**2
        ax.plot(q,intensity/intensity.max(),color=BLUE)
        ax.set(ylim=(0,1.08),yticks=[0,1],xlim=(-4,4))
        ax.text(-3.85,.8,f"F = {F:.3g}",color=PURPLE)
    axes[1].set_ylabel("Relative intensity")
    axes[2].set_xlabel(r"Scaled position $ax/(\lambda L)$")
    save(fig, "ch05-fresnel")


def poisson():
    # Plane wave, disk radius b. Babinet: subtract the circular aperture
    # field from the unobstructed wave. Radial coordinates in units of b.
    F = 5
    r = np.linspace(0,2.1,1401)
    u,w = np.polynomial.legendre.leggauss(160)
    u = (u+1)/2
    field = np.pi*F/1j * np.exp(1j*np.pi*F*r*r) * (
        j0(2*np.pi*F*r[:,None]*u) @ (w*u*np.exp(1j*np.pi*F*u*u)))
    intensity = abs(1-field)**2
    assert np.isclose(intensity[0], 1)
    xy = np.linspace(-1.45,1.45,481)
    image = np.interp(np.hypot(xy[:,None],xy),r,intensity)
    fig, (ax,screen) = plt.subplots(1,2,figsize=(8,3.7))
    ax.set(xlim=(0,10), ylim=(-4,4), title="Equal paths from the rim")
    ax.axis("off")
    for y in range(-3,4):
        arrow(ax, (.1,y), (3.8,y), BLUE)
    ax.plot([4,4], [-2,2], color=GRAY, lw=6)
    for y in [-2,2]:
        arrow(ax,(4,y),(9.4,0),PURPLE)
        ax.plot([4,9.4],[y,y],":",color=LIGHT)
    ax.plot([9.4,9.4],[-3.5,3.5],color=GRAY)
    ax.plot(9.4,0,"o",color=RED,zorder=4)
    label(ax, 4, -2.65, "Disk")
    label(ax, 8.35, 3, "Screen")
    screen.imshow(image,cmap="gray",interpolation="none",vmin=0,vmax=1.45)
    screen.set_title("Calculated screen intensity")
    screen.axis("off")
    save(fig, "ch05-poisson-spot")


def solar():
    fig, ax = drawing(12,6)
    for x, fill, name in [(1,"#dbeefa","n type"),(6,"#fbe4da","p type")]:
        ax.add_patch(Rectangle((x,2),5,3,fc=fill))
        label(ax,x+2.5,4.55,name)
    for x in [1,11]:
        ax.plot([x,x,6],[5,.7,.7],color=GRAY,lw=2)
    arrow(ax,(6,5.9),(6,3.75),PURPLE)
    label(ax,6.6,5.55,"hf",PURPLE)
    for x,name,color in [(2,"Electron",BLUE),(10,"Hole",RED)]:
        arrow(ax,(6,3.45),(x,3.45),color)
        label(ax,x,3.93,name,color)
    arrow(ax,(5,2.45),(7,2.45),GREEN)
    label(ax,4.2,2.45,"Field",GREEN)
    ax.add_patch(Rectangle((5,.2),2,1,fc="#f6e0b2",zorder=3))
    label(ax,6,.7,"Load",zorder=4)
    arrow(ax,(1.5,1.15),(3.5,1.15),BLUE)
    label(ax,2.5,1.62,"Electron flow",BLUE)
    save(fig, "ch06-solar-cell")


if __name__ == "__main__":
    use_style()
    for draw in [ether,bell,order,light_box,air_gap,spatial,fresnel,poisson,solar]:
        draw()
