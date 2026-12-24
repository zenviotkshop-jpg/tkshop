#!/usr/bin/env python3
"""Como no se puede oir, se mide: nivel de la musica y de los efectos frase a frase, brillo y si hay huecos. Uso: repasa_musica.py <episodio> (lee build/<ep>.wav, build/<ep>_sin.wav y build/<ep>.json)"""
import sys,json,wave,numpy as np
from scipy.signal import lfilter
ep=sys.argv[1]; I=json.load(open(f'build/{ep}.json')); lee=lambda f:np.frombuffer(wave.open(f).readframes(10**9),np.int16).reshape(-1,2)/32768; a,b=lee(f'build/{ep}.wav'),lee(f'build/{ep}_sin.wav'); n=min(len(a),len(b)); m=(a[:n]-b[:n]).mean(1); f=b[:n].mean(1); SR=44100
# nivel como lo nota el oido (filtro K, el de los LUFS)
K=lambda x:lfilter([1,-2,1],[1,-1.98917,.98919922],lfilter([1.53084,-2.65098,1.16907],[1,-1.66364,.71259],x)); m,f=K(m),K(f)
dB=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-6); ids=list(dict.fromkeys(p[3] for p in I['pal'])); T=[next(p[1] for p in I['pal'] if p[3]==i) for i in ids]+[I['dur']]; ref=dB(m)
print('musica: nivel medio',round(ref,1),'dB | pico total',round(np.abs(a).max(),2))
for i,t0,t1 in zip(ids,T,T[1:]):
    x=m[int(t0*SR):int(t1*SR)]; y=f[int(t0*SR):int(t1*SR)]; X=np.abs(np.fft.rfft(x))**2; fr=np.fft.rfftfreq(len(x),1/SR); c=(X*fr).sum()/X.sum(); s=x[:len(x)//2205*2205].reshape(-1,2205); e=np.sqrt((s**2).mean(1)); mudo=(20*np.log10(e+1e-6)<ref-24).mean()*len(e)*.05
    ev=[k[1] for k in I['ev'] if t0<=k[0]<t1]; print(f"{i:3s} {t0:6.1f}  musica {dB(x)-ref:+5.1f}  efectos {dB(y)-ref:+6.1f}  brillo {c:5.0f} Hz  callada {mudo:.1f} s  {' '.join(dict.fromkeys(ev))}")
