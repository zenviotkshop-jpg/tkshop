"""Muestra 2 · LA FUGA. Una bola con ojos encerrada en anillos que giran. Cada rebote toca la siguiente nota del
Himno de la alegría (Beethoven, dominio público): para oír la canción entera tiene que escapar."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
import numpy as np
from motor import *
import sonido as S

CX, CY, RB, NA = 540., 960., 30., 7
RA = np.linspace(168, 504, NA)
PAL = [hexa(c) for c in ('#ffe14d', '#ffb02e', '#ff7a3c', '#ff4b6e', '#e23cff', '#8a4bff', '#35a8ff')]
MEL = [76,76,77,79,79,77,76,74,72,72,74,76,76,74,74, 76,76,77,79,79,77,76,74,72,72,74,76,74,72,72,
       74,74,76,72,74,76,77,76,72,74,76,77,76,74,72,74,67, 76,76,77,79,79,77,76,74,72,72,74,76,74,72,72]
HUECO = np.radians(np.linspace(62, 40, NA)) / 2


def simula(sem):
    """Física de la bola; devuelve la posición por fotograma y los sucesos."""
    r = np.random.default_rng(sem); x = y = 0.; a = r.uniform(0, 6.28); v0 = 760
    vx, vy = v0 * np.cos(a), v0 * np.sin(a); ang = r.uniform(0, 6.28, NA); w = np.array([1.5, -1.3, 1.15, -1.05, .95, -.9, .8]) * r.uniform(.8, 1.2, NA)
    k = 0; F, E = [], []; sub = 12; h = 1 / FPS / sub; g = 900; ult = 0
    for f in range(FPS * 26):
        for q in range(sub):
            tt = (f * sub + q) * h; vy += g * h; x += vx * h; y += vy * h; ang += w * h
            if k < NA:
                d = np.hypot(x, y)
                if d + RB > RA[k] - 6:
                    p = np.arctan2(y, x); dif = (p - ang[k] + np.pi) % (2 * np.pi) - np.pi
                    if abs(dif) < HUECO[k] - RB / RA[k] * .75:
                        E.append((tt, 'rompe', k, p)); k += 1; ult = tt; vx *= 1.05; vy *= 1.05
                    else:
                        nx, ny = x / d, y / d; s = d + RB - RA[k] + 6; x -= nx * s; y -= ny * s; q_ = vx * nx + vy * ny
                        if q_ > 0:
                            vx -= 2 * q_ * nx; vy -= 2 * q_ * ny
                            j = r.normal(0, .10); vx, vy = vx * np.cos(j) - vy * np.sin(j), vx * np.sin(j) + vy * np.cos(j)
                            m = np.hypot(vx, vy); ob = 900 + 45 * k; vx *= ob / m; vy *= ob / m
                            E.append((tt, 'bote', k, p))
            else:                                          # libre: juega por toda la pantalla
                if abs(x) > 540 - RB: x = np.sign(x) * (540 - RB); vx *= -.9
                if y > 700 and vy > 0: vy = -1500.
        F.append((x, y, vx, vy, k, ang.copy()))
        if k == NA and tt - ult > 2.1: break
        if tt - ult > 4.2: return None
    return F, E


def busca():
    """Prueba muchas fugas y se queda con la que más emoción tiene: ni fácil ni eterna."""
    mejor = None
    for sem in range(1500):
        o = simula(sem)
        if not o or o[0][-1][4] < NA: continue
        F, E = o; R = [e[0] for e in E if e[1] == 'rompe']; B = [sum(1 for e in E if e[1] == 'bote' and e[2] == k) for k in range(NA)]
        if not 13 < R[-1] < 17 or min(B) < 1: continue
        T_ = np.array([e[0] for e in E]); p = np.diff(T_).max() * 6 + abs(R[-1] - 15) + abs(len(E) - 46) * .15 + np.diff([0] + R).max()
        if mejor is None or p < mejor[0]: mejor = (p, sem, o)
        if sem > 700 and mejor: break
    return mejor


def main(sal, fotos=None):
    p, sem, (F, E) = busca(); V = Video(None if fotos else sal + '.mudo.mp4', '#05060f', '#101a4a'); tz = Trozos(); est = []; rng = np.random.default_rng(2)
    ie = 0; golpe = -9; ang_g = 0; ult_k = -9; feliz = 0; res = {}; dur = len(F) / FPS
    for f, (x, y, vx, vy, k, ang) in enumerate(F):
        tt = (f + 1) / FPS; V.nuevo(); tx = ty = 0
        while ie < len(E) and E[ie][0] <= tt:
            _, q, kk, pp = E[ie]; ie += 1
            if q == 'bote': golpe, ang_g, gk = tt, pp, kk
            else:
                ult_k = tt; a = np.arange(0, 2 * np.pi, .075); a = a[np.abs((a - ang[kk] + np.pi) % (2 * np.pi) - np.pi) > HUECO[kk]]
                vr = rng.uniform(150, 900, len(a)); R = RA[kk]
                tz.suelta(CX + R * np.cos(a), CY + R * np.sin(a), np.cos(a) * vr, np.sin(a) * vr - 200, 26, 1.1, PAL[kk], rng)
                V.flash = .10 if kk < NA - 1 else .40; V.tinte = PAL[kk] + .12
                if kk == NA - 1:
                    feliz = 1; a = rng.uniform(0, 6.28, 160); vr = rng.uniform(300, 1900, 160)
                    tz.suelta(np.full(160, CX + x), np.full(160, CY + y), np.cos(a) * vr, np.sin(a) * vr - 500, 20, 2.0, np.array(PAL)[rng.integers(0, NA, 160)], rng)
        entra = min(1, (f + 1) / 10)
        for i in range(k, NA):
            g = np.linspace(ang[i] + HUECO[i], ang[i] + 2 * np.pi - HUECO[i], 150 + 20 * i); R = RA[i]
            dg = np.zeros_like(g); e = tt - golpe
            if e < .35 and gk == i:                       # el anillo se abolla donde le pega
                dd = (g - ang_g + np.pi) % (2 * np.pi) - np.pi; dg = 26 * np.exp(-(dd / .22) ** 2) * np.exp(-e * 9) * np.cos(e * 38)
            act = i == k
            V.poli(np.c_[CX + (R + dg) * np.cos(g), CY + (R + dg) * np.sin(g)], 13 if act else 9, PAL[i] * (1 if act else .55), (.95 if act else .35), .55 if act else .15)
        est.append((CX + x, CY + y)); est = est[-26:]
        c = PAL[min(k, NA - 1)]
        for i in range(len(est) - 1):
            q = i / 26; V.lineas([*est[i], *est[i + 1]], RB * 1.7 * q + 1, c * (.55 * q ** 2), .25, 0)
        e = tt - golpe; ap = .22 * np.exp(-e * 14) if e < .4 else 0; m = np.hypot(vx, vy) + 1e-6
        V.esferas([CX + x], [CY + y], [RB], [np.ones(3) * .92], .45, [1 + ap], [1 - ap])
        V.ojos(CX + x, CY + y, RB, vx / m, vy / m, 0.1 if (f % 170) < 6 else 1., feliz)
        tz.paso(1 / FPS); tz.pinta(V)
        e = tt - ult_k; a = 12 * np.exp(-e * 9)
        if a > .4: tx, ty = rng.normal(0, a, 2)
        o = None
        if not fotos or any(abs(tt - q) < .5 / FPS for q in fotos): o = V.fin((tx, ty))
        else: V.n += 1
        V.flash *= .85
        if fotos and o is not None: res[round(tt, 1)] = o.copy()
    V.cierra(); print('fuga', round(dur, 2), 's semilla', sem, 'rebotes', sum(e[1] == 'bote' for e in E), 'roturas', [round(e[0], 1) for e in E if e[1] == 'rompe'])
    if fotos: return res
    M = S.Mezcla(dur); i = 0; dba = {72: (48, 60, 64, 67), 74: (43, 59, 62, 67), 76: (48, 60, 64, 67), 77: (41, 60, 65, 69), 79: (48, 60, 64, 67), 67: (43, 59, 62, 67)}
    for tt, q, kk, pp in E:
        n = MEL[i % len(MEL)]; i += 1; pan = float(np.cos(pp)) * .5
        M.pon(tt, S.marimba(n + 12, .8), .75, pan, .45); M.pon(tt, S.cuerda(n, 1.5), .42, pan, .45); M.pon(tt, S.bombo(.16, 70, .5), .28)
        if i % 4 == 1 or q == 'rompe': M.pon(tt, S.cuerda(dba[n][0], 2.2), .5); M.pon(tt, S.colchon(dba[n][1:], 2.0, .15), .38, 0, .5)
        if q == 'rompe': M.pon(tt, S.cristal(1.0, 30), .5, pan, .5); M.pon(tt, S.bombo(.5, 44), 1.0)
        if q == 'rompe' and kk == NA - 1:
            M.pon(tt, S.explosion(1.8), .7)
            for j, z in enumerate((72, 76, 79, 84, 88, 91, 96)): M.pon(tt + .06 * j, S.campana(z, 2), .4, (-.4, .4)[j % 2], .6)
            M.pon(tt, S.colchon((60, 64, 67, 72), 2.0, .02), .8, 0, .6)
    M.guarda(sal + '.wav'); S.junta(sal + '.mudo.mp4', sal + '.wav', sal + '.mp4')


if __name__ == '__main__': main(sys.argv[1])
