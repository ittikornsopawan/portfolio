"""Generate the editable vector artwork used on the business impact slide."""
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PI = math.pi

def rotate(point):
    x, y, z = point
    a, b, c = map(math.radians, (56, -12, -29))
    y, z = y * math.cos(a) - z * math.sin(a), y * math.sin(a) + z * math.cos(a)
    x, z = x * math.cos(b) + z * math.sin(b), -x * math.sin(b) + z * math.cos(b)
    return x * math.cos(c) - y * math.sin(c), x * math.sin(c) + y * math.cos(c), z

def surface(u, v):
    radius = 99 + 27 * math.cos(v)
    return rotate((radius * math.cos(u), radius * math.sin(u), 27 * math.sin(v)))

def normal(u, v):
    return rotate((math.cos(u) * math.cos(v), math.sin(u) * math.cos(v), math.sin(v)))

stops = [(0, (116, 48, 238)), (.26, (208, 95, 255)), (.51, (69, 191, 255)),
         (.73, (77, 235, 208)), (1, (116, 48, 238))]

def color_at(t, light):
    for (a, ca), (b, cb) in zip(stops, stops[1:]):
        if a <= t <= b:
            f = (t - a) / (b - a)
            rgb = [min(255, int((x + (y - x) * f) * light)) for x, y in zip(ca, cb)]
            return '#' + ''.join(f'{x:02x}' for x in rgb)
    return '#7540e0'

faces = []
nu, nv = 64, 14
for i in range(nu):
    for j in range(nv):
        u, v = 2 * PI * i / nu, 2 * PI * j / nv
        du, dv = 2 * PI / nu, 2 * PI / nv
        points = [surface(u, v), surface(u + du, v), surface(u + du, v + dv), surface(u, v + dv)]
        n = normal(u + du / 2, v + dv / 2)
        light = .52 + .63 * max(0, -.32 * n[0] - .48 * n[1] + .82 * n[2])
        fill = color_at((i + .5) / nu, light)
        coords = ' '.join(f'{160 + x:.2f},{218 + y:.2f}' for x, y, _ in points)
        faces.append((sum(p[2] for p in points) / 4, f'<polygon points="{coords}" fill="{fill}" stroke="{fill}" stroke-width=".45"/>'))

parts = ['''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 448" fill="none">
<defs>
  <radialGradient id="halo"><stop stop-color="#a652ff" stop-opacity=".36"/><stop offset="1" stop-color="#7528d5" stop-opacity="0"/></radialGradient>
  <linearGradient id="orbit" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#b86aff"/><stop offset=".5" stop-color="#53dcff"/><stop offset="1" stop-color="#b9f854"/></linearGradient>
  <linearGradient id="gem" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f5ddff"/><stop offset=".5" stop-color="#b76bff"/><stop offset="1" stop-color="#477dff"/></linearGradient>
</defs>
<ellipse cx="160" cy="218" rx="157" ry="190" fill="url(#halo)"/>
<g stroke="url(#orbit)" stroke-width="1" opacity=".56">
  <path d="M0 48H28Q42 48 52 70L85 142 M0 164H34L67 182 M0 284H34L66 254 M0 400H28Q42 400 52 378L86 296"/>
  <path d="M320 48H292Q278 48 268 70L235 142 M320 164H286L253 182 M320 284H286L254 254 M320 400H292Q278 400 268 378L234 296"/>
</g>
<g fill="#b385ff">
  <circle cx="3" cy="48" r="3"/><circle cx="3" cy="164" r="3"/><circle cx="3" cy="284" r="3"/><circle cx="3" cy="400" r="3"/>
  <circle cx="317" cy="48" r="3"/><circle cx="317" cy="164" r="3"/><circle cx="317" cy="284" r="3"/><circle cx="317" cy="400" r="3"/>
</g>
<g stroke="url(#orbit)" fill="none">
  <ellipse cx="160" cy="218" rx="151" ry="61" transform="rotate(-31 160 218)" stroke-width="1.2" opacity=".65"/>
  <ellipse cx="160" cy="218" rx="145" ry="79" transform="rotate(39 160 218)" stroke-width=".8" opacity=".45" stroke-dasharray="3 5"/>
  <ellipse cx="160" cy="218" rx="145" ry="106" transform="rotate(-31 160 218)" stroke-width=".7" opacity=".3"/>
</g>''']
parts.extend(face for _, face in sorted(faces, key=lambda item: item[0]))
parts.append('''<g stroke="#e0b5ff" stroke-width=".8">
  <path d="M160 193 177 215 160 242 143 215Z" fill="url(#gem)"/>
  <path d="m160 193 5 22-5 27-6-27Z" fill="#e9baff" opacity=".75"/>
  <path d="m143 215 17-5 17 5-17 6Z" fill="#a656fa"/>
</g>
<g fill="#bca1ff">
  <circle cx="78" cy="92" r="2"/><circle cx="257" cy="104" r="2.5"/><circle cx="63" cy="337" r="2"/><circle cx="244" cy="349" r="2"/>
</g>
<g stroke="#c5a2ff" stroke-width="1.2" opacity=".75">
  <path d="M117 63v12m-6-6h12 M276 303v10m-5-5h10 M48 131v8m-4-4h8"/>
</g>
</svg>''')
out = ROOT / 'public/presentation/business-orbit.svg'
out.write_text('\n'.join(parts), encoding='utf-8')
