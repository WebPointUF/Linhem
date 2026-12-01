"""Genererar tonade platshållarbilder i public/images/.
Kör: python3 scripts/make-placeholders.py
Ersätt sedan filerna med era egna bilder (samma filnamn)."""
import random
from PIL import Image, ImageDraw, ImageFilter

OUT = "public/images/"
random.seed(7)

def make(name, size, top, bottom, blobs):
    w, h = size
    img = Image.new("RGB", size)
    px = ImageDraw.Draw(img)
    for y in range(h):
        t = y / (h - 1)
        px.line([(0, y), (w, y)], fill=tuple(int(top[i] + (bottom[i] - top[i]) * t) for i in range(3)))
    layer = Image.new("RGB", size, (0, 0, 0))
    mask = Image.new("L", size, 0)
    md = ImageDraw.Draw(mask)
    lp = ImageDraw.Draw(layer)
    for (cx, cy, rw, rh, col, a) in blobs:
        box = [cx * w - rw * w, cy * h - rh * h, cx * w + rw * w, cy * h + rh * h]
        lp.ellipse(box, fill=col)
        md.ellipse(box, fill=a)
    mask = mask.filter(ImageFilter.GaussianBlur(w * 0.08))
    img = Image.composite(layer, img, mask)
    # fin kornighet så att ytan inte ser platt ut
    noise = Image.effect_noise(size, 14).convert("RGB")
    img = Image.blend(img, noise, 0.04)
    img.save(OUT + name, quality=82, optimize=True, progressive=True)
    print("skapade", name, size)

# hero: bred, ljus fönstermiljö
make("hero.jpg", (2400, 1400), (214, 203, 188), (120, 104, 90),
     [(0.2, 0.3, 0.28, 0.4, (244, 238, 226), 200), (0.75, 0.55, 0.3, 0.35, (170, 150, 128), 170),
      (0.5, 0.95, 0.6, 0.25, (84, 70, 60), 200)])
# stående bilder 4:5 och 3:4
make("om-oss.jpg", (1200, 1500), (231, 221, 205), (140, 120, 100),
     [(0.5, 0.35, 0.3, 0.2, (250, 244, 232), 190), (0.5, 0.85, 0.5, 0.2, (96, 78, 64), 210)])
make("tjanst-konsultation.jpg", (1200, 1600), (206, 196, 182), (128, 112, 98),
     [(0.3, 0.3, 0.3, 0.25, (240, 232, 218), 180), (0.7, 0.8, 0.4, 0.2, (90, 76, 66), 190)])
make("tjanst-styling.jpg", (1200, 1600), (196, 182, 166), (112, 96, 84),
     [(0.65, 0.3, 0.3, 0.25, (236, 226, 210), 180), (0.3, 0.8, 0.4, 0.2, (80, 66, 56), 190)])
make("tjanst-fullmoblering.jpg", (1200, 1600), (222, 212, 197), (136, 118, 102),
     [(0.5, 0.4, 0.35, 0.25, (248, 241, 228), 180), (0.5, 0.9, 0.5, 0.2, (88, 74, 62), 200)])
# portfolio / kransbindning
for n, a, b in [("portfolio-1.jpg", (210, 198, 182), (126, 108, 92)),
                ("portfolio-2.jpg", (198, 186, 170), (118, 102, 88)),
                ("portfolio-3.jpg", (224, 214, 200), (140, 122, 106))]:
    make(n, (1200, 1500), a, b, [(0.4, 0.3, 0.3, 0.22, (244, 236, 222), 180), (0.6, 0.85, 0.45, 0.2, (90, 76, 64), 190)])
make("kransbindning.jpg", (1200, 1500), (202, 192, 170), (110, 100, 82),
     [(0.5, 0.4, 0.3, 0.3, (226, 218, 196), 170), (0.5, 0.9, 0.5, 0.2, (70, 62, 50), 200)])
