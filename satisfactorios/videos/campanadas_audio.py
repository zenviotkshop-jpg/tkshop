"""Banda sonora de Las doce campanadas: campana tubular, vibráfono con arco, kalimba, copas, bombo, gong y tambor de océano."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
import numpy as np, campanadas as V, reales as R

D = V.main(None); v, n, toq, w = (np.array(D[k]) for k in ('v', 'n', 'toq', 'w')); M = R.Mezcla(V.DUR); r = np.random.default_rng(4); TC, BOOM = V.TC, V.BOOM
# todas llevan un do, la nota de la campana: C C Am F C/E Dm7 Am F Fm Ab Fm Gsus
AC = [(48, 55, 64, 74), (48, 55, 64, 67), (45, 52, 60, 64), (41, 57, 60, 67), (52, 60, 67, 74), (50, 57, 60, 65), (45, 52, 60, 71), (41, 57, 64, 69), (41, 56, 60, 67), (44, 56, 60, 63), (41, 53, 60, 68), (43, 55, 62, 72)]
ini = np.r_[0., TC[:-1]]
for k, ch in enumerate(AC):                                           # colchón de vibráfono con arco: respira con cada vuelta
    d = TC[k] - ini[k]
    for j, m in enumerate(ch): M.pon(ini[k] - (.0 if k == 0 else .12), R.nota('arco', max(57, m + (12 if m < 45 else 0))), -26 + k * .5 - 2.5 * (j == 3), (-.5, .3, -.15, .55)[j], -9, corta=d + 1.3, ataque=.55, suelta=1.2)
    M.pon(ini[k], R.nota('vibra', ch[0] + (12 if ch[0] < 41 else 0)), -20 + k * .4, 0, -12)
for k, t in enumerate(TC):                                            # la campana
    fz = k / 11
    M.pon(t, R.carga('chimes_C4_ff_rr2'), -8 + 4 * fz, .08, -8)
    M.pon(t, R.carga('wood_click_f_rr1'), -15, 0, -10)            # el seco del choque
    M.pon(t, R.carga('chimes_C3_f_rr1' if k > 3 else 'chimes_C3_pp_rr2'), -15 + 7 * fz, -.1, -8)
    M.pon(t, R.carga('BDrumNew_hit_v2_rr1_Sum' if k < 7 else 'BDrumNew_hit_v5_rr1_Sum'), -12 + 7 * fz, 0, -16)
    if k >= 8: M.pon(t, R.carga('gong_p'), -33 + 3 * (k - 8), 0, -10, corta=4, ataque=.3, suelta=2)
    # la duplicación: un puñado de láminas de kalimba, cada vez más
    ch = AC[min(k + 1, 11)]; c = min(2 + k, 9)
    if k < 11:
        for j in range(c): m = ch[j % 4] + 12 * (1 + (j // 4) % 2); M.pon(t + .07 + j * r.uniform(.035, .06), R.nota('kalimba', min(m, 83)), -21 - 1.1 * j + r.uniform(-1.5, 1), r.uniform(-.6, .6), -10)
ult = -1.                                                              # toques sueltos contra la membrana, mientras se distinguen
for f in np.flatnonzero(toq):
    t = f / 60; k = int(np.searchsorted(TC, t, 'right'))
    if t < TC[0] or k > 7 or t - ult < .13 + .03 * k: continue
    ult = t; m = AC[k][r.integers(4)] + 12; M.pon(t, R.nota('kalimba', m if m > 58 else m + 12), -24 - k + r.uniform(-3, 1), r.uniform(-.7, .7), -8)
for q in (0, 1):                                                       # el mecanismo: un tic cada vez que una aguja pasa por una hora
    a = np.floor((np.unwrap(w[:int(TC[-1] * 60), q]) + np.pi / 2) / (np.pi / 6)); c = np.flatnonzero(np.abs(np.diff(a)) == 1); prev = -9
    for i in c:
        if i - prev < 5: continue
        prev = i; M.pon(i / 60, R.filtro(R.carga(f'wood_click_pp_rr{r.integers(1, 4)}'), 900, 'high'), -27 + r.uniform(-2, 1), (-.35, .35)[q], -13)
# miles de partículas: bolitas rodando dentro de un tambor de océano; el volumen es la velocidad real de la simulación
g = np.log2(n) / 14; e = np.clip(v / 480, 0, 1.6) ** 1.5 * np.clip((g - .28) / .72, 0, 1) ** 1.3; dentro = np.arange(len(e)) / 60 < BOOM - .09; e = np.convolve(e, np.ones(7) / 7, 'same')
M.cama(R.carga('OceanDrum_Sus_3_Mid'), e * dentro, -7, -14)
tt = np.arange(len(e)) / 60 - BOOM; M.cama(R.carga('OceanDrum_Sus_2_Mid'), np.where(tt > 0, np.exp(-tt * .95) * np.clip(tt / .03, 0, 1), 0), 1, -8)
# estallido
M.pon(BOOM, R.carga('BDrumNew_hit_v7_rr1_Sum'), 7, 0, -8); M.pon(BOOM + .004, R.carga('BDrumNew_hit_v7_rr2_Sum'), 4, 0, -6); M.pon(BOOM, R.carga('gong_2_mp'), -3, 0, -8, corta=6, suelta=3)
M.pon(BOOM + .1, R.carga('windchimes_desc1'), -9, .2, -6); M.pon(BOOM + .9, R.carga('windchimes_slowDesc1'), -17, -.4, -5, corta=5, suelta=2)
for j, m in enumerate((48, 55, 64, 67, 74)): M.pon(BOOM + .05, R.nota('arco', max(m, 57)), -16, (-.5, .3, -.1, .5, 0)[j], -6, corta=5.6, ataque=.35, suelta=2.6)
for j, (t, m) in enumerate(((1.15, 76), (1.9, 79), (2.75, 74), (3.7, 72))): M.pon(BOOM + t, R.nota('vibra', m), -12 - j, (-.2, .25)[j % 2], -5)
M.guarda(sys.argv[1], 3.4, bucle=True, lufs=-16, comp=.18)
