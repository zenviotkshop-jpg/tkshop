"""Decide qué fotos descargadas corresponden de verdad al producto. Escribe amz/ok.json {id: {asin, title}}."""
import json, re, sys, os, unicodedata
sys.path.insert(0, '')
B = os.environ.get('FOTOS_TMP', 'fotos_tmp') + '/'
import unicodedata
HINT = {'mesas': 'escritorio|mesa', 'sillas': 'silla|puff|sillon', 'pcs': 'pc|caja|ordenador|sobremesa|torre|chasis', 'portatiles': 'portatil|laptop|macbook',
 'consolas': 'consola|mando|controller|playstation|xbox|nintendo|switch|deck|ally|quest|vr|legion|portal|carga|anbernic', 'monitores': 'monitor', 'teclados': 'teclado',
 'ratones': 'raton|mouse', 'audio': 'auricular|cascos|altavo|barra de sonido|headset|soundbar', 'streaming': 'micro|webcam|camara|stream|luz|captur|aro|panel led|deck',
 'iluminacion': 'luz|luces|lampara|led|neon|tira|panel|barra|flexo', 'decoracion': '', 'accesorios': ''}
STOP = set('de con para y el la los las en a un una tipo led rgb gaming pc'.split())

def norm(s):
    s = unicodedata.normalize('NFD', s.lower())
    return ''.join(c for c in s if unicodedata.category(c) != 'Mn')

def toks(s):
    return [t for t in re.findall(r'[a-z0-9]+', norm(s)) if len(t) > 1 and t not in STOP]

prods = {p['id']: p for p in json.load(open(B + 'products.json'))}
res = json.load(open(B + 'result.json'))
ok, bad = {}, []
for pid, r in res.items():
    if not r.get('img'): bad.append((pid, 'sin resultado')); continue
    p = prods[pid]; t = norm(r['title'])
    qt = toks(p['q']); tt = set(toks(r['title']))
    tok = sum(1 for x in qt if x in tt) / max(1, len(qt))
    hint = HINT.get(p['cat'], '')
    hb = (not hint) or bool(re.search(hint, t))
    brand = toks(p['q'])[:1]
    if hb and (tok >= 0.6 or (brand and brand[0] in tt and tok >= 0.33) or (tok >= 0.3 and not re.search(r'[A-Z]', p['q'][1:]))):
        ok[pid] = {'asin': r['asin'], 'title': r['title']}
    else:
        bad.append((pid, f'{tok:.2f} {hb} {r["title"][:60]}'))
json.dump(ok, open(B + 'ok.json', 'w'), ensure_ascii=False, indent=1)
print(len(ok), 'válidas;', len(bad), 'rechazadas')
for b in bad: print('  x', *b)
