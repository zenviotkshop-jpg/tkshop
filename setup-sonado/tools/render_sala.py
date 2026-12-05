"""Renderiza la habitación del creador con aspecto fotográfico: suelos en perspectiva, texturas de pared y luz de ventana.
Salida en img/sala/. Uso: python3 tools/render_sala.py"""
import os, numpy as np
from PIL import Image, ImageFilter
SITE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
OUT = f'{SITE}/img/sala'; os.makedirs(OUT, exist_ok=True)
S = 2                      # escala de salida (2 = retina)
W, H, FY = 1200, 700, 540  # escena, línea pared-suelo
VPX, VPY, D = 600, 330, 1400
rng = np.random.default_rng(1)

def vnoise(shape, cell, seed):
    """ruido de valor suave (bicúbico) de tamaño shape con celdas de cell píxeles"""
    r = np.random.default_rng(seed)
    gh, gw = int(shape[0] / cell[0]) + 3, int(shape[1] / cell[1]) + 3
    g = Image.fromarray((r.random((gh, gw)) * 255).astype('uint8'))
    g = g.resize((int(gw * cell[1]), int(gh * cell[0])), Image.BICUBIC)
    return np.asarray(g, float)[:shape[0], :shape[1]] / 255
def fbm(shape, cell, seed, oct=4):
    s, a, t = 0, 1, 0
    for o in range(oct):
        s += a * vnoise(shape, (max(1, cell[0] / 2 ** o), max(1, cell[1] / 2 ** o)), seed + o); t += a; a *= .5
    return s / t
def hsh(*a):
    h = np.zeros_like(a[0], dtype=np.uint64)
    for i, v in enumerate(a): h = h ^ (v.astype(np.int64).astype(np.uint64) * np.uint64([73856093, 19349663, 83492791][i]))
    return (h % np.uint64(10007)).astype(float) / 10007
def n2(x, z, seed):
    """ruido de valor en coordenadas arbitrarias (para texturas pegadas al plano del suelo)"""
    xi, zi = np.floor(x), np.floor(z); fx, fz = x - xi, z - zi
    fx, fz = fx * fx * (3 - 2 * fx), fz * fz * (3 - 2 * fz)
    sd = np.zeros_like(xi) + seed
    a, b, c, d = hsh(xi, zi, sd), hsh(xi + 1, zi, sd), hsh(xi, zi + 1, sd), hsh(xi + 1, zi + 1, sd)
    return (a * (1 - fx) + b * fx) * (1 - fz) + (c * (1 - fx) + d * fx) * fz
def fbm2(x, z, seed, oct=4):
    s, a, t = 0, 1, 0
    for o in range(oct):
        s += a * n2(x * 2 ** o, z * 2 ** o, seed + o * 13); t += a; a *= .5
    return s / t
def save(arr, name, mode='RGB', q=86):
    im = Image.fromarray(np.clip(arr, 0, 255).astype('uint8'), mode)
    im.save(f'{OUT}/{name}.webp', quality=q, method=6); print(name, os.path.getsize(f'{OUT}/{name}.webp') // 1024, 'KB')

# ---------------- SUELOS (perspectiva real: X,Z en el plano del suelo) ----------------
SS = 2  # supersampling
fh, fw = (H - FY) * S * SS, W * S * SS
yy, xx = np.mgrid[0:fh, 0:fw].astype(float)
ys = FY + (yy + .5) / (S * SS); xs = (xx + .5) / (S * SS)
Z = D * (FY - VPY) / (ys - VPY)            # profundidad (en px de pared)
X = (xs - VPX) * Z / D * (D / D)           # posición lateral en el plano
X = (xs - VPX) * (Z / D) * (D / (D))       # 1 unidad = 1 px en la pared del fondo
def down(a): return np.asarray(Image.fromarray(np.clip(a, 0, 255).astype('uint8')).resize((W * S, (H - FY) * S), Image.LANCZOS), float)
def light_floor(rgb, gloss, warm=(1, .97, .9)):
    t = (ys - FY) / (H - FY)
    # luz cenital: más clara al fondo, más oscura delante y en los laterales
    lat = 1 - .22 * ((xs - VPX) / 650) ** 2
    shade = (.86 + .14 * (1 - t)) * lat
    # oclusión junto a la pared
    ao = 1 - .35 * np.exp(-(ys - FY) / 6)
    out = rgb * (shade * ao)[..., None]
    # reflejo brillante difuso (como de una ventana y del techo)
    refl = gloss * np.exp(-((xs - 380) / 260) ** 2) * (1 - t) ** 1.5
    out = out + 255 * refl[..., None] * np.array(warm) * .5
    return out
def wood(base, var, seed, gloss, plank=58, length=420, grain_k=.32, dark_seams=.45):
    base = np.array(base, float)
    col = np.floor(X / plank); u = X / plank - col
    off = hsh(col, col * 0 + seed) * length
    row = np.floor((Z + off) / length); v = (Z + off) / length - row
    tone = (hsh(col, row, col * 0 + seed) - .5) * var
    hue = (hsh(row, col, col * 0 + seed + 7) - .5) * var * .5
    pr = hsh(col, row, col * 0 + seed + 3)
    # veta: líneas finas a lo largo de la tabla que se ondulan un poco, más manchas suaves
    warp = 6 * fbm2(X / 40 + pr * 50, Z / 260, seed + 1, 3)
    streak = np.sin((X + warp + pr * 100) * 2 * np.pi / (2.2 + 2 * pr)) * .5 + .5
    rings = fbm2((X + warp) / 3.0 + pr * 70, Z / 90, seed + 2, 3)
    blot = fbm2(X / 25 + pr * 30, Z / 140, seed + 4, 3)
    g = .2 * streak ** 4 + .55 * rings + .25 * blot
    rgb = base * (1 + tone)[..., None] * (1.08 - grain_k * g)[..., None]
    rgb[..., 0] *= 1 + hue; rgb[..., 2] *= 1 - hue
    # juntas: entre tablas (líneas que fugan) y testas
    pw = plank / (Z / D) / (S * SS) * 0  # (anchura en pantalla no necesaria)
    seam_u = np.minimum(u, 1 - u) * plank * (D / Z)      # distancia en px de pantalla a la junta lateral
    seam_v = np.minimum(v, 1 - v) * length * (D / Z) * ((ys - VPY) / Z) * 0 + np.minimum(v, 1 - v) * length / Z * (ys - VPY)
    s = np.clip(seam_u * S * SS / 1.4, 0, 1) * np.clip(seam_v * S * SS / 1.2, 0, 1)
    rgb = rgb * (dark_seams + (1 - dark_seams) * s)[..., None]
    return light_floor(rgb, gloss)
def tiles(base, seed, gloss, size=200, grout=(.78, .78, .8), marble=.05):
    base = np.array(base, float)
    cx, cz = np.floor(X / size), np.floor(Z / size)
    u, v = X / size - cx, Z / size - cz
    tone = (hsh(cx, cz, cx * 0 + seed) - .5) * .05
    m = fbm(X.shape, (30 * S * SS, 50 * S * SS), seed, 5)
    rgb = base * (1 + tone + marble * (m - .5) * 2)[..., None]
    su = np.minimum(u, 1 - u) * size * D / Z; sv = np.minimum(v, 1 - v) * size / Z * (ys - VPY)
    s = np.clip((np.minimum(su, sv) * S * SS - 1.0) / 1.5, 0, 1)
    g = base * np.array(grout)
    rgb = rgb * s[..., None] + g * (1 - s)[..., None]
    return light_floor(rgb, gloss)
def carpet(base, seed):
    base = np.array(base, float)
    n = rng.random(X.shape) * .5 + fbm(X.shape, (3 * S * SS, 3 * S * SS), seed, 2) * .5
    m = fbm(X.shape, (60 * S * SS, 60 * S * SS), seed + 9, 3)
    rgb = base * (.9 + .16 * n + .06 * (m - .5))[..., None]
    return light_floor(rgb, 0)

FLOORS = {
    'light': lambda: wood((214, 186, 146), .14, 3, .22),
    'oak': lambda: wood((176, 126, 78), .2, 5, .2),
    'dark': lambda: wood((78, 56, 42), .3, 7, .28, dark_seams=.6),
    'gray': lambda: wood((128, 126, 124), .16, 9, .18),
    'white': lambda: tiles((232, 229, 224), 2, .35, grout=(.86, .86, .86)),
    'tile': lambda: tiles((150, 152, 156), 4, .28, size=160, grout=(.7, .7, .72)),
    'carpet': lambda: carpet((62, 66, 84), 6),
    'black': lambda: tiles((36, 37, 41), 8, .42, size=200, grout=(1.5, 1.5, 1.55), marble=.12),
}
import sys
which = sys.argv[1:] or ['suelos', 'paredes', 'luz']
if 'suelos' in which:
    for k, f in FLOORS.items():
        save(down(f()), 'suelo-' + k)

# ---------------- PAREDES (luminancia en gris: se multiplica por el color elegido) ----------------
wh, ww = FY * S, W * S
wy, wx = np.mgrid[0:wh, 0:ww].astype(float) / S
def wall_light(L):
    top = .80 + .20 * np.clip(wy / 260, 0, 1) ** .7                # el techo oscurece la parte alta
    ao = 1 - .30 * np.exp(-(FY - wy) / 22) - .10 * np.exp(-(FY - wy) / 90)   # oclusión junto al suelo
    side = 1 - .16 * ((wx - VPX) / 600) ** 4                        # esquinas
    return L * top * ao * side
def plaster(seed=1, k=1):
    return 1 - k * (.035 * fbm((wh, ww), (140 * S, 140 * S), seed, 5) + .02 * rng.random((wh, ww)) + .02 * fbm((wh, ww), (4 * S, 4 * S), seed + 5, 2))
def brick():
    bw, bh, mo = 74, 24, 2.6
    # bordes irregulares: deformamos las coordenadas con ruido
    wxw = wx + .8 * (fbm((wh, ww), (5 * S, 5 * S), 31, 2) - .5) * 2
    wyw = wy + .8 * (fbm((wh, ww), (5 * S, 5 * S), 32, 2) - .5) * 2
    row = np.floor(wyw / bh); x2 = wxw + (row % 2) * bw / 2 + (hsh(row, row * 0 + 5) - .5) * 6
    col = np.floor(x2 / bw)
    u, v = x2 - col * bw, wyw - row * bh
    dm = np.minimum(np.minimum(u, bw - u), np.minimum(v, bh - v))
    tone = (hsh(row, col) - .5) * .2
    pr = hsh(col, row, col * 0 + 9)
    face = .66 + tone - .1 * fbm((wh, ww), (7 * S, 11 * S), 3, 4) - .06 * fbm((wh, ww), (1.6 * S, 1.6 * S), 4, 2)
    # algún desconchón
    chip = fbm((wh, ww), (5 * S, 5 * S), 40, 3)
    face = np.where(chip > .8 - pr * .04, face * .9, face)
    bevel = np.clip((dm - mo / 2) / 2.0, 0, 1)
    face = face * (.86 + .14 * bevel)
    top_edge = (v > mo / 2) & (v < mo / 2 + 1.6); face = np.where(top_edge & (dm > mo / 2), face * 1.06, face)
    # junta hundida: más oscura y con sombra bajo el ladrillo de arriba
    mortar = .9 - .07 * fbm((wh, ww), (2 * S, 2 * S), 41, 2)
    mortar = np.where((v > bh - mo / 2 - 1.2) & (v < bh), mortar * .72, mortar)
    m = np.clip((dm - mo / 2) * 1.8, 0, 1)
    return face * m + mortar * (1 - m)
def slats():
    sw = 46; c = np.floor(wx / sw); u = wx - c * sw
    tone = (hsh(c, c * 0 + 3) - .5) * .12
    gr = fbm((wh, ww), (60 * S, 2.2 * S), 11, 3)
    L = (.93 + tone) - .08 * gr
    groove = np.clip(np.minimum(u, sw - u) / 2.5, 0, 1)
    L = L * (.55 + .45 * groove) * np.where((u > sw - 7) & (u < sw - 2.5), .9, 1)
    return L
def concrete():
    L = 1 - .08 * fbm((wh, ww), (90 * S, 90 * S), 21, 6) - .04 * fbm((wh, ww), (8 * S, 8 * S), 22, 3) - .03 * rng.random((wh, ww))
    for x in range(300, W, 300): L *= 1 - .18 * np.exp(-((wx - x) / 1.1) ** 2)
    for y in range(180, FY, 180): L *= 1 - .18 * np.exp(-((wy - y) / 1.1) ** 2)
    for x in range(75, W, 150):
        for y in range(45, FY, 90):
            d = np.hypot(wx - x, wy - y); L *= 1 - .35 * np.exp(-(d / 4.2) ** 2) + .05 * np.exp(-((d - 6) / 1.5) ** 2)
    return L
def panels():
    L = plaster(4)
    top = 300
    # moldura horizontal (chair rail) con volumen
    L = np.where((wy >= top) & (wy < top + 4), L * 1.0, L)
    L = np.where((wy >= top + 4) & (wy < top + 10), L * .9, L)
    L = np.where((wy >= top + 10) & (wy < top + 14), L * .7, L)
    for x in range(20, W, 150):
        x0, x1, y0, y1 = x, x + 128, top + 34, FY - 36
        inside = (wx > x0) & (wx < x1) & (wy > y0) & (wy < y1)
        dx = np.minimum(wx - x0, x1 - wx); dy = np.minimum(wy - y0, y1 - wy); d = np.minimum(dx, dy)
        # moldura: luz arriba-izquierda, sombra abajo-derecha
        ring = inside & (d < 6)
        lit = ((wy - y0) < (y1 - wy)) & (dy <= dx) | ((wx - x0) < (x1 - wx)) & (dx < dy)
        L = np.where(ring & lit, L * 1.0 + .02, L)
        L = np.where(ring & ~lit, L * .78, L)
        L = np.where(inside & (d >= 6) & (d < 9), L * .9, L)
    return L
WALLS = {'liso': lambda: plaster(1), 'ladrillo': brick, 'madera': slats, 'hormigon': concrete, 'paneles': panels, 'rayas': lambda: plaster(2)}
if 'paredes' in which or 'ladrillo' in which:
    for k, f in WALLS.items():
        if 'ladrillo' in which and k != 'ladrillo': continue
        L = wall_light(f())
        save(np.clip(L, 0, 1) * 255, 'pared-' + k, 'L', 84)

# ---------------- LUZ DE VENTANA (RGBA, se suma con "screen") ----------------
def window_patch(color, skew, x0, wwid, top, bot, floor_len, soft):
    a = np.zeros((H * S, W * S)); yy2, xx2 = np.mgrid[0:H * S, 0:W * S].astype(float) / S
    # en la pared: paralelogramo con la cruz de la ventana
    xr = xx2 - x0 - (yy2 - top) * skew
    inwall = (yy2 < FY)
    def win(xr, yr, h):
        m = np.clip(np.minimum(xr, wwid - xr) / soft, 0, 1) * np.clip(np.minimum(yr, h - yr) / soft, 0, 1)
        cross = 1 - np.exp(-((xr - wwid / 2) / 5) ** 2) - np.exp(-((yr - h * .45) / 5) ** 2)
        return m * np.clip(cross, 0, 1)
    a += np.where(inwall, win(xr, yy2 - top, bot - top), 0)
    # en el suelo: la parte que llega hasta el suelo se proyecta hacia delante
    if floor_len:
        t = (yy2 - FY) / floor_len
        xf = xx2 - x0 - (FY - top) * skew - t * 140
        a += np.where(~inwall, win(xf, (yy2 - FY), floor_len) * .8, 0)
    a = np.asarray(Image.fromarray((np.clip(a, 0, 1) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(soft * S * .6)), float) / 255
    n = .9 + .1 * fbm(a.shape, (120, 120), 5, 3)
    rgba = np.zeros((H * S, W * S, 4)); rgba[..., :3] = color; rgba[..., 3] = a * n * 255
    return rgba
if 'luz' in which:
    save(window_patch((255, 236, 200), .55, 40, 210, 70, FY + 1, 120, 10) * [1, 1, 1, .42], 'luz-dia', 'RGBA', 80)
    save(window_patch((255, 170, 90), 1.25, -60, 230, 170, FY + 1, 0, 14) * [1, 1, 1, .5], 'luz-tarde', 'RGBA', 80)

# ---------------- TABLEROS DE MESA (luminancia: se multiplica por el color del tablero) ----------------
if 'tableros' in which:
    tw, th = 2000, 72
    ty, tx = np.mgrid[0:th, 0:tw].astype(float)
    persp = 1 - .35 * (1 - ty / th)            # la parte de atrás se ve más comprimida
    refl = .10 * np.exp(-((tx - tw * .32) / (tw * .22)) ** 2) * (1 - ty / th)   # reflejo suave de la luz de techo
    # madera: vetas a lo largo del tablero
    warp = 8 * fbm((th, tw), (30, 300), 51, 3)
    rings = fbm((th, tw), (3.5, 160), 52, 4)
    streak = np.sin((ty / persp + warp) * 2 * np.pi / 3.2) * .5 + .5
    L = 1.02 - .16 * rings - .06 * streak ** 3 - .05 * fbm((th, tw), (20, 90), 53, 3)
    save(np.clip(L * (.9 + .1 * ty / th) + refl, 0, 1) * 255, 'tablero-madera', 'L', 88)
    # carbono: sarga 2x2 con brillo direccional
    cell = 6.0
    u, v = tx / cell, ty / (cell * persp)
    tw2 = ((np.floor(u) + np.floor(v)) % 4 < 2)
    fu, fv = u % 1, v % 1
    sheen = np.where(tw2, .5 + .5 * np.cos(fu * np.pi * 2), .5 + .5 * np.cos(fv * np.pi * 2))
    L = .78 + .22 * sheen - .05 * fbm((th, tw), (40, 200), 54, 2)
    save(np.clip(L + refl * 1.6, 0, 1) * 255, 'tablero-carbono', 'L', 88)
    # mate: casi liso, con microtextura y reflejo
    L = .97 - .03 * fbm((th, tw), (6, 6), 55, 2) - .03 * fbm((th, tw), (40, 200), 56, 3)
    save(np.clip(L * (.92 + .08 * ty / th) + refl, 0, 1) * 255, 'tablero-mate', 'L', 88)

# ---------------- ALFOMBRAS (luminancia, vistas en perspectiva) ----------------
if 'alfombras' in which:
    aw, ah = 1200, 240
    ay, ax = np.mgrid[0:ah, 0:aw].astype(float)
    pile = .86 + .1 * rng.random((ah, aw)) + .08 * fbm((ah, aw), (2, 2), 61, 2) - .06 * fbm((ah, aw), (30, 60), 62, 3)
    pile = np.asarray(Image.fromarray((np.clip(pile, 0, 1) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(.6)), float) / 255
    light = .92 + .1 * (1 - ay / ah) - .05 * ((ax - aw / 2) / (aw / 2)) ** 2
    # redonda: elipse con canto (grosor) delante y borde suave
    nx, ny = (ax - aw / 2) / (aw / 2 - 2), (ay - ah / 2 + 6) / (ah / 2 - 10)
    r = np.hypot(nx, ny)
    edge = np.clip((1 - r) * 40, 0, 1)
    side = (np.hypot(nx, (ay - ah / 2 - 2) / (ah / 2 - 10)) < 1) & (r >= 1)   # canto frontal visible
    L = pile * light * (1 - .14 * np.exp(-((r - .82) / .03) ** 2))           # surco del borde interior
    L = L * (.82 + .18 * np.clip((1 - r) * 6, 0, 1))
    A_ = np.where(side, 1, edge)
    L = np.where(side, .55 * pile, L)
    rgba = np.zeros((ah, aw, 2)); rgba[..., 0] = np.clip(L, 0, 1) * 255; rgba[..., 1] = A_ * 255
    save(rgba, 'alfombra-redonda', 'LA', 86)
    # rectangular en perspectiva (trapecio) con flecos
    t = ay / ah; half = (.42 + .08 * t) * aw
    inside = (np.abs(ax - aw / 2) < half) & (ay > 6) & (ay < ah - 12)
    front = (np.abs(ax - aw / 2) < half) & (ay >= ah - 12) & (ay < ah - 6)
    dx = half - np.abs(ax - aw / 2)
    L = pile * light * (.85 + .15 * np.clip(dx / 30, 0, 1)) * (.85 + .15 * np.clip((ay - 6) / 14, 0, 1))
    L = L * (1 - .12 * np.exp(-((dx - 40) / 4) ** 2)) * (1 - .12 * np.exp(-((ay - 26) / 3) ** 2))
    L = np.where(front, .55 * pile, L)
    fr = (np.abs(ax - aw / 2) < half - 4) & (ay >= ah - 6) & ((ax.astype(int) // 3) % 2 == 0)
    A_ = (inside | front | fr).astype(float)
    L = np.where(fr, .8, L)
    rgba = np.zeros((ah, aw, 2)); rgba[..., 0] = np.clip(L, 0, 1) * 255; rgba[..., 1] = A_ * 255
    save(rgba, 'alfombra-rect', 'LA', 86)

# ---------------- VENTANA (RGBA) ----------------
if 'ventana' in which:
    VW, VH = 220 * 3, 230 * 3
    yy3, xx3 = np.mgrid[0:VH, 0:VW].astype(float)
    img = np.zeros((VH, VW, 4))
    fr, sill = 30, 42                      # grosor del marco y del alféizar (px a 3x)
    gx0, gy0, gx1, gy1 = fr, fr, VW - fr, VH - sill - fr
    # exterior: cielo + árboles y edificios desenfocados
    t = (yy3 - gy0) / (gy1 - gy0)
    sky = np.stack([140 + 80 * t, 185 + 50 * t, 235 + 12 * t], -1)
    out = sky.copy()
    hill = gy0 + (gy1 - gy0) * (.62 + .08 * np.sin(xx3 / 70) + .05 * fbm((VH, VW), (200, 80), 71, 2))
    trees = fbm((VH, VW), (40, 40), 72, 4)
    treeline = gy0 + (gy1 - gy0) * (.5 + .12 * (trees - .5) * 2)
    m_tree = yy3 > treeline
    out = np.where(m_tree[..., None], np.stack([70 + 60 * trees, 110 + 60 * trees, 70 + 30 * trees], -1), out)
    for bx, bw2, bh2, c in [(.08, .18, .38, (205, 200, 192)), (.3, .12, .5, (178, 184, 196)), (.62, .2, .32, (220, 214, 200)), (.84, .14, .44, (190, 186, 182))]:
        x0b, x1b = gx0 + bx * (gx1 - gx0), gx0 + (bx + bw2) * (gx1 - gx0)
        mb = (xx3 > x0b) & (xx3 < x1b) & (yy3 > gy1 - bh2 * (gy1 - gy0))
        win = ((xx3 - x0b) % 22 < 9) & ((yy3 % 26) < 12)
        cc = np.array(c, float) * np.where(win, .8, 1)[..., None]
        out = np.where(mb[..., None], cc, out)
    o8 = Image.fromarray(np.clip(out, 0, 255).astype('uint8')).filter(ImageFilter.GaussianBlur(7))  # desenfoque (profundidad de campo)
    out = np.asarray(o8, float)
    # reflejo en el cristal: banda diagonal clara
    refl = .22 * np.exp(-(((xx3 - gx0) - (yy3 - gy0) * .6 - 120) / 70) ** 2) + .1 * np.exp(-(((xx3 - gx0) - (yy3 - gy0) * .6 - 260) / 30) ** 2)
    out = out * (1 - refl[..., None]) + 255 * refl[..., None]
    glass = (xx3 >= gx0) & (xx3 < gx1) & (yy3 >= gy0) & (yy3 < gy1)
    img[..., :3] = np.where(glass[..., None], out, 0); img[..., 3] = glass * 255
    # marco blanco lacado con volumen: bisel exterior, rebaje interior con sombra, parteluz y travesaño
    frame_c = np.array([243, 242, 238.])
    def put(mask, c):
        img[..., :3] = np.where(mask[..., None], c, img[..., :3]); img[..., 3] = np.where(mask, 255, img[..., 3])
    fullf = (xx3 < VW) & (yy3 < VH - sill) & ~glass
    dfe = np.minimum(np.minimum(xx3, VW - 1 - xx3), np.minimum(yy3, VH - sill - 1 - yy3))
    shade_f = .9 + .1 * np.clip(dfe / 10, 0, 1)
    lit = np.where(xx3 < VW / 2, 1.0, .96) * np.where(yy3 < VH / 2, 1.0, .97)
    put(fullf, frame_c * (shade_f * lit)[..., None])
    # sombra que el marco proyecta sobre el cristal (arriba e izquierda)
    sh_in = glass & (((yy3 - gy0) < 14) | ((xx3 - gx0) < 10))
    img[..., :3] = np.where(sh_in[..., None], img[..., :3] * .72, img[..., :3])
    mid = VW / 2; bar = 9
    mull = glass & (np.abs(xx3 - mid) < bar); trans = glass & (np.abs(yy3 - (gy0 + (gy1 - gy0) * .42)) < bar)
    put(mull | trans, frame_c * .97)
    edge_m = glass & ((np.abs(np.abs(xx3 - mid) - bar) < 1.5) | (np.abs(np.abs(yy3 - (gy0 + (gy1 - gy0) * .42)) - bar) < 1.5))
    img[..., :3] = np.where(edge_m[..., None], img[..., :3] * .82, img[..., :3])
    # alféizar: tablero que sobresale, con canto y sombra
    sl = (yy3 >= VH - sill) & (yy3 < VH - 8)
    put(sl, np.array([236, 234, 229.]) * np.where(yy3 < VH - sill + 6, 1.02, np.where(yy3 > VH - 20, .86, .95))[..., None])
    shs = (yy3 >= VH - 8)
    img[..., :3] = np.where(shs[..., None], 0, img[..., :3]); img[..., 3] = np.where(shs, 90 * (1 - (yy3 - (VH - 8)) / 8), img[..., 3])
    # ruido fotográfico
    img[..., :3] += rng.normal(0, 1.6, (VH, VW, 1))
    save(img, 'ventana', 'RGBA', 88)

# ---------------- ESPUMA ACÚSTICA (luminancia, panel de cuñas) ----------------
if 'espuma' in which:
    N = 240
    y4, x4 = np.mgrid[0:N, 0:N].astype(float)
    # alternancia de cuñas verticales y horizontales en cuadrantes (patrón tablero de ajedrez)
    q = ((x4 // (N / 2)) + (y4 // (N / 2))) % 2
    u = (x4 % (N / 4)) / (N / 4); v = (y4 % (N / 4)) / (N / 4)
    ridge_v = 1 - np.abs(u - .5) * 2; ridge_h = 1 - np.abs(v - .5) * 2
    r = np.where(q == 0, ridge_v, ridge_h)
    # luz de arriba-izquierda: la ladera izquierda/superior más clara
    slope = np.where(q == 0, np.where(u < .5, 1.0, .62), np.where(v < .5, 1.05, .6))
    L = (.55 + .45 * r ** .7) * slope
    pores = .92 + .08 * rng.random((N, N))
    L = L * pores
    edge = np.minimum(np.minimum(x4, N - 1 - x4), np.minimum(y4, N - 1 - y4))
    L = L * (.75 + .25 * np.clip(edge / 6, 0, 1))
    L = np.asarray(Image.fromarray((np.clip(L, 0, 1) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(.8)), float)
    save(L, 'espuma', 'L', 86)
