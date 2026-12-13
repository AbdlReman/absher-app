from PIL import Image, ImageOps, ImageDraw
from pathlib import Path

logo_path = Path(r"c:\Users\Hp\Desktop\absher\mobile\assets\brand\absher-logo.jpg")
assets = Path(r"c:\Users\Hp\Desktop\absher\mobile\assets")
res = Path(r"c:\Users\Hp\Desktop\absher\mobile\android\app\src\main\res")

logo = Image.open(logo_path).convert("RGBA")


def make_icon(size, bg=(232, 243, 236, 255), pad_ratio=0.18):
    canvas = Image.new("RGBA", (size, size), bg)
    max_side = int(size * (1 - pad_ratio * 2))
    fitted = ImageOps.contain(logo, (max_side, max_side), Image.Resampling.LANCZOS)
    x = (size - fitted.width) // 2
    y = (size - fitted.height) // 2
    canvas.alpha_composite(fitted, (x, y))
    return canvas


def to_webp(img, path):
    img.convert("RGBA").save(path, "WEBP", quality=95)


# Main Expo icon
make_icon(1024, pad_ratio=0.14).save(assets / "icon.png", "PNG")

# Adaptive foreground: white plate + logo on transparent
fg = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
draw = ImageDraw.Draw(fg)
draw.rounded_rectangle([90, 90, 934, 934], radius=180, fill=(255, 255, 255, 255))
fitted = ImageOps.contain(logo, (700, 700), Image.Resampling.LANCZOS)
fg.alpha_composite(fitted, ((1024 - fitted.width) // 2, (1024 - fitted.height) // 2))
fg.save(assets / "android-icon-foreground.png", "PNG")

# Adaptive background Absher green
Image.new("RGBA", (1024, 1024), (0, 108, 53, 255)).save(
    assets / "android-icon-background.png", "PNG"
)

# Monochrome silhouette
mono_src = ImageOps.contain(logo.convert("L"), (700, 700), Image.Resampling.LANCZOS)
mono_a = mono_src.point(lambda p: 0 if p > 210 else 255)
mono_img = Image.merge(
    "RGBA",
    (
        Image.new("L", mono_src.size, 0),
        Image.new("L", mono_src.size, 0),
        Image.new("L", mono_src.size, 0),
        mono_a,
    ),
)
mono = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
mono.alpha_composite(
    mono_img, ((1024 - mono_img.width) // 2, (1024 - mono_img.height) // 2)
)
mono.save(assets / "android-icon-monochrome.png", "PNG")

make_icon(48, pad_ratio=0.1).save(assets / "favicon.png", "PNG")
make_icon(512, pad_ratio=0.2).save(assets / "splash-icon.png", "PNG")

sizes = {
    "mipmap-mdpi": 48,
    "mipmap-hdpi": 72,
    "mipmap-xhdpi": 96,
    "mipmap-xxhdpi": 144,
    "mipmap-xxxhdpi": 192,
}
fg_sizes = {
    "mipmap-mdpi": 108,
    "mipmap-hdpi": 162,
    "mipmap-xhdpi": 216,
    "mipmap-xxhdpi": 324,
    "mipmap-xxxhdpi": 432,
}

for folder, size in sizes.items():
    d = res / folder
    d.mkdir(parents=True, exist_ok=True)
    ic = make_icon(size, pad_ratio=0.12)
    to_webp(ic, d / "ic_launcher.webp")
    to_webp(ic, d / "ic_launcher_round.webp")

for folder, size in fg_sizes.items():
    d = res / folder
    f = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    plate_m = int(size * 0.09)
    draw = ImageDraw.Draw(f)
    draw.rounded_rectangle(
        [plate_m, plate_m, size - plate_m, size - plate_m],
        radius=int(size * 0.18),
        fill=(255, 255, 255, 255),
    )
    max_side = int(size * 0.62)
    fitted = ImageOps.contain(logo, (max_side, max_side), Image.Resampling.LANCZOS)
    f.alpha_composite(
        fitted, ((size - fitted.width) // 2, (size - fitted.height) // 2)
    )
    to_webp(f, d / "ic_launcher_foreground.webp")

    b = Image.new("RGBA", (size, size), (0, 108, 53, 255))
    to_webp(b, d / "ic_launcher_background.webp")

    m = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    mono_fit = ImageOps.contain(
        logo.convert("L"), (max_side, max_side), Image.Resampling.LANCZOS
    )
    mono_a = mono_fit.point(lambda p: 0 if p > 210 else 255)
    mono_img = Image.merge(
        "RGBA",
        (
            Image.new("L", mono_fit.size, 0),
            Image.new("L", mono_fit.size, 0),
            Image.new("L", mono_fit.size, 0),
            mono_a,
        ),
    )
    m.alpha_composite(
        mono_img, ((size - mono_img.width) // 2, (size - mono_img.height) // 2)
    )
    to_webp(m, d / "ic_launcher_monochrome.webp")

print("icons generated ok")
