# /// script
# dependencies = ["pillow"]
# ///
"""Builds the logo mask files for the org cards (src/data/orgs.ts) from the official logos.

Sources, downloaded into one folder first:
- tec.svg: the inline header SVG (`class="logo"`) of https://tec.mx/en/guadalajara-campus
- kit.svg: the inline header SVG (title "KIT - Karlsruher Institut für Technologie") of https://www.kit.edu/
- hum.png: https://www.humboldt-ka.de/wp-content/uploads/2025/05/HGK-Logo-ohne-schrift.png
- jfbw.png: https://www.jfbw.de/_gfx/logo_jfbw.png
(HKA and inovex masks were made by hand from h-ka.de's header SVG and inovex.de's logo SVG.)

Usage: `uv run scripts/make-logo-parts.py <source folder> public/logos`.
Args: argv[1] = source folder; argv[2] = output folder.
Writes tec.svg, kit-letters.svg, kit-rays.svg (SVG masks) and hgk-red.png, hgk-grey.png,
jfbw.png (alpha masks, trimmed, 160 px tall). Prints the sizes.
"""
import re, sys
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
# Tec: inline header SVG, single colour -> mask as is (namespaced, no ids/classes)
s = open(f'{src}/tec.svg').read()
s = re.sub(r'\s(id|class)="[^"]*"', '', s); s = re.sub(r'xmlns:xlink="[^"]*"', '', s)
s = re.sub(r'\s(height|width)="[^"]*"', '', s, count=2); s = re.sub(r'\s+', ' ', s)
open(f'{out}/tec.svg', 'w').write(s)
# KIT: letters + wordmark (cls-1 and unclassed paths) vs. green rays (cls-3)
k = open(f'{src}/kit.svg').read()
head = re.match(r'(?s)<svg[^>]*>', k).group(0)
head = re.sub(r'\s(width|height|x|y|role|aria-labelledby)="[^"]*"', '', head)
body = re.sub(r'(?s)<title.*?</title>|<defs>.*?</defs>', '', k[len(re.match(r'(?s)<svg[^>]*>', k).group(0)):]).replace('</svg>', '')
els = re.findall(r'(?s)<(?:path|polygon|rect)[^>]*?(?:/>|></(?:path|polygon|rect)>)', body)
rays = [e for e in els if 'cls-3' in e]; letters = [e for e in els if 'cls-2' not in e and 'cls-3' not in e]
clean = lambda e: re.sub(r'\sclass="[^"]*"', '', e)
for name, group in [('kit-letters', letters), ('kit-rays', rays)]:
    open(f'{out}/{name}.svg', 'w').write(head + ''.join(clean(e) for e in group) + '</svg>')
print('kit parts', len(letters), len(rays))
def mask(img, keep):
    """Alpha mask (white, alpha from img where keep(rgba)) of img."""
    m = Image.new('RGBA', img.size, (255, 255, 255, 0)); px = img.load(); mp = m.load()
    for y in range(img.size[1]):
        for x in range(img.size[0]):
            p = px[x, y]
            if p[3] and keep(p): mp[x, y] = (255, 255, 255, p[3])
    return m
def save(m, name, box, h=160):
    m = m.crop(box); w = round(m.size[0] * h / m.size[1]); m.resize((w, h), Image.LANCZOS).save(f'{out}/{name}.png', optimize=True)
    print(name, (w, h), 'ratio', round(m.size[0] / m.size[1], 3))
hum = Image.open(f'{src}/hum.png').convert('RGBA'); box = hum.getbbox()
red = lambda p: p[0] > 150 and p[1] < 110
save(mask(hum, red), 'hgk-red', box); save(mask(hum, lambda p: not red(p)), 'hgk-grey', box)
# jfbw: blue on transparent, with white fills inside letters and pictograms -> drop light pixels
j = Image.open(f'{src}/jfbw.png').convert('RGBA'); jm = Image.new('RGBA', j.size, (255, 255, 255, 0)); jp, mp = j.load(), jm.load()
for y in range(j.size[1]):
    for x in range(j.size[0]):
        r, g, b, a = jp[x, y]
        lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
        keep = max(0.0, min(1.0, (0.85 - lum) / 0.3))  # #2783c5 (lum ~.45) stays, white goes
        if a and keep: mp[x, y] = (255, 255, 255, round(a * keep))
save(jm, 'jfbw', j.getbbox())
