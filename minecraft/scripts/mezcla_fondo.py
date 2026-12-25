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
Q=modulo(f'{R}/{EP}/fondo.py','fondo_ep'); niv,calla=Q.guion_musical(M); M.EV=Q.suenan(M); FX=Q.EFECTOS; M.efectos(FX,{k:9 for k in FX},sep=.12,centro=tuple(FX)); print('suenan:',[(round(t,1),n) for t,n,_ in M.ok])
m=fondo(NOM,D,niv,calla)[:M.N]
if hasattr(Q,'fiesta'): # un rato de bateria y bajo debajo de la melodia, medido contra ella
    tr=Q.fiesta(M); y=oido(m.mean(1))**2; ref=np.mean([y[int(a*SR):int(b*SR)].mean() for a,b in tr]); m+=ritmo(D,tr)[:M.N]*np.sqrt(ref)*db(getattr(Q,'FIESTA_DB',-1.0)); print('fiesta:',[(round(a,2),round(b,2)) for a,b in tr])
M.mus+=m; M.termina()
