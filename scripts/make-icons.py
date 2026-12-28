"""Rebuild the browser icons from the approved mark with resvg-py and Pillow."""
from io import BytesIO
from pathlib import Path

import resvg_py
from PIL import Image

public = Path(__file__).resolve().parents[1] / "public"
svg = (public / "favicon.svg").read_text(encoding="utf-8")
for size in (16, 32, 180, 192, 512):
    png = resvg_py.svg_to_bytes(svg_string=svg, width=size, height=size)
    filename = "apple-touch-icon" if size == 180 else f"icon-{size}"
    (public / f"{filename}.png").write_bytes(png)
    if size == 32:
        (public / "favicon.png").write_bytes(png)
        Image.open(BytesIO(png)).save(public / "favicon.ico", sizes=[(16, 16), (32, 32)])
