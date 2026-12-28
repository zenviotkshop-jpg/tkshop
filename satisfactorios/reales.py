"""Sonidos GRABADOS (instrumentos reales de la Versilian Community Sample Library, licencia CC0) y mezcla con sala.
Nada de síntesis: cada nota es una grabación, afinada como mucho unos semitonos."""
import os, re, glob, subprocess, wave
import numpy as np
from scipy.signal import fftconvolve, butter, sosfilt, resample_poly
from scipy.interpolate import interp1d

SR = 48000
AQUI = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sonidos')
VCSL = os.environ.get('VCSL', '/home/user/sgossner/vcsl')
N_ = dict(C=0, D=2, E=4, F=5, G=7, A=9, B=11)
_mem = {}


def midi(s):
    m = re.fullmatch(r'([A-G])(#?)(-?\d)', s); return N_[m[1]] + (m[2] == '#') + 12 * (int(m[3]) + 1)


def carga(patron):
    """Lee una grabación por un trozo de su nombre. La primera vez la recorta y la guarda en sonidos/."""
    if patron in _mem: return _mem[patron]
    loc = os.path.join(AQUI, patron + '.flac')
    if not os.path.exists(loc):
        f = [x for x in glob.glob(VCSL + '/**/*.wav', recursive=True) if os.path.basename(x) == patron + '.wav']
        assert len(f) == 1, (patron, f)
        r = subprocess.run(['ffmpeg', '-v', 'error', '-i', f[0], '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
        x = np.frombuffer(r, np.float32).reshape(-1, 2).astype(float); e = np.abs(x).max(1)
        i = max(0, int(np.argmax(e > e.max() * .02)) - 96)
        fin = len(e) - int(np.argmax(e[::-1] > e.max() * .0012)); x = x[i:min(fin, i + 14 * SR)].copy(); x /= e.max() * 1.05
        n = min(len(x) // 4, SR // 4); x[-n:] *= np.linspace(1, 0, n)[:, None] ** 2; x[:48] *= np.linspace(0, 1, 48)[:, None]
        os.makedirs(AQUI, exist_ok=True)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-i', '-', '-sample_fmt', 's16', loc], input=x.astype(np.float32).tobytes(), check=True)
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', loc, '-f', 'f32le', '-'], capture_output=True).stdout
    _mem[patron] = np.frombuffer(r, np.float32).reshape(-1, 2).astype(float)
    return _mem[patron]


def afina(x, semis):
    """Cambia la altura como una cinta (más agudo = más corto), igual que en un sampler."""
    if abs(semis) < .01: return x
    k = 2 ** (semis / 12); t = np.arange(0, len(x) - 1, k); i = t.astype(int); f = (t - i)[:, None]
    return x[i] * (1 - f) + x[i + 1] * f


FAM = dict(
    kalimba=('Mbira6_Normal_MainSpirit_%s_vl3_rr2', ['B2_k8', 'C#3_k7', 'D#3_k6', 'F#3_k5', 'G#3_k4', 'B3_k3', 'C#4_k2', 'D#4_k13', 'F#4_k14', 'A4_k1', 'B4_k15']),
    vibra=('Vibes_soft_%s_rr1_Main', ['F2_v1', 'A2_v1', 'G3_v1', 'B3_v1', 'D4_v1', 'F4_v1', 'A4_v1', 'C5_v1', 'E5_v1']),
    vibra2=('Vibes_soft_%s_rr1_Main', ['F2_v2', 'A2_v2', 'C3_v2', 'E3_v2', 'G3_v2', 'B3_v2', 'D4_v2', 'F4_v2', 'A4_v2', 'C5_v2', 'E5_v2']),
    arco=('Vibes_bowed_%s_rr1_Main', ['A2', 'E3', 'G3', 'D4', 'A4', 'E5']),
    marimba=('Marimba_hit_Outrigger_%s_01', ['F1_soft', 'C2_soft', 'G2_soft', 'B2_soft', 'F3_soft', 'C4_soft', 'G4_soft', 'B4_soft', 'F5_soft', 'C6_soft']),
    marimba2=('Marimba_hit_Outrigger_%s_01', ['F1_med', 'C2_med', 'G2_med', 'B2_med', 'F3_med', 'C4_med', 'G4_med', 'B4_med', 'F5_med', 'C6_med']),
    copa=('glass%s_Main', ['1_D#4_Slow_1', '2_F#4_Slow_1', '3_A#4_Slow_1', '4_D5_Slow_2']))
# Medido: estas grabaciones suenan una octava por encima de lo que dice su nombre, y algunas están algo desafinadas.
FINO = {'B2_k8': -.09, 'C#3_k7': .2, 'D#3_k6': .09, 'F#3_k5': .16, 'G#3_k4': .44, 'B3_k3': .18, 'C#4_k2': .2, 'D#4_k13': .27, 'F#4_k14': .36,
        'A4_k1': -.36, 'B4_k15': -11.8, '1_D#4_Slow_1': .29, '2_F#4_Slow_1': -.1, '3_A#4_Slow_1': .56, '4_D5_Slow_2': .05}


def nota(fam, m):
    """Toca la nota midi m con la grabación más cercana de esa familia."""
    p, v = FAM[fam]; op = []
    for q in v: r = midi(re.search(r'[A-G]#?\d', q)[0]) + 12 + FINO.get(q, 0); op.append((abs(r - m), r, q))
    _, b, s = min(op); k = (fam, m)
    if k not in _mem: _mem[k] = afina(carga(p % s), m - b)
    return _mem[k]


def filtro(x, f, tipo, orden=2): return sosfilt(butter(orden, f, tipo, fs=SR, output='sos'), x, axis=0)


def sala(dur=3.2, brillo=5200, seed=5):
    """Respuesta de una sala grande: primeras reflexiones sueltas y cola que pierde agudos."""
    r = np.random.default_rng(seed); n = int(dur * SR); t = np.arange(n) / SR; ir = np.zeros((n, 2))
    for c in range(2):
        z = r.normal(0, 1, n)
        for lo, hi, rt in ((40, 300, 1.0), (300, 1500, .85), (1500, brillo, .55), (brillo, 14000, .28)):
            ir[:, c] += filtro(z, [lo, hi], 'band') * 10 ** (-3 * t / (dur * rt))
        ir[:, c] *= np.clip(t / .035, 0, 1) ** 1.5
        for k in range(14): i = int(r.uniform(.008, .07) * SR); ir[i, c] += r.choice((-1, 1)) * 14 * np.exp(-i / SR * 25)
    return ir / np.sqrt((ir ** 2).sum(0))


class Mezcla:
    def __init__(s, dur, bucle=True): s.bucle = bucle; s.x = np.zeros((int(round(dur * SR)), 2)); s.eco = np.zeros_like(s.x); s.rng = np.random.default_rng(11)

    def pon(s, t, y, db=0., pan=0., eco=-12., corta=None, ataque=0., suelta=.4):
        """Coloca una grabación en el segundo t. db y eco en decibelios."""
        i = int(t * SR)
        if corta: 
            y = y[:int(corta * SR)].copy(); n = min(len(y), int(suelta * SR)); y[-n:] *= np.cos(np.linspace(0, np.pi / 2, n))[:, None] ** 2
        if ataque: y = y.copy(); n = min(len(y), int(ataque * SR)); y[:n] *= np.sin(np.linspace(0, np.pi / 2, n))[:, None] ** 2
        if i < 0:
            if s.bucle: i += len(s.x)
            else: y = y[-i:]; i = 0
        while i >= len(s.x): i -= len(s.x)
        y, resto = y[:len(s.x) - i], y[len(s.x) - i:]        # en bucle, lo que no cabe suena al empezar la vuelta siguiente
        if len(y) <= 0: return
        g = 10 ** (db / 20); G = np.array([np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)]) * 1.414
        s.x[i:i + len(y)] += y * g * G; s.eco[i:i + len(y)] += y * g * 10 ** (eco / 20) * (G * .5 + .5)
        if s.bucle and len(resto): k = min(len(resto), len(s.x)); s.x[:k] += resto[:k] * g * G; s.eco[:k] += resto[:k] * g * 10 ** (eco / 20) * (G * .5 + .5)

    def cama(s, y, env, db=0., eco=-15.):
        """Sonido continuo (en bucle con fundido) cuyo volumen sigue una curva de la simulación, un valor por fotograma."""
        n = len(s.x); m = SR // 2; L = len(y) - m; z = np.zeros((n + len(y), 2)); v = np.ones(len(y)); v[:m] = np.sin(np.linspace(0, np.pi / 2, m)); v[-m:] = np.cos(np.linspace(0, np.pi / 2, m))
        for i in range(0, n, L): z[i:i + len(y)] += y * v[:, None]
        e = np.interp(np.arange(n) / SR, np.arange(len(env)) / 60, env)[:, None]; q = z[:n] * e * 10 ** (db / 20)
        s.x += q; s.eco += q * 10 ** (eco / 20)

    def guarda(s, wav, dur_sala=3.2, bucle=False, lufs=-15., fin=.4, comp=.35):
        w = np.stack([fftconvolve(filtro(s.eco[:, c], 90, 'high'), ir) for c, ir in enumerate(sala(dur_sala).T)], 1); n = len(s.x)
        if bucle:
            q = w[n:]
            while len(q): w[:min(n, len(q))] += q[:n]; q = q[n:]
        x = s.x + w[:n]; x = np.concatenate([x, x]) if bucle else x; x = filtro(x, 28, 'high')      # en bucle se procesan dos vueltas y se queda la segunda
        # compresor suave de máster + límite de pico
        e = np.sqrt(np.maximum(sosfilt(butter(1, 6, fs=SR, output='sos'), (x ** 2).mean(1)), 1e-12)); u = np.quantile(e, .75); g = np.minimum(1, (u / np.maximum(e, 1e-9)) ** comp)
        x = x * g[:, None]; x = x[-n:]
        for _ in range(3):
            with open(wav + '.f32', 'wb') as f: f.write(x.astype(np.float32).tobytes())
            r = subprocess.run(['ffmpeg', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-i', wav + '.f32', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
            I = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1]); x = x * 10 ** ((lufs - I) / 20); a = np.abs(x); x = np.where(a > .6, np.sign(x) * (.6 + .36 * np.tanh((a - .6) / .36)), x)
        os.remove(wav + '.f32')
        if not bucle and fin: k = int(fin * SR); x[-k:] *= np.linspace(1, 0, k)[:, None]
        with wave.open(wav, 'wb') as f:
            f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(x, -.98, .98) * 32767).astype('<i2').tobytes())
