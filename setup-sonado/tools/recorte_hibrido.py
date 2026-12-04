"""Recorte híbrido: fondo = blanco conectado con el borde (flood fill) ∩ lo que rembg considera fondo."""
import numpy as np
from PIL import Image
from scipy import ndimage
from rembg import new_session, remove
SES = new_session('isnet-general-use')
def recortar(im, thr=244):
    a = np.asarray(im).astype(np.int16); H, W = a.shape[:2]
    white = a.min(axis=2) >= thr
    lab, n = ndimage.label(white)
    edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bg_flood = np.isin(lab, list(edge))
    borde = np.concatenate([white[0], white[-1], white[:, 0], white[:, -1]]).mean()
    rb = np.asarray(remove(im, session=SES, only_mask=True, post_process_mask=True)) > 127
    soft = np.asarray(remove(im, session=SES, only_mask=True)).astype(float)
    rb0 = ndimage.binary_dilation(rb, iterations=2) & (np.asarray(remove(im, session=SES, only_mask=True)) > 60)
    if borde > 0.85:
        # sombras de suelo: gris claro neutro pegado al fondo, solo en la parte baja
        mn, mx = a.min(axis=2), a.max(axis=2)
        shadowish = (mn >= 212) & ((mx - mn) <= 10) & ~rb0
        rows = np.arange(H)[:, None] >= int(H * 0.55)
        cand = (shadowish & rows) | bg_flood
        lab2, _ = ndimage.label(cand)
        seeds = set(np.unique(lab2[bg_flood])) - {0}
        bg_flood = np.isin(lab2, list(seeds))
        rb = rb & ~(bg_flood & ~ndimage.binary_erosion(rb, iterations=6))
        fg = ~bg_flood
        fg = ndimage.binary_opening(fg, iterations=1)
        # unir con rembg para no perder nada que rembg sí vea
        fg = fg | rb
    else:
        fg = rb
    l2, n2 = ndimage.label(fg)
    if n2 == 0: return None, 0, borde
    sizes = ndimage.sum(fg, l2, range(1, n2 + 1))
    keep = np.isin(l2, [i + 1 for i, s in enumerate(sizes) if s >= sizes.max() * 0.2])
    keep = ndimage.binary_fill_holes(keep) if borde > 0.85 else keep
    if borde > 0.85:
        # borde suave: anti-alias con la distancia al blanco
        dist = (255 - a.min(axis=2)).clip(0, 40) / 40.0
        alpha = np.where(keep, 255, 0).astype(float)
        edgez = keep & ~ndimage.binary_erosion(keep, iterations=1)
        alpha[edgez] = np.maximum(dist[edgez] * 255, soft[edgez])
    else:
        alpha = np.where(ndimage.binary_dilation(keep, iterations=3), soft, 0)
    rgba = Image.fromarray(np.dstack([a.astype(np.uint8), alpha.clip(0, 255).astype(np.uint8)]), 'RGBA')
    box = rgba.getbbox()
    nk = len([s for s in sizes if s >= sizes.max() * 0.2])
    return rgba.crop(box), nk, borde
if __name__ == '__main__':
    import sys, os
    out = sys.argv[2]; os.makedirs(out, exist_ok=True)
    for f in sys.argv[3:]:
        im = Image.open(os.path.join(sys.argv[1], f + '.jpg')).convert('RGB')
        cut, nk, b = recortar(im)
        cut.save(f'{out}/{f}.png'); print(f, nk, round(b, 2), cut.size)
