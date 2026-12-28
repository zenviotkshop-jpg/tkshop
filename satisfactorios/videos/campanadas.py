"""LAS DOCE CAMPANADAS. Dos agujas de latón se cierran una contra otra; en cada campanada toda la luz atrapada se multiplica
(1, 4, 16, 32... 16384). Cada golpe cae en una hora distinta y a la duodécima la membrana revienta. Acaba como empieza."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
import numpy as np, numba as nb, cv2
from motor import W, H, FPS, _lineas
import motor, subprocess

CX, CY, R0, LH, M, RP = 540., 960., 430., 416., 360, 4.3
HORAS = [(12 + 7 * (k - 12)) % 12 for k in range(13)]          # 0(12h), 7, 2, 9, 4, 11, 6, 1, 8, 3, 10, 5, 12h
INT = np.array([1.35, 1.95, 1.9, 1.85, 1.8, 1.75, 1.7, 1.7, 1.7, 1.75, 1.85, 2.0])
TC = np.cumsum(INT); BOOM = TC[-1] + .55; DUR = round(BOOM + 6.4, 2)
ang = lambda h: h * np.pi / 6 - np.pi / 2


@nb.njit(cache=True, fastmath=True)
def fisica(x, y, vx, vy, d, n, mr, mv, a1, w1, a2, w2, rota, h, sub, LH, K, HD, R0, rp, toca):
    """Partículas blandas que se empujan, agujas que barren y membrana elástica (radio por ángulo)."""
    M = len(mr); dm = 2 * np.pi / M; toques = 0; S = 700.; g = int(2 * S / HD) + 2
    sig = np.empty(n, np.int32); ax = np.empty(n); ay = np.empty(n); fm = np.empty(M)
    for q in range(sub):
        cab = np.full(g * g, -1, np.int32)
        for i in range(n):
            c = min(g - 1, max(0, int((x[i] + S) / HD))) * g + min(g - 1, max(0, int((y[i] + S) / HD))); sig[i] = cab[c]; cab[c] = i
        ax[:] = 0; ay[:] = 0; d[:n] = 0; fm[:] = 0
        for i in range(n):
            cx, cy = int((x[i] + S) / HD), int((y[i] + S) / HD)
            if cx < 1 or cy < 1 or cx > g - 2 or cy > g - 2: continue
            for u in range(cx - 1, cx + 2):
                for v in range(cy - 1, cy + 2):
                    j = cab[u * g + v]
                    while j >= 0:
                        if j > i:
                            dx, dy = x[j] - x[i], y[j] - y[i]; r2 = dx * dx + dy * dy
                            if r2 < HD * HD:
                                r = np.sqrt(r2) + 1e-4; s = 1 - r / HD; f = K * s / r; vis = 9. * s
                                gx, gy = f * dx - vis * (vx[j] - vx[i]), f * dy - vis * (vy[j] - vy[i])
                                ax[i] -= gx; ay[i] -= gy; ax[j] += gx; ay[j] += gy; d[i] += s; d[j] += s
                        j = sig[j]
        fr = np.exp(-(.55 if not rota else .75) * h)
        a1 += w1 * h; a2 += w2 * h
        for i in range(n):
            vx[i] = (vx[i] + ax[i] * h) * fr; vy[i] = (vy[i] + ay[i] * h) * fr
            if rota: vy[i] += 150 * h
            q2 = np.sqrt(vx[i] ** 2 + vy[i] ** 2)
            if q2 > 1300 and not rota: vx[i] *= 1300 / q2; vy[i] *= 1300 / q2
            x[i] += vx[i] * h; y[i] += vy[i] * h
            for (a, w) in ((a1, w1), (a2, w2)):
                c, s = np.cos(a), np.sin(a); l = x[i] * c + y[i] * s; t = -x[i] * s + y[i] * c
                if 10 < l < LH:
                    z = max(0., l) / LH; an = (17. * z / .32 if z < .32 else 17. * (1 - z) / .68) + 2.5 + rp
                    if abs(t) < an and not rota:
                        if abs(w) > .35: toca[i] = 1
                        sg = 1. if t > 0 else -1.; p = sg * an - t; x[i] -= s * p; y[i] += c * p
                        vn = -vx[i] * s + vy[i] * c; vo = w * l
                        if (vn - vo) * sg < 0: dv = (vo - vn) * 1.0 + sg * 12; vx[i] -= s * dv; vy[i] += c * dv
            if not rota:
                r = np.sqrt(x[i] * x[i] + y[i] * y[i]) + 1e-6; th = (np.arctan2(y[i], x[i]) / dm) % M; k = int(th) % M; e = th - int(th); R = mr[k] * (1 - e) + mr[(k + 1) % M] * e - rp - 2
                if r > R:
                    p = r - R; ux, uy = x[i] / r, y[i] / r; x[i] -= ux * p * .85; y[i] -= uy * p * .85; vr = vx[i] * ux + vy[i] * uy
                    if vr > 0:
                        vx[i] -= 1.55 * vr * ux; vy[i] -= 1.55 * vr * uy
                        if vr > 60: toques += 1
                    for o in range(-8, 9): fm[(k + o) % M] += (p * 7600. + max(0., vr) * 36.) * (1 - abs(o) / 9.) * .111
        if not rota:
            for k in range(M):
                l = mr[k - 1] + mr[(k + 1) % M] - 2 * mr[k]; th = k * dm; lim = 520. / max(.05, abs(np.cos(th)))
                f = 21000. * l - 42. * (mr[k] - R0) + fm[k] - 4.2 * mv[k]
                if mr[k] > lim: f -= 5200. * (mr[k] - lim) + 30 * mv[k]
                mv[k] += f * h
            for k in range(M): mr[k] += mv[k] * h
    return toques


def coreografia(t):
    """Ángulo de cada aguja: salen juntas de una hora y se vuelven a juntar siete horas más allá."""
    k = int(np.searchsorted(TC, t, 'right'))
    if k >= 12: return None
    t0 = TC[k - 1] if k else 0.; u = (t - t0) / (TC[k] - t0); A = ang(HORAS[k])
    pausa = .10 if k else .16
    v = np.clip((u - pausa) / (1 - pausa), 0, 1); s = .30 * v + .70 * v * v * (3 - 2 * v); s = s * (1 - .10) + .10 * v ** 5
    return k, u, A, s


def radio(n):
    """Pocas = perlas grandes; miles = polvo de luz."""
    return float(np.interp(np.log2(n), [0, 2, 4, 6, 8, 10, 12, 14], [17, 15, 12.5, 10, 7.2, 5.2, 4.2, 3.5]))


def hueco(n): return .012 + min(1.25, 2 * n * 1.25 * radio(n) ** 2 / LH ** 2) / 2   # medio ángulo que ocupa la luz aplastada


@nb.njit(cache=True, fastmath=True)
def luces(img, em, x, y, vx, vy, C, r, n, Q, CX, CY, dt):
    """Cada partícula: núcleo pequeño con brillo, estirado por su movimiento (como en una cámara de verdad). Se suman."""
    for esc in range(2):
        I = img if esc == 0 else em; q = 1. if esc == 0 else 1. / Q; h, w, _ = I.shape
        for i in range(n):
            mx, my = vx[i] * dt * q * .5, vy[i] * dt * q * .5; X, Y = (x[i] + CX) * q, (y[i] + CY) * q; ra = max(r[i] * q, .9 if esc else .6); L2 = mx * mx + my * my
            f = (1. if esc == 0 else .55) * ra / (ra + np.sqrt(L2)) * (r[i] * q / ra) ** 2; e = ra + 1
            for py in range(max(0, int(Y - abs(my) - e)), min(h, int(Y + abs(my) + e + 1))):
                for px in range(max(0, int(X - abs(mx) - e)), min(w, int(X + abs(mx) + e + 1))):
                    dx, dy = px + .5 - X, py + .5 - Y
                    if L2 > .01: t = min(1., max(-1., (dx * mx + dy * my) / L2)); dx -= t * mx; dy -= t * my
                    d = np.sqrt(dx * dx + dy * dy); a = min(1., max(0., ra - d + .5))
                    if a <= 0: continue
                    if esc == 0:
                        u = d / ra; b = (.42 + .58 * u * u) ; s = max(0., 1 - ((dx + .34 * ra) ** 2 + (dy + .38 * ra) ** 2) / (ra * .42) ** 2)
                        for c in range(3): I[py, px, c] += a * f * (C[i, c] * b + s * .75 * (.35 + .65 * min(1., C[i, c])))
                    else:
                        for c in range(3): I[py, px, c] += a * f * C[i, c]


@nb.njit(cache=True, fastmath=True)
def aguja(img, luz, a, LH, CX, CY, vis, Q, ruido):
    """Aguja «dauphine» de latón: dos caras pulidas que reflejan un estudio y la luz de las partículas de alrededor."""
    h, w, _ = img.shape; c, s = np.cos(a), np.sin(a); Lq, hq = luz.shape[1] - 1, luz.shape[0] - 1
    x0, x1 = CX - 60, CX + 60; ex, ey = CX + c * LH, CY + s * LH
    for py in range(int(max(0, min(CY - 60, ey - 4))), int(min(h, max(CY + 60, ey + 4)))):
        for px in range(int(max(0, min(x0, ex - 4))), int(min(w, max(x1, ex + 4)))):
            dx, dy = px + .5 - CX, py + .5 - CY; l = dx * c + dy * s; t = -dx * s + dy * c
            if l < -46 or l > LH + 1: continue
            if l >= 0: z = l / LH; an = (17. * z / .32 if z < .32 else 17. * (1 - z) / .68) + 2.2 * (1 - z)
            else: an = 3.5 + 4.5 * min(1., -l / 30.) if l > -38 else np.sqrt(max(0., 1 - ((l + 38) / 8.) ** 2)) * 8
            al = min(1., max(0., an - abs(t) + .5)) * vis
            if al <= 0: continue
            sg = 1. if t > 0 else -1.; na = a + sg * np.pi / 2                         # hacia dónde mira esta cara
            e1 = np.cos(na + 2.25); e2 = np.cos(na - .55)                                # luces del estudio: principal y contra
            env = .10 + 1.0 * max(0., e1) ** 5 + .22 * max(0., e2) ** 14
            env *= .94 + .10 * ruido[int(l * .55) & 255, 7] + .16 * (ruido[int(abs(t) * 9) & 255, int(l) >> 5 & 255] - .5)
            fil = max(0., 1 - abs(t) / 1.1) * .35 + max(0., 1 - abs(an - abs(t)) / 1.3) * .22   # arista central y canto
            qx, qy = (px - s * sg * 16) / Q, (py + c * sg * 16) / Q; ix, iy = min(Lq, max(0, int(qx))), min(hq, max(0, int(qy)))
            for k in range(3):
                alb = (1.0, .60, .22)[k]; v = alb * (env + fil * (.35 + env)) + alb * luz[iy, ix, k] * .85
                img[py, px, k] += al * (v * 1.15 - img[py, px, k])


def tapa(img, luz, vis):
    """Eje central: tornillo de latón torneado."""
    y, x = np.mgrid[-19:20, -19:20].astype(np.float32); r = np.hypot(x, y); a = np.arctan2(y, x)
    k = .10 + .55 * np.clip(np.cos(2 * (a + 2.2)), 0, 1) ** 3 * (r < 12) + .75 * np.clip(np.cos(a + 2.2), 0, 1) ** 2 * (r >= 12); k = np.where((np.abs(x * .8 - y * .6) < 1.3) & (r < 9), .015, k)
    m = np.clip(17 - r + .5, 0, 1)[..., None] * vis; col = np.array([1., .68, .33]) * k[..., None] + luz[int(CY) // 4, int(CX) // 4] * .8
    y0, x0 = int(CY) - 19, int(CX) - 19; s = np.s_[y0:y0 + 39, x0:x0 + 39]; img[s] += m * (col - img[s])


def cuerpo_negro(c):
    """Color de algo incandescente: brasa, ámbar, oro, blanco cálido."""
    return np.stack([np.interp(c, [0, .25, .6, 1, 1.6], v) for v in ([.62, 1.0, 1.0, 1.05, 1.5], [.10, .27, .52, .80, 1.35], [.012, .035, .12, .42, 1.1])], -1).astype(np.float32)


@nb.njit(cache=True, fastmath=True)
def revela(img, hal, ruido, vin, out, oy, ox, fl):
    """Paso final con curva de película: los blancos se queman suave y hay grano fino."""
    h, w, _ = img.shape
    for y in range(h):
        for x in range(w):
            g = ruido[(y + oy) & 255, (x + ox) & 255] - .5; v = vin[y, x]
            for c in range(3):
                q = max(0., (img[y, x, c] + hal[y, x, c]) * v + fl[c]); q = q * .92; q = q * (2.51 * q + .03) / (q * (2.43 * q + .59) + .14)
                e = np.sqrt(min(1., q)); q = motor.TABLA[int(e * 8191)]; out[y, x, c] = int(min(255., max(0., (q + g * (.010 + .030 * q * (1 - q))) * 255 + .5)))


class Sim:
    sola = False
    def dibuja(s, img, em, Q): pass          # ganchos para otros vídeos con la misma máquina
    def camara(s): return None
    def fondo(s): return None

    def __init__(s, sem=3):
        s.r = np.random.default_rng(sem); N = 16400
        s.x, s.y, s.vx, s.vy, s.d, s.cal = (np.zeros(N) for _ in range(6)); s.n = 1; s.x[0], s.y[0] = 150., 190.; s.vx[0], s.vy[0] = -34, 21
        s.mr = np.full(M, R0); s.mv = np.zeros(M); s.t = 0.; s.k = 0; s.toca = np.zeros(N, np.uint8); s.a = [ang(0) - .012, ang(0) + .012]; s.roto = False; s.rp = radio(1); s.kk = 0; s.g0 = .012; s.nac = np.full(N, -9.); s.tk = np.full(13, -9.)

    def paso(s):
        dt = 1 / FPS; s.t += dt; C = coreografia(s.t); a0 = list(s.a); toq = 0
        if not s.roto:
            if C:
                k, u, A, p = C; s.g0 = hueco(s.n) if k != s.kk else s.g0; g0, g1 = s.g0, hueco(s.n)
                s.a = [A - g0 - (np.pi * 5 / 6 - g0 - g1) * p, A + g0 + (np.pi * 7 / 6 - g0 - g1) * p]
                if k != s.kk: a0 = a0[::-1]; s.kk = k          # tras el golpe, cada aguja sigue por su lado
                if s.sola: s.a = s.mueve(s.t)
                # a: 150° por un lado; b: 210° por el otro; se juntan en la hora siguiente
            if s.k < len(TC) and s.t >= TC[s.k]:
                s.k += 1; s.tk[HORAS[s.k]] = s.t
                s.golpea()
            if s.t >= BOOM: s.revienta()
        w = [((s.a[i] - a0[i] + np.pi) % (2 * np.pi) - np.pi) / dt for i in (0, 1)]
        if abs(w[0]) > 40 or abs(w[1]) > 40: w = [0, 0]; a0 = list(s.a)
        n = s.n; s.rp += (radio(n) - s.rp) * .13; hd = s.rp * 2.65; toq = fisica(s.x, s.y, s.vx, s.vy, s.d, n, s.mr, s.mv, a0[0], w[0], a0[1], w[1], s.roto, dt / 8, 8, LH, 5.6e4 * min(1, (11 / hd) ** 1.5), hd, R0 + 10 * (n / 16384), s.rp, s.toca)
        ob = np.clip(s.d[:n] * .10 + np.hypot(s.vx[:n], s.vy[:n]) / 1500 + .7 * np.exp(-(s.t - s.nac[:n]) * 3.6), 0, 1.6); s.cal[:n] += (ob - s.cal[:n]) * .22
        s.v = float(np.hypot(s.vx[:n], s.vy[:n]).mean()); s.ap = float(s.d[:n].mean())
        if s.sola: s.mueve(s.t)
        return toq

    def golpea(s):
        for _ in range(2 if s.k < 3 else 1): s.parte()

    def parte(s):
        n = s.n; s.n = 2 * n; an = s.r.uniform(0, 6.28, n); e = 1.6; s.nac[:2 * n] = s.t
        for q, w, o in ((s.x, s.vx, np.cos(an)), (s.y, s.vy, np.sin(an))): q[n:2 * n] = q[:n] - o * e; q[:n] += o * e; w[:n] *= .3; w[n:2 * n] = w[:n] - o * 95; w[:n] += o * 95

    def revienta(s):
        s.roto = True; n = s.n; r = np.hypot(s.x[:n], s.y[:n]) + 40; f = s.r.gamma(5, 1 / 5, n) * 620 * (.35 + r / 430)
        s.vx[:n] += s.x[:n] / r * f; s.vy[:n] += s.y[:n] / r * f - 60
        th = np.arange(M) * 2 * np.pi / M; s.mx, s.my = s.mr * np.cos(th), s.mr * np.sin(th); e = np.abs((th - ang(0) + np.pi) % (2 * np.pi) - np.pi)
        s.mvx = np.cos(th) * 700 * s.r.uniform(.8, 1.2, M); s.mvy = np.sin(th) * 700 * s.r.uniform(.8, 1.2, M); s.vida = s.r.uniform(.35, 1.5, n) * 3.4; s.sobre = int(np.argmin(np.hypot(s.x[:n] - 150, s.y[:n] - 150)))


def perla_inicio(img, em, k, Q):
    luces(img, em, np.array([150.]), np.array([190.]), np.array([-34.]), np.array([21.]), cuerpo_negro(np.array([.02])) * 1.5 * k, np.array([radio(1)]), 1, Q, CX, CY, 1 / FPS)


def main(sal, fotos=None, ini=0, fin=None):
    s = Sim(); r = np.random.default_rng(1); ruido = cv2.GaussianBlur(r.normal(0, 1, (256, 256)).astype(np.float32), (0, 0), .7); ruido = (ruido / ruido.std() * .22 + .5).astype(np.float32)
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); vin = np.clip(1.04 - (np.hypot(xx - CX, yy - CY) / 1500) ** 2, .4, 1).astype(np.float32); Q = 4
    img = np.empty((H, W, 3), np.float32); em = np.empty((H // Q, W // Q, 3), np.float32); out = np.empty((H, W, 3), np.uint8); luz = np.zeros_like(em); res = {}; P = None; D = dict(v=[], ap=[], toq=[], n=[], w=[])
    NF = int(round(DUR * FPS)); fin = fin or NF; th = np.arange(M) * 2 * np.pi / M; ORO = np.array([1., .74, .42], np.float32)
    if sal and not fotos: P = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', '60', '-i', '-', '-c:v', 'libx264', '-crf', '15', '-preset', 'veryfast', '-threads', '1', '-pix_fmt', 'yuv420p', sal], stdin=subprocess.PIPE)
    for f in range(fin):
        toq = s.paso(); n = s.n; D['v'].append(s.v); D['ap'].append(s.ap); D['toq'].append(toq); D['n'].append(n); D['w'].append(list(s.a))
        if f < ini or (not P and not fotos) or (fotos and f not in fotos): continue
        bg = s.fondo()
        if bg is None: img[:] = 0
        else: img[:] = bg
        em[:] = 0; e = s.t - BOOM; vis = 1. if not s.roto else float(np.clip(1 - e / .5, 0, 1)); cal = s.cal[:n].copy(); rad = np.full(n, s.rp); bri = np.ones(n)
        vuelve = float(np.clip((s.t - DUR + 1.1) / 1.0, 0, 1)); vuelve = vuelve * vuelve * (3 - 2 * vuelve)
        if s.roto: q = np.clip(1 - e / s.vida, 0, 1); cal = cal * .35 * np.exp(-e * 5) + .62 * q;  bri = q ** .7 * (1.9 + 1.1 * np.sin(e * 21 + np.arange(n) * 2.4) * min(1, e)); rad = 4.3 * (.34 + .30 * q)
        C = cuerpo_negro(cal) * bri[:, None].astype(np.float32) * (1.6 if s.roto else 1.5 if n < 40 else 1.15 if n < 600 else 1.)
        ok = np.flatnonzero(bri > .02)
        if not s.roto: orden = ok
        if not s.sola: luces(img, em, s.x[ok], s.y[ok], s.vx[ok], s.vy[ok], C[ok], rad[ok], len(ok), Q, CX, CY, dt=1 / FPS * (.55 if not s.roto else 1.0 + 1.3 * min(1, e / .25)))
        if vuelve: perla_inicio(img, em, vuelve, Q)
        def aro(mx, my, k, ten):
            p = np.c_[mx + CX, my + CY].astype(np.float32); q = np.roll(p, -1, 0); g = np.hstack([p, q]); c = (ORO * (1 - ten) + np.array([1.5, .55, .2]) * ten) * (.62 + .9 * ten) * k; c = np.broadcast_to(c, (M, 3)).astype(np.float32).copy()
            _lineas(img, g, np.full(M, 3.6, np.float32), c, M); _lineas(em, g / Q, np.full(M, 1.2, np.float32), c * (.10 + .5 * ten), M)
            for hh in range(12):
                i = int(round((ang(hh) % (2 * np.pi)) / (2 * np.pi) * M)) % M; e_ = np.exp(-(s.t - s.tk[hh]) * 1.6) if s.tk[hh] > 0 and k == 1 else 0; on = (s.tk[hh] > 0 and vuelve == 0); u = np.array([np.cos(th[i]), np.sin(th[i])]); L = 17 if hh % 3 == 0 else 11
                a, b = p[i] + u * 12, p[i] + u * (12 + L); cc = (np.array([1., .70, .34]) * (.95 + 2.2 * e_) if on else np.array([.20, .19, .18])) * min(1, k); cc = cc.astype(np.float32)[None]
                _lineas(img, np.array([[*a, *b]], np.float32), np.array([4.2], np.float32), cc, 1)
                if on: _lineas(em, np.array([[*a, *b]], np.float32) / Q, np.array([1.6], np.float32), cc * (.4 + 1.2 * float(e_)), 1)
        if not s.roto: est = float(np.clip((s.t - TC[10]) / (BOOM - TC[10]), 0, 1)) ** 2; aro(s.mr * np.cos(th), s.mr * np.sin(th), 1., est)
        elif e < .9:
            for q, v in ((s.mx, s.mvx), (s.my, s.mvy)): q += v / FPS
            p = np.c_[s.mx + CX, s.my + CY]; k = np.arange(0, M, 2); tg = np.roll(p, -1, 0) - p; tg /= np.hypot(*tg.T)[:, None] + 1e-6; L = 9 * np.exp(-e * 2); g = np.hstack([p - tg * L, p + tg * L])[k].astype(np.float32); c = (np.array([1.4, .6, .22]) * (1 - e / .9) ** 2)[None].repeat(len(k), 0).astype(np.float32); _lineas(img, g, np.full(len(k), 3., np.float32), c, len(k)); _lineas(em, g / Q, np.full(len(k), 1.2, np.float32), c, len(k))
        if vuelve: aro(R0 * np.cos(th), R0 * np.sin(th), vuelve, 0.)
        s.dibuja(img, em, Q)
        hal = sum(cv2.GaussianBlur(em, (0, 0), g) * k for g, k in ((1.3, .55), (4, .34), (13, .26), (42, .22))); luz = cv2.GaussianBlur(em, (0, 0), 7) * 1.0 + cv2.GaussianBlur(em, (0, 0), 30) * .8
        va = max(vis, vuelve); A = s.a if not vuelve else [ang(0) - .012, ang(0) + .012]
        if va > 0:
            for a in A: aguja(img, luz, a, LH, CX, CY, va, Q, ruido)
            tapa(img, luz, va)
        hal = cv2.resize(hal, (W, H), interpolation=cv2.INTER_CUBIC); fl = np.array([.9, .42, .14]) * (.22 * np.exp(-e * 22) if s.roto else 0)
        rr = np.random.default_rng(f); revela(img, hal, ruido, vin, out, int(rr.integers(256)), int(rr.integers(256)), fl); o = out
        if s.roto and e < .6: j = rr.normal(0, 13 * np.exp(-e * 8), 2); o = cv2.warpAffine(out, np.float32([[1, 0, j[0]], [0, 1, j[1]]]), (W, H), borderMode=cv2.BORDER_REPLICATE)
        elif s.t > TC[10] and not s.roto: k = (s.t - TC[10]) / (BOOM - TC[10]); j = rr.normal(0, 1.6 * k ** 2, 2); o = cv2.warpAffine(out, np.float32([[1, 0, j[0]], [0, 1, j[1]]]), (W, H), borderMode=cv2.BORDER_REPLICATE)
        cam = s.camara()
        if cam: z, px, py, jx, jy = cam; o = cv2.warpAffine(out, np.float32([[z, 0, px * (1 - z) + jx], [0, z, py * (1 - z) + jy]]), (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
        if P: P.stdin.write(o.tobytes())
        else: res[f] = o.copy()
    if P: P.stdin.close(); P.wait()
    return res if fotos else D


if __name__ == '__main__':
    if sys.argv[1] == 'fotos':
        F = [int(float(v) * 60) for v in sys.argv[2].split(',')]; r = main(None, F, fin=max(F) + 1); cv2.imwrite(sys.argv[3], cv2.cvtColor(np.hstack([cv2.resize(v, (540, 960), interpolation=cv2.INTER_AREA) for v in r.values()]), cv2.COLOR_RGB2BGR))
    else: main(sys.argv[1], ini=int(sys.argv[2]), fin=int(sys.argv[3]))
