# Writes the 512px copies of the network favicon (assets/favicon-512*.png):
# the transparent green mark, its mint twin for dark system appearances, and
# the light mint tile. Run from the repository root:  python tools/gen_icons.py
#
# The geometry was measured on assets/apple-touch-icon.png, the largest
# existing copy: six rings joined by ten lines on a 180px canvas. The 16px,
# 32px and Apple touch icons are tuned by hand and are not written here.
import os

from PIL import Image, ImageDraw

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets")
BASE = 180.0  # the canvas the geometry below is measured on
SIZE = 512
SS = 4  # drawn at 2048px with hard edges, then reduced to 512px for smooth ones

# Ring centres (x, y) on the 180px canvas.
RINGS = [
    (89.69, 39.76),  # top
    (39.78, 57.85),  # upper left
    (89.83, 82.45),  # centre
    (139.83, 89.73),  # right
    (39.71, 117.92),  # lower left
    (89.74, 139.83),  # bottom
]
# Lines, as pairs of ring indices.
LINES = [(0, 1), (0, 2), (0, 3), (0, 4), (1, 2), (1, 5), (2, 3), (2, 5), (3, 5), (4, 5)]
INNER, OUTER, LINE = 9.25, 17.0, 7.0  # ring hole radius, ring outer radius, line width

GREEN = (0x28, 0xA5, 0x78)
MINT = (0x9F, 0xE3, 0xD2)
TILE = (0xEE, 0xFA, 0xF4)


def mark_mask():
    """The mark as a grayscale image: white where the mark is, with smooth edges."""
    k = SIZE / BASE * SS
    big = Image.new("L", (SIZE * SS, SIZE * SS), 0)
    draw = ImageDraw.Draw(big)
    for p, q in LINES:
        (ax, ay), (bx, by) = RINGS[p], RINGS[q]
        draw.line([ax * k, ay * k, bx * k, by * k], fill=255, width=int(round(LINE * k)))
    outer = int(round(OUTER * k))
    for cx, cy in RINGS:
        x, y = cx * k, cy * k
        # Clear the whole disc first so that the lines do not show in the ring's hole.
        draw.ellipse([x - outer - 2, y - outer - 2, x + outer + 2, y + outer + 2], fill=0)
        draw.ellipse([x - outer, y - outer, x + outer, y + outer], outline=255, width=outer - int(round(INNER * k)))
    return big.resize((SIZE, SIZE), Image.LANCZOS)


def write(name, color, background=None):
    mask = mark_mask()
    if background is None:
        out = Image.new("RGBA", (SIZE, SIZE), color + (255,))
        out.putalpha(mask)
    else:
        out = Image.composite(Image.new("RGBA", (SIZE, SIZE), color + (255,)),
                              Image.new("RGBA", (SIZE, SIZE), background + (255,)), mask)
    path = os.path.join(ROOT, name)
    out.save(path, optimize=True)
    print("wrote", os.path.normpath(path))


if __name__ == "__main__":
    write("favicon-512.png", GREEN)
    write("favicon-512-dark.png", MINT)
    write("favicon-512-tile.png", GREEN, TILE)
