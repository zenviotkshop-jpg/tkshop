"""Elige la mejor toma de cada linea, le quita las pausas de mas y monta la pista de voz con el tiempo exacto de cada palabra.
monta_voz.py elige <guion.json> <carpeta de tomas> [k/K]     mide las tomas (Whisper + viveza); con k/K se reparte entre procesos. Escribe medidas_k.json
monta_voz.py monta <guion.json> <carpeta de tomas> <voz.json> <voz.wav>   junta las medidas, elige, recorta, acelera un pelin y monta. Con k/K al final solo escucha una parte de las lineas (se lanzan K a la vez) y no monta
En ep/tomas_fijas.json se puede fijar a mano la toma de una linea: {"a5":2}"""
import sys,os,re,glob,json,warnings; warnings.filterwarnings('ignore'); os.environ.setdefault('HF_HUB_DISABLE_XET','1'); import numpy as np,librosa,soundfile as sf
from difflib import SequenceMatcher
NUM={'1':'one','2':'two','3':'three','4':'four','5':'five','10':'ten','16':'sixteen','26':'twenty six','40':'forty','41':'forty one','1000000':'a million','13':'thirteen','14':'fourteen','15':'fifteen','17':'seventeen','100':'a hundred','200':'two hundred','300':'three hundred','400':'four hundred','1000':'a thousand','10000':'ten thousand','100000':'a hundred thousand','200000':'two hundred thousand','300000':'three hundred thousand','400000':'four hundred thousand','0':'zero','999999':'nine hundred ninety nine thousand nine hundred and ninety nine'}
def limpia(t): t=re.sub(r'(?<=\d),(?=\d)','',t.lower().replace('’',"'")); t=re.sub(r'\d+',lambda m:NUM.get(m[0],m[0]),t.replace('-',' ')); return re.findall(r"[a-z']+",t)
def whisper(m='small',h=2):
    from faster_whisper import WhisperModel; return WhisperModel('Systran/faster-whisper-small' if m=='small' else 'mobiuslabsgmbh/faster-whisper-large-v3-turbo',device='cpu',compute_type='int8',cpu_threads=h)
def tramos(y,sr,db=-36,hop=.005):
    """trozos con voz [ini,fin) en muestras: lo que queda por debajo del umbral es silencio"""
    h=int(sr*hop); e=librosa.feature.rms(y=y,frame_length=h*4,hop_length=h)[0]; v=20*np.log10(e/np.percentile(e,98)+1e-6)>db; T=[]; i=0
    while i<len(v):
        if v[i]:
            j=i
            while j<len(v) and v[j]: j+=1
            T.append([i*h,j*h]); i=j
        else: i+=1
    return [t for t in T if t[1]-t[0]>sr*.02]
def aprieta(y,sr,hueco=.12,largo=None):
    """silencios de dentro, como mucho de `hueco` s; el mas largo puede quedarse en `largo` (un ... del guion)"""
    T=tramos(y,sr); m=int(sr*.030); T=[[max(0,a-m),min(len(y),b+int(sr*.045))] for a,b in T]; J=[T[0]]
    for a,b in T[1:]:
        if a<=J[-1][1]: J[-1][1]=b
        else: J.append([a,b])
    H=[J[i+1][0]-J[i][1] for i in range(len(J)-1)]; gordo=int(np.argmax(H)) if H and largo else -1; f=int(sr*.006); o=[]
    for i,(a,b) in enumerate(J):
        s=y[a:b].copy(); s[:f]*=np.linspace(0,1,f); s[-f:]*=np.linspace(1,0,f); o.append(s)
        if i<len(H): o.append(np.zeros(min(H[i],int(sr*(largo if i==gordo else hueco)))))
    return np.concatenate(o).astype(np.float32)
def acelera(y,sr,k,tono=0.):
    if abs(k-1)<.005 and not tono: return y
    import python_stretch as ps; s=ps.Signalsmith.Stretch(); s.configure(1,int(sr*.05),int(sr*.0125)) if hasattr(s,'configure') else s.preset(1,sr); s.timeFactor=1/k; tono and s.setTransposeSemitones(tono); return s.process(y[None].astype(np.float32))[0]
def mide(y,sr):
    z=librosa.resample(y,orig_sr=sr,target_sr=16000); f=librosa.yin(z,fmin=60,fmax=600,sr=16000,frame_length=1024); e=librosa.feature.rms(y=z,frame_length=1024,hop_length=256)[0][:len(f)]; v=e>e.max()*.12; f=f[:len(e)][v]; hz=float(np.median(f)); s=12*np.log2(f/hz); return z,hz,float(np.percentile(s,92)-np.percentile(s,10)),float(np.std(np.clip(s,-12,12)))
def main():
    q,gu,d,*A=sys.argv[1:]; G=json.load(open(gu)); D={l[0]:l for l in G}
    if q=='elige':
        k,K=map(int,(A[0] if A else '0/1').split('/')); F=sorted(glob.glob(d+'/*_[0-9].wav')+glob.glob(d+'/*_[0-9][0-9].wav'))[k::K]; fm=f'{d}/medidas_{k}.json'; R=json.load(open(fm)) if os.path.exists(fm) else {}; W=None
        for a in F:
            n=os.path.basename(a)[:-4]
            if n in R: continue
            W=W or whisper(); y,sr=sf.read(a); y=y.astype(np.float32); i=n.rsplit('_',1)[0]
            if i not in D: continue
            dice=D[i][2]; T=tramos(y,sr); y=y[T[0][0]:T[-1][1]]; voz=sum(b-a for a,b in T)/sr; z,hz,ra,vi=mide(y,sr); S,_=W.transcribe(z,language='en',beam_size=3); oye=' '.join(s.text for s in S).strip(); A1,B=limpia(dice),limpia(oye)
            R[n]=dict(ent=round(SequenceMatcher(None,A1,B).ratio(),2),hz=round(hz),rango=round(ra,1),viv=round(vi,1),seg=round(len(y)/sr,2),ppm=round(len(A1)/voz*60),oye=oye); json.dump(R,open(fm,'w'),indent=0)
        return
    R={}; [R.update(json.load(open(f))) for f in glob.glob(d+'/medidas_*.json')]; ff=os.path.join(os.path.dirname(gu),'tomas_fijas.json'); FI=json.load(open(ff)) if os.path.exists(ff) else {}; W=None; SR=48000; fp=f'{d}/palabras.json'; PA={}; [PA.update(json.load(open(g))) for g in sorted(glob.glob(f'{d}/palabras*.json'))]; # las palabras ya medidas de cada toma, para no escucharlas otra vez
    kK=tuple(map(int,A[2].split('/'))) if len(A)>2 else None; pista=[]; t=.12; O={}
    R={n:r for n,r in R.items() if n.rsplit('_',1)[0] in D}; med={p:np.median([r['hz'] for n,r in R.items() if D[n.rsplit('_',1)[0]][1]==p] or [200]) for p in {l[1] for l in G}}
    for ii,(i,p,dice,pausa,*_) in enumerate(G):
        if kK and ii%kK[1]!=kK[0]: continue
        C=[(n,r) for n,r in R.items() if n.rsplit('_',1)[0]==i]; nota=lambda r:7*r['ent']+.13*min(r['rango'],18)+.22*min(r['viv'],7)+min(r['ppm'],240)/260-2.6*max(0,np.log2(r['hz']/med[p])-.20)-2.0*max(0,-np.log2(r['hz']/med[p])-.45); C.sort(key=lambda c:-nota(c[1])); n=f'{i}_{FI[i]}' if i in FI else C[0][0]; r=R[n]
        y,sr=sf.read(f'{d}/{n}.wav'); y=librosa.resample(y.astype(np.float32),orig_sr=sr,target_sr=SR); nar=p=='narrador'; y=aprieta(y,SR,.13 if nar else .16,.42 if '...' in dice else None)
        n0=len(y)/SR; meta=len(limpia(dice))/n0*60; vel=(min(1.14,205/meta) if meta<205 else max(.87,232/meta) if meta>232 else 1.) if nar else max(.78,185/meta) if p=='clerigo' and meta>185 else 1.; k=1/vel; y=acelera(y,SR,k,-1. if nar else 0.); y=y/np.sqrt(np.mean(y[np.abs(y)>np.abs(y).max()*.05]**2))*.12
        # el narrador, entre 205 y 232 palabras por minuto; con ganas sube de tono, asi que baja un semitono
        X=dice.split(); cl=f'{n}|{dice}'
        if cl in PA and len(PA[cl])==len(X): T=[list(q) for q in PA[cl]]; falta=[]; dur=len(y)/SR; lx=[''.join(limpia(w)) for w in X]
        else:
         W=W or whisper('small',4 if not kK else 2); S,_=W.transcribe(librosa.resample(y,orig_sr=SR,target_sr=16000),language='en',beam_size=5,word_timestamps=True); P=[w for s in S for w in s.words]; oy=[(''.join(limpia(w.word)) or '-',w.start,w.end) for w in P]; X=dice.split(); lx=[''.join(limpia(w)) for w in X]; T=[None]*len(X)
         for a,b,c in SequenceMatcher(None,lx,[o[0] for o in oy],autojunk=False).get_matching_blocks():
             for j in range(c): T[a+j]=[oy[b+j][1],oy[b+j][2]]
         dur=len(y)/SR; falta=[X[j] for j in range(len(X)) if T[j] is None]
         for j in range(len(X)): # las que no caso, repartidas entre sus vecinas
             if T[j] is None:
                 a=next((T[m][1] for m in range(j-1,-1,-1) if T[m]),0.); m=next((m for m in range(j+1,len(X)) if T[m]),None); b=T[m][0] if m is not None else dur; q=(m if m is not None else len(X))-j; T[j]=[a,a+(b-a)/q]
         PA[cl]=[[round(a,3),round(b,3)] for a,b in T]
        O[i]=dict(a=round(t,3),b=round(t+dur,3),w=[[X[j],round(t+T[j][0],3),round(t+T[j][1],3)] for j in range(len(X))]); pista.append((t,y)); print(i,n,{a:b for a,b in r.items() if a!='oye'},f'{len(lx)/dur*60:.0f} ppm final, x{1/k:.2f}',('OYE: '+r['oye']) if r['ent']<1 else '',('sin casar: '+' '.join(falta)) if falta else '',flush=True); t+=dur+pausa
    if kK: json.dump(PA,open(f'{fp[:-5]}_{kK[0]}.json','w')); return
    json.dump(PA,open(fp,'w')); v=np.zeros(int(t*SR)+SR); [v.__setitem__(slice(int(a*SR),int(a*SR)+len(y)),v[int(a*SR):int(a*SR)+len(y)]+y) for a,y in pista]; sf.write(A[1],v[:int(t*SR)],SR); json.dump(dict(dur=round(t,3),lineas=O),open(A[0],'w'),ensure_ascii=False,indent=0); print('dura',round(t,2))
if __name__=='__main__': main()
