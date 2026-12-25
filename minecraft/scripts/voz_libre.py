#!/usr/bin/env python3
"""Lee el guion con la voz libre (motor/tts.py), sin gastar creditos: hace varias tomas de cada frase y se queda con la que mejor se entiende y mas viva suena.
Uso: voz_libre.py <episodio> <salida.wav> <carpeta del reconocedor> [-n tomas] [-m M4:2,F3:1] [-v velocidad] [-s a1,c2+: repetir esas lineas; con +, solo se cambia si la nueva es mejor]     Despues, como con cualquier grabacion: fonemas.py <episodio> <salida.wav> ... e interpreta.py <episodio>
La carpeta del reconocedor es la de oye.py. direccion.py puede traer LIBRE=dict(mezcla={...},vel=1.27,voces={'A':{'M5':1}},dice={'Krampus':'Crampus'}): la mezcla de Tuga, la de cada personaje (los nombres de VOCES) y palabras que se escriben de otra manera para que las pronuncie bien."""
import sys,os; os.environ.setdefault('OPENBLAS_NUM_THREADS','1'); os.environ.setdefault('OMP_NUM_THREADS','1')
import re,json,time,pickle,importlib.util,numpy as np,soundfile as sf,librosa,parselmouth; H=os.path.dirname(os.path.abspath(__file__)); sys.path[:0]=[H,H+'/../motor']; import alinear
from concurrent.futures import ProcessPoolExecutor; from difflib import SequenceMatcher; from oye import lim
TUGA={'M1':1,'M4':1,'F3':1}; VEL=1.27; PAUSA=.38; V=DEC=None
def abre(asr):
    global V,DEC; from tts import Voz; from pocketsphinx import Decoder
    V=Voz(1); DEC=Decoder(hmm=f'{asr}/cmusphinx-es-5.2/model_parameters/voxforge_es_sphinx.cd_ptm_4000',lm=f'{asr}/es-20k.lm.gz',dict=f'{asr}/es.dict',loglevel='FATAL')
def limpia(y,sr): e=np.sqrt(np.convolve(y**2,np.ones(882)/882,'same')); h=np.flatnonzero(e>e.max()*.012); y=y[max(0,h[0]-1300):h[-1]+3500].copy(); m=300; y[:m]*=np.linspace(0,1,m); y[-m:]*=np.linspace(1,0,m); return y
def toma(a):
    k,g,mez,vel,sem,modo,fin=a; sr=V.sr; t=' '.join(g); g=[*g[:-1],re.sub(r'\.+(?=[»"]?$)',fin,g[-1])] if fin else g # fin: con punto final, esta voz se hunde a grave; con otro signo aguanta el tono
    # g: los tramos de direccion.py; entre uno y otro tiene que haber silencio
    if modo==2 and len(g)>1: # tramo a tramo: para seguro
        Y=[limpia(V.di(q,mez,vel,sem+i),sr) for i,q in enumerate(g)]; R=np.sqrt((Y[0]**2).mean()); y=np.concatenate([c for q in Y for c in(q*(R/np.sqrt((q**2).mean()))**.6,np.zeros(int(.2*sr)))][:-1])
    else: y=limpia(V.di(marca(g,';') if modo==1 else ' '.join(g),mez,vel,sem),sr)
    e=np.sqrt(np.convolve(y**2,np.ones(441)/441,'same')); c=np.flatnonzero(np.diff(np.concatenate([[0],(e<np.percentile(e,92)*.03).astype(int),[0]]))).reshape(-1,2); fu=np.percentile(e,92); C=[(p+q)/2/len(y) for p,q in c if q-p>.12*sr and e[q:].max(initial=0)>.35*fu]; n=np.cumsum([len(lim(q)) for q in g]); falta=sum(not any(abs(m-u)<.2 for m in C) for u in n[:-1]/n[-1])
    z=np.concatenate([np.zeros(4000),librosa.resample(y,orig_sr=sr,target_sr=16000),np.zeros(4800)]); z=(np.clip(z/np.abs(z).max()*.7,-1,1)*32767).astype('<i2').tobytes(); DEC.start_utt(); DEC.process_raw(z,full_utt=True); DEC.end_utt(); o=DEC.hyp(); o=o.hypstr if o else ''
    ent=SequenceMatcher(None,lim(t).replace(' ',''),lim(o).replace(' ','')).ratio(); q=parselmouth.Sound(y,sr).to_pitch_ac(time_step=.01,pitch_floor=50,pitch_ceiling=450,voicing_threshold=.45).selected_array['frequency']; q=q[q>0]; q=q if len(q)>9 else np.full(9,130.); med=float(np.median(q)); st=12*np.log2(q/med)
    return k,y,ent,float(np.percentile(st,95)),-float(np.percentile(st,4)),med,falta,o
def nota(r,hz): _,_,ent,sube,hunde,med,falta,_=r; return ent-.4*falta+.03*min(sube,7)+.012*min(hunde,4)-.05*max(0,hunde-5)-.035*max(0,abs(12*np.log2(med/hz))-1) # que se entienda, que suba con vida, que no se hunda y que sea siempre el mismo personaje
limpio=lambda t:re.sub(r'\*!?|\^+|!!|(?<=\s)!(?=[a-záéíóúñ«])|^!(?=[a-záéíóúñ«])|[~|]','',t)
def trozos(l,FR): # una toma por frase, hasta el punto (los suspensivos tambien cortan): [los tramos de direccion.py que la forman]
    P=[limpio(t) for t,_ in FR[l[0]]] if l[0] in FR else [q.strip() for q in re.findall(r'.+?(?:[.!?…]+["»]?(?=\s|$)|$)\s*',limpio(l[1])) if q.strip()]; assert ' '.join(P)==re.sub(r'\*!?|[~|]','',l[1]),(l[0],P); G=[]; v0=corta=None; X=[d.get('voz') for _,d in FR[l[0]]] if l[0] in FR else [None]*len(P)
    for q,v in zip(P,X): # [voz del personaje, tramos]; cada personaje, en su propia toma
        if corta is not False or v!=v0: G.append((v,[]))
        G[-1][1].append(q); v0=v; corta=bool(re.search(r'[.!?…]["»]?$',q))
    return G
def marca(g,c): return ' '.join(q if i==len(g)-1 else re.sub(r'[,;:]?$',c,q) for i,q in enumerate(g)) # con punto y coma o suspensivos, para que pare donde hace falta
if __name__=='__main__':
    A=sys.argv[1:]; ep,sal,asr=A[:3]; op=lambda k,d:A[A.index(k)+1] if k in A else d; N=int(op('-n',6)); L=alinear.guion(ep); f=f'{ep}/direccion.py'; C={}; FR={}
    if os.path.exists(f): sp=importlib.util.spec_from_file_location('d',f); D=importlib.util.module_from_spec(sp); sp.loader.exec_module(D); C=getattr(D,'LIBRE',{}); FR=D.FRASES
    mez={p.split(':')[0]:float(p.split(':')[1]) for p in op('-m','').split(',') if p} or C.get('mezcla',TUGA); vel=float(op('-v',C.get('vel',VEL))); U=[]
    for l in L:
        for v,g in trozos(l,FR):
            for a,b in C.get('dice',{}).items(): g=[q.replace(a,b) for q in g]
            m=C.get('voces',{}).get(v,mez); U.append((l[0],g,m))
    cl=lambda u:json.dumps([u[1],u[2],vel],ensure_ascii=False); G=sal[:-4]+'_tomas.pkl'; otra=op('-s','').split(','); H={k:v for k,v in (pickle.load(open(G,'rb')) if os.path.exists(G) else {}).items()} # las frases que no cambian no se repiten; -s a1,c2 las repite con otras tomas
    F=[k for k,u in enumerate(U) if cl(u) not in H or u[0] in otra or u[0]+'+' in otra]; mov=int(time.time())%997 if '-s' in A else 0; R=[]
    if F:
        with ProcessPoolExecutor(4,initializer=abre,initargs=(asr,)) as ex: R=list(ex.map(toma,[(k,U[k][1],U[k][2],vel,(s+mov)*101+k,s%3,('','...','!')[(s//3+s)%3]) for k in F for s in range(N)]))
    mz=lambda u:json.dumps(u[2]); med={}
    for u in U: med.setdefault(mz(u),[r[5] for r in R if mz(U[r[0]])==mz(u)] or [H[cl(q)][5] for q in U if mz(q)==mz(u) and cl(q) in H])
    for k in F: H[cl(U[k])]=max([r for r in R if r[0]==k]+([H[cl(U[k])]] if U[k][0]+'+' in otra else []),key=lambda r:nota(r,np.median(med[mz(U[k])])))
    pickle.dump({cl(u):H[cl(u)] for u in U},open(G,'wb')); B=[H[cl(u)] for u in U]; ref=np.median([np.sqrt((b[1]**2).mean()) for b in B]); o=[np.zeros(8820)]
    for (l,g,_),b in zip(U,B): t=' '.join(g); y=b[1]*ref/np.sqrt((b[1]**2).mean()); o+=[y,np.zeros(int(PAUSA*44100))]; print(f"{'OJO ' if b[2]<.7 or b[6] or b[4]>7.5 else '    '}{l} se entiende {b[2]:.2f}, sube {b[3]:.1f}, baja {b[4]:.1f} st, {b[5]:.0f} Hz | {t}  =>  {b[7]}")
    x=np.concatenate(o); sf.write(sal,x/np.abs(x).max()*.9,44100,subtype='PCM_16'); print(f'{len(U)} frases x {N} tomas, {len(x)/44100:.1f} s | media: se entiende {np.mean([b[2] for b in B]):.2f}, sube {np.mean([b[3] for b in B]):.1f}, baja {np.mean([b[4] for b in B]):.1f} st')
