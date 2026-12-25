#!/usr/bin/env python3
"""Hace la voz definitiva: <ep>/voz_original.wav + voz_fonemas.json (los crea fonemas.py) + direccion.py  ->  voz.wav y voz.json
Uso: interpreta.py <episodio> [-o salida.wav] [-g a1,a2] [-t voz.json] [-f 1.4] [--videojuego]     (-g: solo esas frases, para probar; -t: conserva los tiempos de esa voz, asi no hay que repetir el render; -f: otro tamano de voz, con los mismos tiempos; --videojuego: voz de consola antigua)
La grabacion se parte solo donde el narrador calla de verdad; cada tramo pasa entero por la cinta (motor/cinta.py)."""
import sys,json,os,re,wave,importlib.util,numpy as np; H=os.path.dirname(os.path.abspath(__file__)); sys.path[:0]=[H,H+'/../motor']; import voz as Z,cinta as C,alinear,manera as MN; from fonemas import sonidos,limpia
from concurrent.futures import ProcessPoolExecutor
A=sys.argv[1:]; ep=A[0]; op=lambda k,d=None:A[A.index(k)+1] if k in A else d; sal=op('-o',f'{ep}/voz.wav'); solo=op('-g'); solo=solo.split(',') if solo else None
sp=importlib.util.spec_from_file_location('d',os.environ.get('DIRECCION',f'{ep}/direccion.py')); D=importlib.util.module_from_spec(sp); sp.loader.exec_module(D); x,sr=Z.lee(f'{ep}/voz_original.wav'); S=json.load(open(f'{ep}/voz_fonemas.json')); GE=D.GENERAL; MEL=C.melodia(x,sr,colas=True)
G=[]; k=0
for l in alinear.guion(ep):
    ps=[re.sub(r'\*!?|[~|]','',w) for w in l[1].split(' ')]; q=0
    for j,w in enumerate(l[1].split(' ')): # ~no|ria: censurada desde la barra; se oye solo «no»
        w=re.sub(r'\*!?','',w)
        if w[0]=='~': u=w[1:].split('|')[0]; S[k+j]['cen']=len(sonidos(limpia(u))) if u else 0
    for t,d in D.FRASES[l[0]]:
        W=[]
        for m in t.split(' '):
            w,mk=C.lee_marcas(m); assert w==ps[q]==S[k]['w'],(l[0],m,ps[q],S[k]['w']); W.append({**S[k],'m':mk}); q+=1; k+=1
        G.append((l[0],W,{**dict(v=1,t=0,g=0,m=GE['m'],e=0,d=.26,voz='N'),**d}))
    assert q==len(ps),l[0]
for (l,W,d),(l2,W2,_) in zip(G,G[1:]): assert W2[0]['a']-W[-1]['b']>.06 or 'nota' in d,f"{l}: pausa metida donde la grabacion sigue sin parar ({W[-1]['w']} {W2[0]['w']})" # partir ahi suena a corte
REF=json.load(open(op('-t'))) if '-t' in A else None; K0=np.cumsum([0]+[len(g[1]) for g in G])
hueco=lambda i:(G[i-1][1][-1]['b'] if i else 0,G[i+1][1][0]['a'] if i+1<len(G) else len(x)/sr)
def remate(W,d): # como acaba Tuga las frases, si la grabacion no lo hace ya: los «...» se quedan en alto (GENERAL['alto'], semitonos sobre el resto) y la ultima silaba dura el doble que las demas (GENERAL['cola'], octavas)
    if any(k in d for k in('nota','coro','frena','corre')) or ('hondo' in d and d['hondo'][0]==len(W)-1): return {}
    V=[]; tm,c,_=MEL
    for w in W:
        for j,(f,a,b) in enumerate(w['f']):
            if f in C.VOC: V[-1:]=[[V[-1][0],b]] if V and j and w['f'][j-1][0] in C.VOC and (f in 'iu' or w['f'][j-1][0] in 'iu') else V[-1:]+[[a,b]]
    if len(V)<3: return {}
    a,b=V[-1]; m=(tm>=a)&(tm<=b); q=(tm>=W[0]['a'])&(tm<=a); o={}; s=MN.signo(W[-1]['w']); du=(b-a)/np.median([y-x_ for x_,y in V[:-1]])
    if GE.get('cola') and 'alarga' not in d: o['cola']=(a,b,float(np.clip(2**GE['cola']/du,1,1.5)))
    if GE.get('alto') and MN.arriba(' '.join(w['w'] for w in W),d)>0 and m.sum()>2: k=float(np.clip(GE['alto']*(1 if s=='...' else .4)-(np.median(c[m])-np.median(c[q])),0,5)); o.update({'alza':(V[-2][0],a+.3*(b-a),k)} if k>.4 else {})
    return o
def pegada(z,W,en,GE,V): # para la voz libre, que dice todas las silabas igual de fuertes y deja un siseo fijo en las vocales. GENERAL['pegada']: cuanto se exagera la diferencia de fuerza entre silabas (1 = nada). VOCES['vocal']: ecualizacion solo de las vocales; VOCES['tope']: techo de una consonante
    Q=[(en(a),en(b)) for w in W for f,a,b in w['f'] if f in C.VOC]; r=GE.get('pegada',1); t=np.arange(len(z))/sr
    if not Q: return z
    if V.get('vocal'):
        k=np.zeros(len(z)); [k.__setitem__(slice(int(a*sr),int(b*sr)),1) for a,b in Q]; h=np.hanning(int(.016*sr)); k=np.convolve(k,h/h.sum(),'same'); z=z*(1-k)+Z.ecualiza(z,sr,V['vocal'])*k
    for f_,tp in V.get('tope',{}).items(): # esa consonante, como mucho a tantos dB de la vocal de al lado (la «ch» de la voz libre sale mas fuerte que las vocales)
        for w in W:
            for j,(f,a,b) in enumerate(w['f']):
                if f!=f_ or b-a<.02: continue
                rm=lambda u,v:np.sqrt((z[int(u*sr):int(v*sr)]**2).mean()+1e-12); vv=[rm(en(c),en(d)) for q,c,d in w['f'][max(0,j-2):j+3] if q in C.VOC]
                if vv: a,b=en(a),en(b); k=min(0,tp-20*np.log10(rm(a,b)/max(vv))); z=z*Z.db(k*C.rampa(t,a+.004,b-.004,.010))
    if r==1 or len(Q)<3: return z
    e=10*np.log10(Z.suave(Z.lfilter(*Z.estante(sr,1600,4),z)**2,sr,.03)+1e-9); L=np.array([e[int(a*sr):max(int(a*sr)+1,int(b*sr))].max() for a,b in Q]); g=np.clip((r-1)*(L-L.mean()),-4.5,3.5); c=np.array([(a+b)/2 for a,b in Q])
    return z*Z.db(Z.suave(np.interp(t,c,g)+20,sr,.05)-20) # entre vocal y vocal el volumen pasa poco a poco: las consonantes no se pierden
def uno(i):
    l,W,d=G[i]; V=D.VOCES[d['voz']]; F=float(op('-f',V['f'])) if d['voz']=='N' else V['f']; Ab,Bb=hueco(i)
    d={**remate(W,d),**d,'v':d['v']*V.get('v',1)*(GE['v'] if d['voz']=='N' else 1),'piso':V.get('piso')}
    if 'nota' in d: Ab,Bb=W[0]['a']-(.03 if i and G[i-1][2].get('nota') else .1),W[-1]['b']+(.02 if i+1<len(G) and G[i+1][2].get('nota') else .2)
    for _ in range(3 if REF and 'nota' not in d else 1):
        z,pos=C.tramo(x,sr,W,Ab,Bb,d,F,GE,MEL); T=[(pos(w['a']),pos(w['b'])) for w in W]
        if REF: du=REF[K0[i+1]-1][1]-REF[K0[i]][0]; r=(T[-1][1]-T[0][0])/du; d['v']*=r if abs(r-1)*du>.0015 else 1
    for r,gd,ret,vv in d.get('coro',()): # el pueblo entero grita: la misma frase con gargantas de otros tamanos
        y,p2=C.tramo(x,sr,W,Ab,Bb,{**d,'v':d['v']*vv},F*r,GE,MEL); o=int((T[0][0]-p2(W[0]['a'])+ret)*sr); n=max(len(z),o+len(y)); z=np.pad(z,(0,n-len(z))); z[max(0,o):o+len(y)]+=y[max(0,-o):]*C.db(gd)
    m=int(.03*sr); z=np.pad(z,(m,m)); z=Z.acaba(z,sr,V['eq']+[(3000,2.2*d['e'],.7)],V['eses'],V.get('compresion',1.),rot=0)
    z=pegada(z,W,lambda t:m/sr+pos(t),GE,V) if d['voz']=='N' else z
    z=Z.limitador(z,sr,np.sqrt(Z.suave(z**2,sr,.08).max())*Z.db(GE['cresta']-(1.5 if d['e']>=.9 else 0)),.001) # solo las puntas, para que un grito suene fuerte sin que el limitador final lo aplaste
    kz=Z.lfilter(*Z.estante(sr,1600,4),z); e=Z.suave(kz**2,sr,.08); media=10*np.log10((kz[e>e.max()*.04]**2).mean()); vocal=10*np.log10(e.max()); z*=Z.db(-23-(.4*media+.6*(vocal-5))+d['g']*GE['volumen']+V.get('g',0))
    T=[(m/sr+a,m/sr+b) for a,b in T]
    for j,w in enumerate(W):
        if 'cen' in w: # callada desde ahi hasta el final de la palabra (o hasta donde empieza la siguiente, si no hay silencio en medio)
            c=m/sr+pos(w['f'][w['cen']][1]) if w['cen'] else T[j][0]; f=T[j+1][0] if j+1<len(W) else T[j][1]+.12; u=np.arange(len(z))/sr; z=z*np.clip(np.maximum((c-u)/.012,(u-f)/.012),0,1); T[j]=(*T[j],c)
    return z,T
def aire(j,k=0): # una respiracion de verdad de la grabacion, a la misma velocidad que la voz. Con RESPIRA='soplo' (la voz libre no respira) se hace con ruido, con la forma de una de verdad, y no hay dos iguales
    if D.RESPIRA=='soplo':
        g=np.random.default_rng(100*j+k); n=int(g.uniform(.21,.31)*sr); X=np.fft.rfft(g.standard_normal(n)); q=np.fft.rfftfreq(n,1/sr); X*=Z.db(np.interp(q*g.uniform(.94,1.06),[0,120,250,500,800,1200,1700,2300,3000,4000,5000,6500,8000,10000,13000,22050],[-60,-40,-27,-26,-12,-13,-6,-20,-22,-24,-27,-27,-29,-37,-44,-60])+np.interp(q,np.linspace(0,14000,15),g.normal(0,1.5,15))); y=np.fft.irfft(X,n)*np.interp(np.linspace(0,8,n),range(9),np.array([.25,.7,.84,.78,.93,.72,.45,.24,.05])*g.uniform(.85,1.15,9)); z=Z.cinta(y,D.VOCES['N']['f'])
    else: a,b=D.RESPIRA[j]; z=Z.cinta(x[int(a*sr):int(b*sr)],D.VOCES['N']['f'])
    n=len(z); u=np.linspace(0,1,n); z=z*np.sin(np.pi/2*np.clip(np.minimum(u/.35,(1-u)/.3),0,1))**2; return z/np.sqrt((z**2).mean())
if __name__=='__main__':
    ii=[i for i,g in enumerate(G) if not solo or g[0] in solo]
    with ProcessPoolExecutor(4) as ex: R=dict(zip(ii,ex.map(uno,ii,chunksize=2)))
    N_=int(sr*(sum(len(r[0]) for r in R.values())/sr+sum(G[i][2]['d'] for i in ii)+3)); o=np.zeros(N_); cu=np.zeros(N_); pl=np.zeros(N_); pos=GE['entrada']; T=[]; nr=0; P=[]; pausa=lambda d:d['d']*(GE.get('aire',1) if .1<d['d']<.6 else 1)
    def pon(b,t,z): i=int(round(t*sr)); j=max(0,-i); b[i+j:i+len(z)]+=z[j:]
    for i in ii:
        z,W=R[i]; l,ws,d=G[i]; pos=REF[K0[i]][0] if REF else pos; t=pos-W[0][0]; pon(o,t,z); c=d.get('cueva',D.VOCES[d['voz']].get('cueva',0))
        if c: pon(cu,t,z*c)
        if d.get('coro'): pon(pl,t,z*.16)
        if 'r' in d and D.RESPIRA: q=aire(d['r'][0],i)*Z.db(-23+d['r'][1]); pon(o,pos-.05-len(q)/sr,q); nr+=1
        T+=[[round(t+v,3) for v in w] for w in W]; P.append(pausa(d)); pos=t+W[-1][1]+pausa(d)
        if '-v' in A: print(l,ws[0]['w'],round(t+W[0][0],2),f"dura {W[-1][1]-W[0][0]:.2f} (en la grabacion {ws[-1]['b']-ws[0]['a']:.2f})")
    if REF: dv=np.abs(np.array([w[:2] for w in T])-np.array([REF[k][:2] for i in ii for k in range(K0[i],K0[i+1])])); print(f'tiempos conservados: desvio mediano {np.median(dv)*1000:.0f} ms, maximo {dv.max()*1000:.0f} ms'); T=[REF[k] for i in ii for k in range(K0[i],K0[i+1])] if dv.max()<.045 else T
    if cu.any(): o+=Z.fftconvolve(cu,C.eco(sr))[:N_]
    if pl.any(): o+=Z.fftconvolve(pl,C.eco(sr,.7,300,5200,8))[:N_]
    o=Z.rotador(o[:int((pos-P[-1]+.55)*sr)],sr); o=C.videojuego(o,sr) if '--videojuego' in A else Z.limitador(o,sr,.94,.012); w=wave.open(sal,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(np.round(o*32767).astype(np.int16).tobytes()); w.close(); json.dump(T,open(sal[:-4]+'.json','w'))
    P=np.array(P[:-1] or [0]); print(f'{len(x)/sr:.1f} -> {len(o)/sr:.1f} s | {len(ii)} tramos, {nr} respiraciones | pausas de {P.min():.2f} a {P.max()}, mediana {np.median(P):.2f} | pico {np.abs(o).max():.2f}')
