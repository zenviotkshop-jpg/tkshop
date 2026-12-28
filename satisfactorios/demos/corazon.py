"""Muestra 1 · EL CORAZÓN QUE LATE. Mismo principio que las referencias (multiplicar hasta reventar) con una máquina nueva:
cada latido encoge las paredes y la bola que tocan se parte en dos. El latido marca el ritmo de la música."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
import numpy as np, numba as nb, cv2
from motor import *
import sonido as S

CX, CY, ESC, RB, NMAX = 540., 930., 30.0, 15.5, 520
PAL = np.array([hexa(c) for c in ('#ff2d6f', '#ff5fa2', '#c026ff', '#ff8a3d', '#ffd1e3', '#7b3dff')])
NEON = hexa('#ff1f62')
G = 1200
t = np.linspace(0, 2 * np.pi, 361)[:-1]
CONT = np.c_[16 * np.sin(t) ** 3, -(13 * np.cos(t) - 5 * np.cos(2 * t) - 2 * np.cos(3 * t) - np.cos(4 * t)) - 2.2] * ESC
m = np.zeros((G, G), np.uint8); cv2.fillPoly(m, [np.round((CONT + G / 2) * 16).astype(np.int32)], 255, shift=4)
SD = cv2.distanceTransform(255 - m, cv2.DIST_L2, 5) - cv2.distanceTransform(m, cv2.DIST_L2, 5)
SD = cv2.GaussianBlur(SD.astype(np.float32), (0, 0), 3)
GX, GY = cv2.Sobel(SD, cv2.CV_32F, 1, 0, scale=1 / 8), cv2.Sobel(SD, cv2.CV_32F, 0, 1, scale=1 / 8)


@nb.njit(cache=True, fastmath=True)
def pared(x, y, vx, vy, r, enf, n, k, vk, parte, toca, reb, SD, GX, GY):
    """Pared del corazón: rebote. Si el corazón se está encogiendo (vk<0) marca la bola para partirse."""
    G = SD.shape[0]
    for i in range(n):
        u, v = x[i] / k + G / 2, y[i] / k + G / 2
        a, b = min(G - 1, max(0, int(u))), min(G - 1, max(0, int(v)))
        s = SD[b, a] * k + r[i]
        if s > 0:
            nx, ny = GX[b, a], GY[b, a]; l = np.sqrt(nx * nx + ny * ny) + 1e-6; nx /= l; ny /= l
            x[i] -= nx * s; y[i] -= ny * s
            q = (vx[i] - x[i] / k * vk) * nx + (vy[i] - y[i] / k * vk) * ny
            if q > 0:
                vx[i] -= (1 + reb) * q * nx; vy[i] -= (1 + reb) * q * ny
                toca[i] = max(toca[i], q)
            if vk < -.25 and enf[i] <= 0: parte[i] = 1


class Sim:
    def __init__(s, sem):
        s.r = np.random.default_rng(sem); M = 1200
        for a in ('x', 'y', 'vx', 'vy', 'rad', 'enf', 'edad'): setattr(s, a, np.zeros(M))
        s.col = np.zeros((M, 3), np.float32); s.n = 1
        a = s.r.uniform(0, 6.28); s.vx[0], s.vy[0] = 620 * np.cos(a), 620 * np.sin(a); s.y[0] = -40
        s.rad[0] = RB; s.edad[0] = 9; s.col[0] = 1.
        s.t = 0.; s.lat = [.55]; s.sig = .55; s.dt_l = 1.15; s.k = 1.; s.ev = []; s.boom = None; s.tens = None; s.ondas = []
        s.TR = []

    def pulso(s):
        """Escala del corazón en cada momento: golpe rápido y vuelta suave."""
        amp = .15 * (1 - .72 * min(1, s.n / NMAX)); k = 1 + .05 * min(1, s.n / NMAX) ** 3
        q = s.t - s.lat[-1] if s.t >= s.lat[-1] else 9
        f = np.sin(np.pi / 2 * q / .11) if q < .11 else np.exp(-(q - .11) * 11) * (1 + 11 * (q - .11))
        return k * (1 - amp * f)

    def paso(s):
        dt, sub = 1 / FPS, 6
        parte = np.zeros(1200, np.int8); toca = np.zeros(1200); n = s.n
        if s.boom is None:
            if s.t + dt >= s.sig:
                s.lat.append(s.sig); s.ev.append((s.sig, 'latido', n / NMAX, 0))
                s.dt_l = max(.40, s.dt_l * .925) if s.tens is None else max(.13, s.dt_l * .80); s.sig += s.dt_l
        for _ in range(sub):
            h = dt / sub; k0 = s.k; s.t += h
            if s.boom is None:
                s.k = s.pulso(); vk = (s.k - k0) / h
                s.x[:n] += s.vx[:n] * h; s.y[:n] += s.vy[:n] * h
                choques(*s._t(), n, .96, 34., 1080., 1200., 2 if n > 150 else 1)
                pared(s.x, s.y, s.vx, s.vy, s.rad, s.enf, n, s.k, vk, parte, toca, .98, SD, GX, GY)
            else:
                s.vy[:n] += 2600 * h; s.x[:n] += s.vx[:n] * h; s.y[:n] += s.vy[:n] * h
                choques(*s._t(), n, .25, 34., 1080., 2600., 3)
                for p, v, lo, hi in ((s.x, s.vx, -CX, W - CX), (s.y, s.vy, -9e9, H - CY)):
                    a = p[:n] < lo + s.rad[:n]; p[:n][a] = lo + s.rad[:n][a]; v[:n][a] *= -.4
                    a = p[:n] > hi - s.rad[:n]; p[:n][a] = hi - s.rad[:n][a]; v[:n][a] *= -.3
                s.vx[:n] *= 1 - .9 * h
        s.enf[:n] -= dt; s.edad[:n] += dt
        s.rad[:n] = RB * np.clip(.35 + s.edad[:n] / .35, 0, 1)
        if s.boom is None:
            v = np.hypot(s.vx[:n], s.vy[:n]) + 1e-6; ob = 640 * (1 - .55 * min(1, n / NMAX))
            g = 1 + .10 * (ob / v - 1); s.vx[:n] *= g; s.vy[:n] *= g
            for i in np.flatnonzero(toca[:n] > 80)[:4]: s.ev.append((s.t, 'toque', s.x[i] / 480, i))
            idx = np.flatnonzero(parte[:n])
            if s.tens is None:
                for i in idx:
                    if s.n >= NMAX: break
                    j = s.n; s.n += 1; a = np.arctan2(s.vy[i], s.vx[i]); v = 760
                    for q, d in ((i, .5), (j, -.5)):
                        s.x[q], s.y[q] = s.x[i], s.y[i]
                        s.vx[q], s.vy[q] = v * np.cos(a + d), v * np.sin(a + d)
                        s.enf[q] = .30; s.edad[q] = 0
                    s.x[j] += 3 * np.cos(a + 1.57); s.y[j] += 3 * np.sin(a + 1.57); s.x[i] -= 3 * np.cos(a + 1.57); s.y[i] -= 3 * np.sin(a + 1.57)
                    s.col[j] = PAL[s.r.integers(len(PAL))]
                    if n == 1: s.col[i] = PAL[0]
                    if len(s.ondas) < 40: s.ondas.append([s.x[i], s.y[i], 0.])
                if len(idx): s.ev.append((s.t, 'parte', len(idx), s.n))
                if s.n >= NMAX: s.tens = s.t; s.ev.append((s.t, 'tension', 2.5, 0))
            elif s.t - s.tens > 2.5: s.revienta()
        s.ondas = [[a, b, c + dt] for a, b, c in s.ondas if c < .35]

    def _t(s): return s.x, s.y, s.vx, s.vy, s.rad

    def revienta(s):
        n = s.n; s.boom = s.t; s.ev.append((s.t, 'boom', 0, 0))
        d = np.hypot(s.x[:n], s.y[:n]) + 20; f = 2300 * s.r.uniform(.5, 1.25, n)
        s.vx[:n] = s.x[:n] / d * f; s.vy[:n] = s.y[:n] / d * f - 750
        s.trozos = True


def main(sal, fotos=None, sem=None):
    if sem is None:                                   # la primera división llega al 3.er latido: antes, dos sustos
        for sem in range(400):
            q = Sim(sem)
            while q.n == 1 and q.t < 4: q.paso()
            if len(q.lat) - 1 == 3: break
    s = Sim(sem); V = Video(None if fotos else sal + '.mudo.mp4', '#070309', '#3a0720'); tz = Trozos(); est = []; res = {}
    while True:
        s.paso()
        if s.boom and s.t - s.boom > 3.6: break
        n = s.n; V.nuevo(); dt = 1 / FPS
        u = 0 if s.tens is None else min(1, (s.t - s.tens) / 2.5)
        tx = ty = 0.
        if s.boom is None:
            q = max(0, 1 - (s.t - s.lat[-1]) / .28) if s.t >= s.lat[-1] else 0
            P = CONT * s.k + (CX, CY)
            for g, al in ((1.035, .16), (1.075, .07)): V.poli(CONT * s.k * (g + .05 * q) + (CX, CY), 3, NEON * al * (1 + 2 * q), .6, 0, True)
            V.poli(P, 13 + 6 * q, NEON * (1 - .0 * u) + (1 - NEON) * .55 * u, .9 + 1.3 * q + u, .6 + .2 * q, True)
            V.halo = 1 + .5 * q + .5 * u
            if u: tx, ty = np.random.default_rng(V.n).normal(0, 7 * u ** 2, 2)
        X, Y = s.x[:n] + CX, s.y[:n] + CY
        if n < 40 and s.boom is None:                    # estela
            est.append((X.copy(), Y.copy())); est = est[-14:]
            for i, (a, b) in enumerate(est[:-1]):
                k = min(len(a), len(est[i + 1][0]))
                p, z = np.c_[a[:k], b[:k]], np.c_[est[i + 1][0][:k], est[i + 1][1][:k]]
                ok = np.hypot(*(p - z).T) < 60
                V.lineas(np.hstack([p, z])[ok], RB * 1.3 * i / 14 + 1, s.col[:k][ok] * (.35 * (i / 14) ** 2), .15, 0)
        w = np.clip(1 - s.edad[:n] / .35, 0, 1)[:, None]
        V.esferas(X, Y, s.rad[:n], s.col[:n] + (1 - s.col[:n]) * w, .30)
        for a, b, c in s.ondas:
            g = np.linspace(0, 2 * np.pi, 25); V.poli(np.c_[a + CX + np.cos(g) * 150 * c ** .6, b + CY + np.sin(g) * 150 * c ** .6], 2.5, np.ones(3) * (1 - c / .35) * .8, .5, 0)
        if s.boom and getattr(s, 'trozos', 0):
            s.trozos = 0; P = CONT * s.k; i = np.arange(0, 360, 2); r = s.r
            f = r.uniform(500, 2100, len(i)); d = np.hypot(*P[i].T) + 1
            V.tinte = np.array([1., .32, .45]); tz.suelta(P[i, 0] + CX, P[i, 1] + CY, P[i, 0] / d * f, P[i, 1] / d * f - 500, 24, 2.4, NEON * .6 + .4, r); V.flash = .9
        tz.paso(dt); tz.pinta(V)
        if s.boom:
            V.flash *= .78; e = s.t - s.boom; a = 26 * np.exp(-e * 5); tx, ty = np.random.default_rng(V.n).normal(0, a + 1e-9, 2) if a > .4 else (0, 0); V.halo = 1
        if fotos and not any(abs(s.t - f) < .5 / FPS for f in fotos): V.n += 1; continue
        o = V.fin((tx, ty))
        if fotos: res[round(s.t, 1)] = o.copy()
    V.cierra(); print('corazón', round(s.t, 2), 's  semilla', sem, 'tensión', s.tens, 'boom', s.boom)
    if fotos: return res
    M = S.Mezcla(s.t); ac = [(45, (57, 60, 64)), (41, (57, 60, 65)), (48, (55, 60, 64)), (43, (55, 59, 62))]
    esc = [69, 72, 74, 76, 79, 81, 84, 86, 88, 91, 93, 96]; il = ip = 0; ult = -1; lat = [e for e in s.ev if e[1] == 'latido']
    fin = s.tens
    for tt, q, a, b in s.ev:
        if q == 'latido':
            bajo, ch = ac[(il // 2) % 4]; sig = lat[il + 1][0] - tt if il + 1 < len(lat) else .5
            M.pon(tt, S.bombo(), .95); M.pon(tt + min(.17, sig * .4), S.bombo(.25, 46, .4), .45)
            if tt < fin:
                M.pon(tt, S.cuerda(bajo - 12 + 12 * (il % 2), 1.4), .42)
                if il % 2 == 0: M.pon(tt, S.colchon(ch, sig + (lat[il + 2][0] - lat[il + 1][0] if il + 2 < len(lat) else 1) + .35), .55, 0, .5)
                for j, o in enumerate((0, 1, 2, 1)):          # arpegio que va al paso del corazón
                    M.pon(tt + sig * j / 4, S.cuerda(ch[o] + 12, .8), .15, (-.4, .4)[j % 2], .5)
                if a > .02: M.pon(tt + sig / 2, S.charles(), .18, .2)
                if a > .15: M.pon(tt + sig / 2, S.palma(), .22)
            il += 1
        elif q == 'parte':
            M.pon(tt, S.campana(ac[((il - 1) // 2) % 4][1][ip % 3] + 24 + 12 * (b > 150), 1.2), .30, .3 * (-1) ** ip, .5); ip += 1
        elif q == 'toque' and tt < fin and tt - ult > .055:
            ult = tt; M.pon(tt, S.marimba(ac[((il - 1) // 2) % 4][1][int(b) % 3] + 24, .5), .13 if b > 3 else .26, float(np.clip(a, -.8, .8)), .4)
        elif q == 'tension': M.pon(tt, S.subida(a), .60)
        elif q == 'boom':
            M.pon(tt, S.explosion(), 1.15, 0, .5); M.pon(tt, S.cristal(1.4, 50), .55, 0, .5); M.pon(tt, S.campana(81, 3), .35, 0, .7)
            r = np.random.default_rng(5)
            for z in np.sort(r.gamma(3, .32, 90)): M.pon(tt + .25 + z, S.marimba(r.integers(84, 100), .12), .05, r.uniform(-.8, .8))
    M.guarda(sal + '.wav'); S.junta(sal + '.mudo.mp4', sal + '.wav', sal + '.mp4')


if __name__ == '__main__': main(sys.argv[1])
