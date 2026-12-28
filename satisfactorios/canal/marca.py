"""Foto de perfil y banner del canal, hechos con la misma máquina que los vídeos: perla, agujas de latón y brasas."""
import sys, os; A = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [os.path.join(A, '..'), os.path.join(A, '..', 'videos')]
import numpy as np, cv2, campanadas as C, petrik as P
from motor import _lineas
from PIL import Image, ImageDraw, ImageFont

r = np.random.default_rng(1); ru = cv2.GaussianBlur(r.normal(0, 1, (256, 256)).astype(np.float32), (0, 0), .7); ru = (ru / ru.std() * .22 + .5).astype(np.float32)
def revela(img, em, W, H, Q, gan=1.):
    hal = sum(cv2.GaussianBlur(em, (0, 0), g * W / 1080) * k for g, k in ((1.6, .5), (5, .36), (16, .30), (52, .26))); hal = cv2.resize(hal, (W, H), interpolation=cv2.INTER_CUBIC) * gan
    out = np.empty((H, W, 3), np.uint8); C.revela(img, np.maximum(hal, 0).astype(np.float32), ru, np.ones((H, W), np.float32), out, 0, 0, np.zeros(3)); return out


def perfil(sal):
    """La perla agrietada, a punto de romperse entre dos agujas de latón. Una sola forma: se lee hasta a 48 píxeles."""
    N = 1600; Q = 4; img = np.zeros((N, N, 3), np.float32); em = np.zeros((N // Q, N // Q, 3), np.float32); c = N / 2; R = 560.
    y, x = np.mgrid[0:N, 0:N].astype(np.float32); u, v = (x - c) / R, (y - c) / (R * 1.03); q = np.sqrt(u * u + v * v); m = np.clip((1 - q) * R + .5, 0, 1); nz = np.sqrt(np.clip(1 - q * q, 0, 1))
    nuc = np.exp(-(u * u + v * v) / .34); fr = (1 - nz) ** 2.2; b = .10 + 1.05 * nuc + .42 * fr; col = np.stack([b, b * (.20 + .34 * nuc), b * (.012 + .07 * nuc)], -1)
    dx = np.full((N, N), 1e3, np.float32); S = grietas(); L = np.full((N, N), 255, np.uint8)
    for x1, y1, x2, y2, g in S: k = np.full((N, N), 255, np.uint8); cv2.line(k, (int((c + x1 * R) * 8), int((c + y1 * R) * 8)), (int((c + x2 * R) * 8), int((c + y2 * R) * 8)), 0, 1, cv2.LINE_8, 3); dx = np.minimum(dx, cv2.distanceTransform(k, cv2.DIST_L2, 5) - g)
    gt = np.clip(1.2 - dx, 0, 1)[..., None] * np.array([3.2, 2.5, 1.5]) + np.exp(-np.clip(dx, 0, 99) / 17)[..., None] * np.array([1.1, .42, .05])
    nx, ny = u, v; ang = np.arctan2(ny, nx); ven = np.exp(-((q - .74) / .075) ** 4 - ((ang + 2.25) / .36) ** 4); bor = np.exp(-((q - .945) / .022) ** 2) * np.clip((nx * .6 + ny * .8), 0, 1)
    col = col + gt + ven[..., None] * np.array([1., .90, .74]) * .75 + bor[..., None] * np.array([1., .75, .42]) * .9
    img += (m[..., None] * col).astype(np.float32); em += cv2.resize((m[..., None] * (np.stack([nuc * .5 + .10, nuc * .16 + .025, nuc * .015], -1) + gt * .12)).astype(np.float32), (N // Q, N // Q), interpolation=cv2.INTER_AREA)
    luz = cv2.GaussianBlur(em, (0, 0), 14) * 1.2 + cv2.GaussianBlur(em, (0, 0), 50)
    for a, px in ((0., -260.), (np.pi, N + 260.)): punta(img, luz, a, px, c, R, Q)
    o = revela(img, em, N, N, Q); cv2.imwrite(sal, cv2.cvtColor(cv2.resize(o, (1024, 1024), interpolation=cv2.INTER_AREA), cv2.COLOR_RGB2BGR))


def grietas():
    """Grietas gruesas que nacen donde aprietan las agujas."""
    r = np.random.default_rng(34); S = []
    def rama(x, y, a, g, n):
        for _ in range(n):
            l = r.uniform(.13, .22); x2, y2 = x + np.cos(a) * l, y + np.sin(a) * l
            if np.hypot(x2, y2) > .93 or g < 2.6: return
            S.append((x, y, x2, y2, g)); x, y = x2, y2; a += r.normal(0, .55); g *= .86
            if r.random() < .36: rama(x, y, a + r.choice((-1, 1)) * r.uniform(.6, 1.1), g * .7, n - 1)
    for x, a in ((-.97, 0.), (.97, np.pi)):
        for d in (-.62, .0, .58): rama(x, 0., a + d, 12.5, 6)
    return S


def punta(img, luz, a, px, cy, R, Q):
    """Punta de aguja de latón que entra por un lado y toca la perla."""
    N = img.shape[0]; y, x = np.mgrid[0:N, 0:N].astype(np.float32); s = 1 if a == 0 else -1; l = (x - px) * s; L = N / 2 - R + 260 + 14; t = y - cy; z = np.clip(l / L, 0, 1); an = 150 * (1 - z) ** .9 + 3; m = np.clip(an - np.abs(t) + .5, 0, 1) * (l < L)
    env = np.where(t < 0, .95, .16) + np.clip(1 - np.abs(t) / 4, 0, 1) * .5 + np.clip(1 - np.abs(an - np.abs(t)) / 6, 0, 1) * .3; q = luz[np.clip(((y + np.sign(t) * 24) / Q).astype(int), 0, luz.shape[0] - 1), (x / Q).astype(int)]; alb = np.array([1., .56, .19]); img += (m[..., None] * (alb * env[..., None] * (.55 + .45 * z[..., None]) + alb * q * .7 - img)).astype(np.float32)


def banner(sal, texto):
    """2560x1440. En el móvil solo se ve la franja central de 1546x423: ahí va el nombre; alrededor, el estallido."""
    W, H = 2560, 1440; Q = 4; img = np.zeros((H, W, 3), np.float32); em = np.zeros((H // Q, W // Q, 3), np.float32); r = np.random.default_rng(7); n = 8500
    a = r.uniform(0, 2 * np.pi, n); d = .30 + r.gamma(2.6, .24, n); x, y = np.cos(a) * d * 1500, np.sin(a) * d * 900; u = np.hypot(x, y)
    # el centro queda despejado con un borde suave, y las brasas crecen y se aceleran hacia fuera
    el = np.sqrt((x / 860) ** 2 + (y / 330) ** 2); ok = r.random(n) < np.clip((el - .86) / .55, 0, 1) ** 1.4; x, y, d, u = x[ok], y[ok], d[ok], u[ok]; n = len(x); q = r.random(n); v = 380 + u * 1.5
    C.luces(img, em, x, y, x / u * v, y / u * v, C.cuerpo_negro(.02 + .75 * q ** 2.2) * (.35 + 1.5 * q[:, None] ** 2).astype(np.float32), 1.3 + 4.2 * r.random(n) ** 2 * (.5 + d), n, Q, W / 2, H / 2, 1 / 60 * 1.3)
    f = ImageFont.truetype(os.path.join(A, 'Unbounded.ttf'), 178)
    try: f.set_variation_by_axes([700])
    except OSError: pass
    c = Image.new('L', (W, H)); D = ImageDraw.Draw(c); b = D.textbbox((0, 0), texto, font=f); D.text((W / 2 - (b[0] + b[2]) / 2, H / 2 - (b[1] + b[3]) / 2), texto, font=f, fill=255); m = np.asarray(c, np.float32)[..., None] / 255; print('ancho del nombre', b[2] - b[0])
    yy = np.arange(H, dtype=np.float32)[:, None, None]; k = np.clip((yy - (H / 2 - 80)) / 160, 0, 1); lat = np.array([1., .54, .15]) * (1.0 - .72 * k) + np.array([1., .8, .5]) * .55 * np.exp(-((k - .42) / .05) ** 2); dt = cv2.distanceTransform((np.asarray(c) > 128).astype(np.uint8), cv2.DIST_L2, 5)[..., None]; lat = lat + np.array([1., .85, .6]) * .5 * np.exp(-((dt - 2) / 1.6) ** 2)
    img = (img * (1 - m) + lat * m).astype(np.float32); em += cv2.resize((m[..., 0]), (W // Q, H // Q), interpolation=cv2.INTER_AREA)[..., None] * np.array([1., .45, .10], np.float32) * .13
    o = revela(img, em, W, H, Q, .9); cv2.imwrite(sal, cv2.cvtColor(o, cv2.COLOR_RGB2BGR), [cv2.IMWRITE_JPEG_QUALITY, 95])


# python3 marca.py [NOMBRE ...] : el primero es el elegido (banner.jpg); los demás, opciones por si está cogido
if __name__ == '__main__':
    perfil(os.path.join(A, 'perfil.png'))
    for i, n in enumerate(sys.argv[1:] or ['KRAKORB']): banner(os.path.join(A, 'banner.jpg' if i == 0 else f'banner_{n.lower()}.jpg'), n)
