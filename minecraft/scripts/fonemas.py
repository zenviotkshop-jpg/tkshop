#!/usr/bin/env python3
"""Prepara una grabacion nueva para interpreta.py: busca cada palabra y cada sonido del guion.
Uso: fonemas.py <episodio> <audio o grabacion de pantalla> <carpeta del modelo cmusphinx-es-5.2>   -> <ep>/voz_original.wav y <ep>/voz_fonemas.json
Primero coloca las palabras (alinear.py) y despues los fonemas con el modelo de voz en espanol de CMU Sphinx (SourceForge, gratis; pip install pocketsphinx)."""
import sys,re,json,subprocess,os,wave,numpy as np; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import alinear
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
        elif c!='h': o.append({'ñ':'gn','v':'b','ü':'u'}.get(c,c))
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
def linea(a):
    wav,ps,ini,fin,M=a; from pocketsphinx import Decoder
    d=Decoder(hmm=f'{M}/model_parameters/voxforge_es_sphinx.cd_ptm_4000',lm=None,dict=f'{M}/etc/voxforge_es_sphinx.dic',loglevel='FATAL',bestpath=False,beam=1e-80,wbeam=1e-60,pbeam=1e-80); ws=[f'p{i}q' for i in range(len(ps))]
    for i,(w,p) in enumerate(zip(ws,ps)): d.add_word(w,' '.join(sonidos(limpia(p))),i==len(ws)-1)
    raw=subprocess.check_output(['ffmpeg','-v','error','-i',wav,'-af',f'atrim={ini}:{fin},asetpts=PTS-STARTPTS','-ac','1','-ar','16000','-f','s16le','-']); d.set_align_text(' '.join(ws))
    for q in(0,1):
        d.start_utt(); d.process_raw(raw,full_utt=True); d.end_utt()
        if q==0: d.set_alignment()
    return [(int(w.name[1:-1]),[(p.name,ini+p.start*.01,ini+(p.start+p.duration)*.01) for p in w]) for w in d.get_alignment() if re.fullmatch(r'p\d+q',w.name)]
if __name__=='__main__':
    ep,au,M=sys.argv[1:4]; L=alinear.guion(ep); SR=44100; x=alinear.abre(au,SR); x=x/np.abs(x).max()*.9; h=int(.005*SR); e=np.sqrt((x[:len(x)//h*h].reshape(-1,h)**2).mean(1)); ref=np.percentile(e[e>0],92); k=np.flatnonzero(e>ref*.02); a0,b0=max(0,k[0]*h-int(.15*SR)),min(len(x),k[-1]*h+int(.4*SR)); x=x[a0:b0]; sal=f'{ep}/voz_original.wav'
    w=wave.open(sal,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(np.round(np.clip(x,-1,1)*32767).astype(np.int16).tobytes()); w.close()
    _,P,a,b,_=alinear.hace(sal,L); J=[]; n=0
    for l in L: ps=[re.sub(r'\*!?','',q) for q in l[1].split(' ')]; J.append((sal,ps,round(max(0,a[n]-.12),2),round(float(b[n+len(ps)-1])+.12,2),M)); n+=len(ps)
    with ProcessPoolExecutor(4) as ex: R=list(ex.map(linea,J))
    e=np.sqrt(np.convolve(x**2,np.ones(221)/221,'same'))[::44]; T=44/SR; act=e>ref*.035; S=[]
    for l,(_,ps,*_r),r in zip(L,J,R):
        assert len(r)==len(ps),(l[0],'no se ha podido colocar')
        for i,f in r: F=[q[0] for q in f]; S.append(dict(l=l[0],w=ps[i],f=[[n,round(p,3),round(q,3)] for n,p,q in f],t=tonica(limpia(ps[i]),F)))
    for q,s in enumerate(S): # principio y final de verdad de cada tramo hablado: el modelo mete algo de silencio en el primer y el ultimo sonido
        ant=S[q-1]['f'][-1][2] if q else 0; f=s['f']
        i=int(f[0][1]/T); z=np.flatnonzero(act[i:i+int(.3/T)]); z=z[0]*T if len(z) else 0
        if f[0][1]-ant>.03 or q==0 or z>.12: f[0][1]=round(min(f[0][1]+z,f[0][2]-.015),3)
        sig=S[q+1]['f'][0][1] if q+1<len(S) else len(x)/SR
        if sig-f[-1][2]>.03:
            i=int((f[-1][1]+.02)/T); j=int(min(sig,f[-1][2]+.25)/T); z=np.flatnonzero(~act[i:j]); f[-1][2]=round(max(f[-1][1]+.02,(i+(z[0] if len(z) else j-i))*T),3)
        s['a'],s['b']=f[0][1],f[-1][2]
    json.dump(S,open(f'{ep}/voz_fonemas.json','w'),ensure_ascii=False); print(f'{len(S)} palabras y {sum(len(s["f"]) for s in S)} sonidos en {len(x)/SR:.1f} s'); print('pausas de mas de 0,1 s:',' '.join(f"{p['w']}[{q['a']-p['b']:.2f}]" for p,q in zip(S,S[1:]) if q['a']-p['b']>.1))
