"""Junta los recortes de img/recortes/ en hojas pequeñas de hasta 4 fotos (img/h/NNN.webp) y escribe js/fotos.js.
Hojas pequeñas (≈840×840): el navegador solo descarga y decodifica las que se ven (memoria baja en el móvil)
y el número de archivos se mantiene bajo. Las variantes de un producto (espalda, lado, frente) van en su misma hoja.
FOTOS[id] = [alto/ancho, recorte válido para la habitación, 0, hoja, x, y, ancho, alto]
Uso: python3 tools/empaquetar_fotos.py"""
import os, re, json, glob, subprocess
from PIL import Image
SITE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
fotos_js = open(os.path.join(SITE, 'js/fotos.js')).read()
datos = {k: json.loads(v) for k, v in re.findall(r"  '([^']+)': (\[.*\]),", fotos_js)}
cats = json.loads(subprocess.run(['node', '-e', "global.window={};eval(require('fs').readFileSync('js/products.js','utf8'));console.log(JSON.stringify(Object.fromEntries(window.PRODUCTS.map(p=>[p.id,p.cat]))))"], cwd=SITE, capture_output=True, text=True).stdout)
MAX, PER, PAD = 420, 4, 2
grupos = {}
for pid in datos:
    if os.path.exists(f'{SITE}/img/recortes/{pid}.webp'): grupos.setdefault(pid.split('__')[0], []).append(pid)
orden = sorted(grupos, key=lambda b: (cats.get(b, 'zz'), b))
hojas, cur = [], []
for b in orden:
    if len(cur) + len(grupos[b]) > PER: hojas.append(cur); cur = []
    cur += grupos[b]
if cur: hojas.append(cur)
os.makedirs(f'{SITE}/img/h', exist_ok=True)
for f in glob.glob(f'{SITE}/img/h/*.webp'): os.remove(f)
atlas, out = [], {}
for n, ids in enumerate(hojas):
    ims = []
    for pid in ids:
        im = Image.open(f'{SITE}/img/recortes/{pid}.webp').convert('RGBA'); im.thumbnail((MAX, MAX)); ims.append((pid, im))
    # dos columnas
    pos, x, y, rowh = [], 0, 0, 0
    for i, (pid, im) in enumerate(ims):
        if i and i % 2 == 0: x, y, rowh = 0, y + rowh + PAD, 0
        pos.append((pid, im, x, y)); x += im.width + PAD; rowh = max(rowh, im.height)
    W = max(p[2] + p[1].width for p in pos); H = max(p[3] + p[1].height for p in pos)
    sheet = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    for pid, im, px, py in pos:
        sheet.paste(im, (px, py)); d = datos[pid]
        out[pid] = [d[0], d[1], 0, n, px, py, im.width, im.height]
    src = f'img/h/{n:03d}.webp'
    sheet.save(f'{SITE}/{src}', quality=82, method=4)
    atlas.append([src, W, H])
with open(os.path.join(SITE, 'js/fotos.js'), 'w') as fh:
    fh.write('/* Fotos reales de producto en hojas pequeñas de hasta 4 (tools/empaquetar_fotos.py).\n   FOTOS[id] = [alto/ancho, recorte válido para la habitación, 0, hoja, x, y, ancho, alto] */\n')
    fh.write('window.FOTO_HOJAS = ' + json.dumps(atlas) + ';\nwindow.FOTOS = {\n')
    for k, v in out.items(): fh.write(f"  '{k}': {json.dumps(v)},\n")
    fh.write('};\n')
print(len(out), 'fotos en', len(atlas), 'hojas')
