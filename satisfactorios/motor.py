"""Motor de dibujo para los vídeos satisfactorios: lienzo 1080x1920, neón, esferas y vídeo a 60 fps."""
import subprocess
import numpy as np, numba as nb, cv2

W, H, FPS = 1080, 1920, 60
Q = 4                       # el resplandor se calcula a 1/4 de tamaño
cv2.setNumThreads(1)


def hexa(s):
    s = s.lstrip('#')
    return np.array([(int(s[i:i+2], 16) / 255) ** 2.2 for i in (0, 2, 4)], np.float32)


@nb.njit(cache=True, fastmath=True)
def _esferas(img, X, Y, R, C, n, sx, sy):
    """Bolas con volumen: luz arriba a la izquierda, brillo y borde suavizado. sx/sy = aplastamiento."""
    h, w, _ = img.shape
    for i in range(n):
        x, y, r = X[i], Y[i], R[i]
        rx, ry = r * sx[i], r * sy[i]
        if x + rx < 0 or x - rx > w or y + ry < 0 or y - ry > h or r < .3:
            continue
        for py in range(max(0, int(y - ry - 1)), min(h, int(y + ry + 2))):
            for px in range(max(0, int(x - rx - 1)), min(w, int(x + rx + 2))):
                dx, dy = (px + .5 - x) / rx, (py + .5 - y) / ry
                d = np.sqrt(dx * dx + dy * dy)
                a = min(1., max(0., (1 - d) * r + .5))
                if a <= 0:
                    continue
                nz = np.sqrt(max(0., 1 - d * d))
                dif = max(0., -.48 * dx - .58 * dy + .66 * nz)
                s = max(0., -.38 * dx - .46 * dy + .80 * nz) ** 38
                k = .16 + .95 * dif
                for c in range(3):
                    v = C[i, c] * k + s * .85 + C[i, c] * .22 * (1 - nz) * (dy > 0)
                    img[py, px, c] += a * (v - img[py, px, c])


@nb.njit(cache=True, fastmath=True)
def _disco(img, x, y, rx, ry, cr, cg, cb, al):
    h, w, _ = img.shape
    c = (cr, cg, cb)
    m = min(rx, ry)
    for py in range(max(0, int(y - ry - 1)), min(h, int(y + ry + 2))):
        for px in range(max(0, int(x - rx - 1)), min(w, int(x + rx + 2))):
            dx, dy = (px + .5 - x) / rx, (py + .5 - y) / ry
            a = min(1., max(0., (1 - np.sqrt(dx * dx + dy * dy)) * m + .5)) * al
            if a > 0:
                for k in range(3):
                    img[py, px, k] += a * (c[k] - img[py, px, k])


@nb.njit(cache=True, fastmath=True)
def _lineas(img, P, wd, C, n):
    """Segmentos redondeados (x0,y0,x1,y1) que se mezclan por el máximo: no se queman en las uniones."""
    h, w, _ = img.shape
    for i in range(n):
        x0, y0, x1, y1 = P[i]
        r = wd[i] / 2
        dx, dy = x1 - x0, y1 - y0
        L = dx * dx + dy * dy + 1e-9
        for py in range(max(0, int(min(y0, y1) - r - 1)), min(h, int(max(y0, y1) + r + 2))):
            for px in range(max(0, int(min(x0, x1) - r - 1)), min(w, int(max(x0, x1) + r + 2))):
                qx, qy = px + .5 - x0, py + .5 - y0
                t = min(1., max(0., (qx * dx + qy * dy) / L))
                ex, ey = qx - t * dx, qy - t * dy
                a = min(1., max(0., r - np.sqrt(ex * ex + ey * ey) + .5))
                if a > 0:
                    for c in range(3):
                        v = C[i, c] * a
                        if v > img[py, px, c]:
                            img[py, px, c] = v


TABLA = ((np.arange(8192) / 8191) ** (2 * .4545)).astype(np.float32)     # curva de luz ya calculada: evita millones de potencias


@nb.njit(cache=True, fastmath=True)
def _final(img, hal, ruido, vin, out, flash, oy, ox):
    h, w, _ = img.shape
    for y in range(h):
        for x in range(w):
            n = (ruido[(y + oy) & 255, (x + ox) & 255] - .5) / 255 * 1.6
            v = vin[y, x]
            for c in range(3):
                q = (img[y, x, c] + hal[y, x, c]) * v + flash[c]
                q = q / (1 + .10 * q) * 1.10           # hombro suave en las luces
                q = TABLA[int(np.sqrt(min(1., max(0., q))) * 8191)] + n
                out[y, x, c] = int(min(255., max(0., q * 255 + .5)))


class Video:
    def __init__(s, ruta, fondo='#05060d', tinte='#0a1230'):
        yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
        d = np.hypot(xx - W / 2, yy - H / 2)
        g = np.exp(-(d / 620) ** 2)[..., None]
        s.fondo = (hexa(fondo) * .6 + hexa(tinte) * g).astype(np.float32)
        s.vin = np.clip(1.06 - (d / 1500) ** 2, .5, 1).astype(np.float32)
        s.ruido = np.random.default_rng(1).random((256, 256)).astype(np.float32)
        s.img = np.empty((H, W, 3), np.float32)
        s.em = np.zeros((H // Q, W // Q, 3), np.float32)
        s.out = np.empty((H, W, 3), np.uint8)
        s.n, s.flash, s.halo = 0, 0., 1.
        s.tinte = np.ones(3)          # color del destello
        s.p = None
        if ruta:
            s.p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24',
                                    '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-crf', '17',
                                    '-preset', 'veryfast', '-threads', '2', '-pix_fmt', 'yuv420p', ruta],
                                   stdin=subprocess.PIPE)

    def nuevo(s):
        np.copyto(s.img, s.fondo); s.em[:] = 0

    def esferas(s, X, Y, R, C, brillo=0., sx=None, sy=None):
        n = len(X)
        if not n: return
        X, Y, R = (np.asarray(a, np.float32) for a in (X, Y, R)); C = np.asarray(C, np.float32)
        sx = np.ones(n, np.float32) if sx is None else np.asarray(sx, np.float32)
        sy = np.ones(n, np.float32) if sy is None else np.asarray(sy, np.float32)
        _esferas(s.img, X, Y, R, C, n, sx, sy)
        if brillo:
            _esferas(s.em, X / Q, Y / Q, R / Q, C * np.float32(brillo), n, sx, sy)

    def disco(s, x, y, r, col, a=1., ry=None, brillo=0.):
        ry = r if ry is None else ry
        _disco(s.img, x, y, r, ry, *map(float, col), a)
        if brillo:
            _disco(s.em, x / Q, y / Q, r / Q, ry / Q, *(float(c) * brillo for c in col), a)

    def lineas(s, P, ancho, C, brillo=1., nucleo=.55):
        """Neón: trazo de color con el centro casi blanco y resplandor alrededor."""
        P = np.asarray(P, np.float32).reshape(-1, 4); n = len(P)
        if not n: return
        wd = np.broadcast_to(np.asarray(ancho, np.float32), (n,)).copy()
        C = np.broadcast_to(np.asarray(C, np.float32), (n, 3)).copy()
        _lineas(s.img, P, wd, C, n)
        if nucleo:
            m = C.max(1, keepdims=True)
            _lineas(s.img, P, wd * .5, C + (m - C) * nucleo, n)
        if brillo:
            _lineas(s.em, P / Q, np.maximum(wd / Q, 1.3), C * np.float32(brillo), n)

    def poli(s, pts, ancho, C, brillo=1., nucleo=.55, cerrada=False):
        pts = np.asarray(pts, np.float32)
        b = np.roll(pts, -1, 0) if cerrada else pts[1:]
        s.lineas(np.hstack([pts if cerrada else pts[:-1], b]), ancho, C, brillo, nucleo)

    def ojos(s, x, y, r, dx, dy, abierto=1., feliz=0.):
        """Los ojos de la bola: miran hacia donde va."""
        for l in (-1, 1):
            ex, ey = x + l * r * .36 + dx * r * .16, y - r * .10 + dy * r * .14
            if abierto < .25 or feliz:
                a = np.linspace(np.pi * 1.1, np.pi * 1.9, 7) if feliz else np.linspace(.15 * np.pi, .85 * np.pi, 7)
                P = np.c_[ex + np.cos(a) * r * .22, ey + r * .1 + np.sin(a) * r * .24]
                for p, q in zip(P[:-1], P[1:]):
                    for t in np.linspace(0, 1, 6):
                        _disco(s.img, *(p + (q - p) * t), r * .06, r * .06, .01, .01, .03, 1.)
                continue
            _disco(s.img, ex, ey, r * .27, r * .34 * abierto, 1., 1., 1., 1.)
            _disco(s.img, ex + dx * r * .11, ey + dy * r * .13, r * .15, r * .19 * abierto, .01, .01, .03, 1.)
            _disco(s.img, ex + dx * r * .11 - r * .05, ey + dy * r * .13 - r * .07, r * .05, r * .05, 1., 1., 1., 1.)

    def fin(s, temblor=(0, 0)):
        hal = 0
        for sg, k in ((1.6, .42), (5, .34), (16, .30)):
            hal = hal + cv2.GaussianBlur(s.em, (0, 0), sg) * (k * s.halo)
        hal = cv2.resize(hal, (W, H), interpolation=cv2.INTER_LINEAR)
        r = np.random.default_rng(s.n)
        _final(s.img, hal, s.ruido, s.vin, s.out, (s.flash * np.asarray(s.tinte)).astype(np.float32), int(r.integers(256)), int(r.integers(256)))
        o = s.out
        if temblor[0] or temblor[1]:
            o = cv2.warpAffine(o, np.float32([[1, 0, temblor[0]], [0, 1, temblor[1]]]), (W, H), borderMode=cv2.BORDER_REPLICATE)
        s.n += 1
        if s.p: s.p.stdin.write(o.tobytes())
        return o

    def cierra(s):
        if s.p: s.p.stdin.close(); s.p.wait()


@nb.njit(cache=True, fastmath=True)
def choques(x, y, vx, vy, r, n, reb, celda, ancho, alto, it):
    """Choque bola contra bola con rejilla. Separa y rebota."""
    gx, gy = int(ancho // celda) + 3, int(alto // celda) + 3
    for _ in range(it):
        cab = np.full(gx * gy, -1, np.int32); sig = np.full(n, -1, np.int32)
        for i in range(n):
            c = min(gx - 1, max(0, int(x[i] // celda) + 1)) + gx * min(gy - 1, max(0, int(y[i] // celda) + 1))
            sig[i] = cab[c]; cab[c] = i
        for i in range(n):
            cx, cy = min(gx - 1, max(0, int(x[i] // celda) + 1)), min(gy - 1, max(0, int(y[i] // celda) + 1))
            for yy in range(max(0, cy - 1), min(gy, cy + 2)):
                for xx in range(max(0, cx - 1), min(gx, cx + 2)):
                    j = cab[yy * gx + xx]
                    while j >= 0:
                        if j > i:
                            dx, dy = x[j] - x[i], y[j] - y[i]
                            m = r[i] + r[j]; d2 = dx * dx + dy * dy
                            if d2 < m * m and d2 > 1e-6:
                                d = np.sqrt(d2); ux, uy = dx / d, dy / d; p = (m - d) * .5
                                x[i] -= ux * p; y[i] -= uy * p; x[j] += ux * p; y[j] += uy * p
                                q = (vx[j] - vx[i]) * ux + (vy[j] - vy[i]) * uy
                                if q < 0:
                                    q *= (1 + reb) * .5
                                    vx[i] += q * ux; vy[i] += q * uy; vx[j] -= q * ux; vy[j] -= q * uy
                        j = sig[j]


class Trozos:
    """Cachitos que salen volando cuando algo se rompe."""
    def __init__(s): s.d = np.zeros((0, 10), np.float32)  # x y vx vy ang giro largo vida vida0 idx

    def suelta(s, X, Y, VX, VY, largo, vida, C, rng):
        n = len(X)
        k = np.c_[X, Y, VX, VY, rng.random(n) * 6.3, rng.normal(0, 9, n), np.full(n, largo), np.full(n, vida) * rng.uniform(.6, 1, n), np.full(n, vida), np.zeros(n)]
        s.C = np.vstack([getattr(s, 'C', np.zeros((0, 3))), np.broadcast_to(C, (n, 3))]).astype(np.float32)
        s.d = np.vstack([s.d, k]).astype(np.float32)

    def paso(s, dt, g=1500, roce=.6):
        d = s.d
        if not len(d): return
        d[:, 0] += d[:, 2] * dt; d[:, 1] += d[:, 3] * dt
        d[:, 3] += g * dt; d[:, 2:4] *= 1 - roce * dt; d[:, 4] += d[:, 5] * dt; d[:, 7] -= dt
        v = d[:, 7] > 0; s.d = d[v]; s.C = s.C[v]

    def pinta(s, V, ancho=7, brillo=.8):
        d = s.d
        if not len(d): return
        a = np.clip(d[:, 7] / d[:, 8] * 2, 0, 1)[:, None]
        c, z = np.cos(d[:, 4]) * d[:, 6] / 2, np.sin(d[:, 4]) * d[:, 6] / 2
        V.lineas(np.c_[d[:, 0] - c, d[:, 1] - z, d[:, 0] + c, d[:, 1] + z], ancho, s.C * a, brillo, .3)
