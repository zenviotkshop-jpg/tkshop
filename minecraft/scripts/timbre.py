#!/usr/bin/env python3
"""Interpreta la voz: parte siempre de <ep>/voz_original.wav/.json, aplica <ep>/direccion.py (tono, garganta, ritmo, pausas y volumen de cada frase) y escribe voz.wav/.json.
Uso: timbre.py <episodio> [-o salida.wav] [-crudo]        (-crudo: sin acabado, para medir)
Si existe <ep>/tono_fijo.json, los primeros segundos siguen esa entonacion (frase montada a mano)."""
import sys,json,os,shutil,wave,importlib.util,numpy as np; H=os.path.dirname(os.path.abspath(__file__)); sys.path[:0]=[H,H+'/../motor']; import voz as Z,voz_natural as N,alinear
A=sys.argv[1:]; ep=A[0]; sal=A[A.index('-o')+1] if '-o' in A else f'{ep}/voz.wav'; sp=importlib.util.spec_from_file_location('d',os.environ.get('DIRECCION',f'{ep}/direccion.py')); D=importlib.util.module_from_spec(sp); sp.loader.exec_module(D)
for e in('wav','json'):
    if not os.path.exists(f'{ep}/voz_original.{e}'): shutil.copy(f'{ep}/voz.{e}',f'{ep}/voz_original.{e}')
x,sr=Z.lee(f'{ep}/voz_original.wav'); V=json.load(open(f'{ep}/voz_original.json')); L=[]; k=0; GE=D.GENERAL; fo=GE['garganta']
for l in alinear.guion(ep): n=len(l[1].split(' ')); L.append((l[0],V[k][0],V[k+n-1][1],{**GE,**D.LINEAS.get(l[0],{})})); k+=n
dur=len(x)/sr; g=np.arange(0,dur+.001,.001)
def curva(c): # valor de cada frase a lo largo del tiempo, con cambios suaves en las pausas
    p=[];q=[]
    for _,a,b,d in L: p+=[a,b]; q+=[d[c]]*2
    return np.interp(g,p,q)
# 1) garganta: cinta acelerada
y=Z.cinta(x,fo); T=N.marcas(y,sr); son=np.zeros(len(g))
for m in T: son[int(m[0]*fo*1000):int(m[-1]*fo*1000)+1]=1
son=np.convolve(son,np.hanning(27)[1:-1]/np.hanning(27).sum(),'same')
# 2) ritmo: se estiran las vocales, casi nada las consonantes
v=curva('v'); d=1+(1/v-1)*(.25+.95*son); fij=json.load(open(f'{ep}/tono_fijo.json')) if os.path.exists(f'{ep}/tono_fijo.json') else None
if fij: d[g<fij['alarga'][0]]*=fij['alarga'][1]
G=np.concatenate([[0],np.cumsum(d[:-1]*.001)]); pos=lambda u:np.interp(u,g,G)
# 3) tono: se multiplica el de la voz real
F=np.concatenate([1/np.diff(m) for m in T])/fo; Ft=np.concatenate([(m[1:]+m[:-1])/2 for m in T])*fo; med=np.median(F); loc=np.interp(g,Ft,np.convolve(np.pad(F,2,'edge'),np.ones(5)/5,'valid')); b=2**((GE['tono']+curva('t'))/12)*(loc/med)**(curva('m')-1)
s_=loc*b; b=np.where(s_>GE['techo'],b*(GE['techo']/s_)**.55,b) # las silabas muy agudas se quedan a medio camino: si no, suena a dibujos animados
for n_,a,c,_ in L:
    if n_ in D.CANTADAS: b[(g>a-.06)&(g<c+.06)]=1
if fij: ft,fv=map(np.array,zip(*fij['tonos'])); q=g<=ft[-1]; b[q]=np.interp(g[q],ft,fv)*2**(GE['tono']/12)/loc[q]
b/=fo; y,_=N.cambia(y,sr,(g/fo,G),lambda u:np.interp(u*fo,g,b),T,fija=(lambda u:np.interp(u*fo,ft,fv)*2**(GE['tono']/12) if u*fo<=ft[-1] else 0) if fij else None)
# 4) pausas: cada una con su sentido. Se quita el centro; los finales y principios de palabra quedan enteros
h=int(.005*sr); e=np.sqrt(np.convolve(x**2,np.ones(441)/441,'same')); so=e[::h]>.004; J=[]; i=0
while i<len(so):
    j=i
    while j<len(so) and so[j]==so[i]: j+=1
    q=bool(so[i]) or ((j-i)*h/sr<.10 and i>0); a,c=i*h,min(len(x),j*h)
    if J and J[-1][0]==q: J[-1][2]=c
    else: J.append([q,a,c])
    i=j
def meta(a,c): # cuanto debe durar el silencio [a,c]
    for (n0,a0,b0,d0),(n1,a1,b1,_) in zip(L,L[1:]):
        if abs((a+c)/2-(b0+a1)/2)<max(.16,(a1-b0)/2+.05): return d0['d']
    for n0,a0,b0,d0 in L:
        if a0<(a+c)/2<b0: return max(.09,(c-a)*d0['i'])
    return .26
o=np.zeros(0); X=[0.]; Y=[0.]; P=[]
for q,a,c in J:
    A_,B_=int(pos(a/sr)*sr),min(len(y),int(pos(c/sr)*sr))
    if q: u=np.linspace(a/sr,c/sr,60); X+=list(u); Y+=list(len(o)/sr+pos(u)-pos(a/sr)); o=np.concatenate([o,y[A_:B_]]); continue
    ini,fin=a==0,c>=len(x)-h; n=int((.10 if ini else .5 if fin else meta(a/sr,c/sr))*sr); t_=B_-A_; P.append(round(n/sr,2))
    if n>=t_: z=np.concatenate([np.zeros(n-t_),y[A_:B_]]) if ini else np.concatenate([y[A_:A_+t_//2],np.zeros(n-t_),y[A_+t_//2:B_]])
    elif ini: z=y[B_-n:B_].copy(); w=int(.01*sr); z[:w]*=np.linspace(0,1,w)
    else: w=min(int(.03*sr),n//3); c1=int((n+w)*.6); c2=n+w-c1; f=.5-.5*np.cos(np.linspace(0,np.pi,w)); u,s=y[A_:A_+c1],y[B_-c2:B_]; z=np.concatenate([u[:-w],u[-w:]*(1-f)+s[:w]*f,s[w:]])
    o=np.concatenate([o,z]); X.append(c/sr); Y.append(len(o)/sr)
W=[[float(np.interp(a,X,Y)),float(np.interp(c,X,Y))] for a,c in V]
# 5) volumen de cada frase y acabado
r=o
if '-crudo' not in A: E=D.ACABADO; r=Z.acaba(r,sr,E['eq'],E['eses'],E['compresion'])
nv=[]; act=Z.suave(np.abs(r),sr,.1); act=act>act.max()*.06; k=0 # cada frase parte del mismo volumen y despues se aplica el de la direccion
for l in alinear.guion(ep): n=len(l[1].split(' ')); a,c=int(W[k][0]*sr),int(W[k+n-1][1]*sr); k+=n; nv.append((a/sr,c/sr,20*np.log10(Z.rms(r[a:c][act[a:c]])/.135)))
p_=[q for a,c,_ in nv for q in(a,c)]; ga=[q for (a,c,m),(_,_,_,d_) in zip(nv,L) for q in[d_['g']-np.clip(m,-4,6)]*2]; r=r*Z.db(np.interp(np.arange(len(r))/sr,p_,ga)); r=r*.95/np.abs(r).max(); w=wave.open(sal,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(np.round(r*32767).astype(np.int16).tobytes()); w.close(); json.dump([[round(a,3),round(c,3)] for a,c in W],open(sal[:-4]+'.json','w'))
print(f'{dur:.1f} -> {len(r)/sr:.1f} s | pausas: {len(P)}, de {min(P)} a {max(P)} s, media {np.mean(P):.2f}, {100*sum(P)/(len(r)/sr):.0f} % del tiempo | primeras palabras',[[round(q,2) for q in w] for w in W[:5]])
