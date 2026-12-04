import os, sys, json
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from recorte_hibrido import recortar
RAW, SITE = sys.argv[1], sys.argv[2]
os.makedirs(SITE + '/img/recortes', exist_ok=True)
fotos = {}
for f in sorted(os.listdir(RAW)):
    if not f.endswith('.jpg'): continue
    pid = f[:-4]
    try: im = Image.open(os.path.join(RAW, f)).convert('RGB')
    except Exception as e: print('mal', pid, e); continue
    if im.width < 100: continue
    cut, nk, borde = recortar(im)
    if cut is None: continue
    al = np.asarray(cut)[:, :, 3] > 128
    fill = al.mean()
    ok = int(borde > 0.85 and fill > 0.12 and nk <= 6)
    cut.thumbnail((560, 560)); cut.save(f'{SITE}/img/recortes/{pid}.webp', quality=84)
    fotos[pid] = [round(cut.height / cut.width, 3), ok]
    print(pid, ok, flush=True)
json.dump(fotos, open(os.path.join(SITE, 'fotos2.json'), 'w'))
print(len(fotos), 'fotos ·', sum(v[1] for v in fotos.values()), 'válidos')
