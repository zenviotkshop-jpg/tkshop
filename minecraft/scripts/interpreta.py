#!/usr/bin/env python3
"""Hace la voz definitiva: <ep>/voz_original.wav + voz_fonemas.json (los crea fonemas.py) + direccion.py  ->  voz.wav y voz.json
Uso: interpreta.py <episodio> [-o salida.wav] [-g a1,a2]      (-g: solo esas frases, para probar)"""
import sys,json,os,re,wave,importlib.util,numpy as np; H=os.path.dirname(os.path.abspath(__file__)); sys.path[:0]=[H,H+'/../motor']; import voz as Z,interprete as I,alinear
from concurrent.futures import ProcessPoolExecutor
A=sys.argv[1:]; ep=A[0]; sal=A[A.index('-o')+1] if '-o' in A else f'{ep}/voz.wav'; solo=A[A.index('-g')+1].split(',') if '-g' in A else None
sp=importlib.util.spec_from_file_location('d',os.environ.get('DIRECCION',f'{ep}/direccion.py')); D=importlib.util.module_from_spec(sp); sp.loader.exec_module(D); x,sr=Z.lee(f'{ep}/voz_original.wav'); S=json.load(open(f'{ep}/voz_fonemas.json')); GE=D.GENERAL
# reparte las palabras en los grupos de la direccion y comprueba que el texto es el del guion
G=[]; k=0
for l in alinear.guion(ep):
    ps=[re.sub(r'\*!?','',w) for w in l[1].split(' ')]; q=0
    for t,d in D.FRASES[l[0]]:
        W=[]
        for m in t.split(' '):
            w,mk=I.lee_marcas(m); assert w==ps[q]==S[k]['w'],(l[0],m,ps[q],S[k]['w']); W.append({**S[k],'m':mk}); q+=1; k+=1
        G.append((l[0],W,{**dict(v=1,t=0,g=0,m=GE['m'],c=GE['contraste'],e=0,s=0,d=.26,voz='N'),**d}))
    assert q==len(ps),l[0]
def uno(i):
    l,W,d=G[i]; V=D.VOCES[d['voz']]; a,b=W[0]['a'],W[-1]['b']; ha=a-(G[i-1][1][-1]['b'] if i else 0); hb=(G[i+1][1][0]['a'] if i+1<len(G) else len(x)/sr)-b; p0,p1=min(.07,max(0,ha*.45)),min(.24,max(0,hb*.55)); rng=np.random.default_rng(100+i)
    z,pos,inf=I.graba(x,sr,W,a-p0,b+p1,{**d,'suelta':hb<.03 and i+1<len(G)},V,GE,rng); n=len(z); q=max(int((.007 if W[0]['f'][0][0] in I.SORDAS else .022)*sr),int(p0*.5*sr)); z[:q]*=np.sin(np.linspace(0,np.pi/2,q))**2; q=int((p1*.6 if p1>.03 else .012)*sr); q=min(max(q,8),n//2); z[-q:]*=np.cos(np.linspace(0,np.pi/2,q))**2
    m=int(.06*sr); z=np.concatenate([np.zeros(m),z,np.zeros(m)]); z=Z.acaba(z,sr,V['eq'],V['eses'],V['compresion'],rot=0)
    # volumen de la frase: cuenta sobre todo la vocal mas fuerte. Con la media sola, un grito corto ('¡Al saco!') se quedaba igual de alto que una frase tranquila
    c=GE.get('cresta',99)-(1.5 if d['e']>=.9 else 0); z=Z.limitador(z,sr,np.sqrt(Z.suave(z**2,sr,.08).max())*Z.db(c),.001) # lima solo las puntas de cada latido, en proporcion a su frase: asi un grito puede sonar fuerte sin que el limitador final lo aplaste
    kz=Z.lfilter(*Z.estante(sr,1600,4),z); e=Z.suave(kz**2,sr,.08); media=10*np.log10((kz[e>e.max()*.04]**2).mean()); vocal=10*np.log10(e.max()); z=z*Z.db(-23-(.2*media+.8*(vocal-GE.get('vocal',5.5)))+d['g']*GE['volumen']+V['g'])
    return z,[(m/sr+pos(w['a']),m/sr+pos(w['b'])) for w in W],inf
def aire(j,rng): # una respiracion de verdad de la grabacion
    a,b=D.RESPIRA[j]; z=x[int(a*sr):int(b*sr)].copy(); z=Z.cinta(z,D.VOCES['N']['cinta']*rng.uniform(.93,1.06)); z=Z.ecualiza(z,sr,[(9000,4)]); n=len(z); u=np.linspace(0,1,n); z*=np.sin(np.pi/2*np.clip(np.minimum(u/.35,(1-u)/.3),0,1))**2; return z/np.sqrt((z**2).mean())
if __name__=='__main__':
    pausa=lambda d:d['d']*(GE.get('aire',1) if .1<d['d']<.6 else 1)
    ii=[i for i,g in enumerate(G) if not solo or g[0] in solo]
    with ProcessPoolExecutor(4) as ex: R=dict(zip(ii,ex.map(uno,ii,chunksize=2)))
    N_=int(sr*(sum(len(r[0]) for r in R.values())/sr+sum(G[i][2]['d'] for i in ii)+3)); o=np.zeros(N_); cu=np.zeros(N_); pos=GE['entrada']; T=[]; inf=[]; rng=np.random.default_rng(7); nr=0
    def pon(b,t,z):
        i=int(round(t*sr)); j=max(0,-i); b[i+j:i+len(z)]+=z[j:]
    for i in ii:
        z,W,f=R[i]; l,ws,d=G[i]; t=pos-W[0][0]; pon(o,t,z)
        if D.VOCES[d['voz']].get('cueva',0) or d.get('cueva'): pon(cu,t,z*d.get('cueva',D.VOCES[d['voz']].get('cueva',0)))
        if 'r' in d: q=aire(d['r'][0],rng)*10**((-23+d['r'][1])/20); pon(o,pos-.07-len(q)/sr,q); nr+=1
        T+=[[round(t+a,3),round(t+b,3)] for a,b in W]; inf.append((l,ws[0]['w'],round(pos,2),round(W[-1][1]-W[0][0],2),pausa(d),round(f['tono']),round(f['agudo']))); pos=t+W[-1][1]+pausa(d)
    if GE.get('sala'): o+=Z.fftconvolve(o,I.sala(sr))[:N_]*GE['sala']
    if cu.any(): o+=Z.fftconvolve(cu,I.cueva(sr))[:N_]
    o=Z.rotador(o[:int((pos-pausa(G[ii[-1]][2])+.55)*sr)],sr); o=Z.limitador(o*GE['nivel'],sr,.94,.012); w=wave.open(sal,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(np.round(o*32767).astype(np.int16).tobytes()); w.close(); json.dump(T,open(sal[:-4]+'.json','w'))
    if '-v' in A: [print(*q) for q in inf]
    P=np.array([q[4] for q in inf[:-1]]); print(f'{len(x)/sr:.1f} -> {len(o)/sr:.1f} s | {len(ii)} frases, {nr} respiraciones | pausas de {P.min():.2f} a {P.max()}, mediana {np.median(P):.2f} | tono de cada frase {min(q[5] for q in inf)}-{max(q[5] for q in inf)} Hz, el mas agudo {max(q[6] for q in inf)} | pico {np.abs(o).max():.2f}')
