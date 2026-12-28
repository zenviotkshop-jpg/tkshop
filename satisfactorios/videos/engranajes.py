"""Fondo: el interior de un reloj gigante. Engranajes de latón y acero que engranan de verdad, con luz fría de estudio y la luz
cálida que sueltan las bolas. Se calcula a media resolución y un poco desenfocado, para que no le quite protagonismo al aro."""
import numpy as np, numba as nb, cv2

MOD = 13.                                                 # tamaño de diente
# x, y, dientes, radios, capa (más alta = más cerca), material (0 latón, 1 acero), con quién engrana
RUEDAS = [(540, 960, 64, 8, 0, 0, None), (232, 214, 64, 8, 1, 0, None), (None, 24, 32, 4, 1, 1, 1), (None, -62, 48, 6, 1, 0, 2),
          (846, 1690, 56, 7, 1, 0, None), (None, 176, 40, 5, 1, 1, 4), (None, 262, 24, 6, 1, 0, 5), (150, 1010, 40, 5, 0, 1, None), (985, 860, 48, 6, 0, 1, None)]


def monta():
    """Coloca cada rueda tocando a la suya y calcula el giro y el desfase para que los dientes encajen."""
    G = []
    for x, y, n, s, z, m, c in RUEDAS:
        R = MOD * n / 2
        if c is None: G.append([x, y, R, n, s, z, m, 1. if len(G) % 2 else -1., .3 * len(G)]); continue
        X, Y, R2, n2, _, _, _, d, f = G[c]; a = np.deg2rad(y); X2, Y2 = X + (R + R2) * np.cos(a), Y + (R + R2) * np.sin(a)
        f2 = a + np.pi - (np.pi - n2 * (a - f)) / n               # diente de una contra hueco de la otra
        G.append([X2, Y2, R, n, s, z, m, -d, f2])
    return np.array(G, float)


@nb.njit(cache=True, fastmath=True)
def alturas(H, M, A, G, giro, S):
    """Relieve de todas las ruedas: a cada píxel, qué altura tiene, qué material es y su ángulo en la rueda."""
    h, w = H.shape; H[:] = 0; M[:] = -1
    for i in range(len(G)):
        cx, cy, R, n, s, z, m, d, f = G[i]; fa = f + d * giro * 64. / n; Ra, Rr = R + MOD_ * .95, R - MOD_ * 1.15; r1, r2 = R * .30, R * .76; hub = R * .11
        for py in range(max(0, int((cy - Ra) / S)), min(h, int((cy + Ra) / S) + 2)):
            for px in range(max(0, int((cx - Ra) / S)), min(w, int((cx + Ra) / S) + 2)):
                dx, dy = px * S - cx, py * S - cy; r = np.sqrt(dx * dx + dy * dy)
                if r > Ra: continue
                a = np.arctan2(dy, dx) - fa; k = min(1., max(0., .5 + 1.15 * np.cos(n * a))); k = k * k * (3 - 2 * k); e = (Rr + (Ra - Rr) * k - r) * .75
                if e <= 0: continue
                if r1 < r < r2:                                   # ventanas entre radios
                    b = a * s / (2 * np.pi); b = abs(b - np.floor(b + .5)) * 2 * np.pi / s * r - R * .075 * (1.35 - .5 * (r - r1) / (r2 - r1)); v = min(b, min(r - r1, r2 - r))
                    if v > 0: continue
                    e = min(e, -v)
                elif r <= r1: e = min(e, r1 - r)
                else: e = min(e, r - r2)
                t = 10. + 34. * z + min(1., e / 7.) * 9.
                if r < hub: t += 7. * min(1., (hub - r) / 5.)
                elif abs(r - R * .84) < 2.5: t -= 3.
                if r < hub * .42: t -= 6. * min(1., (hub * .42 - r) / 4.)
                if t > H[py, px]: H[py, px] = t; M[py, px] = i; A[py, px] = a


MOD_ = MOD


@nb.njit(cache=True, fastmath=True)
def pinta(out, H, HB, M, A, G, ruido, cal, frio, S, dial, osc, perl):
    h, w = H.shape
    for y in range(h):
        for x in range(w):
            i = M[y, x]; x1, y1 = min(w - 1, x + 1), min(h - 1, y + 1); gx = (H[y, x1] - H[y, max(0, x - 1)]) * .5 / S; gy = (H[y1, x] - H[max(0, y - 1), x]) * .5 / S
            gx = min(1.6, max(-1.6, gx)); gy = min(1.6, max(-1.6, gy)); l = 1 / np.sqrt(1 + gx * gx + gy * gy); nx, ny, nz = -gx * l, -gy * l, l; X, Y = x * S, y * S
            ao = min(1., max(.12, 1 - max(0., HB[y, x] - H[y, x]) * .055))
            dx, dy = X - 540., Y - 960.; D = np.sqrt(dx * dx + dy * dy) + 1e-3
            if i >= 0:
                cx, cy, R = G[i, 0], G[i, 1], G[i, 2]; rx, ry = X - cx, Y - cy; r = np.sqrt(rx * rx + ry * ry) + 1e-3; ph = np.arctan2(ry, rx)
                mi = .72 + .5 * ruido[int(r * .9) & 255, int(A[y, x] * G[i, 4] / (2 * np.pi) * 40) & 255]           # torneado
                c1 = np.cos(ph + 2.25); b1 = .16 + .84 * (c1 * c1) ** 7 + .30 * (np.cos(ph + .75) ** 2) ** 12                 # brillo del metal torneado
                f = b1 * mi * nz + max(0., -.58 * nx - .72 * ny) * 1.5; fw = (.30 + .55 * b1 * mi) * nz + max(0., -(nx * dx + ny * dy) / D) * 1.9
                al = (1.45, .66, .20) if G[i, 6] == 0 else (.62, .68, .78)
            else:
                f = perl[y, x] * .55; fw = perl[y, x] * .5; al = (.42, .47, .55)
            o = 1. if D > dial[int((np.arctan2(dy, dx) / (2 * np.pi) % 1.) * 360) % 360] else osc
            for c in range(3): out[y, x, c] = ao * al[c] * o * (f * frio[c] + fw * cal[y, x, c] * (.69 if G[max(i, 0), 6] == 0 and i >= 0 else 1.))


class Fondo:
    def __init__(s, W=1080, H=1920, S=2):
        s.S, s.W, s.H = S, W, H; h, w = H // S, W // S; s.h = np.zeros((h, w), np.float32); s.m = np.zeros((h, w), np.int32); s.a = np.zeros((h, w), np.float32); s.out = np.zeros((h, w, 3), np.float32); s.G = monta()
        r = np.random.default_rng(5); q = cv2.GaussianBlur(np.tile(r.normal(0, 1, (256, 256)).astype(np.float32), (3, 3)), (0, 0), sigmaX=2.2, sigmaY=.55)[256:512, 256:512]; s.r = np.clip(q / q.std() * .2 + .5, 0, 1).astype(np.float32)
        y, x = np.mgrid[0:h, 0:w].astype(np.float32) * S; p = np.zeros((h, w), np.float32)                # placa con graneado circular, como en los relojes buenos
        for j in range(-1, H // 46 + 2):
            for i in range(-1, W // 46 + 2):
                cx, cy = i * 46 + (j % 2) * 23, j * 46; x0, x1, y0, y1 = [int(np.clip(v / S, 0, l)) for v, l in ((cx - 34, w), (cx + 34, w), (cy - 34, h), (cy + 34, h))]
                if x1 <= x0 or y1 <= y0: continue
                xx, yy = x[y0:y1, x0:x1] - cx, y[y0:y1, x0:x1] - cy; d = np.hypot(xx, yy); a = np.arctan2(yy, xx); k = d < 33; p[y0:y1, x0:x1] = np.where(k, .25 + .75 * np.cos(a + 2.25 + d * .02) ** 6 * (.75 + .25 * np.sin(d * 1.7)), p[y0:y1, x0:x1])
        s.p = p

    def pinta(s, giro, calor, frio, radio, osc):
        """giro: ángulo del engranaje de referencia; calor: mapa pequeño de luz; radio: forma del aro (360); osc: cristal del reloj."""
        S = s.S; alturas(s.h, s.m, s.a, s.G, giro, S); hb = cv2.GaussianBlur(s.h, (0, 0), 7); c = cv2.resize(calor, (s.W // S, s.H // S), interpolation=cv2.INTER_CUBIC)
        pinta(s.out, s.h, hb, s.m, s.a, s.G, s.r, np.maximum(c, 0), np.asarray(frio, np.float32), S, radio, osc, s.p); return cv2.resize(cv2.GaussianBlur(s.out, (0, 0), 1.0), (s.W, s.H), interpolation=cv2.INTER_LINEAR)


if __name__ == '__main__':
    import sys, time; sys.path.insert(0, '..'); F = Fondo(); L = []
    for cal, osc in ((.0, .2), (.35, .2), (1.2, 1.)):
        yy, xx = np.mgrid[0:96, 0:54]; m = np.exp(-(((xx - 27) / 13.) ** 2 + ((yy - 48) / 13.) ** 2) ** .7)[..., None] * np.array([1., .45, .13]) * cal; t = time.time(); o = F.pinta(.1 * cal, m.astype(np.float32), (.16, .25, .42), np.full(360, 430.), osc); print(round(time.time() - t, 3)); q = o * .92; q = q * (2.51 * q + .03) / (q * (2.43 * q + .59) + .14); L.append(np.clip(q, 0, 1) ** (1 / 2.2))
    cv2.imwrite(sys.argv[1], (cv2.resize(np.hstack(L), None, fx=.55, fy=.55, interpolation=cv2.INTER_AREA)[..., ::-1] * 255).astype(np.uint8))
