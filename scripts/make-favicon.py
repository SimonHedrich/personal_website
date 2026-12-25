# /// script
# dependencies = ["fonttools", "brotli", "resvg-py"]
# ///
"""Builds public/favicon.svg and public/apple-touch-icon.png: "SH" in Source Serif 4 Bold
(optical size 8) as outlines, ~88 % of the width, teal on the page background.

Run from the repo root after `pnpm install`: `uv run scripts/make-favicon.py`.
Writes the two files; no arguments, no return value.
"""
import sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
sys.argv[1:] = [str(ROOT / 'node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-latin-opsz-normal.woff2'), str(ROOT / 'public')]
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen

font = TTFont(sys.argv[1])
inst = instantiateVariableFont(font, {'wght': 700, 'opsz': 8})
gs = inst.getGlyphSet(); cmap = inst.getBestCmap()
names = [cmap[ord(c)] for c in 'SH']
# lay out glyphs with advances, tighten the gap a little
x = 0; parts = []
for i, n in enumerate(names):
    parts.append((n, x)); x += gs[n].width - (20 if i == 0 else 0)
bp = BoundsPen(gs)
for n, dx in parts:
    gs[n].draw(TransformPen(bp, (1, 0, 0, 1, dx, 0)))
x0, y0, x1, y1 = bp.bounds
W, H = 32, 32; target = W * 0.88
s = target / (x1 - x0)
ox = (W - (x1 - x0) * s) / 2 - x0 * s
oy = (H + (y1 - y0) * s) / 2 + y0 * s  # flip y: screen_y = oy - y*s
pen = SVGPathPen(gs, ntos=lambda v: f'{v:.2f}'.rstrip('0').rstrip('.'))
for n, dx in parts:
    gs[n].draw(TransformPen(pen, (s, 0, 0, -s, ox + dx * s, oy)))
d = pen.getCommands()
svg = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><style>rect{fill:#f8f9f8}path{fill:#1d6b58}'
       '@media (prefers-color-scheme:dark){rect{fill:#121517}path{fill:#4fa98f}}</style>'
       f'<rect width="32" height="32" rx="3"/><path d="{d}"/></svg>')
open(f'{sys.argv[2]}/favicon.svg', 'w').write(svg)
# apple touch icon: no media query, iOS rounds the corners itself
touch = svg.replace('<style>rect{fill:#f8f9f8}path{fill:#1d6b58}@media (prefers-color-scheme:dark){rect{fill:#121517}path{fill:#4fa98f}}</style>', '').replace('<rect width="32" height="32" rx="3"/>', '<rect width="32" height="32" fill="#f8f9f8"/>').replace('<path d=', '<path fill="#1d6b58" d=')
import resvg_py
def png(src, out, w):
    open(out, 'wb').write(bytes(resvg_py.svg_to_bytes(svg_string=src, width=w, height=w)))
png(touch, f'{sys.argv[2]}/apple-touch-icon.png', 180)
