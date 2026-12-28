"""Hoja de fotogramas para revisar una muestra sin renderizarla entera: python fotos.py corazon 2,8,14"""
import sys, importlib, numpy as np, cv2, time
t = time.time(); m = importlib.import_module(sys.argv[1]); r = m.main('/dev/null', [float(x) for x in sys.argv[2].split(',')])
cv2.imwrite(sys.argv[3], cv2.cvtColor(np.hstack([cv2.resize(v, (480, 853), interpolation=cv2.INTER_AREA) for v in r.values()]), cv2.COLOR_RGB2BGR)); print(sys.argv[1], list(r), round(time.time() - t, 1), 's')
