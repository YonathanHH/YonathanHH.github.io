"""Draws the tab and home-screen icons from the same geometry as
public/favicon.svg.

The site has no image build step, so this is a one-off generator kept next to
the other scripts: run `python scripts/make-icons.py` after changing the mark.
Pillow is the only dependency, and it is already used for the hero derivatives.

Colours are the Doctor Doom palette: #132718 plate, #a8a79f letters and frame,
#264112 rule. The letters are flat silver, not a gradient, because a gradient
turns to mud at 16px.
"""

from io import BytesIO
from pathlib import Path
from struct import pack

from PIL import Image, ImageDraw

PUBLIC = Path(__file__).resolve().parent.parent / "public"

PLATE = "#132718"
SILVER = "#a8a79f"
DOOM = "#264112"

# Geometry in the 48-unit box that favicon.svg uses.
H_STROKES = [
    ((28.5, 13), (28.5, 30)),  # H, left upright
    ((38.5, 13), (38.5, 30)),  # H, right upright
    ((28.5, 21), (38.5, 21)),  # H, crossbar
]
RULE = ((13, 35.5), (35, 35.5))


def y_outline(half: float) -> list[tuple[float, float]]:
    """The Y as one outline, for a stroke of half-width `half` in 48 units.

    Drawn as three strokes it leaves a step where each arm's square cap meets
    the stem, which reads as a nick in the letter at large sizes.
    """
    # Arm tips, offset from the centreline by the half-width.
    left_outer = (9 - 0.8 * half, 13 + 0.6 * half)
    left_inner = (9 + 0.8 * half, 13 - 0.6 * half)
    right_outer = (21 + 0.8 * half, 13 + 0.6 * half)
    right_inner = (21 - 0.8 * half, 13 - 0.6 * half)

    # Where each arm's outer edge meets the stem's side.
    run = (6 - 0.2 * half) / 0.6
    shoulder_y = 13 + 0.6 * half + 0.8 * run

    # Where the two inner edges cross: the notch at the top of the stem.
    notch_y = 13 - 0.6 * half + 0.8 * (6 - 0.8 * half) / 0.6

    return [
        left_outer,
        (15 - half, shoulder_y),
        (15 - half, 30),
        (15 + half, 30),
        (15 + half, shoulder_y),
        right_outer,
        right_inner,
        (15, notch_y),
        left_inner,
    ]


def render(size: int, opaque: bool = False) -> Image.Image:
    """One icon at `size` px, drawn at 8x and downsampled for clean edges."""
    ss = 8 if size <= 64 else 4
    px = size * ss
    scale = px / 48

    img = Image.new("RGBA", (px, px), PLATE if opaque else (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # A 1px frame at tab sizes, scaled up for the larger icons.
    border = max(1, round(size / 32)) * ss
    inset = border / 2
    draw.rounded_rectangle(
        [inset, inset, px - 1 - inset, px - 1 - inset],
        radius=4 * scale,
        fill=PLATE,
        outline=SILVER,
        width=border,
    )

    # Letters are heavier than in the navbar: 10.5% of the tile, never under
    # 2px, so the two uprights of the H stay apart at 16px.
    stroke = max(2, round(size * 0.105)) * ss
    half = (stroke / ss) / 2 * (48 / size)

    draw.polygon([(x * scale, y * scale) for x, y in y_outline(half)], fill=SILVER)

    for (x1, y1), (x2, y2) in H_STROKES:
        draw.line([x1 * scale, y1 * scale, x2 * scale, y2 * scale], fill=SILVER, width=stroke)

    rule = max(1, round(size * 0.06)) * ss
    draw.line(
        [RULE[0][0] * scale, RULE[0][1] * scale, RULE[1][0] * scale, RULE[1][1] * scale],
        fill=DOOM,
        width=rule,
    )

    return img.resize((size, size), Image.LANCZOS)


def write_ico(path: Path, sizes=(16, 32, 48)) -> None:
    """An ICO holding PNG frames, which every current browser reads."""
    frames = [render(size) for size in sizes]
    blobs = []
    for frame in frames:
        buffer = BytesIO()
        frame.save(buffer, format="PNG")
        blobs.append(buffer.getvalue())

    offset = 6 + 16 * len(frames)
    directory = b""
    for frame, blob in zip(frames, blobs):
        directory += pack(
            "<BBBBHHII",
            frame.width if frame.width < 256 else 0,
            frame.height if frame.height < 256 else 0,
            0,
            0,
            1,
            32,
            len(blob),
            offset,
        )
        offset += len(blob)

    path.write_bytes(pack("<HHH", 0, 1, len(frames)) + directory + b"".join(blobs))


def main() -> None:
    targets = {
        "favicon.png": (32, False),
        "icon-16.png": (16, False),
        "icon-32.png": (32, False),
        "icon-192.png": (192, False),
        "icon-512.png": (512, False),
        # iOS puts this on the home screen and fills transparency with black,
        # so it is drawn on a solid plate instead.
        "apple-touch-icon.png": (180, True),
    }

    for name, (size, opaque) in targets.items():
        render(size, opaque).save(PUBLIC / name)
        print(f"wrote public/{name} ({size}x{size})")

    write_ico(PUBLIC / "favicon.ico")
    print("wrote public/favicon.ico (16, 32, 48)")


if __name__ == "__main__":
    main()
