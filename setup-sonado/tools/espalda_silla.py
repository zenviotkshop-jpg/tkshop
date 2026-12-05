"""Genera la vista trasera de una silla a partir de su recorte frontal."""
import numpy as np, sys, os
from PIL import Image, ImageFilter
from scipy import ndimage
def espalda(cut):
    im = cut.convert('RGBA').transpose(Image.FLIP_LEFT_RIGHT)
    a = np.asarray(im).astype(float); al = a[:, :, 3] > 128
    H, W = al.shape
    # dónde empieza la base: la fila más estrecha por debajo del asiento (columna de gas)
    widths = al.sum(axis=1)
    rows = np.arange(H)
    lo, hi = int(H * 0.55), int(H * 0.85)
    gas = lo + int(np.argmin(widths[lo:hi] + (widths[lo:hi] == 0) * 1e9))
    top = np.zeros(H, bool); top[:gas] = True
    reg = al & top[:, None]
    rgb = a[:, :, :3]
    # color base: mediana de la mitad superior
    base = np.median(rgb[reg], axis=0)
    lum = rgb.mean(axis=2)
    # sombreado suave (forma del respaldo sin detalles)
    m = reg.astype(float)
    k = max(6, W // 14)
    blur = ndimage.gaussian_filter(lum * m, k) / np.maximum(ndimage.gaussian_filter(m, k), 1e-3)
    shade = (blur - blur[reg].mean()) / 255.0
    # luz desde arriba e iluminación de borde
    dist = ndimage.distance_transform_edt(reg)
    rim = np.clip(1 - dist / (W * 0.035), 0, 1)
    vert = (0.5 - rows / max(1, gas))[:, None] * 0.10
    fabric = (np.random.default_rng(1).normal(0, 1, (H, W)) * 2.2)
    fabric = ndimage.gaussian_filter(fabric, 0.7)
    out = base[None, None, :] * (1 + shade[:, :, None] * 0.9 + vert[:, :, None]) + rim[:, :, None] * 26 + fabric[:, :, None]
    # costura central vertical suave
    cx = int(np.median(np.where(reg)[1])) if reg.any() else W // 2
    seam = np.exp(-((np.arange(W) - cx) ** 2) / (2 * (W * 0.006) ** 2))[None, :] * (rows < gas * 0.75)[:, None]
    out -= seam[:, :, None] * 14
    # panel trasero: interior más oscuro y liso con un borde de luz; los laterales conservan su color real
    band = W * 0.075
    inner = reg & (dist > band)
    base2 = np.percentile(rgb[reg], 35, axis=0)
    pshade = 1 + shade * 0.55 + vert
    panel = base2[None, None, :] * pshade[:, :, None] * 0.92 + fabric[:, :, None]
    edge = reg & (dist > band - 1.6) & (dist <= band + 1.2)
    res = rgb.copy()
    side = reg & ~inner
    sm = ndimage.gaussian_filter(rgb, (1.2, 1.2, 0))
    res[side] = sm[side] * 0.85 + out[side] * 0.15
    res[inner] = panel[inner]
    res[edge] = np.minimum(255, res[edge] * 1.25 + 12)
    res -= seam[:, :, None] * 10 * inner[:, :, None]
    # mezcla suave en el corte con la base
    o = np.dstack([res.clip(0, 255), a[:, :, 3]]).astype(np.uint8)
    return Image.fromarray(o, 'RGBA')
if __name__ == '__main__':
    src, dst = sys.argv[1], sys.argv[2]
    for pid in sys.argv[3:]:
        espalda(Image.open(f'{src}/{pid}.webp')).save(f'{dst}/{pid}.png')
