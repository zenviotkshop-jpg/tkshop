"""Sonidos hechos desde cero (sin muestras ni canciones de nadie) y mezcla sincronizada con la simulación."""
import subprocess, wave
import numpy as np
from scipy.signal import fftconvolve, butter, sosfilt

SR = 48000
_r = np.random.default_rng(7)


def T(d): return np.arange(int(d * SR)) / SR
def nota(m): return 440 * 2 ** ((m - 69) / 12)
def filtro(x, f, tipo): return sosfilt(butter(2, f, tipo, fs=SR, output='sos'), x)
def _suave(x, a=.002, b=.02):
    n, m = int(a * SR), int(b * SR); x = x.copy()
    x[:n] *= np.linspace(0, 1, n); x[-m:] *= np.linspace(1, 0, m); return x


def marimba(m, d=.9):
    f, t = nota(m), T(d)
    return _suave(np.sin(2*np.pi*f*t)*np.exp(-t*7) + .35*np.sin(2*np.pi*f*3.98*t)*np.exp(-t*22) + .10*np.sin(2*np.pi*f*9.2*t)*np.exp(-t*50))
def campana(m, d=1.8):
    f, t = nota(m), T(d)
    return _suave(sum(a*np.sin(2*np.pi*f*k*t)*np.exp(-t*q) for k, a, q in ((1, 1, 2.8), (2.01, .5, 4), (3.02, .25, 6), (5.4, .12, 11))))
def cuerda(m, d=1.6):
    f, t = nota(m), T(d)
    return _suave(filtro(sum(np.sin(2*np.pi*f*k*t + k)/k**1.25*np.exp(-t*(1.6+.8*k)) for k in range(1, 9)), 3800, 'low'))
def colchon(ms, d, a=.25):
    t = T(d); x = 0
    for m in ms:
        for det in (-.06, .05):
            x = x + sum(np.sin(2*np.pi*nota(m+det)*k*t + k*m)/k**1.8 for k in range(1, 6))
    return _suave(filtro(x/len(ms)/2, 1800, 'low'), min(a, d*.4), min(.5, d*.5))
def bombo(d=.35, f=52, golpe=1.):
    t = T(d); fr = f + 130*np.exp(-t*38)
    return _suave(np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-t*11) + golpe*.25*filtro(_r.normal(0, 1, len(t)), 2500, 'low')*np.exp(-t*180), .001)
def tic(m=96, d=.09):
    t = T(d); return _suave(np.sin(2*np.pi*nota(m)*t)*np.exp(-t*70), .001, .01)
def charles(d=.06):
    t = T(d); return _suave(filtro(_r.normal(0, 1, len(t)), 7500, 'high')*np.exp(-t*75), .001, .01)
def palma(d=.18):
    t = T(d); return _suave(filtro(filtro(_r.normal(0, 1, len(t)), 900, 'high'), 5200, 'low')*np.exp(-t*24), .001)
def cristal(d=1.1, n=26):
    x = np.zeros(int(d*SR))
    for _ in range(n):
        q = tic(_r.uniform(94, 118), .22)*_r.uniform(.2, 1); i = int(_r.exponential(.13)*SR)
        if i + len(q) < len(x): x[i:i+len(q)] += q
    t = T(d); return x*.6 + .5*filtro(_r.normal(0, 1, len(t)), 5000, 'high')*np.exp(-t*16)
def subida(d):
    t = T(d); u = t/d; fr = 180*2**(3.2*u**1.4)
    x = .25*np.sin(2*np.pi*np.cumsum(fr)/SR) + .55*filtro(_r.normal(0, 1, len(t)), 1500, 'high')*u**2
    return _suave(x*u**1.6, .01, .004)
def explosion(d=2.6):
    t = T(d); fr = 38 + 90*np.exp(-t*9); n = _r.normal(0, 1, len(t))
    return _suave(1.2*np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-t*2.4) + .8*filtro(n, 900, 'low')*np.exp(-t*3.2) + .3*filtro(n, 3000, 'high')*np.exp(-t*9), .001, .2)


class Mezcla:
    def __init__(s, dur): s.x = np.zeros((int((dur + .01) * SR), 2)); s.env = np.zeros_like(s.x); s.dur = dur

    def pon(s, t, y, vol=1., pan=0., eco=.25):
        i = int(t * SR)
        if i < 0 or i >= len(s.x): return
        y = y[:len(s.x) - i]
        for c, g in enumerate((np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4))):
            s.x[i:i+len(y), c] += y * vol * g * 1.41; s.env[i:i+len(y), c] += y * vol * g * eco * 1.41

    def guarda(s, wav, bucle=False, lufs=-14.):
        t = T(2.2); r = np.random.default_rng(3)
        for c in range(2):
            ir = filtro(r.normal(0, 1, len(t)), 5000, 'low') * np.exp(-t * 3.4); ir /= np.sqrt((ir**2).sum())
            w = fftconvolve(s.env[:, c], ir)
            if bucle: w[:len(w)-len(s.x)] += w[len(s.x):]        # la cola del eco entra por el principio
            s.x[:, c] += w[:len(s.x)] * .9
        x = s.x
        k = 10 ** ((lufs + 1.5) / 20) / (np.sqrt((x**2).mean()) + 1e-9) * .75
        x = np.tanh(x * k * .9) / .95
        if not bucle: x[-int(.25*SR):] *= np.linspace(1, 0, int(.25*SR))[:, None]
        with wave.open(wav, 'wb') as f:
            f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR)
            f.writeframes((np.clip(x, -.98, .98) * 32767).astype('<i2').tobytes())


def junta(mudo, wav, sal):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', mudo, '-i', wav, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
                    '-shortest', '-movflags', '+faststart', sal], check=True)
