"""PETRIK. La máquina de Las doce campanadas, pero la primera perla se resiste: dos golpes la agrietan, un apretón casi la
rompe, se escapa... y al cuarto intento estalla. Desde ahí, cada
bola que toca una aguja se rompe por su cuenta (y suena su «Petrik!»). De fondo, los engranajes del reloj."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, numba as nb, campanadas as C, engranajes, cv2
from motor import _lineas

G1, G2, AP, SUELTA, T0 = 1.5, 3.7, 5.2, 7.45, 9.35      # golpe, golpe, empieza a apretar, se escapa, se rompe
C.INT = np.array([T0, 1.9, 1.75, 1.6, 1.5, 1.4, 1.3, 1.25, 1.2, 1.2, 1.3, 1.7]); C.TC = np.cumsum(C.INT); C.BOOM = C.TC[-1] + .55; C.DUR = round(C.BOOM + 5.9, 2)
C.radio = lambda n: float(np.interp(np.log2(n), [0, 2, 4, 6, 8, 10, 12, 14], [54, 27, 16, 11, 7.6, 5.4, 4.2, 3.5]))
TC, BOOM, DUR = C.TC, C.BOOM, C.DUR; RB, RHO, G = 54., 262., .247
sua = lambda u: (lambda v: v * v * (3 - 2 * v))(np.clip(u, 0, 1)); tr = lambda t, a, b: float(np.clip((t - a) / (b - a), 0, 1))


def rutas(t):
    """Dónde está la perla (ángulo, radio) y cuánto se abren las agujas a cada lado."""
    g = np.deg2rad; th = g(75) + g(-15) * sua(tr(t, .2, 1.2)) + g(90) * sua(tr(t, G1 + .15, G2 - .45)) + g(-52) * sua(tr(t, G2 + .15, AP - .1)) + g(22) * sua(tr(t, SUELTA + .05, 8.55))
    rho = RHO + 34 * np.sin(np.pi * tr(t, G1 + .1, G2 - .4)) * np.sin(9 * (t - G1)) - 60 * np.sin(np.pi * tr(t, SUELTA, 8.6)) * np.cos(7 * (t - SUELTA))
    for q, a in ((G1, 15), (G2, 19)):
        if t > q: rho += a * np.sin((t - q) * 34) * np.exp(-(t - q) * 7)
    if t < G1: u = tr(t, .15, G1) ** 2.1; d = np.array([g(75 + 90) - 0, g(270 - 75)]) ; d[0] += g(-15) * sua(tr(t, .2, 1.2)); d[1] -= g(-15) * sua(tr(t, .2, 1.2)); d = d * (1 - u) + G * u
    elif t < G2: r = np.array([.95, 1.25]); u = tr(t, G1 + .05, G1 + .8); d = G + r * (1 - (1 - u) ** 2.4) * (1 + .12 * tr(t, G1 + .75, 2.8)) * (1 - tr(t, 2.8, G2) ** 2.6)
    elif t < AP: r = np.array([1.05, .7]); u = tr(t, G2 + .05, G2 + .6); d = G + r * (1 - (1 - u) ** 2.4) * (1 - sua(tr(t, G2 + .6, AP)))
    elif t < SUELTA: p = aprieta(t); d = np.full(2, G * (1 - .17 * p)) + np.sin(t * np.array([97, 113])) * .006 * p
    else: r = np.array([1.75, 2.0]); u = tr(t, SUELTA, SUELTA + .42); d = G + r * (1 - (1 - u) ** 3 + .10 * np.sin(min(1, u) * np.pi)) * (1 + .13 * sua(tr(t, 7.9, 8.8))) * (1 - tr(t, 8.82, T0) ** 2.8)
    return th, rho, d


def aprieta(t): u = tr(t, AP, SUELTA); return (.35 * sua(u * 3) + .65 * u ** 1.6) if t < SUELTA else 0.
def grietas(t): return .26 * tr(t, G1, G1 + .05) + .27 * tr(t, G2, G2 + .06) + .36 * tr(t, AP + .5, SUELTA) ** 1.4


TAU = 2 * np.pi * 32 / 64                                 # vuelta total: múltiplo de 8 dientes, para que el bucle encaje
def marcha(t):
    """Velocidad de los engranajes: tictac al principio, atasco en el apretón, parón en el silencio y cada vez más deprisa."""
    t = np.asarray(t, float); tic = .25 + 2.4 * np.exp(-((t % .5) / .075)) ; v = np.where(t < AP, tic, np.where(t < SUELTA, .10 + 1.6 * np.sin(t * 70) * ((t - AP) / 2.2) ** 2, np.where(t < 8.82, 2.6 * np.exp(-(t - SUELTA) * 2.6) * -1, 0.)))
    u = np.clip((t - T0) / (BOOM - T0), 0, 1); v = np.where(t >= T0, .8 + 3.6 * u ** 1.5, v)
    for q in TC: v = v + np.where(t >= q, 3.2 * np.exp(-(t - q) * 6), 0)
    return np.where(t >= BOOM, 4.4 + 9 * np.exp(-(t - BOOM) * 2.2) - 4.15 * np.clip((t - BOOM) / 4.2, 0, 1), v)


def _segmentos():
    """Grietas que se ramifican desde los dos puntos donde aprietan las agujas; cada tramo aparece a su hora."""
    r = np.random.default_rng(12); S = []
    def rama(x, y, a, o, n):
        for _ in range(n):
            l = r.uniform(.10, .19); x2, y2 = x + np.cos(a) * l, y + np.sin(a) * l
            if np.hypot(x2, y2) > .97: return
            S.append((x, y, x2, y2, o)); x, y = x2, y2; a += r.normal(0, .5); o += r.uniform(.035, .06)
            if r.random() < .42: rama(x, y, a + r.choice((-1, 1)) * r.uniform(.5, 1.1), o + .02, n - 2)
    for y0, a0, o0 in ((-.95, np.pi / 2, 0.), (.95, -np.pi / 2, .27), (-.92, np.pi / 2 + .7, .30), (.93, -np.pi / 2 - .8, .52), (.0, .3, .56), (0., 3.3, .60)): rama(r.uniform(-.12, .12), y0, a0, o0, 9)
    return np.array(S)


SEG = _segmentos()


@nb.njit(cache=True, fastmath=True)
def perla(img, em, X, Y, rb, ang, sx, sy, SEG, gr, cal, k, Q):
    """Perla de cristal ámbar: brasa dentro, borde de vidrio, reflejos de estudio y grietas al rojo blanco."""
    h, w, _ = img.shape; c, s = np.cos(ang), np.sin(ang); R = int(rb * 1.3) + 3
    for py in range(max(0, int(Y) - R), min(h, int(Y) + R)):
        for px in range(max(0, int(X) - R), min(w, int(X) + R)):
            dx, dy = px + .5 - X, py + .5 - Y; u, v = (dx * c + dy * s) / (rb * sx), (-dx * s + dy * c) / (rb * sy); r2 = u * u + v * v; r = np.sqrt(r2); a = min(1., max(0., (1 - r) * rb + .5)) * k
            if a <= 0: continue
            nz = np.sqrt(max(0., 1 - r2)); nx, ny = dx / rb, dy / rb; m = 9.; m2 = 9.
            for i in range(len(SEG)):
                if SEG[i, 4] > gr: continue
                f = min(1., (gr - SEG[i, 4]) / .05); ax, ay = SEG[i, 0], SEG[i, 1]; bx, by = (SEG[i, 2] - ax) * f, (SEG[i, 3] - ay) * f; t = min(1., max(0., ((u - ax) * bx + (v - ay) * by) / (bx * bx + by * by + 1e-9))); d = np.sqrt((u - ax - t * bx) ** 2 + (v - ay - t * by) ** 2) * rb
                if d < m: m = d
            gt = np.exp(-(m / 1.25) ** 2) * 3.0 + np.exp(-m / 4.) * .30 * (m < 9)
            nuc = np.exp(-((u + .1) ** 2 + (v - .05) ** 2) / .30) ; fr = (1 - nz) ** 2.6
            l1 = max(0., 1 - ((nx + .36) ** 2 / .055 + (ny + .44) ** 2 / .026)); l1 = min(1., l1 * 2.2); l2 = np.exp(-((nx - .50) ** 2 + (ny - .56) ** 2) / .012) * .5; l3 = max(0., 1 - abs(r - .90) / .05) * max(0., (nx + ny) * .7 + .1) * .55
            br = .14 + 1.0 * nuc * (.50 + .75 * cal) + .32 * fr
            for q in range(3):
                C0 = (1.0, .36 + .42 * cal, .05 + .40 * cal * cal)[q]; W0 = (1.0, .92, .78)[q]; val = C0 * br * (.8 + .9 * cal) + W0 * (l1 * .85 + l2 * .5 + l3) + (1.0, .74, .36)[q] * gt * (.7 + .9 * cal)
                img[py, px, q] += a * (val - img[py, px, q])
                em[min(em.shape[0] - 1, py // Q), min(em.shape[1] - 1, px // Q), q] += a * (C0 * (.18 + .9 * cal * cal) * (.4 + nuc) + (1.0, .6, .22)[q] * gt * .30) / (Q * Q)


class Sim(C.Sim):
    def __init__(s): super().__init__(); s.sola = True; s.mueve(0.); s.ch = np.zeros((0, 6)); N = len(s.x); s.hecho = np.zeros(N, bool); s.prog = np.full(N, 1e9); s.rot = []; s.cola = 0.; s.F = None

    def mueve(s, t):
        th, rho, d = rutas(t); s.th = th; x, y = rho * np.cos(th), rho * np.sin(th); s.vx[0], s.vy[0] = (x - s.x[0]) * 60, (y - s.y[0]) * 60; s.x[0], s.y[0] = x, y; return [th - d[0], th + d[1]]

    def chispas(s, x, y, n, v, vida, dirs=None):
        r = s.r; a = r.uniform(0, 6.283, n) if dirs is None else dirs + r.normal(0, .45, n); q = v * r.gamma(2.2, 1 / 2.2, n); s.ch = np.vstack([s.ch, np.c_[np.full(n, x), np.full(n, y), np.cos(a) * q, np.sin(a) * q, np.full(n, s.t), vida * r.uniform(.4, 1.2, n)]])

    def paso(s):
        t0 = s.t; q = super().paso(); t = s.t
        if t0 < T0 <= t:                                        # los cuatro trozos salen dos a cada lado de las agujas
            l = np.array([-1, -1, 1, 1]); a = s.th + l * .24; o = RHO + np.array([-44, 34, -36, 42]); s.x[:4], s.y[:4] = o * np.cos(a), o * np.sin(a); a = s.th + l * np.array([1.95, 1.0, 1.0, 1.95]); s.vx[:4], s.vy[:4] = 700 * np.cos(a), 700 * np.sin(a)
        s.ch[:, :2] += s.ch[:, 2:4] / 60; s.ch[:, 2:4] *= .955; s.ch[:, 3] += 9; s.ch = s.ch[t - s.ch[:, 4] < s.ch[:, 5]]
        for g, n in ((G1, 26), (G2, 38), (SUELTA, 30)):
            if t0 < g <= t:
                for l in (-1, 1): s.chispas(s.x[0] - np.sin(s.th) * RB * l, s.y[0] + np.cos(s.th) * RB * l, n // 2, 420, .38, np.full(n // 2, s.th if s.r.random() < .5 else s.th + np.pi) + s.r.choice((0, np.pi), n // 2))
        if t >= T0 + 1 / 60 and not s.roto: s.rompe()
        return q

    def golpea(s):
        """En el golpe de k: la primera vez estalla la perla; después, lo que quedó aplastado sin romperse revienta en cascada."""
        if s.k == 1: s.sola = False; s.rp = 26.; s.cal[:4] = 1.2; s.chispas(s.x[0], s.y[0], 230, 780, .75); s.parte(); s.parte(); s.rot.append((s.t, s.x[0]))
        else: s.encola(np.flatnonzero(~s.hecho[:s.n] & (s.prog[:s.n] > 1e8)), False)
        s.hecho[:] = False; s.toca[:] = 0

    def encola(s, q, marca):
        """Las roturas salen de una en una, como una ráfaga: al principio se cuentan, al final son una avalancha."""
        if not len(q): return
        paso = np.interp(np.log2(s.n), [2, 4, 6, 8, 10, 14], [.24, .15, .055, .016, .0035, .0002]); q = s.r.permutation(q); s.cola = max(s.cola, s.t - paso); s.prog[q] = s.cola + paso * (1 + np.arange(len(q))); s.cola = min(s.prog[q].max(), s.t + (1.1 if s.n < 40 else .45)); s.hecho[q] = marca

    def rompe(s):
        n = s.n; s.encola(np.flatnonzero((s.toca[:n] > 0) & ~s.hecho[:n] & (s.prog[:n] > 1e8) & (s.t - s.nac[:n] > .22)), True); s.toca[:n] = 0
        q = np.flatnonzero(s.prog[:n] <= s.t); tope = min(16384, int(4 * 2 ** s.k)); s.prog[q] = 1e9; q = q[:max(0, tope - n)]; m = len(q)
        if not m: return
        s.rot += [(s.t, x) for x in s.x[q]]; falta = 4 * 2 ** s.k / n; trozos = 2 + (falta > 1.7) * (s.k > 2) + (falta > 3) * (s.k > 4) + (falta > 6) * (s.k > 6); f = 190 if n < 200 else 110; a = s.r.uniform(0, 6.283, m)
        if n < 500:
            for i in q[:6]: s.chispas(s.x[i], s.y[i], 16 if n < 70 else 7, 330, .34)
        X, Y, VX, VY = s.x[q].copy(), s.y[q].copy(), s.vx[q] * .6, s.vy[q] * .6
        for p in range(trozos):
            b = a + 2 * np.pi * p / trozos; c, d = np.cos(b), np.sin(b); h = q if p == 0 else np.arange(s.n, min(16384, s.n + m)); g = len(h); s.n = s.n if p == 0 else s.n + g
            s.x[h], s.y[h], s.vx[h], s.vy[h] = (X + c * 1.8)[:g], (Y + d * 1.8)[:g], (VX + c * f)[:g], (VY + d * f)[:g]; s.cal[h] = s.cal[q[:g]]; s.nac[h] = s.t; s.hecho[h] = s.hecho[q[:g]]

    def fondo(s):
        """Engranajes: van al ritmo de la máquina, se atascan cuando la perla aguanta y se iluminan con la luz de las bolas."""
        if s.F is None: s.F = engranajes.Fondo(); s.giro = np.cumsum(marcha(np.arange(int(DUR * 60) + 2) / 60)) / 60; s.giro *= TAU / s.giro[int(round(DUR * 60))]
        t = s.t; e = t - BOOM; n = s.n; cal = np.zeros((96, 54, 3), np.float32); v = float(np.clip((t - DUR + 1.1) / 1.0, 0, 1)); v = v * v * (3 - 2 * v)
        if s.sola: p = np.array([[s.x[0], s.y[0]]]); col = C.cuerpo_negro(np.array([.15 + .75 * grietas(t) + .5 * aprieta(t)])) * 16 * (.5 + grietas(t) + aprieta(t))
        else:
            p = np.c_[s.x[:n], s.y[:n]]; q = np.ones(n) if not s.roto else np.clip(1 - e / s.vida, 0, 1) ** .7 * 1.5; col = C.cuerpo_negro(s.cal[:n] * (1 if not s.roto else .8)) * (q * s.rp ** 2 / 290)[:, None]
        ix, iy = ((p[:, 0] + C.CX) / 20).astype(int), ((p[:, 1] + C.CY) / 20).astype(int); ok = (ix >= 0) & (iy >= 0) & (ix < 54) & (iy < 96); np.add.at(cal, (iy[ok], ix[ok]), col[ok])
        if v: th, rho, _ = rutas(0.); cal[int((rho * np.sin(th) + C.CY) / 20), int((rho * np.cos(th) + C.CX) / 20)] += C.cuerpo_negro(np.array([.15]))[0] * 8 * v
        cal = cv2.GaussianBlur(cal, (0, 0), 3) * .30 + cv2.GaussianBlur(cal, (0, 0), 9) * .75 + cv2.GaussianBlur(cal, (0, 0), 22) * .5; cal = cal / (1 + cal.max(2, keepdims=True) * .55)
        osc = .16 if not s.roto else .16 + .84 * float(np.clip(e / .12, 0, 1)) * (1 - v)
        return s.F.pinta(s.giro[min(len(s.giro) - 1, int(round(t * 60)))], cal, (.105, .165, .30), s.mr if len(s.mr) == 360 and not v else np.full(360, C.R0), osc)

    def dibuja(s, img, em, Q):
        if s.sola:
            t = s.t; p = aprieta(t); w = sum(a * np.sin((t - q) * 46) * np.exp(-(t - q) * 6.5) for q, a in ((G1, .07), (G2, .09), (SUELTA, .19)) if t > q); golpe = sum(np.exp(-(t - q) * 6) for q in (G1, G2, SUELTA) if t > q)
            cal = min(.80, .10 + .22 * grietas(t) + .42 * p ** 1.5 + .30 * golpe + .05 * np.sin(t * 7)); sy = 1 - .17 * p - w; pinta(img, em, s.x[0], s.y[0], s.th, 1 / max(.6, sy) ** .8, sy, grietas(t), cal, 1., Q)
        if len(s.ch):
            c = s.ch; q = np.clip(1 - (s.t - c[:, 4]) / c[:, 5], 0, 1); p = np.c_[c[:, 0] + C.CX, c[:, 1] + C.CY]; g = np.hstack([p, p - c[:, 2:4] / 60 * 1.5]).astype(np.float32); col = (C.cuerpo_negro(.5 + .8 * q) * 1.7 * q[:, None] ** .6).astype(np.float32); n = len(c)
            _lineas(img, g, np.full(n, 2.6, np.float32), col, n); _lineas(em, g / Q, np.full(n, 1., np.float32), col * .7, n)

    def camara(s):
        t = s.t
        if t > C.TC[1]: return None
        z = 1 + .045 * sua(tr(t, .3, G1)) + .04 * sua(tr(t, G1 + .3, G2)) + .20 * tr(t, AP, SUELTA) ** 1.5 * (t < SUELTA) - .0 ; z = z if t < SUELTA else 1.085 + .20 * np.exp(-(t - SUELTA) * 7) + .05 * sua(tr(t, 8.0, T0)); z = z if t < T0 else 1 + .135 * np.exp(-(t - T0) * 3.2)
        a = 15 * sum(np.exp(-(t - q) * 9) * m for q, m in ((G1, .7), (G2, 1.), (SUELTA, .5), (T0, 1.9)) if t >= q) + 3.2 * aprieta(t) ** 2; r = np.random.default_rng(int(t * 60)); j = r.normal(0, 1, 2) * a * .6
        return z, C.CX + s.x[0] * .75 if s.sola else C.CX - 100, C.CY + s.y[0] * .75 if s.sola else C.CY + 170, *j


def pinta(img, em, x, y, th, sx, sy, gr, cal, k, Q): perla(img, em, x + C.CX, y + C.CY, RB, th, sx, sy, SEG, gr, cal, k, Q)
def inicio(img, em, k, Q): th, rho, d = rutas(0.); pinta(img, em, rho * np.cos(th), rho * np.sin(th), th, 1., 1., 0., .10, k, Q)


C.perla_inicio = inicio; C.Sim = Sim; main = C.main


if __name__ == '__main__':
    if sys.argv[1] == 'fotos':
        import cv2; F = [int(round(float(v) * 60)) for v in sys.argv[2].split(',')]; r = main(None, F, fin=max(F) + 1); cv2.imwrite(sys.argv[3], cv2.cvtColor(np.hstack([cv2.resize(v, (540, 960), interpolation=cv2.INTER_AREA) if len(sys.argv) < 5 else v for v in r.values()]), cv2.COLOR_RGB2BGR))
    else: main(sys.argv[1], ini=int(sys.argv[2]), fin=int(sys.argv[3]))
