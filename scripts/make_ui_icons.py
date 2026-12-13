"""Generate Absher-style green outline icons (PNG) for the mobile app."""
from pathlib import Path
from PIL import Image, ImageDraw

OUT = Path(__file__).resolve().parents[1] / "assets" / "icons"
OUT.mkdir(parents=True, exist_ok=True)

GREEN = (0, 108, 53, 255)
WHITE = (0, 0, 0, 0)
SIZE = 128
STROKE = 7


def canvas():
    img = Image.new("RGBA", (SIZE, SIZE), WHITE)
    return img, ImageDraw.Draw(img)


def save(name: str, img: Image.Image):
    path = OUT / f"{name}.png"
    img.save(path)
    print("wrote", path.name)


def icon_car():
    img, d = canvas()
    # front car silhouette
    d.rounded_rectangle((28, 48, 100, 86), radius=10, outline=GREEN, width=STROKE)
    d.arc((36, 28, 92, 70), 200, 340, fill=GREEN, width=STROKE)
    d.ellipse((38, 78, 56, 96), outline=GREEN, width=STROKE)
    d.ellipse((72, 78, 90, 96), outline=GREEN, width=STROKE)
    d.line((48, 58, 80, 58), fill=GREEN, width=STROKE - 2)
    save("car", img)


def icon_fingerprint():
    img, d = canvas()
    cx, cy = 64, 68
    for r in (18, 28, 38, 48):
        d.arc(
            (cx - r, cy - r, cx + r, cy + r),
            200,
            340,
            fill=GREEN,
            width=STROKE - 1,
        )
    d.arc((cx - 10, cy - 22, cx + 10, cy + 6), 250, 320, fill=GREEN, width=STROKE - 1)
    save("fingerprint", img)


def icon_map():
    img, d = canvas()
    d.polygon([(30, 34), (58, 28), (58, 98), (30, 90)], outline=GREEN, width=STROKE)
    d.polygon([(58, 28), (98, 36), (98, 92), (58, 98)], outline=GREEN, width=STROKE)
    # pin
    d.ellipse((68, 42, 92, 66), outline=GREEN, width=STROKE - 1)
    d.polygon([(80, 64), (70, 86), (90, 86)], outline=GREEN, width=STROKE - 2)
    save("map", img)


def icon_box():
    img, d = canvas()
    d.polygon([(64, 24), (104, 44), (64, 64), (24, 44)], outline=GREEN, width=STROKE)
    d.line([(24, 44), (24, 84), (64, 104), (64, 64)], fill=GREEN, width=STROKE)
    d.line([(104, 44), (104, 84), (64, 104)], fill=GREEN, width=STROKE)
    d.line([(64, 64), (64, 104)], fill=GREEN, width=STROKE - 1)
    save("box", img)


def icon_traffic():
    img, d = canvas()
    d.rounded_rectangle((34, 24, 94, 104), radius=8, outline=GREEN, width=STROKE)
    for y in (44, 60, 76):
        d.line((46, y, 82, y), fill=GREEN, width=STROKE - 2)
    d.ellipse((46, 88, 56, 98), outline=GREEN, width=4)
    d.ellipse((62, 88, 72, 98), outline=GREEN, width=4)
    save("traffic", img)


def icon_gun():
    img, d = canvas()
    d.rounded_rectangle((24, 48, 88, 66), radius=6, outline=GREEN, width=STROKE)
    d.rounded_rectangle((70, 66, 92, 96), radius=6, outline=GREEN, width=STROKE)
    d.line((88, 52, 108, 52), fill=GREEN, width=STROKE)
    d.line((88, 62, 108, 62), fill=GREEN, width=STROKE)
    save("weapons", img)


def icon_home():
    img, d = canvas()
    d.polygon([(64, 24), (108, 58), (20, 58)], outline=GREEN, width=STROKE)
    d.rounded_rectangle((34, 58, 94, 104), radius=4, outline=GREEN, width=STROKE)
    d.rounded_rectangle((54, 74, 74, 104), radius=2, outline=GREEN, width=STROKE - 1)
    save("home", img)


def icon_services():
    img, d = canvas()
    d.ellipse((40, 24, 88, 72), outline=GREEN, width=STROKE)
    d.arc((28, 78, 100, 130), 200, 340, fill=GREEN, width=STROKE)
    # small gear
    d.ellipse((78, 70, 108, 100), outline=GREEN, width=STROKE - 2)
    save("services", img)


def icon_family():
    img, d = canvas()
    # left adult
    d.ellipse((22, 28, 46, 52), outline=GREEN, width=STROKE - 1)
    d.arc((14, 56, 54, 110), 200, 340, fill=GREEN, width=STROKE - 1)
    # right adult
    d.ellipse((82, 28, 106, 52), outline=GREEN, width=STROKE - 1)
    d.arc((74, 56, 114, 110), 200, 340, fill=GREEN, width=STROKE - 1)
    # child
    d.ellipse((52, 48, 72, 68), outline=GREEN, width=STROKE - 2)
    d.arc((44, 72, 80, 112), 200, 340, fill=GREEN, width=STROKE - 2)
    save("family", img)


def icon_workers():
    img, d = canvas()
    d.ellipse((28, 28, 56, 56), outline=GREEN, width=STROKE - 1)
    d.arc((18, 60, 66, 112), 200, 340, fill=GREEN, width=STROKE - 1)
    d.ellipse((72, 28, 100, 56), outline=GREEN, width=STROKE - 1)
    d.arc((62, 60, 110, 112), 200, 340, fill=GREEN, width=STROKE - 1)
    save("workers", img)


def icon_other():
    img, d = canvas()
    gap = 10
    box = 28
    positions = [(30, 30), (70, 30), (30, 70), (70, 70)]
    for x, y in positions:
        d.rounded_rectangle((x, y, x + box, y + box), radius=5, outline=GREEN, width=STROKE - 1)
    save("other", img)


def icon_search():
    img, d = canvas()
    d.ellipse((28, 28, 82, 82), outline=GREEN, width=STROKE)
    d.line((76, 76, 102, 102), fill=GREEN, width=STROKE)
    save("search", img)


def icon_settings():
    img, d = canvas()
    d.ellipse((42, 42, 86, 86), outline=GREEN, width=STROKE)
    d.ellipse((54, 54, 74, 74), outline=GREEN, width=STROKE - 2)
    for angle in range(0, 360, 45):
        import math

        rad = math.radians(angle)
        x1 = 64 + math.cos(rad) * 28
        y1 = 64 + math.sin(rad) * 28
        x2 = 64 + math.cos(rad) * 40
        y2 = 64 + math.sin(rad) * 40
        d.line((x1, y1, x2, y2), fill=GREEN, width=STROKE)
    save("settings", img)


def icon_bell():
    img, d = canvas()
    d.arc((34, 28, 94, 88), 200, 340, fill=GREEN, width=STROKE)
    d.line((34, 70, 34, 88), fill=GREEN, width=STROKE)
    d.line((94, 70, 94, 88), fill=GREEN, width=STROKE)
    d.line((34, 88, 94, 88), fill=GREEN, width=STROKE)
    d.arc((54, 88, 74, 108), 0, 180, fill=GREEN, width=STROKE - 1)
    save("bell", img)


def icon_chat():
    img, d = canvas()
    d.rounded_rectangle((24, 28, 104, 84), radius=14, outline=GREEN, width=STROKE)
    d.polygon([(48, 84), (40, 104), (68, 84)], outline=GREEN, width=STROKE - 1)
    save("chat", img)


def icon_key():
    img, d = canvas()
    d.ellipse((28, 40, 64, 76), outline=GREEN, width=STROKE)
    d.ellipse((38, 50, 54, 66), outline=GREEN, width=STROKE - 2)
    d.line((62, 58, 104, 58), fill=GREEN, width=STROKE)
    d.line((92, 58, 92, 74), fill=GREEN, width=STROKE - 1)
    d.line((100, 58, 100, 70), fill=GREEN, width=STROKE - 1)
    save("key", img)


def icon_passport():
    img, d = canvas()
    d.rounded_rectangle((34, 22, 94, 106), radius=8, outline=GREEN, width=STROKE)
    d.ellipse((50, 40, 78, 68), outline=GREEN, width=STROKE - 1)
    d.line((48, 80, 80, 80), fill=GREEN, width=STROKE - 2)
    d.line((52, 90, 76, 90), fill=GREEN, width=STROKE - 2)
    save("passport", img)


def icon_idcard():
    img, d = canvas()
    d.rounded_rectangle((20, 36, 108, 92), radius=8, outline=GREEN, width=STROKE)
    d.rounded_rectangle((30, 46, 54, 76), radius=4, outline=GREEN, width=STROKE - 2)
    d.line((64, 52, 96, 52), fill=GREEN, width=STROKE - 2)
    d.line((64, 64, 90, 64), fill=GREEN, width=STROKE - 2)
    d.line((64, 76, 86, 76), fill=GREEN, width=STROKE - 2)
    save("idcard", img)


def icon_visa():
    img, d = canvas()
    d.rounded_rectangle((26, 30, 102, 98), radius=8, outline=GREEN, width=STROKE)
    d.line((40, 48, 88, 48), fill=GREEN, width=STROKE - 2)
    d.line((40, 62, 88, 62), fill=GREEN, width=STROKE - 2)
    d.line((40, 76, 72, 76), fill=GREEN, width=STROKE - 2)
    save("visa", img)


def icon_license():
    img, d = canvas()
    d.rounded_rectangle((20, 40, 108, 88), radius=8, outline=GREEN, width=STROKE)
    d.ellipse((34, 52, 58, 76), outline=GREEN, width=STROKE - 2)
    d.line((68, 56, 96, 56), fill=GREEN, width=STROKE - 2)
    d.line((68, 68, 90, 68), fill=GREEN, width=STROKE - 2)
    save("license", img)


def main():
    icon_car()
    icon_fingerprint()
    icon_map()
    icon_box()
    icon_traffic()
    icon_gun()
    icon_home()
    icon_services()
    icon_family()
    icon_workers()
    icon_other()
    icon_search()
    icon_settings()
    icon_bell()
    icon_chat()
    icon_key()
    icon_passport()
    icon_idcard()
    icon_visa()
    icon_license()
    print("done ->", OUT)


if __name__ == "__main__":
    main()
