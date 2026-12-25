#!/usr/bin/env python3
"""«Las doce uvas» en minuto y medio, sin volver a grabar nada: quita frases enteras de la version larga y le pone el final corto.
Se corta siempre donde ya habia un cambio de plano, de musica y un silencio de la voz, asi que no se nota.
  acorta_uvas.py prepara            -> crea ep04_corto/ (copia de trabajo, no se sube) con el final corto y la voz a juego
  scripts/hoja.sh ep04_corto 1 x.png 1 1; python3 ep04_corto/mix.py build/ep04_corto.json build/ep04_corto.wav build/ep04_corto_sin.wav ep04_corto/voz.wav
  acorta_uvas.py lista <carpeta>    -> marca los fotogramas que no hacen falta, para que render_final.sh no los haga
  acorta_uvas.py monta <carpeta> <salida>   -> fotogramas y sonido ya cortados: <salida>/f00000.jpg... y <salida>.wav; despues, scripts/uvas_corta.sh"""
import sys,os,json,math,shutil,wave,numpy as np
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'); A=R+'/ep04_desaparecidos'; B=R+'/ep04_corto'; FPS=30
# lo que se queda: (linea, palabra) donde empieza y donde acaba cada tramo; el corte va al cambio de plano de justo antes
TRAMOS=[(('a1',0),('a3',5)),(('a4',0),('b1',0)),(('b2',0),('b3',0)),(('c1',0),('e1',0)),(('e2',0),('e4',3)),(('e5',3,1),('e5',14)),(('f1',0),('f2',0)),(('f6',0),('g1',3)),(('g2',0),('h1',0)),(('h2',0),('h2',9)),(('h4',0),None)]
def info(): return json.load(open(R+'/build/ep04_corto.json'))
def tramos():
    I=info(); P={}; [P.setdefault(p[3],[]).append(p[1]) for p in I['pal']]; C=[x[0] for x in I['planos']]+[I['dur']]
    def corte(q):
        if q is None: return I['dur']
        t=P[q[0]][q[1]]
        if len(q)>2: return t-.03 # ahi se veria el subtitulo de la palabra quitada: se entra justo con la voz
        c=max(x for x in C if x<t-.03); assert t-c<.55,(q,t,c); return c
    n=lambda q: math.ceil(corte(q)*FPS-1e-6) if q else round(I['dur']*FPS) # el primer fotograma que ya es del plano nuevo: con round se colaba uno del quitado
    return [(n(a),n(b)) for a,b in TRAMOS]
def prepara():
    shutil.rmtree(B,ignore_errors=True); shutil.copytree(A,B,ignore=shutil.ignore_patterns('*.mp4','__pycache__','voz_*','texto*'))
    g=open(B+'/guion.js').read(); assert 'CIERRE' in g; open(B+'/guion.js','w').write(g.replace('CIERRE','CIERRE_CORTO'))
    m=open(B+'/mix.py').read(); assert "ini('z1')" in m; open(B+'/mix.py','w').write(m.replace("ini('z1')","ini('z3')"))
    d=open(B+'/direccion.py').read(); assert 'FRASES_CIERRE' in d; open(B+'/direccion.py','w').write(d.replace('FRASES_CIERRE','FRASES_CORTO'))
    V=json.load(open(A+'/voz.json')); I=json.load(open(R+'/build/ep04_desaparecidos.json')); L=[p[3] for p in I['pal']]; assert len(L)==len(V)
    w=wave.open(A+'/voz.wav'); sr,ch=w.getframerate(),w.getnchannels(); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,ch).astype(float)
    ini=lambda l:V[L.index(l)][0]-.10; quita=[(ini('z1'),ini('z3')),(ini('z7'),ini('z9'))]
    N=[]
    for (a,b,*z),l in zip(V,L):
        if l in('z1','z2','z7','z8'): continue
        d=sum(q-p for p,q in quita if a>p); N.append([round(a-d,3),round(b-d,3),*z])
    json.dump(N,open(B+'/voz.json','w')); y=une(x,[(0,quita[0][0]),(quita[0][1],quita[1][0]),(quita[1][1],len(x)/sr)],sr,.006); graba(B+'/voz.wav',y,sr,ch)
def une(x,T,sr,f): # tramos pegados con un fundido cruzado corto
    n=int(f*sr); y=np.zeros((sum(round(b*sr)-round(a*sr) for a,b in T),x.shape[1])); p=0; r=np.sin(np.linspace(0,np.pi/2,2*n))[:,None]
    for k,(a,b) in enumerate(T):
        i,j=round(a*sr),min(round(b*sr),len(x)); i0=max(0,i-n) if k else i; j1=min(len(x),j+n) if k<len(T)-1 else j; s=x[i0:j1].copy()
        if k: s[:i-i0+n]*=r[-(i-i0+n):]
        if k<len(T)-1: s[len(s)-(j1-j)-n:]*=r[::-1][:j1-j+n]
        q=p-(i-i0); e=min(len(y),q+len(s)); y[q:e]+=s[:e-q]; p+=j-i
    return y
def graba(f,y,sr,ch):
    w=wave.open(f,'w'); w.setnchannels(ch); w.setsampwidth(2); w.setframerate(sr); w.writeframes(np.clip(y,-32768,32767).astype(np.int16).tobytes()); w.close()
def lista(F):
    os.makedirs(F,exist_ok=True); T=tramos(); N=round(info()['dur']*FPS); si={i for a,b in T for i in range(a,b)}
    for i in si: f=f'{F}/f{i:05d}.jpg'; os.path.exists(f) and not os.path.getsize(f) and os.remove(f)
    for i in set(range(N))-si: open(f'{F}/f{i:05d}.jpg','a').close()
    print('fotogramas',len(si),'de',N,'| dura',round(len(si)/FPS,1),'s'); [print(a/FPS,b/FPS,round((b-a)/FPS,2)) for a,b in T]
def monta(F,S):
    T=tramos(); shutil.rmtree(S,ignore_errors=True); os.makedirs(S); k=0
    for a,b in T:
        for i in range(a,b): f=f'{F}/f{i:05d}.jpg'; assert os.path.getsize(f)>1000,f; os.symlink(os.path.abspath(f),f'{S}/f{k:05d}.jpg'); k+=1
    for suf in('','_sin'):
        w=wave.open(R+f'/build/ep04_corto{suf}.wav'); sr,ch=w.getframerate(),w.getnchannels(); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,ch).astype(float); graba(S+suf+'.wav',une(x,[(a/FPS,b/FPS) for a,b in T],sr,.012),sr,ch)
    print('montado',k,'fotogramas',round(k/FPS,2),'s')
{'prepara':prepara,'lista':lista,'monta':monta}[sys.argv[1]](*sys.argv[2:])
