#!/usr/bin/env python3
"""Prepara la grabacion de una persona para que la cinta de Tuga (interpreta.py) la trate igual que la de Enzo.
Uso: voz_propia.py <ep> [-f 1.26] [-tono 143] [-sube 2.1] [-baja 1.15]     Antes: fonemas.py <ep> <grabacion> <modelo>.   Lee y reescribe <ep>/voz_original.wav y voz_fonemas.json (guarda las de antes en voz_mia*)
La cinta sube tono y garganta a la vez. Quien ya habla agudo saldria hecho una ardilla: aqui se baja solo el tono, sin tocar la garganta, y se exagera la melodia.
No se fabrica ningun sonido: cada latido de la voz se copia entero, una vez, y lo que cambia es la distancia entre latidos. La grabacion sale -f veces mas larga, que es lo que la cinta acorta despues (en direccion.py: f=v=el mismo numero).
Al final se iguala el color del microfono con el de Enzo, vocal a vocal."""
import sys,os,json,shutil,numpy as np,parselmouth,soundfile as sf; H=os.path.dirname(os.path.abspath(__file__)); sys.path[:0]=[H,H+'/../motor']; import cinta as C
from parselmouth.praat import call; from scipy.signal import firwin2,fftconvolve
SR=44100
def frases(W,g=.25): # grupos de palabras sin silencio en medio
    o=[[0]]; [o.append([k]) if W[k]['a']-W[k-1]['b']>g else o[-1].append(k) for k in range(1,len(W))]; return [(W[q[0]]['a'],W[q[-1]]['b']) for q in o]
def marcas(x): # donde empieza cada latido; en los sonidos sordos y los silencios, una marca cada 4 ms
    s=parselmouth.Sound(x,SR); p=call([s,s.to_pitch_ac(time_step=.005,pitch_floor=90,pitch_ceiling=480,voicing_threshold=.45,octave_jump_cost=.6)],'To PointProcess (cc)'); n=call(p,'Get number of points'); v=np.array([call(p,'Get time from index',i+1) for i in range(n)])*SR
    M=[];V=[]; a=0.
    for i,q in enumerate(np.append(v,len(x))):
        if q-a>.0135*SR: m=np.arange(a+176,q-88,176.); M+=list(m); V+=[0]*len(m)
        if q<len(x): M.append(q); V.append(1)
        a=q
    return np.array(M),np.array(V)
def convierte(x,W,f,tono,sube,baja):
    tm,c,ok=C.melodia(x,SR); h=np.hanning(9); c=np.convolve(np.pad(c,4,'edge'),h/h.sum(),'valid'); F=frases(W); g=np.concatenate([c[(tm>=a)&(tm<=b)&ok] for a,b in F]); med=np.median(g); D=np.full(len(tm),12*np.log2(tono/130)-med)
    for a,b in F: i=(tm>=a-.15)&(tm<=b+.15); c0=np.median(c[(tm>=a)&(tm<=b)&ok]); d=c[i]-c0; D[i]+=d*(np.where(d>0,sube,baja)-1)
    M,V=marcas(x)
    n=int(len(x)*f); o=np.zeros(n+4000); q=np.zeros(n+4000); T=M[0]*f; usado=[]
    while T<n-10:
        k=int(np.clip(np.searchsorted(M,T/f),1,len(M)-1)); k=k if M[k]-T/f<T/f-M[k-1] else k-1; m=M[k]; L=m-M[k-1] if k else 176; R=M[k+1]-m if k+1<len(M) else 176
        if not V[k]: L=R=300
        else: L,R=min(L,560),min(R,560)
        m0=int(round(m)); L,R=int(L),int(R); a,b=max(0,m0-L),min(len(x),m0+R); u=np.arange(a-m0,b-m0); w=np.where(u<0,.5+.5*np.cos(np.pi*u/L),.5+.5*np.cos(np.pi*u/R)); t0=int(round(T)); i,j=t0+a-m0,t0+b-m0
        if i>=0: o[i:j]+=x[a:b]*w; q[i:j]+=w*(1-V[k]); usado.append(k)
        T+=(M[k+1]-M[k] if k+1<len(M) and M[k+1]-M[k]<560 else L)/2**(np.interp(m/SR,tm,D)/12) if V[k] else 176*f
    q=np.maximum(q,1); o=(o/q)[:n]; u=np.bincount([k for k in usado if V[k]]); print(f'latidos: {int(V.sum())} en la grabacion, {sum(V[k] for k in usado)} puestos, {int((u>1).sum())} repetidos | tono medio {np.exp(med*np.log(2)/12)*130:.0f} -> {tono} Hz antes de la cinta')
    return o
def color(x,W): # espectro medio de las vocales (las cinco pesan igual) y de las eses
    n=2048; w=np.hanning(n); G={}
    for q in W:
        for p,a,b in q['f']:
            if (p in 'aeiou' or p in('s','z')) and b-a>.035:
                m=int((a+b)/2*SR)-n//2
                if m>=0 and m+n<=len(x): G.setdefault('s' if p in('s','z') else p,[]).append(np.abs(np.fft.rfft(x[m:m+n]*w))**2)
    G={k:10*np.log10(np.mean(v,0)+1e-12) for k,v in G.items()}; return np.mean([G[v] for v in 'aeiou' if v in G],0),G['s']
def suaviza(d,f,oc=.5): o=np.zeros(len(d)); lf=np.log2(np.maximum(f,20)); return np.array([np.average(d,weights=np.exp(-.5*((lf-l)/(oc/2))**2)/np.maximum(f,20)) for l in lf])
def iguala(x,W,ref,tope=11):
    y,sr=sf.read(ref+'/voz_original.wav'); R=json.load(open(ref+'/voz_fonemas.json')); (v,s),(v2,s2)=color(x,W),color(y,R); f=np.fft.rfftfreq(2048,1/SR); k=(f>150)&(f<3500); dv=suaviza(v2-v,f); ds=suaviza(s2-s,f); c=np.average(dv[k]); m=1/(1+np.exp(-(np.log2(np.maximum(f,20)/4700))*6)); d=(dv-c)*(1-m)+(ds-c)*m; d=np.clip(d,-tope,np.where(f>7000,6,tope))*np.clip((f-60)/60,0,1); d[f>15000]=d[np.searchsorted(f,15000)]
    print('color del micro (dB):',{int(q):round(float(np.interp(q,f,d)),1) for q in(150,300,600,1200,2000,3000,4500,6500,9000,12000)}); h=firwin2(1025,f/f[-1],10**(d/20)); return fftconvolve(x,h,'same')
if __name__=='__main__':
    a=sys.argv; ep=a[1]; op=lambda k,d:type(d)(a[a.index(k)+1]) if k in a else d; f=op('-f',1.26)
    for n in('.wav','_fonemas.json'):
        o,m=f'{ep}/voz_original.wav' if n=='.wav' else f'{ep}/voz_fonemas.json',f'{ep}/voz_mia{n}'
        if not os.path.exists(m): shutil.copy(o,m)
    x,sr=sf.read(f'{ep}/voz_mia.wav'); W=json.load(open(f'{ep}/voz_mia_fonemas.json')); assert sr==SR; y=convierte(x,W,f,op('-tono',143.),op('-sube',2.1),op('-baja',1.15))
    for w in W: w['a']*=f; w['b']*=f; w['f']=[[p,q*f,r*f] for p,q,r in w['f']]
    y=iguala(y,W,op('-ref',H+'/../ep04_desaparecidos')); y=y/np.abs(y).max()*.9; sf.write(f'{ep}/voz_original.wav',y,SR,subtype='PCM_16'); json.dump(W,open(f'{ep}/voz_fonemas.json','w'),ensure_ascii=False)
