import re, html, json, os, sys, time, unicodedata, subprocess, random
BASE = os.environ.get('FOTOS_TMP', 'fotos_tmp')
os.makedirs(BASE + '/raw', exist_ok=True)
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'
prods = json.load(open(BASE + '/products.json'))
PART = int(sys.argv[1]); NP = int(sys.argv[2])
prods = prods[PART::NP]
resf = BASE + f'/result_{PART}.json'
res = json.load(open(resf)) if os.path.exists(resf) else {}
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

def get(url, out):
    r = subprocess.run(['curl', '-s', '--max-time', '30', '-A', UA, '-H', 'Accept-Language: es-ES,es;q=0.9', '-o', out, '-w', '%{http_code}', url], capture_output=True, text=True)
    return r.stdout

for p in prods:
    if p['id'] in res and res[p['id']].get('img'):
        continue
    q = p['q']
    code = get('https://www.amazon.es/s?k=' + q.replace(' ', '+').replace('&', '%26').replace('"', ''), BASE + f'/page{PART}.html')
    s = open(BASE + f'/page{PART}.html', encoding='utf-8', errors='ignore').read() if os.path.exists(BASE + f'/page{PART}.html') else ''
    ms = list(re.finditer(r'data-asin="(\w{10})"[^>]*data-component-type="s-search-result"', s))
    cands = []
    for i, m in enumerate(ms[:16]):
        part = s[m.end(): ms[i + 1].start() if i + 1 < len(ms) else len(s)]
        t = re.search(r'<h2[^>]*aria-label="([^"]+)"', part) or re.search(r'<h2[^>]*>.*?<span[^>]*>([^<]+)</span>', part, re.S)
        im = re.search(r'class="s-image"[^>]*src="([^"]+)"', part) or re.search(r'src="([^"]+)"[^>]*class="s-image"', part)
        if not (t and im):
            continue
        title = html.unescape(t.group(1))
        qt = toks(q); tt = set(toks(title))
        hint = HINT.get(p['cat'], '')
        hb = 0 if not hint else (0.3 if re.search(hint, norm(title)) else -0.4)
        score = sum(1 for x in qt if x in tt) / max(1, len(qt)) + hb - i * 0.02 - (0.15 if 'Patrocinado' in part[:4000] else 0)
        cands.append((score, m.group(1), title, im.group(1)))
    if not cands:
        print('SIN RESULTADOS', p['id'], code, flush=True)
        res[p['id']] = {'err': code}
        if code in ('503', '429'):
            time.sleep(30)
        continue
    cands.sort(key=lambda c: -c[0])
    score, asin, title, img = cands[0]
    big = re.sub(r'\._[^/]*_\.jpg$', '._AC_SL800_.jpg', img)
    out = BASE + '/raw/' + p['id'] + '.jpg'
    c2 = get(big, out)
    if c2 != '200':
        get(img, out)
    res[p['id']] = {'asin': asin, 'title': title, 'score': round(score, 2), 'img': big}
    print(p['id'], '|', round(score, 2), '|', title[:70], flush=True)
    json.dump(res, open(resf, 'w'), ensure_ascii=False, indent=1)
    time.sleep(1.5 + random.random())
json.dump(res, open(resf, 'w'), ensure_ascii=False, indent=1)
print('FIN', sum(1 for v in res.values() if v.get('img')), 'de', len(prods))
