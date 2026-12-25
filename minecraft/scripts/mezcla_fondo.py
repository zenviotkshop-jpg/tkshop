#!/usr/bin/env python3
"""Mezcla con una sola musica de fondo de principio a fin (motor/fondos.py) y poquisimos efectos, como en las referencias.
Uso: mezcla_fondo.py <episodio> <campanas|montana|luna|campanitas|cuerdas|piano> <salida.wav> <salida_sin_musica.wav> [voz.wav]     Lo llama montar.sh si el episodio tiene fondo.py; la musica del canal es «montana». Con ep04_corto («Las doce uvas» recortada) mezcla ya sobre los tiempos del video final: asi la musica no se corta en las uniones
Cada episodio dice en su fondo.py cuando sube y cuando se calla la musica (guion_musical) y que efectos se quedan (EFECTOS y suenan)."""
import sys,os,json,wave,types,importlib.util as iu,numpy as np
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'); EP,NOM,SAL,SIN=sys.argv[1:5]; VOZ=sys.argv[5] if len(sys.argv)>5 else f'{R}/{EP}/voz.wav' if os.path.exists(f'{R}/{EP}/voz.wav') else None; CORTO=EP=='ep04_corto'; os.environ.setdefault('NIVELES','-11,-8.5,-15.5'); sys.path.insert(0,R+'/motor')
def modulo(f,n): q=iu.spec_from_file_location(n,f); m=iu.module_from_spec(q); q.loader.exec_module(m); return m
I=json.load(open(f'{R}/build/{EP}.json')); TMP=f'{R}/build/{EP}_fondo'; DIR=modulo(f'{R}/{EP}/direccion.py','dir')
e=[d.get('e',0) for gs in DIR.FRASES.values() for tx,d in gs for _ in tx.split(' ')]; assert len(e)==len(I['pal']),(len(e),len(I['pal'])); P=[[*p,x] for p,x in zip(I['pal'],e)]; EV=I['ev']; D=I['dur']
if CORTO: # los tiempos y la voz, pasados al video recortado
    src=open(R+'/scripts/acorta_uvas.py').read().rsplit("{'prepara'",1)[0].replace('__file__',repr(R+'/scripts/x.py')); A={}; exec(src,A); T=[(a/30,b/30) for a,b in A['tramos']()]
    def pasa(t):
        k=0
        for a,b in T:
            if a-.045<=t<b-.045: return max(0,t-a)+k
            k+=b-a
    P=[[w,pasa(a),pasa(a)+b-a,l,x] for w,a,b,l,x in P if pasa(a) is not None]; EV=[[pasa(t),n,g] for t,n,g in EV if pasa(t) is not None]; D=sum(b-a for a,b in T)
    w=wave.open(VOZ); sr,ch=w.getframerate(),w.getnchannels(); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,ch).astype(float); x=np.vstack([x,np.zeros((max(0,int(T[-1][1]*sr)+sr-len(x)),ch))]); VOZ=TMP+'_voz.wav'; A['graba'](VOZ,A['une'](x,T,sr,.012),sr,ch)
json.dump(dict(dur=D,pal=[p[:4] for p in P],ev=EV),open(TMP+'.json','w')); sys.argv=['',TMP+'.json',SAL,SIN]+([VOZ] if VOZ else [])
from mezcla import *; from fondos import fondo,ritmo; import cierre
M=Mezcla(f'{R}/{EP}/mix.py'); F={}; [F.setdefault(p[3],[]).append((p[0],dict(e=p[4]*.6))) for p in P]; M.DIR=types.SimpleNamespace(FRASES=F,VOLUMEN={})
Q=modulo(f'{R}/{EP}/fondo.py','fondo_ep'); niv,calla=Q.guion_musical(M); M.EV=sorted(Q.suenan(M)); FX=Q.EFECTOS
from scipy.signal import butter,lfilter
def movil(x): return oido(lfilter(*butter(2,220/(SR/2),'high'),x))**2 # lo que se oye en un movil, que no da graves
pico=lambda x,d=.1:np.convolve(x,np.ones(int(d*SR))/int(d*SR),'same')
def nivel(x): x=np.pad(x,(2205,4410)); return np.sqrt(max(pico(movil(x)).max(),.45*pico(oido(x)**2).max())) # manda lo que se oye en un movil, pero sin que un golpe muy grave retumbe en unos cascos
def efectos(): # pocos, pero que se oigan: EFECTOS dice cuantos dB por debajo de la voz se nota cada uno en un movil (-4 un golpe importante, -8 un detalle). Antes se media con graves incluidos y contra la musica, y quedaban tapados
    v=np.zeros(M.N); v[:min(M.N,len(M.VOZ))]=M.VOZ[:M.N]; act=np.abs(v)>0; e=np.sqrt(pico(v**2)); hab=e>e.max()*.05; v*=.135/np.sqrt((v[hab]**2).mean()); LV=np.sqrt(movil(v)[hab].mean()); V=float(os.environ.get('NIVELES').split(',')[2]); G=[]
    for t,n,g in M.EV: f,d=FX[n]; x=f(); x=x/nivel(x); M.pon(t,x*LV/.135,db(d-V)*g,0,M.fx); G.append((round(t,1),n,round(float(d+20*np.log10(g)),1)))
    return G
if M.VOZ is None: M.efectos({k:(f,d+9) for k,(f,d) in FX.items()},{k:9 for k in FX},sep=.12,centro=tuple(FX)); G=[(round(t,1),n) for t,n,_ in M.ok]
else: G=efectos()
M.ok=M.EV; print(len(G),'efectos (segundo, cual, dB frente a la voz):',G)
m=fondo(NOM,D,niv,calla)[:M.N]
if hasattr(Q,'fiesta'): # un rato de bateria y bajo debajo de la melodia, medido contra ella
    tr=Q.fiesta(M); y=oido(m.mean(1))**2; ref=np.mean([y[int(a*SR):int(b*SR)].mean() for a,b in tr]); m+=ritmo(D,tr)[:M.N]*np.sqrt(ref)*db(getattr(Q,'FIESTA_DB',-1.0)); print('fiesta:',[(round(a,2),round(b,2)) for a,b in tr])
M.mus+=m; MU,FI=M.termina()
def se_oye(): # cuanto pasa cada efecto por encima de la voz y la musica juntas, como se oye en un movil: el mejor momento de una decima (dB; de 0 para arriba manda el efecto), y cuantos segundos asoma en alguna banda (sin contar bandas donde no suena casi nada)
    from scipy.signal import stft
    v=np.zeros(M.N)
    if M.VOZ is not None: n=min(M.N,len(M.VOZ)); v[:n]=M.VOZ[:n]; e=np.sqrt(pico(v**2)); h=e>e.max()*.05; v*=.135/np.sqrt((v[h]**2).mean())
    a,b=MU.mean(1)+v,FI.mean(1); ra,rb=pico(movil(a)),pico(movil(b)); f,t,A=stft(a,SR,nperseg=2048,noverlap=1536); _,_,B=stft(b,SR,nperseg=2048,noverlap=1536); C=250*2**(np.arange(0,16)/3); G=np.stack([(f>=c*2**(-1/6))&(f<c*2**(1/6)) for c in C]).astype(float); A,B=G@np.abs(A)**2,G@np.abs(B)**2; Q=B/(A+A.mean()*.05); L=[]
    for x,n,_ in M.EV: i,j=int(x*SR),int((x+1)*SR); k=(t>=x)&(t<x+1.2); L.append(f"{x:.1f} {n} {10*np.log10((rb[i:j]/(ra[i:j]+1e-9)).max()):+.0f} dB {(Q[:,k].max(0)>1).sum()*512/SR:.2f} s")
    return ' | '.join(L)
print('se oye:',se_oye())
