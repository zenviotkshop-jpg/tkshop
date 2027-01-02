#!/usr/bin/env python3
"""Prepara una grabacion nueva para interpreta.py: busca cada palabra y cada sonido del guion.
Uso: fonemas.py <episodio> <audio o grabacion de pantalla> <carpeta del modelo cmusphinx-es-5.2>   -> <ep>/voz_original.wav y <ep>/voz_fonemas.json
Primero coloca las palabras (alinear.py) y despues los fonemas con el modelo de voz en espanol de CMU Sphinx (SourceForge, gratis; pip install pocketsphinx)."""
import sys,re,json,subprocess,os,wave,numpy as np; sys.path[:0]=[os.path.dirname(os.path.abspath(__file__)),os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'motor')]; import alinear,cierre_voz # las frases del final comun que ya estan guardadas no vienen en la grabacion: se pegan al acabar
from concurrent.futures import ProcessPoolExecutor
V='aeiou'
def limpia(w): return re.sub(r'[^a-záéíóúüñ]','',w.lower())
def sonidos(w): # palabra escrita -> fonemas del modelo
    s=w.translate(str.maketrans('áéíóú','aeiou')); o=[]; i=0
    while i<len(s):
        c,n,d=s[i],s[i+1:i+2],s[i:i+2]
        if d in('ch','ll','rr'): o.append(d); i+=2; continue
        if d=='qu': o.append('k'); i+=2; continue
        if d=='gu' and s[i+2:i+3] in('e','i'): o.append('g'); i+=2; continue
        if c=='c': o.append('z' if n in('e','i') else 'k')
        elif c=='g': o.append('j' if n in('e','i') else 'g')
        elif c=='r': o.append('rr' if i==0 or s[i-1] in 'nls' else 'r')
        elif c=='y': o.append('y' if n and n in V else 'i')
        elif c!='h': o.append({'ñ':'gn','v':'b','ü':'u','w':'u'}.get(c,c))
        i+=1
    return o
def tonica(w,F): # que fonema es la vocal acentuada
    voc=[k for k,f in enumerate(F) if f in V]; ac=[k for k,c in enumerate(w) if c in 'áéíóú']; nuc=[]
    if not voc: return None
    if ac: z=re.sub(r'y$','i',re.sub(r'qu','q',re.sub(r'gu(?=[eiéí])','g',w))); return voc[min(sum(c in 'aeiouáéíóúü' for c in z[:[k for k,c in enumerate(z) if c in 'áéíóú'][0]]),len(voc)-1)]
    for k in voc:
        if F[k] in 'iu' and ((k+1 in voc and F[k+1] in 'aeo') or (k-1 in voc)): continue
        nuc.append(k)
    nuc=nuc or voc[:1]; return nuc[0] if len(nuc)==1 else nuc[-2] if w[-1] in 'aeiouns' else nuc[-1]
def linea(a): # el modelo aprendio con voces de adulto: a una voz aguda y de garganta pequena se la reconoce mejor poniendola mas despacio (k<1) y devolviendo los tiempos a su sitio
    er=None
    for k in dict.fromkeys((a[5] if len(a)>5 else 1.,.84,1.,.74,.66)):
        try: return linea_(a[:5],k)
        except RuntimeError as e: er=e
    raise er
def quiza(a): # para la segunda pasada: si no se puede colocar, vale la primera
    try: return linea(a)
    except RuntimeError: return []
def linea_(a,k):
    wav,ps,ini,fin,M=a; from pocketsphinx import Decoder
    d=Decoder(hmm=f'{M}/model_parameters/voxforge_es_sphinx.cd_ptm_4000',lm=None,dict=f'{M}/etc/voxforge_es_sphinx.dic',loglevel='FATAL',bestpath=False,beam=1e-80,wbeam=1e-60,pbeam=1e-80); ws=[f'p{i}q' for i in range(len(ps))]
    for i,(w,p) in enumerate(zip(ws,ps)): d.add_word(w,' '.join(sonidos(limpia(p))),i==len(ws)-1)
    raw=subprocess.check_output(['ffmpeg','-v','error','-i',wav,'-af',f'atrim={ini}:{fin},asetpts=PTS-STARTPTS'+(f',asetrate={int(44100*k)}' if k!=1 else ''),'-ac','1','-ar','16000','-f','s16le','-']); d.set_align_text(' '.join(ws))
    for q in(0,1):
        d.start_utt(); d.process_raw(raw,full_utt=True); d.end_utt()
        if q==0: d.set_alignment()
    return [(int(w.name[1:-1]),[(p.name,ini+p.start*.01*k,ini+(p.start+p.duration)*.01*k) for p in w]) for w in d.get_alignment() if re.fullmatch(r'p\d+q',w.name)]
def por_silencios(ps,ini,fin,act,T): # reparte las frases de una linea entre los trozos hablados: (primera palabra, ultima, desde, hasta). None si no hay bastantes silencios
    cor=[i+1 for i,w in enumerate(ps[:-1]) if re.search(r'[.:!?…]["»]?$',w)]; F=list(zip([0]+cor,cor+[len(ps)])); m=len(F)
    if m<2: return None
    z=~act[int(ini/T):int(fin/T)]; b=np.flatnonzero(np.diff(np.concatenate([[0],z.astype(int),[0]]))).reshape(-1,2)*T+ini; H=[(p,q) for p,q in b if p>ini+.2 and q<fin-.16 and q-p>=.14]
    if len(H)<m-1: return None
    n=np.array([sum(len(sonidos(limpia(w))) for w in ps[i:j]) for i,j in F],float); habla=lambda p,q:float(act[int(p/T):int(q/T)].sum())*T; r=habla(ini,fin)/n.sum(); C={(0,-1):(0.,())} # programacion dinamica: que m-1 silencios separan las frases
    for k in range(m):
        N={}
        for (kk,h),(c,v) in C.items():
            for g in (range(h+1,len(H)) if k<m-1 else [len(H)]):
                p=H[h][1] if h>=0 else ini; q=H[g][0] if g<len(H) else fin; e=n[k]*r; co=c+(habla(p,q)-e)**2/e-(.25*min(H[g][1]-H[g][0],.6) if g<len(H) else 0)
                if co<N.get((k+1,g),(1e9,))[0]: N[(k+1,g)]=(co,v+((p,q),))
        C=N
    v=min(C.values())[1]; return [(i,j,p,q) for (i,j),(p,q) in zip(F,v)]
if __name__=='__main__':
    ep,au,M=sys.argv[1:4]; L0=alinear.guion(ep); L=L0 if '--entera' in sys.argv else cierre_voz.faltan(L0); # --entera: la grabacion trae tambien el final comun (la voz libre lo lee cada vez)
    SR=44100; x=alinear.abre(au,SR); x=x/np.abs(x).max()*.9; h=int(.005*SR); e=np.sqrt((x[:len(x)//h*h].reshape(-1,h)**2).mean(1)); ref=np.percentile(e[e>0],92); k=np.flatnonzero(e>ref*.02); a0,b0=max(0,k[0]*h-int(.15*SR)),min(len(x),k[-1]*h+int(.4*SR)); x=x[a0:b0]; sal=f'{ep}/voz_original.wav'
    w=wave.open(sal,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(np.round(np.clip(x,-1,1)*32767).astype(np.int16).tobytes()); w.close()
    _,P,a,b,_=alinear.hace(sal,L); J=[]; n=0; import manera; c,v=manera.tono(x[:int(40*SR)],SR,70,600)[1:]; K0=round(float(np.clip(150/(100*2**(np.median(c[v])/12)),.74,1.)),2); K0=1. if K0>.9 else K0
    for l in L: ps=[re.sub(r'\*!?|[~|]','',q) for q in l[1].split(' ')]; J.append((sal,ps,round(max(0,a[n]-.12),2),round(float(b[n+len(ps)-1])+.12,2),M,K0)); n+=len(ps)
    with ProcessPoolExecutor(4) as ex: R=list(ex.map(linea,J))
    e=np.sqrt(np.convolve(x**2,np.ones(221)/221,'same'))[::44]; T=44/SR; act=e>ref*.035; S=[]
    # segunda pasada: cada frase por separado, entre silencio y silencio (con la linea entera, a veces una palabra se cuela al otro lado de la pausa)
    K=[(n,t) for n,j in enumerate(J) for t in (por_silencios(j[1],j[2],j[3],act,T) or [])]
    with ProcessPoolExecutor(4) as ex: R2=list(ex.map(quiza,[(sal,J[n][1][i:j],round(max(0,p-.08),2),round(q+.10,2),M,K0) for n,(i,j,p,q) in K]))
    for n in dict.fromkeys(n for n,_ in K):
        z=[(t,r) for (k,t),r in zip(K,R2) if k==n]
        if all(len(r)==t[1]-t[0] for t,r in z): R[n]=[(t[0]+i,f) for t,r in z for i,f in r]
        else: print('segunda pasada sin exito:',L[n][0])
    for l,(_,ps,*_r),r in zip(L,J,R):
        assert len(r)==len(ps),(l[0],'no se ha podido colocar')
        for i,f in r: F=[q[0] for q in f]; S.append(dict(l=l[0],w=ps[i],f=[[n,round(p,3),round(q,3)] for n,p,q in f],t=tonica(limpia(ps[i]),F)))
    # una palabra repetida («toc, toc, toc»): el modelo puede poner dos en el mismo golpe y dejarse otro sin dueño, y ese golpe se perderia al montar. Si hay tantos golpes como palabras, uno para cada una
    q=0
    while q<len(S):
        g=q+1
        while g<len(S) and limpia(S[g]['w'])==limpia(S[q]['w']) and S[g]['l']==S[q]['l']: g+=1
        if g-q>1:
            p0=S[q-1]['f'][-1][2] if q else 0; p1=S[g]['f'][0][1] if g<len(S) else len(x)/SR; z=act[int(p0/T):int(p1/T)]; H=[]
            for i,j in np.flatnonzero(np.diff(np.concatenate([[0],z.astype(int),[0]]))).reshape(-1,2)*T+p0:
                if H and i-H[-1][1]<.07: H[-1][1]=j
                else: H.append([i,j])
            H=[(i,j) for i,j in H if j-i>=.05 and e[int(i/T):int(j/T)].max()>ref*.25]; k=[sum(i-.03<(s['f'][0][1]+s['f'][-1][2])/2<j+.03 for s in S[q:g]) for i,j in H]
            if len(H)==g-q and k!=[1]*(g-q):
                print('repetidas, un golpe para cada una:',' '.join(s['w'] for s in S[q:g]),[round(float(i),2) for i,_ in H])
                for s,(i,j) in zip(S[q:g],H): f=s['f']; u,v=f[0][1],f[-1][2]; s['f']=[[m,round(float(i+(b-u)*(j-i)/(v-u)),3),round(float(i+(c-u)*(j-i)/(v-u)),3)] for m,b,c in f]
        q=g
    for q,s in enumerate(S): # principio y final de verdad de cada tramo hablado: el modelo mete algo de silencio en el primer y el ultimo sonido
        ant=S[q-1]['f'][-1][2] if q else 0; f=s['f']
        i=int(f[0][1]/T); z=np.flatnonzero(act[i:i+int(.3/T)]); z=z[0]*T if len(z) else 0
        if f[0][1]-ant>.03 or q==0 or z>.12: f[0][1]=round(min(f[0][1]+z,f[0][2]-.015),3)
        sig=S[q+1]['f'][0][1] if q+1<len(S) else len(x)/SR
        if sig-f[-1][2]>.03:
            i=int((f[-1][1]+.02)/T); j=int(min(sig,f[-1][2]+.25)/T); z=np.flatnonzero(~act[i:j]); f[-1][2]=round(max(f[-1][1]+.02,(i+(z[0] if len(z) else j-i))*T),3)
        s['a'],s['b']=f[0][1],f[-1][2]
    if len(L)<len(L0): x,S=cierre_voz.pega(L0,cierre_voz.lee(sal),S); cierre_voz.escribe(sal,x)
    json.dump(S,open(f'{ep}/voz_fonemas.json','w'),ensure_ascii=False); print(f'{len(S)} palabras y {sum(len(s["f"]) for s in S)} sonidos en {len(x)/SR:.1f} s'); print('pausas de mas de 0,1 s:',' '.join(f"{p['w']}[{q['a']-p['b']:.2f}]" for p,q in zip(S,S[1:]) if q['a']-p['b']>.1))
