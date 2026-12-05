"""Junta los recortes de img/recortes/ en una imagen por categoría (img/fotos/<cat>.webp) y escribe js/fotos.js.
Uso: python3 tools/empaquetar_fotos.py   (ejecutar después de procesar_fotos.py)"""
import os, re, json, subprocess
from PIL import Image
SITE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
fotos_js = open(os.path.join(SITE, 'js/fotos.js')).read()
datos = {k: json.loads(v) for k, v in re.findall(r"  '([^']+)': (\[.*\]),", fotos_js)}
cats = json.loads(subprocess.run(['node', '-e', "global.window={};eval(require('fs').readFileSync('js/products.js','utf8'));console.log(JSON.stringify(Object.fromEntries(window.PRODUCTS.map(p=>[p.id,p.cat]))))"], cwd=SITE, capture_output=True, text=True).stdout)
grupos = {}
for pid in datos:
    if os.path.exists(f'{SITE}/img/recortes/{pid}.webp'):
        grupos.setdefault(cats.get(pid.split('__')[0], 'otros'), []).append(pid)
MAXW, CELL, PAD = 2400, 360, 4
atlas, out = [], {}
os.makedirs(f'{SITE}/img/fotos', exist_ok=True)
for cat, ids in sorted(grupos.items()):
    ims = []
    for pid in ids:
        im = Image.open(f'{SITE}/img/recortes/{pid}.webp').convert('RGBA'); im.thumbnail((CELL, CELL)); ims.append((pid, im))
    x = y = rowh = 0; pos = []
    for pid, im in ims:
        if x + im.width > MAXW: x, y, rowh = 0, y + rowh + PAD, 0
        pos.append((pid, im, x, y)); x += im.width + PAD; rowh = max(rowh, im.height)
    W = max(p[2] + p[1].width for p in pos); H = y + rowh
    sheet = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    for pid, im, px, py in pos:
        sheet.paste(im, (px, py)); d = datos[pid]
        out[pid] = [d[0], d[1], d[2] if len(d) > 2 else 0, len(atlas), px, py, im.width, im.height]
    sheet.save(f'{SITE}/img/fotos/{cat}.webp', quality=84, method=6)
    atlas.append([f'img/fotos/{cat}.webp', W, H])
with open(os.path.join(SITE, 'js/fotos.js'), 'w') as fh:
    fh.write('/* Fotos reales de producto, empaquetadas por categoría (tools/empaquetar_fotos.py).\n   FOTOS[id] = [alto/ancho, recorte válido para la habitación, pantalla [x0,y0,x1,y1] o 0, hoja, x, y, ancho, alto] */\n')
    fh.write('window.FOTO_HOJAS = ' + json.dumps(atlas) + ';\nwindow.FOTOS = {\n')
    for k, v in out.items(): fh.write(f"  '{k}': {json.dumps(v)},\n")
    fh.write('};\n')
print(len(out), 'fotos en', len(atlas), 'hojas')
