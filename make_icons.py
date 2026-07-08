"""Generate the extension icon set (icon16/32/48/128.png) from one design.

Design: an oxygen-centred OPb4 coordination tetrahedron (white Pb spheres, red
O, navy edges, orange bonds) on a blue rounded square, with a small magnifier
badge in the lower-right — the tetrahedron reads as "crystal structure / ICSD",
the badge as "search". Drawn on a 4x master canvas and downscaled with LANCZOS
for smooth edges. Run:  python make_icons.py
"""
import math
from PIL import Image, ImageDraw

M = 512          # master canvas = 4x of 128 px
S = M / 128.0    # scale factor: design coordinates are in 128-px space


def sc(v):
    """Scale a design-space (128-px) length to the master canvas."""
    return v * S


def lerp(a, b, t):
    """Linear blend between two RGBA colors at fraction t in [0, 1]."""
    return tuple(round(a[i] + (b[i] - a[i]) * t) for i in range(len(a)))


def make_master():
    """Render the full-resolution (512-px) RGBA icon."""
    img = Image.new("RGBA", (M, M), (0, 0, 0, 0))

    # Vertical gradient background, clipped to a rounded square.
    top, bottom = (59, 107, 240, 255), (32, 86, 224, 255)
    grad = Image.new("RGBA", (M, M))
    gd = ImageDraw.Draw(grad)
    for y in range(M):
        gd.line([(0, y), (M, y)], fill=lerp(top, bottom, y / (M - 1)))
    mask = Image.new("L", (M, M), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, M - 1, M - 1], radius=int(0.205 * M), fill=255)
    img.paste(grad, (0, 0), mask)

    d = ImageDraw.Draw(img)
    white = (255, 255, 255, 255)

    # ---- Hero: oxygen-centred OPb4 coordination tetrahedron ----
    # White Pb spheres at the vertices, red O in the centre, navy edges + orange
    # bonds (reference colours). Central atom painted last for the depth cue.
    tx, ty = sc(57), sc(54)
    apex = (tx, ty - sc(30))
    left = (tx - sc(30), ty + sc(6))
    right = (tx + sc(30), ty + sc(6))
    fb = (tx, ty + sc(32))
    verts = [apex, left, right, fb]

    d.line([left, right], fill=(22, 38, 96, 165), width=int(sc(3.0)))          # far edge, dim
    for a, b in [(apex, left), (apex, right), (apex, fb), (left, fb), (right, fb)]:
        d.line([a, b], fill=(22, 38, 96, 255), width=int(sc(3.6)))             # navy Pb–Pb edges
    for v in verts:
        d.line([(tx, ty), v], fill=(255, 140, 66, 235), width=int(sc(2.6)))    # orange O–Pb bonds

    ar = sc(9.0)
    for (x, y) in verts:                                                       # Pb spheres
        d.ellipse([x - ar, y - ar, x + ar, y + ar], fill=white)
    orr = sc(8.4)
    d.ellipse([tx - orr, ty - orr, tx + orr, ty + orr], fill=(230, 84, 60, 255))  # central O

    # ---- Small magnifier badge (lower-right): the "search" cue ----
    mx, my, mr = sc(97), sc(99), sc(15)
    d.ellipse([mx - mr, my - mr, mx + mr, my + mr], outline=white, width=int(sc(5.5)))
    a = math.radians(45)
    s = (mx + mr * math.cos(a), my + mr * math.sin(a))
    e = (sc(116), sc(118))
    d.line([s, e], fill=white, width=int(sc(6.5)))
    hw = sc(3.3)
    d.ellipse([e[0] - hw, e[1] - hw, e[0] + hw, e[1] + hw], fill=white)
    return img


def main():
    """Write icon16/32/48/128.png from the master render."""
    master = make_master()
    for s in (128, 48, 32, 16):
        master.resize((s, s), Image.LANCZOS).save(f"icon{s}.png")
    print("wrote icon128.png icon48.png icon32.png icon16.png")


if __name__ == "__main__":
    main()
