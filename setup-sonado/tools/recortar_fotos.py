"""Quita el fondo blanco (o casi blanco) de fotos de producto y las deja listas para la web.

Uso:  python3 tools/recortar_fotos.py carpeta_con_fotos [--grid FILAS COLUMNAS] [--nombres id1,id2,...]

- Cada foto se guarda en img/fotos/<nombre>.png con fondo transparente y recortada al producto.
- Con --grid se trocea primero una imagen que tenga varios productos en cuadrícula.
- Con --nombres se usan esos ids en orden (si no, se usa el nombre del archivo).
Necesita: pip install pillow numpy scipy
"""
import sys, os, argparse
import numpy as np
from PIL import Image
from scipy import ndimage

OUT = os.path.join(os.path.dirname(__file__), '..', 'img', 'fotos')


def quitar_fondo(img, tol=28):
    a = np.asarray(img.convert('RGB')).astype(np.int16)
    # fondo = píxeles claros y poco saturados conectados con el borde
    claro = (a.min(axis=2) > 255 - tol * 2) & ((a.max(axis=2) - a.min(axis=2)) < tol)
    lab, _ = ndimage.label(claro)
    borde = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    fondo = np.isin(lab, list(borde))
    alpha = np.where(fondo, 0, 255).astype(np.uint8)
    # borde suave
    alpha = ndimage.gaussian_filter(alpha.astype(float), 0.8)
    alpha = np.clip((alpha - 40) * 1.3, 0, 255).astype(np.uint8)
    rgba = np.dstack([a.astype(np.uint8), alpha])
    out = Image.fromarray(rgba, 'RGBA')
    box = out.getbbox()
    return out.crop(box) if box else out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('carpeta')
    ap.add_argument('--grid', nargs=2, type=int)
    ap.add_argument('--nombres')
    ap.add_argument('--max', type=int, default=700, help='lado máximo en píxeles')
    a = ap.parse_args()
    os.makedirs(OUT, exist_ok=True)
    nombres = a.nombres.split(',') if a.nombres else None
    piezas = []
    for f in sorted(os.listdir(a.carpeta)):
        if not f.lower().endswith(('.png', '.jpg', '.jpeg', '.webp')):
            continue
        im = Image.open(os.path.join(a.carpeta, f))
        if a.grid:
            r, c = a.grid
            w, h = im.size
            for i in range(r):
                for j in range(c):
                    piezas.append((f'{os.path.splitext(f)[0]}_{i}_{j}', im.crop((j * w // c, i * h // r, (j + 1) * w // c, (i + 1) * h // r))))
        else:
            piezas.append((os.path.splitext(f)[0], im))
    for k, (nombre, im) in enumerate(piezas):
        if nombres and k < len(nombres):
            nombre = nombres[k]
        res = quitar_fondo(im)
        res.thumbnail((a.max, a.max))
        dest = os.path.join(OUT, nombre + '.png')
        res.save(dest, optimize=True)
        print('ok', dest, res.size)
    print('\nAñade los ids a js/fotos.js para que la web los use.')


if __name__ == '__main__':
    main()
