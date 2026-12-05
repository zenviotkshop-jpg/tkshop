"""Exporta cada recorte de img/recortes/ a img/p/<id>.webp (máx. 420 px) y escribe js/fotos.js.
Una imagen por producto (y no hojas gigantes): el navegador solo descarga y decodifica las que se ven,
lo que mantiene baja la memoria en el móvil.
FOTOS[id] = [alto/ancho, recorte válido para la habitación, 0, ancho, alto]
Uso: python3 tools/empaquetar_fotos.py"""
import os, re, json
from PIL import Image
SITE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
fotos_js = open(os.path.join(SITE, 'js/fotos.js')).read()
datos = {k: json.loads(v) for k, v in re.findall(r"  '([^']+)': (\[.*\]),", fotos_js)}
MAX = 420
os.makedirs(f'{SITE}/img/p', exist_ok=True)
out = {}
for pid, d in datos.items():
    src = f'{SITE}/img/recortes/{pid}.webp'
    if not os.path.exists(src): continue
    im = Image.open(src).convert('RGBA'); im.thumbnail((MAX, MAX))
    dst = f'{SITE}/img/p/{pid}.webp'
    if not os.path.exists(dst) or os.path.getmtime(dst) < os.path.getmtime(src):
        im.save(dst, quality=82, method=4)
    out[pid] = [d[0], d[1], 0, im.width, im.height]
for f in os.listdir(f'{SITE}/img/p'):
    if f[:-5] not in out: os.remove(f'{SITE}/img/p/{f}')
with open(os.path.join(SITE, 'js/fotos.js'), 'w') as fh:
    fh.write('/* Fotos reales de producto: una imagen por producto en img/p/<id>.webp (tools/empaquetar_fotos.py).\n   FOTOS[id] = [alto/ancho, recorte válido para la habitación, 0, ancho, alto] */\n')
    fh.write('window.FOTOS = {\n')
    for k, v in out.items(): fh.write(f"  '{k}': {json.dumps(v)},\n")
    fh.write('};\n')
print(len(out), 'fotos')
