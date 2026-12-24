#!/usr/bin/env python3
"""Que frases suenan sosas? Uso: vida.py <episodio> [voz.wav] [-t]     (-t: todas, no solo las sosas)
Por cada tramo de Tuga: cuantos semitonos se mueve la voz (del 10 al 90 % del tono), cuanto cambia el volumen de una palabra a otra y cuanto se separa del tono de los tramos de al lado. Compararlo siempre con un episodio aprobado."""
import sys,os,json,importlib.util,numpy as np; H=os.path.dirname(os.path.abspath(__file__)); sys.path[:0]=[H,H+'/../motor']; import voz as Z,parselmouth
def mide(ep,f=None):
    f=f or f'{ep}/voz.wav'; sp=importlib.util.spec_from_file_location('d',f'{ep}/direccion.py'); D=importlib.util.module_from_spec(sp); sp.loader.exec_module(D); x,sr=Z.lee(f); T=json.load(open(f[:-4]+'.json'))
    p=parselmouth.Sound(x.astype(float),sr).to_pitch_ac(time_step=.005,pitch_floor=90,pitch_ceiling=520,silence_threshold=.04,voicing_threshold=.45,octave_cost=.02,octave_jump_cost=.6); q=p.selected_array['frequency']; t=p.xs(); R=[]; k=0
    for l,gs in D.FRASES.items():
        for tx,d in gs:
            n=len(tx.split(' ')); a,b=T[k][0],T[k+n-1][1]; h=q[(t>=a)&(t<=b)&(q>0)]; s=12*np.log2(h/170) if len(h)>5 else np.zeros(6)
            v=[20*np.log10(np.sqrt((x[int(w[0]*sr):int(w[1]*sr)]**2).mean())+1e-5) for w in T[k:k+n] if w[1]-w[0]>.12]
            R.append(dict(l=l,t=tx,a=a,dur=b-a,n=n,rango=np.percentile(s,90)-np.percentile(s,10),alto=np.median(s),vol=np.mean(v) if v else -24,dv=np.ptp(v) if len(v)>1 else 0,ritmo=n/(b-a),truco=any(e in d for e in('frena','corre','hondo','coro','nota')) or d.get('voz','N')!='N')); k+=n
    return R
if __name__=='__main__':
    ep=sys.argv[1]; f=[a for a in sys.argv[2:] if a.endswith('.wav')]; R=mide(ep,f[0] if f else None); N=[r for r in R if not r['truco']]
    print(f"{ep}: movimiento del tono, mediana {np.median([r['rango'] for r in N]):.1f} semitonos | saltos de tono entre tramos {np.mean(np.abs(np.diff([r['alto'] for r in N]))):.2f} | tono de los tramos, de {np.percentile([r['alto'] for r in N],10):.1f} a {np.percentile([r['alto'] for r in N],90):.1f} | volumen de {np.percentile([r['vol'] for r in N],10):.1f} a {np.percentile([r['vol'] for r in N],90):.1f} dB | palabras/s de {np.percentile([r['ritmo'] for r in N],10):.1f} a {np.percentile([r['ritmo'] for r in N],90):.1f}")
    for r in R:
        if '-t' in sys.argv or(not r['truco'] and r['n']>2 and r['rango']<4): print(f"  {r['a']:6.2f} {r['l']} {r['rango']:4.1f} st | tono {r['alto']:+.1f} | vol {r['vol']:.1f} | {r['ritmo']:.1f} p/s | {'truco ' if r['truco'] else ''}{r['t']}")
