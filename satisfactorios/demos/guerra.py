"""Muestra 3 · GUERRA DE COLORES. Cuatro bolas conquistan casillas. El que va ganando corre más, hasta que solo queda uno.
El espectador elige equipo en el primer segundo y se queda a ver si gana."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
import numpy as np, numba as nb
from PIL import Image, ImageDraw, ImageFont
from motor import *
import sonido as S

CX, CY, RT, RB, L = 540, 1010, 500, 27., 21.       # radio del tablero, de la bola y del hexágono
PAL = np.array([hexa(c) for c in ('#ff3b5c', '#22c3ff', '#ffc928', '#2fe07f')], np.float32)
DUR = 23.0
# casillas hexagonales dentro del círculo
C_ = [(L * 1.5 * q, L * np.sqrt(3) * (r + q / 2)) for q in range(-40, 41) for r in range(-60, 61)]
HEX = np.array([c for c in C_ if np.hypot(*c) < RT - L * .55]); NH = len(HEX)
yy, xx = np.mgrid[-RT:RT, -RT:RT] + .5
MAPA = np.full((2 * RT, 2 * RT), -1, np.int32); D1 = np.full(MAPA.shape, 1e9, np.float32); D2 = D1.copy()
for i, (a, b) in enumerate(HEX):
    y0, y1, x0, x1 = (int(max(0, v)) for v in (b + RT - 2 * L, b + RT + 2 * L, a + RT - 2 * L, a + RT + 2 * L)); sl = np.s_[y0:y1, x0:x1]
    d = np.hypot(xx[sl] - a, yy[sl] - b).astype(np.float32); m = d < D1[sl]
    D2[sl] = np.where(m, D1[sl], np.minimum(D2[sl], d)); MAPA[sl] = np.where(m, i, MAPA[sl]); D1[sl] = np.where(m, d, D1[sl])
BORDE = np.clip((D2 - D1) / 2 - .6, 0, 1).astype(np.float32); BORDE[D1 > L] = 0
BIS = np.clip(1 - (D2 - D1) / 14, 0, 1).astype(np.float32) * np.clip(-(yy * 0) + 1, 0, 1).astype(np.float32)


@nb.njit(cache=True, fastmath=True)
def tablero(img, em, MAPA, BORDE, BIS, due, bri, PAL, x0, y0, Q):
    n = MAPA.shape[0]
    for y in range(n):
        for x in range(n):
            i = MAPA[y, x]; b = BORDE[y, x]
            if i < 0 or b <= 0: continue
            k = .30 + .16 * BIS[y, x] + 1.1 * bri[i]
            for c in range(3):
                v = PAL[due[i], c] * k + bri[i] * .25
                img[y + y0, x + x0, c] += b * (v - img[y + y0, x + x0, c])
                if y % Q == 0 and x % Q == 0: em[(y + y0) // Q, (x + x0) // Q, c] = PAL[due[i], c] * (.05 + .9 * bri[i])


@nb.njit(cache=True)
def _pon(E, i, a, b, c, d, e): E[i, 0] = a; E[i, 1] = b; E[i, 2] = c; E[i, 3] = d; E[i, 4] = e


@nb.njit(cache=True, fastmath=True)
def _sim(sem, HEX, due, NF, RT, RB, L):
    np.random.seed(sem); n = len(HEX); sub = 8; h = 1 / 60 / sub
    P, V = np.zeros((4, 2)), np.zeros((4, 2)); vivo = np.ones(4, np.bool_); esp = np.zeros(4)
    for e in range(4):
        a = -np.pi + np.pi / 4 + e * np.pi / 2; b = np.random.uniform(0, 6.28)
        P[e, 0], P[e, 1], V[e, 0], V[e, 1] = np.cos(a) * RT * .55, np.sin(a) * RT * .55, np.cos(b), np.sin(b)
    FP, FV, FD, FL = np.zeros((NF, 4, 2)), np.zeros((NF, 4, 2)), np.zeros((NF, n), np.int8), np.zeros((NF, 4), np.bool_)
    E = np.zeros((40000, 5)); ne = 0; tf = -1.; nf = NF
    for f in range(NF):
        for q in range(sub):
            tt = (f * sub + q) * h; cu = np.zeros(4)
            for i in range(n): cu[due[i]] += 1 / n
            for e in range(4):
                if not vivo[e] or tf > 0: continue
                v = (900 + 45 * tt) * (.70 + 1.1 * cu[e]); P[e] += V[e] * v * h; d = np.sqrt((P[e] ** 2).sum()); esp[e] -= h; gira = 0.
                if d > RT - RB:
                    m = P[e] / d; P[e] = m * (RT - RB); z = (V[e] * m).sum()
                    if z > 0: V[e] -= 2 * z * m; gira = .15
                best, bi = 1e9, -1
                for i in range(n):
                    if due[i] != e:
                        dd = np.hypot(HEX[i, 0] - P[e, 0], HEX[i, 1] - P[e, 1])
                        if dd < RB + L * .72 and dd < best: best, bi = dd, i
                if bi >= 0:                                # mancha: cuanto más territorio, más grande
                    R = min(190., (34 + 5.0 * tt) * (.10 + .90 * (cu[e] * 4) ** 1.5)); m = (HEX[bi] - P[e]) / (best + 1e-6); z = (V[e] * m).sum(); c = 0
                    for i in range(n):
                        if due[i] != e and np.hypot(HEX[i, 0] - HEX[bi, 0], HEX[i, 1] - HEX[bi, 1]) < R: due[i] = e; c += 1
                    if ne < 40000: _pon(E, ne, tt, 0, e, bi, c); ne += 1
                    if z > 0: V[e] -= 2 * z * m; gira = .12
                if gira > 0:
                    j = np.random.normal(0, gira); a, b = V[e, 0], V[e, 1]; V[e, 0], V[e, 1] = a * np.cos(j) - b * np.sin(j), a * np.sin(j) + b * np.cos(j)
        cu = np.zeros(4)
        for i in range(n): cu[due[i]] += 1 / n
        if tf < 0:
            for e in range(4):
                if vivo[e] and cu[e] < .03:
                    vivo[e] = False; _pon(E, ne, tt, 1, e, P[e, 0], P[e, 1]); ne += 1; g = np.argmax(cu)
                    for i in range(n):
                        if due[i] == e: due[i] = g
            if vivo.sum() == 1: tf = tt; g = np.argmax(cu); _pon(E, ne, tt, 2, g, P[g, 0], P[g, 1]); ne += 1
        FP[f], FV[f], FL[f] = P, V, vivo
        for i in range(n): FD[f, i] = due[i]
        if tf > 0 and tt - tf > 2.6: nf = f + 1; break
    return FP[:nf], FV[:nf], FD[:nf], FL[:nf], E[:ne], tf


def simula(sem):
    due = ((np.arctan2(HEX[:, 1], HEX[:, 0]) + np.pi) / (np.pi / 2)).astype(np.int64) % 4
    A, B, C, D, E, tf = _sim(sem, HEX, due, int(DUR * FPS), RT, RB, L)
    Ev = [(e[0], ('toma', 'muere', 'gana')[int(e[1])], int(e[2]), int(e[3]) if e[1] == 0 else e[3:5].copy()) for e in E]
    return list(zip(A, B, C, D)), Ev, (tf if tf > 0 else None)


def main(sal, fotos=None, sem=None):
    mejor = None
    for q in ([sem] if sem is not None else range(60)):      # la partida más reñida: con remontada y final
        F, E, tf = simula(q); L_ = np.stack([(np.stack([f[2] for f in F[::6]]) == e).sum(1) for e in range(4)], 1); lid = np.argmax(L_, 1)
        camb = np.count_nonzero(np.diff(lid)); g = int(np.flatnonzero(F[-1][3])[0]); med = L_[: int(len(L_) * .5), g].min() / NH
        mu = [e[0] for e in E if e[1] == 'muere']; sep = min(np.diff([3] + mu)) if len(mu) == 3 else 0
        p = (tf is None) * 50 - min(sep, 3) * 2 + abs((tf or 40) - 16) + med * 30 - min(camb, 6) * .4
        if mejor is None or p < mejor[0]: mejor = (p, q, F, E, tf)
    _, sem, F, E, tf = mejor; V = Video(None if fotos else sal + '.mudo.mp4', '#06070c', '#141827'); tz = Trozos(); rng = np.random.default_rng(4)
    fnt = ImageFont.truetype('/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf', 46); num = {}
    def texto(s):
        if s not in num:
            im = Image.new('L', (150, 60)); ImageDraw.Draw(im).text((75, 30), s, 255, fnt, 'mm'); num[s] = np.asarray(im, np.float32)[..., None] / 255
        return num[s]
    bri = np.zeros(NH, np.float32); ant = F[0][2]; barra = np.full(4, .25); est = [[] for _ in range(4)]; ie = 0; res = {}; on = None
    for f, (P, VV, due, vivo) in enumerate(F):
        tt = (f + 1) / FPS; V.nuevo(); tx = ty = 0; bri *= .86
        while ie < len(E) and E[ie][0] <= tt:
            _, q, e, z = E[ie]; ie += 1
            if q in ('muere', 'gana'):
                a = rng.uniform(0, 6.28, 90 if q == 'muere' else 220); vr = rng.uniform(200, 1500, len(a)); on = (tt, z, e)
                tz.suelta(CX + z[0] + 0 * a, CY + z[1] + 0 * a, np.cos(a) * vr, np.sin(a) * vr - 300, 20, 1.6, PAL[e] * .8 + .2, rng); V.flash = .22; V.tinte = PAL[e] + .1
        bri[due != ant] = 1.; ant = due
        if tf and tt > tf:                                   # ola de victoria
            d = np.hypot(*(HEX - on[1]).T); bri = np.maximum(bri, .8 * np.exp(-((d - (tt - tf) * 1100) / 60) ** 2) + .35 * np.exp(-((d - (tt - tf - .5) * 900) / 60) ** 2)).astype(np.float32)
        tablero(V.img, V.em, MAPA, BORDE, BIS, due, bri, PAL, CX - RT, CY - RT, Q)
        g = np.linspace(0, 2 * np.pi, 200); lider = np.argmax(np.bincount(due, minlength=4)); V.poli(np.c_[CX + (RT + 6) * np.cos(g), CY + (RT + 6) * np.sin(g)], 7, PAL[lider], .7, .4)
        cu = np.bincount(due, minlength=4) / NH; barra += (cu - barra) * .2; x0 = 60.
        for e in range(4):                                   # marcador
            w = 960 * barra[e]
            if w > 14:
                V.lineas([x0 + 12, 330, x0 + w - 12 if w > 26 else x0 + 13, 330], 22, PAL[e], .35, 0)
                if w > 105:
                    m = texto(f'{round(cu[e] * 100)}%'); X = int(x0 + w / 2 - 75); V.img[245:305, X:X + 150] += m * (PAL[e] * .85 + .15 - V.img[245:305, X:X + 150])
            x0 += w
        for e in np.flatnonzero(vivo):
            p = P[e] + (CX, CY); est[e] = (est[e] + [p])[-12:]
            for i in range(len(est[e]) - 1): V.lineas([*est[e][i], *est[e][i + 1]], RB * 1.6 * i / 12 + 1, PAL[e] * (i / 12) ** 1.5, .3, 0)
            V.disco(*p, RB + 5, np.ones(3) * .02, .55); V.esferas([p[0]], [p[1]], [RB], [PAL[e] * .9 + .1], .6); V.ojos(*p, RB, *VV[e], .1 if (f + e * 47) % 150 < 6 else 1., tf is not None and tt > tf)
        tz.paso(1 / FPS); tz.pinta(V)
        if on and tt - on[0] < .5: tx, ty = rng.normal(0, 12 * np.exp(-(tt - on[0]) * 8) + 1e-6, 2)
        if not fotos or any(abs(tt - q) < .5 / FPS for q in fotos):
            o = V.fin((tx, ty))
            if fotos: res[round(tt, 1)] = o.copy()
        else: V.n += 1
        V.flash *= .84
    dur = len(F) / FPS; V.cierra(); print('guerra', round(dur, 2), 's semilla', sem, 'final', tf, [(round(e[0], 1), e[1], int(e[2])) for e in E if e[1] != 'toma'])
    if fotos: return res
    M = S.Mezcla(dur); ult = np.full(4, -1.); voz = (S.marimba, S.cuerda, S.campana, S.marimba); base = (69, 57, 81, 76); esc = (0, 3, 5, 7, 10); r = np.random.default_rng(1); c = np.zeros(4, int)
    for tt, q, e, z in E:
        if q == 'toma' and tt - ult[e] > .11 - .04 * tt / 19:
            ult[e] = tt; c[e] += r.integers(-1, 2); M.pon(tt, voz[e](base[e] + esc[c[e] % 5], .45), .17, (-.5, .5, -.2, .2)[e], .35)
        if q == 'muere': M.pon(tt, S.explosion(1.2), .6); M.pon(tt, S.cristal(.9, 30), .4)
        if q == 'gana':
            M.pon(tt, S.explosion(2), .8)
            for j, k in enumerate((69, 72, 76, 81, 84, 88)): M.pon(tt + .07 * j, S.campana(k, 2), .4, (-.4, .4)[j % 2], .6)
            M.pon(tt, S.colchon((57, 60, 64, 69), 2.4, .02), .8, 0, .5)
    tt, i = 0., 0; ba = (45, 45, 41, 43)
    while tt < (tf or dur):                                  # base que va acelerando
        p = .27 - .085 * tt / (tf or dur)
        if i % 4 == 0: M.pon(tt, S.bombo(), .8, 0, .1)
        if i % 8 == 4: M.pon(tt, S.palma(), .42)
        M.pon(tt, S.charles(), .13 + .06 * (i % 2), .3); 
        if i % 4 != 0: M.pon(tt, S.cuerda(ba[(i // 16) % 4] - 0, .35), .34, 0, .05)
        tt += p; i += 1
    if tf: M.pon(tf - 2, S.subida(2), .35)
    M.guarda(sal + '.wav'); S.junta(sal + '.mudo.mp4', sal + '.wav', sal + '.mp4')


if __name__ == '__main__': main(sys.argv[1])
