"""Makes the small pictures of the trays for the Parents page: a tray on the table, cut close. Needs Pillow.
Run: python3 scripts/small-trays.py"""
from pathlib import Path
from PIL import Image

SHELF = Path(__file__).resolve().parent.parent / "public/images/shelf"
W, H = 480, 331


def fit(name):
    picture = Image.open(SHELF / name).convert("RGBA")
    width = round(W * 1.96)
    return picture.resize((width, round(picture.height * width / picture.width)), Image.LANCZOS)


table = fit("table.webp")
for tray in sorted(SHELF.glob("tray-*.webp")):
    slug = tray.stem.removeprefix("tray-")
    if slug == "move":
        continue
    small = Image.new("RGBA", (W, H), "#f0e5cf")
    for picture in (table, fit(tray.name)):
        layer = Image.new("RGBA", (W, H))
        layer.paste(picture, (-round(W * 0.1), -round(H * 0.3)))
        small = Image.alpha_composite(small, layer)
    small.convert("RGB").save(SHELF / f"small-{slug}.webp", quality=82, method=6)
    print(slug)
