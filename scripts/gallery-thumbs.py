"""Make the 4:3 grid thumbnails (400 and 800 px wide) for every photo in src/data/galleryData.ts.

Each thumbnail is cut from the full photo at the entry's `focus` (0 = top/left, 1 = bottom/right,
default 0.5), so the crop keeps the subject. Run from the repo root: python3 scripts/gallery-thumbs.py
Needs Pillow (pip install pillow).
"""
import re
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parent.parent
data = (root / "src/data/galleryData.ts").read_text()

for block in re.findall(r"\{[^{}]*?src: \"[^\"]+\"[^{}]*?\}", data):
    src = re.search(r'src: "([^"]+)"', block).group(1)
    m = re.search(r"focus: ([\d.]+)", block)
    focus = float(m.group(1)) if m else 0.5
    full = root / "public" / src.lstrip("/")
    im = Image.open(full).convert("RGB")
    w, h = im.size
    if w / h < 4 / 3:  # taller than 4:3: cut a band across the full width
        ch = round(w * 3 / 4)
        y = round((h - ch) * focus)
        box = (0, y, w, y + ch)
    else:  # wider than 4:3: cut a band down the full height
        cw = round(h * 4 / 3)
        x = round((w - cw) * focus)
        box = (x, 0, x + cw, h)
    crop = im.crop(box)
    for width in (400, 800):
        out = full.parent / "thumbs" / f"{full.stem}-{width}.webp"
        crop.resize((width, width * 3 // 4), Image.LANCZOS).save(out, "WEBP", quality=80, method=6)
    print(f"{src}  focus {focus}")
