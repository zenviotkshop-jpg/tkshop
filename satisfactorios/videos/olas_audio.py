"""Banda sonora de Olas: cada bote toca su lámina de marimba de verdad; el arco sobre el vibráfono da el fondo."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
import numpy as np, olas as V, reales as R
M = R.Mezcla(V.DUR); r = np.random.default_rng(6); NOT = [48, 55, 60, 62, 64, 67, 69, 72, 76]
gol = [(k * V.PER[i], i) for i in range(V.N) for k in range(V.N0 + i)]; T = np.array([g[0] for g in gol])
for t, i in gol:
    junto = int((np.abs((T - t + 14) % 28 - 14) < .03).sum()); m = NOT[i]; p = (i / 8 - .5) * 1.3; fz = r.uniform(-2.2, 1) - 1.1 * max(0, junto - 2)
    dt = r.uniform(0, .006); M.pon(t + dt, R.nota('marimba', m), -7 + fz - .35 * i, p, -11)
    M.pon(t + dt, R.nota('vibra', m + 12 if m < 65 else m), -21 + fz, p * .8, -9, corta=2.4, suelta=1.4)
    M.pon(t, R.filtro(R.carga(f'wood_click_pp_rr{r.integers(1, 4)}'), 1500, 'high'), -27 + fz, p, -14)
    if junto >= 4: M.pon(t, R.nota('kalimba', m + 12 if m < 70 else m), -22 + fz, -p, -7)
for k, ch in enumerate(((48, 60, 67, 74), (45, 60, 64, 67), (53, 60, 65, 69), (55, 62, 67, 72))):
    for j, m in enumerate(ch): M.pon(k * 7 - .3 if k else 0, R.nota('arco', m + 12 if m < 57 else m), -23 - 2 * (j == 3), (-.5, .4, -.2, .6)[j], -7, corta=8.2, ataque=1.4, suelta=2.4)
    M.pon(k * 7, R.nota('marimba', ch[0]), -11, 0, -12)
M.pon(0, R.carga('BDrumNew_hit_v2_rr1_Sum'), -14, 0, -12); M.pon(14, R.carga('BDrumNew_hit_v2_rr1_Sum'), -18, 0, -12)
M.guarda(sys.argv[1], 1.9, bucle=True, lufs=-15.5)
