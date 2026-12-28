"""Banda sonora de Petrik. La voz viral («Petrik!») manda: acaba casi en un sol, así que toda la música está en do y sus acordes
llevan un sol. Al principio solo se oye «Pe...»; cuando la perla se rompe suena entero, y desde ahí cada bola que se rompe
suelta su propio «Petrik!», en el momento y en el lado en que se rompe."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
import subprocess, numpy as np, petrik as V, reales as R

SR = R.SR; TONO = 66.7                                                 # nota en la que acaba la voz
def goma(x, semis=0., tempo=1., forma=True):
    """Cambia nota y duración por separado; con forma=True sigue sonando a niño y no a ardilla."""
    r = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-i', '-', '-af', f'rubberband=pitch={2 ** (semis / 12)}:tempo={tempo}:pitchq=quality' + (':formant=preserved' if forma else ''), '-f', 'f32le', '-'], input=x.astype(np.float32).tobytes(), capture_output=True, check=True).stdout
    return np.frombuffer(r, np.float32).reshape(-1, 2).astype(float)


VOZ = R.filtro(R.carga('petrik'), 170, 'high'); VOZ = VOZ / np.abs(VOZ).max()
_v = {}
def voz(m):
    if m not in _v: _v[m] = goma(VOZ, m - TONO)
    return _v[m]
def corte(x, a, b, f=.012): y = x[int(a * SR):int(b * SR)].copy(); n = int(f * SR); y[:n // 4] *= np.linspace(0, 1, n // 4)[:, None]; y[-n:] *= np.linspace(1, 0, n)[:, None]; return y


_s = []; _i = V.C.Sim.__init__
def _ini(o): _i(o); _s.append(o)
V.C.Sim.__init__ = _ini; D = V.main(None); ROT = np.array(_s[0].rot); v, n, toq, w = (np.array(D[k]) for k in ('v', 'n', 'toq', 'w')); M = R.Mezcla(V.DUR); r = np.random.default_rng(4); TC, BOOM = V.TC, V.BOOM; T0 = TC[0]
# ---- la espera
for j, m in enumerate((60, 67)): M.pon(0, R.nota('arco', m), -20, (-.4, .4)[j], -7, corta=5.4, ataque=.5, suelta=1.2)
M.pon(V.G2, R.nota('arco', 68), -21, .2, -7, corta=3.6, ataque=.8, suelta=.5)                 # un semitono que molesta: algo va a pasar
for q, f in ((V.G1, 4), (V.G2, 6)):
    M.pon(q, R.carga('BDrumNew_hit_v5_rr1_Sum'), -9 + f, 0, -14); M.pon(q, R.carga('wood_click_f_rr1'), -11 + f, 0, -9); M.pon(q, R.nota('kalimba', 79), -13 + f, .1, -7); M.pon(q, R.nota('kalimba', 80), -17 + f, -.2, -7)
    M.pon(q + .01, corte(voz(67), 0, .235), -7 + f * .5, 0, -9)                                  # «Pe...»
# el apretón: la vocal estirada, cada vez más aguda, y se corta en seco
d = V.SUELTA - V.AP - .35; vo = corte(voz(67), .045, .235, .004); L = goma(vo, 0, .19 / d); t = np.arange(len(L)) / SR; k = 2 ** ((-3 + 8 * (t / d) ** 1.6) / 12); pos = np.cumsum(k); pos = pos[pos < len(L) - 2]; i = pos.astype(int); L = L[i] + (L[i + 1] - L[i]) * (pos - i)[:, None]
L = L[-int(min(len(L), d * SR)):]; e = np.linspace(0, 1, len(L))[:, None]; e = e ** 1.4 * (1 + .25 * np.sin(np.arange(len(L)) / SR * 2 * np.pi * (6 + 5 * e[:, 0]))[:, None] * e); y = L * e; y[-300:] *= np.linspace(1, 0, 300)[:, None]
M.pon(V.SUELTA - len(y) / SR, y, -6, 0, -12)
def reves(x, dur): y = x[:int(dur * SR)][::-1].copy() * np.linspace(0, 1, min(len(x), int(dur * SR)))[:, None] ** 1.8; y[-200:] *= np.linspace(1, 0, 200)[:, None]; return y
M.pon(V.AP + .1, reves(R.carga('gong_2_mp'), V.SUELTA - V.AP - .1), -9, 0, -16)
for q in np.linspace(0, 1, 11) ** .7 * (V.SUELTA - V.AP - .5) + V.AP + .5: M.pon(q, R.carga(f'wood_click_pp_rr{r.integers(1, 4)}'), -20 + 6 * (q - V.AP) / 2.2 + r.uniform(-3, 1), r.uniform(-.4, .4), -10)     # el cristal cruje
M.pon(V.SUELTA, R.carga('wood_click_f_rr2'), -9, 0, -8)
for j, m in enumerate((79, 76, 72, 67)): M.pon(V.SUELTA + .02 + .085 * j, R.nota('kalimba', m), -13 - 1.5 * j, (-.3, .3)[j % 2], -8)
M.pon(8.82, reves(R.carga('gong_2_mp'), T0 - 8.82 - .06), -17, 0, -20)
# ---- la cadena
AC = [(48, 60, 67, 76), (52, 60, 67, 74), (45, 60, 67, 72), (53, 60, 67, 69), (43, 59, 67, 74), (52, 59, 67, 71), (45, 60, 67, 76), (53, 65, 67, 72), (55, 60, 67, 76), (51, 63, 67, 70), (56, 63, 67, 72), (55, 65, 67, 74)]
fin = np.r_[TC[1:], BOOM]
for k, (t, ch) in enumerate(zip(TC, AC)):
    fz = k / 11; dd = fin[k] - t
    for j, m in enumerate(ch): M.pon(t - (.06 if k else 0), R.nota('arco', max(57, m + (12 if m < 50 else 0))), -27 + 4 * fz - 2 * (j == 3), (-.5, .3, -.15, .55)[j], -9, corta=dd + (.9 if k < 11 else .1), ataque=.25, suelta=.8 if k < 11 else .1)
    M.pon(t, R.nota('marimba', ch[0]), -11 + 3 * fz, 0, -12); M.pon(t, R.nota('vibra', ch[0] + 12), -17 + 3 * fz, 0, -10)
    M.pon(t, R.carga('BDrumNew_hit_v7_rr1_Sum' if k in (0, 11) else 'BDrumNew_hit_v5_rr1_Sum'), (-3 if k == 0 else -11 + 6 * fz), 0, -15); M.pon(t, R.carga('wood_click_f_rr1'), -16, 0, -10)
    for j in range(min(2 + k, 8) if k < 11 else 0): m = AC[min(k + 1, 11)][j % 4] + 12 * (1 + (j // 4) % 2); M.pon(t + .30 + j * r.uniform(.04, .065), R.nota('kalimba', min(m, 83)), -23 - j + r.uniform(-1.5, 1), r.uniform(-.6, .6), -10)
# ---- un «Petrik!» por cada bola rota. Al principio se cuentan de uno en uno; cuando ya son cientos por segundo se escogen los que
# caben sin hacerse papilla: van más rápidos, y cada pocos sale uno entero y delante para que la palabra no se pierda nunca
RAP = {}
def rapida(m, tempo):
    if (m, tempo) not in RAP: RAP[m, tempo] = goma(VOZ, m - TONO, tempo)
    return RAP[m, tempo]
ult = guia = -9.; dichos = []
for t, x in ROT:
    k = max(0, int(np.searchsorted(TC, t + .01) - 1)); u = float(np.clip((t - T0) / (BOOM - T0), 0, 1)); golpe = not any(q[0] >= TC[k] - .01 for q in dichos)
    if t > BOOM - .12 or (t - ult < np.interp(u, [0, .4, .8, 1], [.15, .13, .10, .075]) - 1e-6 and not golpe and k > 2): continue
    lider = golpe or t - guia > np.interp(u, [0, .4, 1], [.50, .44, .36]); ult = t; ch = [q % 12 for q in AC[k]]; m = 67 if lider else [67, 72 if 0 in ch else 67, 67, 64 if 4 in ch else 67][len(dichos) % 4]
    if lider: guia = t
    tempo = 1. if k == 0 and golpe else round(float(np.interp(u, [0, .4, 1], [1.3, 1.4, 1.6] if lider else [1.6, 1.7, 1.9])), 1); y = rapida(m, tempo) if lider else R.filtro(rapida(m, tempo), 420, 'high')
    M.pon(t, y, 0 if k == 0 and golpe else (-.5 + 2.5 * u if lider else -8.5 + 2.5 * u) + r.uniform(-.7, .4), 0 if golpe else float(np.clip(x / 400, -.9, .9)) * (.35 if lider else 1), -17 if lider else -12); dichos.append((t, m, lider))
print('petriks', len(dichos), 'de', len(ROT), 'roturas;', 'por golpe', [sum(a - .01 <= q[0] < b - .01 for q in dichos) for a, b in zip(TC, fin)])
M.pon(T0, R.carga('windchimes_desc1'), -15, .2, -7, corta=2.2, suelta=1.2)                       # el cristal que se deshace
for q in (0, 1):                                                                              # tic de las agujas al pasar por cada hora
    a = np.floor((np.unwrap(w[:int(TC[-1] * 60), q]) + np.pi / 2) / (np.pi / 6)); prev = -9
    for i in np.flatnonzero(np.abs(np.diff(a)) == 1):
        if i - prev < 5: continue
        prev = i; M.pon(i / 60, R.filtro(R.carga(f'wood_click_pp_rr{r.integers(1, 4)}'), 900, 'high'), (-14 if i / 60 < T0 else -28) + r.uniform(-2, 1), (-.35, .35)[q], -13)
g = np.log2(n) / 14; e = np.clip(v / 480, 0, 1.6) ** 1.5 * np.clip((g - .28) / .72, 0, 1) ** 1.3; e = np.convolve(e, np.ones(7) / 7, 'same'); tt = np.arange(len(e)) / 60 - BOOM
M.cama(R.carga('OceanDrum_Sus_3_Mid'), e * (tt < -.09), -9, -14); M.cama(R.carga('OceanDrum_Sus_2_Mid'), np.where(tt > 0, np.exp(-tt * 1.0) * np.clip(tt / .03, 0, 1), 0), -1, -8)
# ---- estallido: el Petrik gigante
M.pon(BOOM, R.carga('BDrumNew_hit_v7_rr1_Sum'), 5, 0, -8); M.pon(BOOM + .004, R.carga('BDrumNew_hit_v7_rr2_Sum'), 2, 0, -6); M.pon(BOOM, R.carga('gong_2_mp'), -5, 0, -8, corta=5.5, suelta=3)
LARGO = {m: goma(VOZ, m - TONO, .62) for m in (55, 60, 64, 67, 72)}; GIG = goma(VOZ, 55 - TONO, .62, False)
M.pon(BOOM, LARGO[67], 1.5, 0, -7); M.pon(BOOM, GIG, -5, 0, -8)
for j, m in enumerate((60, 64, 72, 55, 67, 64, 72)): M.pon(BOOM + .01 + r.uniform(0, .05), LARGO[m], -7.5 - (m > 70) * 3, (-.7, .7, -.35, .35, -.95, .95, 0)[j], -5)
M.pon(BOOM + .1, R.carga('windchimes_desc1'), -13, .2, -6)
for j, m in enumerate((48, 55, 64, 67, 72)): M.pon(BOOM + .05, R.nota('arco', max(m, 57)), -18, (-.5, .3, -.1, .5, 0)[j], -6, corta=5.0, ataque=.35, suelta=2.4)
for j, (t, m) in enumerate(((1.9, 76), (2.6, 79), (3.4, 72))): M.pon(BOOM + t, R.nota('vibra', m), -14 - j, (-.2, .25)[j % 2], -5)
M.guarda(sys.argv[1], 2.6, bucle=True, lufs=-14.5, comp=.22)
