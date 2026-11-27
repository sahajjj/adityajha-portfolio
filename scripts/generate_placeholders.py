import os
import math
from PIL import Image, ImageDraw, ImageFont

os.makedirs("public/images", exist_ok=True)

def create_editorial_image(filepath, width, height, title, subtitle, theme="charcoal", fig="Fig. 01"):
    palettes = {
        "charcoal": {"bg": (28, 26, 24), "accent": (194, 94, 62), "paper": (247, 244, 238), "muted": (160, 150, 140), "line": (60, 56, 52)},
        "clay": {"bg": (42, 28, 22), "accent": (216, 130, 99), "paper": (252, 251, 248), "muted": (180, 150, 140), "line": (80, 56, 48)},
        "olive": {"bg": (26, 32, 25), "accent": (130, 150, 120), "paper": (245, 247, 242), "muted": (140, 160, 140), "line": (50, 65, 50)},
        "sand": {"bg": (36, 34, 30), "accent": (217, 207, 184), "paper": (250, 248, 244), "muted": (170, 165, 155), "line": (70, 66, 60)},
    }
    pal = palettes.get(theme, palettes["charcoal"])
    
    img = Image.new("RGB", (width, height), pal["bg"])
    draw = ImageDraw.Draw(img)
    
    grid_size = 80
    for x in range(0, width, grid_size):
        draw.line([(x, 0), (x, height)], fill=pal["line"], width=1)
    for y in range(0, height, grid_size):
        draw.line([(0, y), (width, y)], fill=pal["line"], width=1)

    cx, cy = width // 2, height // 2
    
    card_w = int(width * 0.78)
    card_h = int(height * 0.72)
    card_x0 = (width - card_w) // 2
    card_y0 = (height - card_h) // 2
    
    draw.rectangle([card_x0, card_y0, card_x0 + card_w, card_y0 + card_h], fill=(22, 20, 19), outline=pal["accent"], width=3)
    
    fig_cx = cx
    fig_cy = cy - 30
    draw.ellipse([fig_cx - 50, fig_cy - 150, fig_cx + 50, fig_cy - 40], fill=pal["accent"])
    
    coat_points = [
        (fig_cx - 25, fig_cy - 40),
        (fig_cx - 150, fig_cy + 20),
        (fig_cx - 190, fig_cy + 260),
        (fig_cx + 190, fig_cy + 260),
        (fig_cx + 150, fig_cy + 20),
        (fig_cx + 25, fig_cy - 40),
        (fig_cx, fig_cy - 10),
    ]
    draw.polygon(coat_points, fill=(35, 32, 29))
    draw.polygon(coat_points, outline=pal["paper"], width=3)
    
    draw.line([(fig_cx - 40, fig_cy - 10), (fig_cx, fig_cy + 130)], fill=pal["accent"], width=4)
    draw.line([(fig_cx + 40, fig_cy - 10), (fig_cx, fig_cy + 130)], fill=pal["accent"], width=4)

    draw.text((card_x0 + 30, card_y0 + 26), "ADITYA JHA // CREATOR ARCHIVE", fill=pal["muted"])
    draw.text((card_x0 + card_w - 200, card_y0 + 26), fig, fill=pal["accent"])

    draw.rectangle([cx - 260, cy + 140, cx + 260, cy + 230], fill=(16, 14, 13), outline=pal["accent"], width=2)
    draw.text((cx, cy + 170), title, fill=pal["paper"], anchor="mm")
    draw.text((cx, cy + 205), subtitle, fill=pal["accent"], anchor="mm")

    replace_path = filepath.replace("public", "")
    draw.rectangle([card_x0, card_y0 + card_h - 44, card_x0 + card_w, card_y0 + card_h], fill=pal["accent"])
    draw.text((cx, card_y0 + card_h - 22), f"PLACEHOLDER • REPLACE WITH: {replace_path}", fill=(255, 255, 255), anchor="mm")

    ch = 24
    for x, y in [(card_x0, card_y0), (card_x0 + card_w, card_y0), (card_x0, card_y0 + card_h), (card_x0 + card_w, card_y0 + card_h)]:
        draw.line([(x - ch, y), (x + ch, y)], fill=pal["paper"], width=3)
        draw.line([(x, y - ch), (x, y + ch)], fill=pal["paper"], width=3)

    img.save(filepath, "JPEG", quality=92)
    print(f"Generated enhanced {filepath}")

create_editorial_image("public/images/hero.jpg", 1080, 1440, "ADITYA JHA", "FASHION & CONTENT CREATOR", "charcoal", "Fig. 00 // HERO")
create_editorial_image("public/images/about.jpg", 1080, 1350, "THE PERSON BEHIND THE FRAME", "EDITORIAL PORTRAIT", "clay", "Fig. 03 // ABOUT")
create_editorial_image("public/images/fashion-01.jpg", 1080, 1620, "MONOCHROME TAILORING", "SHADOW & DRAPERY", "charcoal", "Fig. 01 // FASHION")
create_editorial_image("public/images/fashion-02.jpg", 1080, 1440, "STREETWEAR AESTHETICS", "URBAN SILHOUETTES", "olive", "Fig. 02 // STREETWEAR")
create_editorial_image("public/images/fashion-03.jpg", 1080, 1440, "EARTH & CLAY PALETTE", "TEXTILES & TEXTURE", "clay", "Fig. 09 // EDITORIAL")
create_editorial_image("public/images/lifestyle-01.jpg", 1080, 1440, "EVERYDAY MOTION", "VIRAL REEL STILLS", "sand", "Fig. 04 // LIFESTYLE")
create_editorial_image("public/images/lifestyle-02.jpg", 1080, 1620, "VIRAL HOOK STUDY", "PACING & TRANSITIONS", "charcoal", "Fig. 08 // INSTAGRAM")
create_editorial_image("public/images/monkmenthrift.jpg", 1080, 1440, "MONKMENTHRIFT // 90% SOLD", "CIRCULAR COMMERCE", "clay", "Fig. 06 // ARCHIVE")
create_editorial_image("public/images/brand-campaign-01.jpg", 1440, 960, "BRAND CAMPAIGN // 19WENGE", "COMMERCIAL STORYTELLING", "olive", "Fig. 05 // CAMPAIGN")
create_editorial_image("public/images/brand-campaign-02.jpg", 1440, 960, "BRAND CAMPAIGN // SUGANDA", "PRODUCT STORYBOARD", "sand", "Fig. 10 // PROMO")
create_editorial_image("public/images/behind-the-scenes.jpg", 1080, 1080, "PRODUCTION & FIELD PREP", "CAMERA RIGS & LIGHTING", "charcoal", "Fig. 07 // BTS")
create_editorial_image("public/images/ux-club.jpg", 1080, 1080, "UX CLUB MEDIA LEAD", "VIT BHOPAL CAMPUS", "olive", "01 // LEADERSHIP")
create_editorial_image("public/images/instagram-creator.jpg", 1080, 1080, "@9ADTYA INSTAGRAM", "500K+ ORGANIC REACH", "clay", "02 // CREATOR")

print("All enhanced editorial placeholders generated!")
