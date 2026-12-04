"""Elige, entre los ~20 resultados de Amazon de cada producto, el que de verdad es ese producto."""
import json, re, unicodedata
B = 'amz2/'
def norm(s):
    s = unicodedata.normalize('NFD', s.lower()); return ''.join(c for c in s if unicodedata.category(c) != 'Mn')
STOP = set('de con para y el la los las en a un una tipo the for and of'.split())
def toks(s): return [t for t in re.findall(r'[a-z0-9]+', norm(s)) if t not in STOP and (len(t) > 1 or t.isdigit())]
HINT = {'mesas': r'escritorio|mesa|desk', 'sillas': r'silla|puff|sillon|chair', 'pcs': r'\bpc\b|escritorio para juegos|caja|ordenador|sobremesa|torre|chasis|desktop|case|gaming',
 'portatiles': r'portatil|laptop|macbook|notebook', 'consolas': r'consola|mando|controller|playstation|xbox|nintendo|switch|deck|ally|quest|vr|legion|portal|carga|anbernic|gamepad|handheld',
 'monitores': r'monitor', 'teclados': r'teclado|keyboard', 'ratones': r'raton|mouse', 'audio': r'auricular|cascos|altavo|barra de sonido|headset|soundbar|speaker',
 'streaming': r'micro|webcam|camara|stream|luz|captur|aro|panel|deck|light|mic', 'iluminacion': r'luz|luces|lampara|led|neon|tira|panel|barra|flexo|light|lamp',
 'decoracion': r'', 'accesorios': r''}
# palabras que delatan que NO es el producto sino algo para él
JUNK = r'placa frontal|faceplate|funda|skin|pegatina|vinilo|protector de pantalla|cristal templado protector|codigo de descarga|codigo|download|suscripcion|tarjeta regalo|\bjuego\b|edicion estandar|ultimate edition|compatible con|repuesto|recambio|cable de carga|cubierta|grips?\b|thumb|joystick caps|estuche|bolsa de transporte|kit de limpieza|adhesivo|soporte para (?:mando|auricular|consola|playstation|ps5)|reacondicionad|renewed|usado'
OLD = {'playstation-5': r'\bps4\b|playstation 4|\bps3\b', 'xbox-series': r'xbox one|xbox 360', 'nintendo-switch-2': r'(?<!switch )\boled\b|switch lite', 'switch-oled': r'switch 2', 'switch-lite': r'switch 2'}
prods = {p['id']: p for p in json.load(open('amz/products.json'))}
cands = {}
for i in range(3): cands.update(json.load(open(f'{B}cands_{i}.json')))
def score(p, c):
    t = norm(c['title']); tt = set(toks(c['title'])); qt = toks(p['q'])
    if not qt: return -9
    # tokens de modelo (con números) son obligatorios; "ps5" vale por "playstation 5"
    for x in qt:
        if any(ch.isdigit() for ch in x):
            alt = {x} | ({'ps5'} if x == '5' and 'playstation' in qt else set()) | ({'s2'} if x == '2' and 'switch' in qt else set())
            if not (alt & tt) and x not in t.replace(' ', ''): return -5
    hint = HINT.get(p['cat'], '')
    if hint and not re.search(hint, t): return -4
    pid = p['id']; qn = norm(p['q'])
    if p['cat'] not in ('accesorios', 'decoracion', 'iluminacion') and re.search(JUNK, t[:45]) and not re.search(JUNK, qn): return -3
    for k, rx in OLD.items():
        if k in pid and re.search(rx, t): return -3
    if p['cat'] in ('consolas',) and not re.search(r'mando|controller|base|carga|gamepad', qn) and re.search(r'^(?:\S+\s){0,4}(?:mando|controller|gamepad)', t): return -3
    s = sum(1 for x in qt if x in tt) / len(qt)
    s -= 0.08 * c.get('ad', False)
    s -= min(0.15, len(tt) / 400)  # títulos kilométricos suelen ser packs
    return s
out, rep = {}, []
for pid, cl in cands.items():
    p = prods[pid]; best = None
    for i, c in enumerate(cl):
        sc = score(p, c) - i * 0.01
        if best is None or sc > best[0]: best = (sc, c)
    generic = not re.search(r'[A-Z0-9]', p['q'][1:])
    thr = 0.45 if generic else 0.6
    if best and best[0] >= thr:
        out[pid] = {'asin': best[1]['asin'], 'title': best[1]['title'], 'img': best[1]['img'], 'score': round(best[0], 2)}
    else:
        rep.append((pid, best and round(best[0], 2), best and best[1]['title'][:70]))
json.dump(out, open(B + 'elegidos.json', 'w'), ensure_ascii=False, indent=1)
print(len(out), 'elegidos /', len(cands))
for r in rep: print('  x', *r)
