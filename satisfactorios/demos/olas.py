"""Muestra 4 · OLAS. Trece bolas que botan cada una a su ritmo: se desordenan, forman olas y vuelven a caer todas a la vez.
Termina exactamente como empieza: bucle perfecto."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
import numpy as np, colorsys
from motor import *
import sonido as S

N, DUR, N0 = 13, 20.0, 15                    # la bola i da N0+i botes en DUR segundos
X = np.linspace(84, W - 84, N); SUELO, ALTO, RB = 1420., 940., 31.
COL = np.array([hexa('#%02x%02x%02x' % tuple(int(255 * c) for c in colorsys.hls_to_rgb(h % 1, .60, 1))) for h in np.linspace(.52, 1.08, N)])
FUNDE = (.30 * np.clip(1 - np.arange(H - int(SUELO) - 18) / 330, 0, 1) ** 1.6)[:, None, None].astype(np.float32)
ESC = [57, 60, 62, 64, 67, 69, 72, 74, 76, 79, 81, 84, 86]


def main(sal, fotos=None):
    V = Video(None if fotos else sal + '.mudo.mp4', '#04060d', '#0b1c3c'); res = {}; P = DUR / (N0 + np.arange(N)); alt = ALTO * (.62 + .38 * (P / P[0]))
    ys = lambda tt: SUELO - RB - 11 - alt * 4 * ((tt / P) % 1) * (1 - (tt / P) % 1)
    for f in range(int(DUR * FPS)):
        tt = f / FPS; V.nuevo(); u = (tt / P) % 1; e = u * P; g = np.exp(-e * 7); y = ys(tt)
        V.esferas(X, SUELO * 2 + 40 - y, np.full(N, RB), COL * .9, .0)
        a = int(SUELO) + 18; V.img[a:] = V.fondo[a:] + (V.img[a:] - V.fondo[a:]) * FUNDE   # reflejo que se apaga hacia abajo
        for i in range(N):
            hun = 12 * np.exp(-e[i] * 12) * np.cos(e[i] * 30); a = X[i] - 31, X[i] + 31
            V.lineas([a[0], SUELO + hun, a[1], SUELO + hun], 15, COL[i] * (.28 + .9 * g[i]), .25 + 1.5 * g[i], .1 + .75 * g[i])
            if e[i] < .5:                                      # onda que baja desde la tecla
                q = e[i] / .5; V.lineas([X[i] - 31 - 14 * q, SUELO + 26 + 90 * q, X[i] + 31 + 14 * q, SUELO + 26 + 90 * q], 4, COL[i] * .6 * (1 - q) ** 2, .6, 0)
            for j in range(16):                                # estela
                k = j / 16; ya, yb = ys(tt - (16 - j) * .010)[i], ys(tt - (15 - j) * .010)[i]; V.lineas([X[i], ya, X[i], yb], RB * 1.5 * k + 2, COL[i] * .42 * k ** 2, .22, 0)
        V.lineas(np.c_[X[:-1], y[:-1], X[1:], y[1:]], 2.5, (COL[:-1] + COL[1:]) * .10, .25, 0)
        ap = .20 * np.exp(-np.minimum(u, 1 - u) * P * 30)
        V.esferas(X, y + ap * RB * .8, np.full(N, RB), COL * .9 + .1 * g[:, None], .38 + 0 * u[0], 1 + ap, 1 - ap)
        V.flash = 0.
        if not fotos or any(abs(tt - q) < .5 / FPS for q in fotos):
            o = V.fin()
            if fotos: res[round(tt, 1)] = o.copy()
        else: V.n += 1
    V.cierra(); print('olas', DUR)
    if fotos: return res
    M = S.Mezcla(DUR); nt = int(DUR * S.SR)
    for i in range(N):
        for k in range(N0 + i):
            M.pon(k * P[i], S.marimba(ESC[i] + 12, .9), .50, X[i] / W * 1.4 - .7, .5); M.pon(k * P[i], S.cuerda(ESC[i], 1.3), .22, X[i] / W * 1.4 - .7, .5)
    for k, (b, ch) in enumerate(((45, (57, 60, 64)), (41, (57, 60, 65)), (48, (55, 60, 64)), (43, (55, 59, 62)))):
        M.pon(k * 5, S.colchon(ch, 5, .5), .38, 0, .5); M.pon(k * 5, S.cuerda(b, 3), .55)
    M.pon(0, S.bombo(.6, 44), 1.1)
    M.guarda(sal + '.wav', bucle=True); S.junta(sal + '.mudo.mp4', sal + '.wav', sal + '.mp4')


if __name__ == '__main__': main(sys.argv[1])
