"""OLAS. Nueve bolas de acero botan sobre una marimba de palisandro, cada una a su ritmo. Se desordenan, dibujan olas y
vuelven a caer todas a la vez. Trazado de rayos propio: sombras, reflejos y madera calculados, nada de neón. Bucle perfecto."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
import numpy as np, numba as nb, cv2, subprocess
from motor import W, H, FPS, TABLA

N, DUR, N0 = 9, 28.0, 14                       # la bola i da N0+i botes en DUR segundos
PER = DUR / (N0 + np.arange(N)); RB = .40; PASO = 1.0
G_ = 8 * 10.2 / PER[0] ** 2                      # misma gravedad para todas: la altura sale de la física
XS = (np.arange(N) - (N - 1) / 2) * PASO
LARGO = np.linspace(2.35, 1.45, N)              # láminas graves más largas
OJO = np.array([0., 7.4, 34.]); MIRA = np.array([0., 4.7, 0.]); FOCAL = 1.98


def altura(t):
    u = (t / PER) % 1; return G_ * PER ** 2 / 2 * u * (1 - u), u


@nb.njit(cache=True, fastmath=True)
def caja(ox, oy, oz, dx, dy, dz, bx, by, bz, hx, hy, hz):
    """Corte de un rayo con una lámina. Devuelve distancia y cara."""
    t0, t1, eje = -1e9, 1e9, 0
    for e in range(3):
        o, d, c, h = ((ox, dx, bx, hx), (oy, dy, by, hy), (oz, dz, bz, hz))[e]
        if abs(d) < 1e-9:
            if abs(o - c) > h: return 1e9, 0
            continue
        a, b = (c - h - o) / d, (c + h - o) / d
        if a > b: a, b = b, a
        if a > t0: t0 = a; eje = e
        if b < t1: t1 = b
    return (t0, eje) if t0 < t1 and t0 > 1e-4 else (1e9, 0)


@nb.njit(cache=True, fastmath=True)
def estudio(dx, dy, dz):
    """El estudio que se refleja en el acero: una ventana de luz grande arriba, otra cálida a un lado y pared oscura."""
    r = g = b = .012 + .03 * max(0., dy)
    if dy > .05:
        u, v = dx / dy, dz / dy
        s = 1 / (1 + np.exp((abs(u + .55) - .62) * 14)) * 1 / (1 + np.exp((abs(v - .25) - .95) * 14)); r += 5.0 * s; g += 4.7 * s; b += 4.2 * s
    if dx > .2:
        s = 1 / (1 + np.exp((abs(dy / dx - .35) - .55) * 10)) * 1 / (1 + np.exp((abs(dz / dx - .35) - .22) * 16)); r += 1.9 * s; g += 1.15 * s; b += .55 * s
    if dx < -.2:
        s = 1 / (1 + np.exp((abs(dy / -dx - .3) - .7) * 10)) * 1 / (1 + np.exp((abs(dz / -dx - .2) - .10) * 22)); r += .7 * s; g += .95 * s; b += 1.3 * s
    return r, g, b


@nb.njit(cache=True, fastmath=True)
def madera(T, i, x, z, y):
    """Palisandro: vetas largas a lo largo de la lámina, distinta en cada una."""
    h, w = T.shape; a = 128 + z * 34; b = 60 + i * 100 + x * 88 + y * 60; a0, b0 = int(a), int(b); fa, fb = a - a0, b - b0
    v = (T[a0, b0] * (1 - fb) + T[a0, (b0 + 1) % w] * fb) * (1 - fa) + (T[(a0 + 1) % h, b0] * (1 - fb) + T[(a0 + 1) % h, (b0 + 1) % w] * fb) * fa
    k = .32 + .95 * v; return .40 * k, .135 * k * (.75 + .35 * v), .058 * k * (.7 + .4 * v)


@nb.njit(cache=True, fastmath=True)
def sombra(px, py, pz, nx, ny, nz, YB, XS, RB, N, yo):
    """Luz que llega a un punto: oclusión y penumbra exactas de cada bola (cerca = sombra dura; lejos = difusa)."""
    s = 1.
    lx, ly, lz = -.42, .88, .22
    for i in range(N):
        if i == yo: continue
        cx, cy, cz = XS[i] - px, YB[i] - py, -pz; d2 = cx * cx + cy * cy + cz * cz; d = np.sqrt(d2) + 1e-6
        nl = max(0., (nx * cx + ny * cy + nz * cz) / d); s *= 1 - min(.92, 1.25 * nl * RB * RB / d2)
        b = cx * lx + cy * ly + cz * lz
        if b > 0:
            q = np.sqrt(max(0., d2 - b * b)); w = .34 * b + .02; k = min(1., max(0., (q - RB + w) / (2 * w))); k = k * k * (3 - 2 * k); s *= 1 - (1 - k) * min(1., (RB / w) ** 1.3) * .85
    return s


@nb.njit(cache=True, fastmath=True)
def lamina(px, py, pz, eje, i, dx, dy, dz, YB, XS, YL, LAR, RB, N, T, gol, prof):
    """Color de un punto de la lámina i: madera encerada con reflejo de las bolas y del estudio."""
    n = (0., 0., 0.); X = px - XS[i]
    nx, ny, nz = (np.sign(X), 0., 0.) if eje == 0 else ((0., 1., 0.) if eje == 1 else (0., 0., np.sign(pz)))
    # cantos redondeados
    bx, bz = abs(X) - (.43 - .035), abs(pz) - (LAR[i] - .035)
    if eje == 1:
        if bx > 0: nx = np.sign(X) * bx / .035 * .8
        if bz > 0: nz = np.sign(pz) * bz / .035 * .8
        l = 1 / np.sqrt(nx * nx + ny * ny + nz * nz); nx *= l; ny *= l; nz *= l
    r, g, b = madera(T, i, X, pz, py - YL[i]); so = sombra(px, py, pz, nx, ny, nz, YB, XS, RB, N, -1)
    # tornillos/cordón: dos puntos nodales
    li = max(0., nx * -.42 + ny * .88 + nz * .22) * 1.55 * so + .10 * so + .10 * max(0., nx * .8 + nz * .5)
    r *= li * 1.05; g *= li; b *= li * .92
    k = dx * nx + dy * ny + dz * nz; rx, ry, rz = dx - 2 * k * nx, dy - 2 * k * ny, dz - 2 * k * nz; fr = .035 + .55 * (1 - min(1., -k)) ** 5; er, eg, eb = estudio(rx, ry, rz); er *= .55; eg *= .55; eb *= .55
    for j in range(max(0, i - 3), min(N, i + 4)):                # reflejo borroso de las bolas en la cera
        cx, cy, cz = XS[j] - px, YB[j] - py, -pz; t = cx * rx + cy * ry + cz * rz
        if t > 0:
            q = np.sqrt(max(0., cx * cx + cy * cy + cz * cz - t * t)); w = .03 + .10 * t; a = min(1., max(0., (RB + w - q) / (2 * w))); er += a * (.55 - er); eg += a * (.55 - eg); eb += a * (.56 - eb)
    r += er * fr; g += eg * fr; b += eb * fr
    e = gol[i] * np.exp(-((X / .30) ** 2 + (pz / .42) ** 2)) * .0; return r + e, g + e, b + e


@nb.njit(cache=True, fastmath=True)
def traza(img, YB, XS, YL, LAR, RB, N, T, gol, OJO, B, FOC, sub, W, H, EST, vel):
    ux, uy, uz = B[0]; vx, vy, vz = B[1]; wx, wy, wz = B[2]; HX, HY = .43, .16; SU = -.37; YBS = YB
    for y in range(H):
        for x in range(W):
            R = G = Bl = 0.; m = sub if EST[y, x] else 1
            hs = (x * 7 + y * 5 + (x * y) % 3) % 4
            for s in range(m):
                YB = YBS[(s * 2 + (hs & 1)) % 16]                        # cada muestra, en un instante distinto: desenfoque de movimiento
                sx = x + (.5 if m == 1 else (.5 + s * .7549) % 1.); sy = y + (.5 if m == 1 else (.5 + s * .5698) % 1.)
                a, b = (sx - W / 2) / H / FOC * 2 * .5, (H / 2 - sy) / H / FOC; dx, dy, dz = a * ux + b * vx + wx, a * uy + b * vy + wy, a * uz + b * vz + wz; l = 1 / np.sqrt(dx * dx + dy * dy + dz * dz); dx *= l; dy *= l; dz *= l
                ox, oy, oz = OJO; tm, q, k = 1e9, -1, 0
                xz = ox - dx * oz / dz; j0 = int(xz + (N - 1) / 2 + .5)
                for i in range(max(0, j0 - 2), min(N, j0 + 3)):
                    cx, cy = XS[i] - ox, YB[i] - oy; cz = -oz; t = cx * dx + cy * dy + cz * dz; d2 = cx * cx + cy * cy + cz * cz - t * t
                    if d2 < RB * RB:
                        t -= np.sqrt(RB * RB - d2)
                        if t < tm: tm, q, k = t, i, 1
                    t, e = caja(ox, oy, oz, dx, dy, dz, XS[i], YL[i] - HY, 0., HX, HY, LAR[i])
                    if t < tm: tm, q, k = t, i, 2 + e
                if q < 0:                                         # fondo: pared oscura con un halo suave y suelo
                    g = .011 + .085 * np.exp(-((a / .20) ** 2 + ((b - .03) / .30) ** 2)); sl = 1 / (1 + np.exp((b + .20) * 26)); g *= 1 - .45 * sl
                    wr, wg, wb = g * (.80 + .22 * sl), g * (.88 + .06 * sl), g * (1.05 - .20 * sl)
                    if dy < 0:
                        t = (SU - oy) / dy; fx, fz = ox + t * dx, oz + t * dz; me = 1 / (1 + np.exp((-fz - 5.5) * 1.1))
                        if me > .01:
                            la = LAR[0] + (LAR[N - 1] - LAR[0]) * min(1., max(0., (fx - XS[0]) / (XS[N - 1] - XS[0]))); so = 1.
                            for (w, k_, of) in ((.10, .55, 0.), (.55, .40, .35)): so *= 1 - k_ / ((1 + np.exp((abs(fx - of) - 4.45) / w)) * (1 + np.exp((abs(fz + of * .3) - la) / w)))
                            v = .030 * so * (1.0 + .8 * np.exp(-((fx + 1) / 6) ** 2 - ((fz - 1) / 5) ** 2)); mr, mg, mb = v, v * .96, v * .95
                            tm2, q2, k2 = 1e9, -1, 0
                            for i in range(N):
                                t2, e = caja(fx, SU, fz, dx, -dy, dz, XS[i], YL[i] - HY, 0., HX, HY, LAR[i])
                                if t2 < tm2: tm2, q2, k2 = t2, i, e
                            if q2 >= 0: c = lamina(fx + tm2 * dx, SU - tm2 * dy, fz + tm2 * dz, k2, q2, dx, -dy, dz, YB, XS, YL, LAR, RB, N, T, gol, 1); f = .34 * np.exp(-tm2 * .35); mr += c[0] * f; mg += c[1] * f; mb += c[2] * f
                            wr += me * (mr - wr); wg += me * (mg - wg); wb += me * (mb - wb)
                    R += wr; G += wg; Bl += wb
                    continue
                px, py, pz = ox + tm * dx, oy + tm * dy, oz + tm * dz
                if k >= 2: c = lamina(px, py, pz, k - 2, q, dx, dy, dz, YB, XS, YL, LAR, RB, N, T, gol, 0); R += c[0]; G += c[1]; Bl += c[2]; continue
                nx, ny, nz = (px - XS[q]) / RB, (py - YB[q]) / RB, pz / RB; kk = dx * nx + dy * ny + dz * nz; rx, ry, rz = dx - 2 * kk * nx, dy - 2 * kk * ny, dz - 2 * kk * nz
                tm2, q2, k2 = 1e9, -1, 0                          # rebote: el acero refleja vecinas, madera y estudio
                for i in range(N):
                    if i != q:
                        cx, cy, cz = XS[i] - px, YB[i] - py, -pz; t = cx * rx + cy * ry + cz * rz; d2 = cx * cx + cy * cy + cz * cz - t * t
                        if t > 0 and d2 < RB * RB:
                            t -= np.sqrt(RB * RB - d2)
                            if t < tm2: tm2, q2, k2 = t, i, 1
                    if ry < 0:
                        t, e = caja(px, py, pz, rx, ry, rz, XS[i], YL[i] - HY, 0., HX, HY, LAR[i])
                        if t < tm2: tm2, q2, k2 = t, i, 2 + e
                if k2 == 0: c = estudio(rx, ry, rz)
                elif k2 >= 2: c = lamina(px + tm2 * rx, py + tm2 * ry, pz + tm2 * rz, k2 - 2, q2, rx, ry, rz, YB, XS, YL, LAR, RB, N, T, gol, 1)
                else:
                    ax, ay, az = px + tm2 * rx, py + tm2 * ry, pz + tm2 * rz; mx, my, mz = (ax - XS[q2]) / RB, (ay - YB[q2]) / RB, az / RB; h = rx * mx + ry * my + rz * mz; c = estudio(rx - 2 * h * mx, ry - 2 * h * my, rz - 2 * h * mz)
                f = .80 + .20 * (1 - min(1., -kk)) ** 4; R += c[0] * f * .97; G += c[1] * f * .96; Bl += c[2] * f * .98
            img[y, x, 0] = R / m; img[y, x, 1] = G / m; img[y, x, 2] = Bl / m


@nb.njit(cache=True, fastmath=True)
def revela(img, hal, ruido, vin, out, oy, ox):
    h, w, _ = img.shape
    for y in range(h):
        for x in range(w):
            g = ruido[(y + oy) & 255, (x + ox) & 255] - .5; v = vin[y, x]
            for c in range(3):
                q = max(0., img[y, x, c] * .94 + hal[y, x, c]) * v * 1.0; q = q * (2.51 * q + .03) / (q * (2.43 * q + .59) + .14); q = TABLA[int(np.sqrt(min(1., q)) * 8191)]; out[y, x, c] = int(min(255., max(0., (q + g * (.012 + .03 * q * (1 - q))) * 255 + .5)))


def veta():
    r = np.random.default_rng(8); t = np.zeros((256, 1024), np.float32)
    for s, a in (((1.2, 40), .5), ((3, 70), .7), ((9, 90), .8), ((26, 60), .5)): z = r.normal(0, 1, (256 * 3, 1024 * 3)).astype(np.float32)[:512, :2048]; z = cv2.GaussianBlur(z, (0, 0), sigmaX=s[0], sigmaY=s[1])[128:384, 512:1536]; t += a * z / z.std()
    t = (t - t.min()) / (t.max() - t.min()); poros = cv2.GaussianBlur((r.random((256, 1024)) > .992).astype(np.float32), (0, 0), sigmaX=.7, sigmaY=5); return np.clip(t * 1.0 - poros * 1.6, 0, 1).astype(np.float32)


def main(sal, fotos=None, ini=0, fin=None):
    w_ = MIRA - OJO; w_ /= np.linalg.norm(w_); u_ = np.cross(w_, [0, 1, 0]); u_ /= np.linalg.norm(u_); v_ = np.cross(u_, w_); B = np.stack([u_, v_, w_]); T = veta(); r = np.random.default_rng(1)
    ru = cv2.GaussianBlur(r.normal(0, 1, (256, 256)).astype(np.float32), (0, 0), .7); ru = (ru / ru.std() * .22 + .5).astype(np.float32); yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); vin = np.clip(1.05 - (np.hypot(xx - W / 2, (yy - H * .5) * .8) / 1500) ** 2, .4, 1).astype(np.float32)
    img = np.empty((H, W, 3), np.float32); out = np.empty((H, W, 3), np.uint8); EST = np.ones((H, W), np.bool_); fin = fin or int(DUR * FPS); res = {}; P = None; HT = 9.0
    if not fotos: P = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', '60', '-i', '-', '-c:v', 'libx264', '-crf', '15', '-preset', 'veryfast', '-threads', '1', '-pix_fmt', 'yuv420p', sal], stdin=subprocess.PIPE)
    dist = np.linalg.norm(MIRA - OJO); pyx = lambda X, Y, Z=0.: (lambda d: (W / 2 + (d @ u_) / (d @ w_) * FOCAL * H, H / 2 - (d @ v_) / (d @ w_) * FOCAL * H))(np.array([X, Y, Z]) - OJO)
    for f in (sorted(fotos) if fotos else range(ini, fin)):
        t = f / FPS; ac = np.zeros((H, W, 3), np.float32); h, u = altura(t); e = u * PER; gol = np.exp(-e * 9); YL = -.055 * np.exp(-e * 16) * np.cos(e * 46) * (e < .5); EST[:] = False
        for i in range(N):                                        # solo se afinan los bordes donde hay bola o lámina
            cx, cy = pyx(XS[i], h[i] + RB); R = int(RB * FOCAL * H / dist * 1.12) + 24; EST[max(0, int(cy) - R):int(cy) + R, max(0, int(cx) - R):int(cx) + R] = True
        y0, y1 = pyx(0, 0, -2.6)[1], pyx(0, -.45, 2.7)[1]; EST[int(y0) - 8:int(y1) + 8] = True
        tt = t + (np.arange(16) + .5) / 16 * .55 / FPS; YB = np.stack([np.maximum(altura(q)[0], YL * (gol > .5)) + RB for q in tt]); traza(img, YB, XS, YL, LARGO, RB, N, T, gol, OJO, B, FOCAL, 8, W, H, EST, 0)
        # estela de exposición: cada bola deja un rastro muy tenue, como en una foto con obturador lento
        p = cv2.resize(np.maximum(img - .9, 0), (W // 4, H // 4), interpolation=cv2.INTER_AREA); hal = cv2.GaussianBlur(p, (0, 0), 3) * .10 + cv2.GaussianBlur(p, (0, 0), 14) * .10; hal = cv2.resize(hal, (W, H), interpolation=cv2.INTER_LINEAR)
        rr = np.random.default_rng(f); revela(img, hal, ru, vin, out, int(rr.integers(256)), int(rr.integers(256)))
        if P: P.stdin.write(out.tobytes())
        else: res[f] = out.copy()
    if P: P.stdin.close(); P.wait()
    return res


if __name__ == '__main__':
    if sys.argv[1] == 'fotos': r = main(None, [int(float(v) * 60) for v in sys.argv[2].split(',')]); cv2.imwrite(sys.argv[3], cv2.cvtColor(np.hstack([cv2.resize(v, (540, 960), interpolation=cv2.INTER_AREA) if len(sys.argv) < 5 else v for v in r.values()]), cv2.COLOR_RGB2BGR))
    else: main(sys.argv[1], ini=int(sys.argv[2]), fin=int(sys.argv[3]))
