"""Regenerate the portfolio's 1200 x 630 social cards (requires Pillow)."""
from pathlib import Path
import json
import textwrap
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'public/social'
OUT.mkdir(parents=True, exist_ok=True)
INK, SAND, CLAY, MUTED = '#282623', '#f7f3eb', '#c46b4c', '#756e65'
FONT_ROOT = Path('/usr/share/fonts/truetype/dejavu')


def font(size, bold=False):
    return ImageFont.truetype(str(FONT_ROOT / ('DejaVuSans-Bold.ttf' if bold else 'DejaVuSans.ttf')), size)


def mark(image, x, y, size):
    d = ImageDraw.Draw(image)
    k = size / 64
    d.rounded_rectangle((x, y, x + size, y + size), radius=size * .22, fill=INK)
    def poly(points, color):
        d.polygon([(x + a * k, y + b * k) for a, b in points], fill=color)
    poly([(11,49),(25,15),(34,15),(48,49),(39,49),(36.5,42),(22.5,42),(20,49)], SAND)
    poly([(25,35),(34,35),(29.5,23)], INK)
    d.ellipse((x + 48*k,y + 42*k,x + 56*k,y + 50*k),fill=CLAY)


def base(label):
    image = Image.new('RGB', (1200,630), SAND)
    d = ImageDraw.Draw(image)
    mark(image,56,40,48)
    d.text((120,49),'Abdullah.N',font=font(23,True),fill=INK)
    box=d.textbbox((0,0),label,font=font(15))
    d.text((1144-box[2],57),label,font=font(15),fill=MUTED)
    d.line((56,118,1144,118),fill='#ded8cf',width=1)
    d.rectangle((56,562,1144,566),fill=CLAY)
    d.text((56,588),'REACT  /  REACT NATIVE  /  EXPO  /  TYPESCRIPT',font=font(15),fill=MUTED)
    return image


image=base('WEB + MOBILE DEVELOPER')
d=ImageDraw.Draw(image)
d.text((56,170),'Abdullah',font=font(86,True),fill=INK)
d.text((56,267),'Nasir.',font=font(86,True),fill=CLAY)
d.text((60,400),'React & React Native Developer',font=font(29),fill=INK)
d.text((60,454),'Thoughtful interfaces. Production-ready apps.',font=font(20),fill=MUTED)
mark(image,844,200,240)
image.save(OUT/'portfolio.png',optimize=True)

image=base('PROJECT COLLECTION')
d=ImageDraw.Draw(image)
d.text((56,181),'Selected',font=font(80,True),fill=INK)
d.text((56,277),'projects.',font=font(80,True),fill=CLAY)
d.text((60,416),'Web platforms and mobile experiences.',font=font(24),fill=MUTED)
for y,text in [(198,'Hataf AI'),(268,'Storezal'),(338,'Tazakkur'),(408,'Guftaar')]:
    d.ellipse((813,y+11,825,y+23),fill=CLAY)
    d.text((850,y),text,font=font(29,True),fill=INK)
image.save(OUT/'projects.png',optimize=True)

projects=json.loads((ROOT/'src/data/projects.json').read_text())
for index,project in enumerate(projects,1):
    image=base(f'SELECTED PROJECT / {index:02d}')
    d=ImageDraw.Draw(image)
    d.text((56,190),project['title'],font=font(62,True),fill=INK)
    d.text((59,284),project['category'],font=font(20),fill=CLAY)
    lines=textwrap.wrap(project['subtitle'],29)
    for i,line in enumerate(lines[:3]):
        d.text((59,346+i*35),line,font=font(25),fill=MUTED)
    d.text((59,492),'A project by Abdullah Nasir',font=font(18),fill=INK)
    source=Image.open(ROOT/'public'/project['media']['cover'].lstrip('/')).convert('RGB')
    screenshot=ImageOps.contain(source,(535,350),Image.Resampling.LANCZOS)
    panel=Image.new('RGB',(555,370),'#eee8df')
    panel.paste(screenshot,((555-screenshot.width)//2,(370-screenshot.height)//2))
    mask=Image.new('L',panel.size)
    ImageDraw.Draw(mask).rounded_rectangle((0,0,554,369),radius=18,fill=255)
    image.paste(panel,(589,151),mask)
    image.save(OUT/(project['slug']+'.png'),optimize=True)
print('Generated 6 social cards at 1200 x 630.')
