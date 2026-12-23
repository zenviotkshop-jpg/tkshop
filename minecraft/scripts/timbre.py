#!/usr/bin/env python3
"""Cambia el timbre y el ritmo de la voz. Parte siempre de voz_original.wav/.json y escribe voz.wav/.json.
Uso: timbre.py <episodio> <semitonos> <formantes> [velocidad=1] [pausas=1] [melodia=1] [linea_cantada ...] [linea=segundos ...] [-o salida.wav] [-encaja tiempos.json] [-tomas N]
semitonos: cuanto sube el tono | formantes: 1.12 = garganta un 12 % mas pequena (mas joven) | velocidad: 0.92 = un 8 % mas despacio | pausas: 0.42 = silencios un 58 % mas cortos | melodia: >1 = mas expresiva
linea=segundos: pausa minima despues de esa linea, para los momentos que necesitan aire (un abrazo, un golpe comico). Las lineas cantadas (p. ej. i5) conservan su nota para que casen con la musica.
-encaja: ajusta el silencio inicial para que los planos ya renderizados con esos tiempos solo se desplacen un numero entero de fotogramas.
-tomas: el PSOLA de Praat tiene una parte al azar (cada pasada sale algo mas limpia o mas sucia): hace N tomas y se queda con la mejor de cada grupo de frases, cortando en los silencios."""
import sys,json,os,shutil,wave,numpy as np,parselmouth; from parselmouth.praat import call; D=os.path.dirname(os.path.abspath(__file__)); sys.path[:0]=[D,D+'/../motor']; import voz as Z, alinear
A=sys.argv[1:]; op={}
for k in('-o','-encaja','-tomas'):
    if k in A: i=A.index(k); op[k]=A[i+1]; del A[i:i+2]
ep=A[0]; st,fo=float(A[1]),float(A[2]); N=[]; C=[]; R={}
for a in A[3:]:
    if '=' in a: R[a.split('=')[0]]=float(a.split('=')[1]); continue
    try: N.append(float(a))
    except ValueError: C.append(a)
vel,pau,mel=(N+[1,1,1][len(N):])[:3]
for e in('wav','json'):
    if not os.path.exists(f'{ep}/voz_original.{e}'): shutil.copy(f'{ep}/voz.{e}',f'{ep}/voz_original.{e}')
x,sr=Z.lee(f'{ep}/voz_original.wav'); V=json.load(open(f'{ep}/voz_original.json')); T={}; k=0
for l in alinear.guion(ep): n=len(l[1].split(' ')); T[l[0]]=(V[k][0],V[k+n-1][1]); k+=n
fij=json.load(open(f'{ep}/tono_fijo.json')) if os.path.exists(f'{ep}/tono_fijo.json') else {'tonos':[],'alarga':[0,1]}; ta,al=fij['alarga']; tf=fij['tonos'][-1][0] if fij['tonos'] else -1
# 1) garganta: cinta acelerada (sin artefactos). 2) tono y duracion: PSOLA con un tono comprobado por dos metodos
y=Z.cinta(x,fo); t,f,_=Z.tono(y,sr,85,370); m=np.median(f[f>0]); nuevo=Z.curva(t,f,st-12*np.log2(fo),mel)
for c in C: q=(t*fo>T[c][0]-.05)&(t*fo<T[c][1]+.05); nuevo[q]=f[q]/fo                       # cantadas: su nota
s=parselmouth.Sound(y,sr); M=call(s,'To Manipulation',.005,85,370); P=call('Create PitchTier','p',0,s.duration)
for a,b in zip(t[nuevo>0],nuevo[nuevo>0]):
    if a*fo>tf: call(P,'Add point',a,b)
for a,b in fij['tonos']: call(P,'Add point',a/fo,b*2**(st/12))
call([P,M],'Replace pitch tier'); Q=call('Create DurationTier','d',0,s.duration)
for a,b in((0,al),(ta/fo,al),(ta/fo+.02,1)): call(Q,'Add point',a,b*fo/vel)
call([Q,M],'Replace duration tier')
def toma(n): parselmouth.praat.run(f'random_initializeWithSeedUnsafelyButPredictably: {n}'); return call(M,'Get resynthesis (overlap-add)').values[0]
y=toma(1)
g=np.linspace(0,len(x)/sr,int(len(x)/sr*1000)); d=np.where(g<ta,al,np.where(g<ta+.02*fo,al+(1-al)*(g-ta)/(.02*fo),1))/vel; G=np.concatenate([[0],np.cumsum(d[:-1]*np.diff(g))]); pos_=lambda u:np.interp(u,g,G)
# 3) ritmo: acorta los silencios de mas de 0,16 s
h=int(.005*sr); e=np.sqrt(np.convolve(x**2,np.ones(441)/441,'same')); son=e[::h]>.004; I=[]; i=0
while i<len(son):
    j=i
    while j<len(son) and son[j]==son[i]: j+=1
    I.append([bool(son[i]),i*h,min(len(x),j*h)]); i=j
J=[]
for a_,a,b in I:
    if not a_ and (b-a)/sr<.16 and a>0: a_=True
    if J and J[-1][0]==a_: J[-1][2]=b
    else: J.append([a_,a,b])
if int(op.get('-tomas',1))>1:
    import multiprocessing as mp; B=[0.]
    for a_,a,b in J:
        c=float(pos_((a+b)/2/sr))
        if not a_ and c-B[-1]>5 and len(y)/sr-c>4: B.append(c)
    B.append(len(y)/sr); Bi=[int(q*sr) for q in B]; Bi[-1]=len(y)
    def evalua(n):
        import nota_voz as K; z=toma(n); return z,[float(K.nota(z[a:b],sr)[:,2:].mean(0)@[1,.5]) for a,b in zip(Bi,Bi[1:])]
    with mp.get_context('fork').Pool(3) as pool: E=pool.map(evalua,range(1,int(op['-tomas'])+1),1)
    N_=np.array([q[1] for q in E]); mejor=N_.argmax(0); y=np.concatenate([E[m][0][a:b] for m,a,b in zip(mejor,Bi,Bi[1:])]); print('mejor toma de cada grupo:',list(mejor+1),'| nota media de una toma',N_.mean().round(3),'-> con las mejores',N_.max(0).mean().round(3))
def junta(ent): # acorta cada pausa quitando el centro: el final de una palabra y el principio de la siguiente se conservan enteros, con su fondo real
    out=np.zeros(0); X=[0]; Y=[0]; Y_=lambda u:int(pos_(u)*sr)
    for a_,a,b in J:
        A_,B_=Y_(a/sr),Y_(b/sr)
        if a_: z=y[A_:B_]; X+=list(np.linspace(a/sr,b/sr,50)); Y+=list(len(out)/sr+pos_(np.linspace(a/sr,b/sr,50))-pos_(a/sr)); out=np.concatenate([out,z]); continue
        d=(B_-A_)/sr; d0=(b-a)/sr; gg=ent if a==0 else max([.16+(d0-.16)*pau]+[min(d0,R[l]) for l in R if a/sr-.12<T[l][1]<b/sr-.05]); n=int(gg*sr)
        if n>=B_-A_: z=np.concatenate([np.zeros(n-(B_-A_)),y[A_:B_]]) if a==0 else np.concatenate([y[A_:A_+(B_-A_)//2],np.zeros(n-(B_-A_)),y[A_+(B_-A_)//2:B_]])
        elif a==0: z=y[B_-n:B_].copy(); q=int(.01*sr); z[:q]*=np.linspace(0,1,q)
        else:
            q=min(int(.03*sr),n//3); c1=int((n+q)*.6); c2=n+q-c1; f=.5-.5*np.cos(np.linspace(0,np.pi,q)); u,w=y[A_:A_+c1].copy(),y[B_-c2:B_].copy(); z=np.concatenate([u[:-q],u[-q:]*(1-f)+w[:q]*f,w[q:]])
        out=np.concatenate([out,z]); X.append(b/sr); Y.append(len(out)/sr)
    return out,[[float(np.interp(a,X,Y)),float(np.interp(b,X,Y))] for a,b in V]
ent=.1; r,W=junta(ent)
if '-encaja' in op:
    O=json.load(open(op['-encaja'])); D_=np.array([w[0]-o[0] for w,o in zip(W,O)][6:]); z=np.median(D_); n=np.ceil(z*30-.01); r,W=junta(ent+n/30-z); D_=np.array([w[0]-o[0] for w,o in zip(W,O)][6:]); print(f'desplazamiento: {int(n)} fotogramas; diferencia maxima en el resto {1000*np.abs(D_-n/30).max():.0f} ms')
# 4) acabado: menos retumbe, mas presencia, eses controladas y volumen estable
r=Z.acaba(r,sr,[(300,-1.5,1),(3000,3,.8),(9000,1)],-13,1.8); r*=.95/np.abs(r).max(); sal=op.get('-o',f'{ep}/voz.wav'); o=wave.open(sal,'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes((r*32767).astype(np.int16).tobytes()); o.close(); json.dump([[round(a,3),round(b,3)] for a,b in W],open(sal[:-4]+'.json','w')); print(f'duracion {len(x)/sr:.1f} -> {len(r)/sr:.1f} s; primeras palabras',[[round(q,2) for q in w] for w in W[:5]])
