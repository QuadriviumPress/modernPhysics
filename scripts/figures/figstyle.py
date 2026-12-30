"""Shared matplotlib styling for figures in *Modern Physics*.

All generated figures are written as SVG into ``images/`` and committed, because
the MyST build on GitHub Pages runs ``myst build --html`` only -- there is no
Python kernel at build time. Regenerate with::

    python3 scripts/figures/ch04_figures.py
    python3 scripts/figures/ch05_figures.py

The palette matches the hand-authored SVG schematics in ``images/``.
"""

import json
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt

from figure_output import save_illustration

IMAGES = Path(__file__).resolve().parents[2] / "images"

STYLE = json.loads((IMAGES.parent / "visual-style" / "style.json").read_text())
COLORS = STYLE["colors"]
TYPE = STYLE["type"]["printPt"]
WIDTH = STYLE["strokes"]["printPt"]
DASH = STYLE["strokes"]["dash"]
BLUE, RED, GREEN, PURPLE, ORANGE, GRAY, LIGHT = (
    COLORS[key] for key in ("blue", "red", "green", "purple", "orange", "gray", "light")
)
DARK = COLORS["ink"]
CYCLE = [COLORS[key] for key in STYLE["cycle"]]

RC = {
    "figure.facecolor": COLORS["paper"],
    "savefig.facecolor": COLORS["paper"],
    "axes.facecolor": COLORS["paper"],
    "font.family": "sans-serif",
    "font.sans-serif": STYLE["type"]["families"][:1],
    "font.size": TYPE["label"],
    "axes.titlesize": TYPE["title"],
    "axes.titleweight": "bold",
    "axes.labelsize": TYPE["label"],
    "axes.edgecolor": COLORS["ink"],
    "axes.linewidth": WIDTH["axis"],
    "axes.grid": False,
    "grid.color": LIGHT,
    "grid.linewidth": WIDTH["guide"],
    "xtick.major.width": WIDTH["axis"],
    "ytick.major.width": WIDTH["axis"],
    "lines.scale_dashes": False,
    "lines.dashed_pattern": DASH["dashed"],
    "lines.dotted_pattern": DASH["dotted"],
    "axes.spines.top": False,
    "axes.spines.right": False,
    "xtick.labelsize": TYPE["tick"],
    "ytick.labelsize": TYPE["tick"],
    "xtick.color": COLORS["ink"],
    "ytick.color": COLORS["ink"],
    "legend.frameon": False,
    "legend.fontsize": TYPE["legend"],
    "lines.linewidth": WIDTH["primary"],
    "mathtext.fontset": "dejavusans",
    "svg.fonttype": "path",
    # Stable element ids make regenerated SVGs byte-for-byte comparable in CI.
    "svg.hashsalt": "modern-physics",
    "path.simplify": True,
    "path.simplify_threshold": 1.0,
}


def use_style():
    plt.rcParams.update(RC)


def save(fig, name):
    """Save *fig* as ``images/<name>.svg`` and report the byte size."""
    # Keep embedded intensity maps at print resolution.
    return save_illustration(fig, name, IMAGES, dpi=300)


def mono_cmap(color=RED, name="mono"):
    """Black-to-*color* colormap, so an intensity strip reads like laser light on a screen."""
    from matplotlib.colors import LinearSegmentedColormap, to_rgb

    r, g, b = to_rgb(color)
    # Push the top end toward white so saturated fringes look bright, not muddy.
    return LinearSegmentedColormap.from_list(
        name, [(0.0, "#000000"), (0.75, (r, g, b)), (1.0, (min(r + 0.35, 1), min(g + 0.55, 1), min(b + 0.55, 1)))]
    )


def fringe_strip(ax, x, intensity, cmap=None, gamma=1.0):
    """Render an intensity profile as the bright/dark band pattern seen on a screen.

    ``gamma < 1`` brightens faint bands so they survive reproduction; say so in the
    caption whenever it is used, since the strip is then no longer linear in intensity.
    """
    ax.imshow(
        (intensity ** gamma)[None, :],
        aspect="auto",
        cmap=cmap if cmap is not None else mono_cmap("#d94a3d"),
        vmin=0.0,
        vmax=1.0,
        extent=(x[0], x[-1], 0, 1),
        interpolation="bilinear",
    )
    ax.set_yticks([])
    ax.set_xticks([])
    for side in ("top", "bottom", "left", "right"):
        ax.spines[side].set_visible(True)
        ax.spines[side].set_color(COLORS["ink"])
        ax.spines[side].set_linewidth(0.8)
