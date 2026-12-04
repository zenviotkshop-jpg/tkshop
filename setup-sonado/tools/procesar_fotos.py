"""Convierte las fotos descargadas: img/fotos/<id>.webp (catálogo, fondo blanco) e img/recortes/<id>.webp (sin fondo, para la habitación)."""
import os, sys, json
import numpy as np
from PIL import Image
from scipy import ndimage
RAW, SITE = sys.argv[1], sys.argv[2]
os.makedirs(SITE + '/img/fotos', exist_ok=True); os.makedirs(SITE + '/img/recortes', exist_ok=True)
fotos = {}
for f in sorted(os.listdir(RAW)):
    if not f.endswith('.jpg'): continue
    pid = f[:-4]
    try: im = Image.open(os.path.join(RAW, f)).convert('RGB')
    except Exception as e: print('mal', pid, e); continue
    if im.width < 100: continue
    cat = im.copy(); cat.thumbnail((460, 460)); cat.save(f'{SITE}/img/fotos/{pid}.webp', quality=80)
    a = np.asarray(im).astype(np.int16)
    claro = (a.min(axis=2) >= 238) & ((a.max(axis=2) - a.min(axis=2)) < 14)
    borde = np.concatenate([claro[0], claro[-1], claro[:, 0], claro[:, -1]])
    lab, _ = ndimage.label(claro)
    ids = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    fondo = np.isin(lab, list(ids))
    obj = ~fondo
    obj = ndimage.binary_opening(obj, iterations=1)
    # quedarse con las piezas grandes (quita motas y textos sueltos)
    l2, n = ndimage.label(obj)
    if n == 0: continue
    sizes = ndimage.sum(obj, l2, range(1, n + 1))
    keep = np.isin(l2, [i + 1 for i, s in enumerate(sizes) if s >= sizes.max() * 0.04])
    keep = ndimage.binary_fill_holes(keep) if False else keep
    alpha = ndimage.gaussian_filter(keep.astype(float) * 255, 0.7).clip(0, 255).astype(np.uint8)
    rgba = Image.fromarray(np.dstack([a.astype(np.uint8), alpha]), 'RGBA')
    box = rgba.getbbox()
    if not box: continue
    cut = rgba.crop(box)
    fill = keep.sum() / max(1, (box[2] - box[0]) * (box[3] - box[1]))
    ok = int(borde.mean() > 0.9 and fill > 0.12 and len([s for s in sizes if s >= sizes.max() * 0.04]) <= 6)
    cut.thumbnail((560, 560)); cut.save(f'{SITE}/img/recortes/{pid}.webp', quality=82)
    fotos[pid] = [round(cut.height / cut.width, 3), ok]
json.dump(fotos, open(os.path.join(RAW, '..', 'fotos.json'), 'w'))
with open(SITE + '/js/fotos.js', 'w') as fh:
    fh.write('/* Fotos reales de producto (generadas por tools/procesar_fotos.py).\n   FOTOS[id] = [alto/ancho del recorte, 1 si el recorte sin fondo sirve para la habitación] */\nwindow.FOTOS = {\n')
    for k, v in fotos.items(): fh.write(f"  '{k}': [{v[0]}, {v[1]}],\n")
    fh.write('};\n')
print(len(fotos), 'fotos ·', sum(v[1] for v in fotos.values()), 'recortes válidos')
