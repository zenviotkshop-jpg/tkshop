"""La manera de hablar de Tuga: que hace con el tono, el ritmo y el volumen en cada silaba segun el sitio de la frase y el signo que la cierra (en «...» sube, en el punto cae, la ultima silaba dura el doble).
Se aprende de lo que ya ha grabado (manera_tuga.npz; se rehace con: python3 motor/manera.py) y sirve para dos cosas: voz_libre.py elige con ella la toma que habla como Tuga, e interpreta.py pone lo que falte en los finales (GENERAL['alto'] y GENERAL['cola']). Solo son numeros de melodia y ritmo: no lleva sonido ni nada de la garganta de quien grabo."""
import sys,os,re,json,zlib,numpy as np; os.environ.setdefault('OPENBLAS_NUM_THREADS','1'); H=os.path.dirname(os.path.abspath(__file__)); sys.path[:0]=[H+'/../scripts',H]
import librosa,parselmouth
VOC='aeiou'; SG=['...','.',',','!','?',':',';','-']
ATONAS=set('el la los las un una unos unas de del al a en y e o u que se me te le lo nos os su sus mi mis tu tus con por para sin si no ni ya es más pero como cuando donde porque entre hasta desde'.split())
def signo(w): m=re.search(r'([.,:;!?…]+)["»]?[.,]*$',w); s=m.group(1) if m else ''; return '...' if '...' in s or '…' in s else '?' if '?' in s else '!' if '!' in s else s[:1]
def arriba(t,d={}): # como acaba un tramo con suspensivos o coma: 1 en alto, -1 abajo, 0 si acaba de otra forma. Tuga deja en alto seis de cada diez; si van todos igual, suena a cantinela. En direccion.py se elige con fin=1 o fin=-1; si no, a suertes (siempre la misma para la misma frase)
    return 0 if signo(t.split(' ')[-1]) not in('...',',') else d.get('fin') or (1 if zlib.crc32(t.encode())%10<6 else -1)
def tono(y,sr,lo=60,hi=420): # semitonos sobre 100 Hz cada 5 ms, sin huecos; y donde habia tono de verdad
    p=parselmouth.Sound(y.astype(float),sr).to_pitch_ac(time_step=.005,pitch_floor=lo,pitch_ceiling=hi,silence_threshold=.03,voicing_threshold=.42,octave_cost=.015,octave_jump_cost=.55); q=p.selected_array['frequency']; t=p.xs(); v=q>0
    return (t,np.zeros(len(q)),v) if v.sum()<5 else (t,np.interp(t,t[v],12*np.log2(q[v]/100)),v)
def silabas(P,y,sr,lo=60,hi=420): # P: [(palabra, que sonido es el fuerte, [(sonido,desde,hasta)])] -> un renglon por vocal o diptongo
    t,c,v=tono(y,sr,lo,hi); n=int(.02*sr); e=20*np.log10(np.sqrt(np.convolve(y**2,np.ones(n)/n,'same'))+1e-5); S=[]; L=len(y)/sr
    for i,(w,tn,F) in enumerate(P):
        k=0
        while k<len(F):
            if F[k][0] in VOC:
                j=k
                while j+1<len(F) and F[j+1][0] in VOC and (F[j][0] in 'iu' or F[j+1][0] in 'iu'): j+=1
                a=min(max(0.,F[k][1]),L-.02); b=min(max(a+.01,F[j][2]),L); m=(t>=a)&(t<=b); s=c[m] if m.sum()>2 else np.interp([a,(a+b)/2,b],t,c); q=max(1,len(s)//3)
                S.append(dict(i=i,ton=tn is not None and k<=tn<=j,v=F[tn][0] if tn is not None and k<=tn<=j else F[j][0],a=a,b=b,ini=float(np.mean(s[:q])),med=float(np.median(s)),fin=float(np.mean(s[-q:])),vol=float(e[int(a*sr):max(int(a*sr)+1,int(b*sr))].max()),son=float(v[m].mean()) if m.any() else 0.)); k=j
            k+=1
    return S
def grupos(P,S,hueco=.12): # indices de silaba de cada golpe de voz, de silencio a silencio
    G=[]
    for k,s in enumerate(S):
        if not G or (s['i']!=S[G[-1][-1]]['i'] and P[s['i']][2][0][1]-P[S[G[-1][-1]]['i']][2][-1][2]>hueco): G.append([])
        G[-1].append(k)
    return G
def rasgos(ps,S,G,prev=''): # como esta puesta cada silaba en la frase
    from fonemas import limpia; O=[None]*len(S)
    for gi,g in enumerate(G):
        n=len(g); w0,w1=S[g[0]]['i'],S[g[-1]]['i']; f=signo(ps[w1]) or '-'; T=[k for k,s in enumerate(g) if S[s]['ton'] and limpia(ps[S[s]['i']]) not in ATONAS] or [k for k,s in enumerate(g) if S[s]['ton']] or [n-1]; nu=T[-1]; tx=' '.join(ps[w0:w1+1]); ant=signo(ps[w0-1]) if w0>0 else prev or '.'
        for k,s in enumerate(g):
            z=S[s]; act=limpia(ps[z['i']]) not in ATONAS; ta=[t for t in T if t<=k]; u=T.index(ta[-1]) if ta else -1; pw=[q for q in g if S[q]['i']==z['i']]
            O[s]=[k,n-1-k,k/max(1,n-1),n,z['ton'],z['ton'] and act,k-nu,k==nu,k>nu,k==n-1,u,len(T),len(T)-1-u,k-(ta[-1] if ta else -1),act,len(pw),pw.index(s),'¿' in tx or f=='?','¡' in tx or f=='!',gi==0,gi==len(G)-1,k==T[0],bool(re.search(r'[,;:]$',ps[z['i']])),'«' in ps[z['i']]]+[f==q for q in SG]+[ant==q for q in SG]+[z['v']==q for q in VOC]
    return np.array(O,float)
def medidas(S): # tono al empezar, en medio y al acabar, duracion (octavas) y volumen de cada silaba, respecto a lo normal de esa voz
    md=np.median([s['med'] for s in S]); vm=np.median([s['vol'] for s in S]); dm=np.median([s['b']-s['a'] for s in S]); return np.array([[s['ini']-md,s['med']-md,s['fin']-md,np.log2((s['b']-s['a'])/dm),s['vol']-vm] for s in S])
def lee(ep): # (palabras con su sonido fuerte y sus sonidos, grabacion)
    import soundfile as sf; x,sr=sf.read(f'{ep}/voz_original.wav'); J=json.load(open(f'{ep}/voz_fonemas.json')); return [(w['w'],w['t'],w['f']) for w in J],[w['l'] for w in J],x if x.ndim==1 else x.mean(1),sr
def alinea(y,sr,ps,M): # coloca cada palabra y cada sonido de una toma suelta. M: carpeta cmusphinx-es-5.2. Devuelve lo mismo que pide silabas(), o None
    from pocketsphinx import Decoder; from fonemas import sonidos,limpia,tonica; ws=[f'p{i}q' for i in range(len(ps))]
    d=Decoder(hmm=f'{M}/model_parameters/voxforge_es_sphinx.cd_ptm_4000',lm=None,dict=f'{M}/etc/voxforge_es_sphinx.dic',loglevel='FATAL',bestpath=False,beam=1e-80,wbeam=1e-60,pbeam=1e-80)
    for i,(w,p) in enumerate(zip(ws,ps)): d.add_word(w,' '.join(sonidos(limpia(p))),i==len(ws)-1)
    z=librosa.resample(np.concatenate([np.zeros(int(.15*sr)),y,np.zeros(int(.2*sr))]).astype(np.float32),orig_sr=sr,target_sr=16000); raw=(np.clip(z/np.abs(z).max()*.7,-1,1)*32767).astype('<i2').tobytes(); d.set_align_text(' '.join(ws))
    try:
        for q in(0,1):
            d.start_utt(); d.process_raw(raw,full_utt=True); d.end_utt()
            if q==0: d.set_alignment()
        A=[(int(w.name[1:-1]),[(p.name,p.start*.01-.15,(p.start+p.duration)*.01-.15) for p in w]) for w in d.get_alignment() if re.fullmatch(r'p\d+q',w.name)]
    except Exception: return None
    return [(ps[i],tonica(limpia(ps[i]),[f[0] for f in F]),F) for i,F in A] if [a[0] for a in A]==list(range(len(ps))) else None
def viva(y,sr): # que parte de los latidos son claramente distintos del anterior (lo mismo que mide scripts/viveza.py): 25 % o mas suena a persona; por debajo de 17 %, a robot
    p=parselmouth.Sound(y.astype(float),sr).to_pitch_ac(time_step=.01,pitch_floor=70,pitch_ceiling=420,silence_threshold=.06,voicing_threshold=.6,octave_cost=.02,octave_jump_cost=.6,voiced_unvoiced_cost=.2); q=p.selected_array['frequency']; t=p.xs(); R=[]
    for i in range(2,len(q)-2):
        if (q[i-2:i+3]>0).all():
            T=sr/q[i]; a=int(t[i]*sr); b=-1.
            for d in range(int(T*.94),int(T*1.06)+2,2):
                u,v=y[a-d:a],y[a:a+d]
                if a>=d and len(v)==d: b=max(b,float(u@v)/np.sqrt(float(u@u)*float(v@v)+1e-12))
            R.append(b)
    return float((np.array(R)<.9).mean()) if len(R)>8 else 0.
class Manera:
    def __init__(s,sin=()): # sin: [(episodio, linea)] que no se usan (para comprobarlo con frases que no ha visto)
        from sklearn.ensemble import ExtraTreesRegressor; d=np.load(H+'/manera_tuga.npz',allow_pickle=False); k=~np.isin(d['L'],[f'{e}/{l}' for e,l in sin]); s.m=ExtraTreesRegressor(300,min_samples_leaf=3,max_features=.4,n_jobs=1,random_state=0).fit(d['X'][k],d['Y'][k],sample_weight=.2+d['V'][k]); s.k=(d['Y'][k][:,1].std()/s.m.predict(d['X'][k])[:,1].std()); s.C=[np.std(d['Y'][k][:,1]),np.std(d['Y'][k][:,3])]
    def objetivo(s,ps,S,G=None,prev=''): return s.m.predict(rasgos(ps,S,G or [list(range(len(S)))],prev))
if __name__=='__main__':
    X=[];Y=[];V=[];L=[]
    for ep in sys.argv[1:] or ('ep02_ojeras','ep04_desaparecidos'):
        P,l,x,sr=lee(ep); S=silabas(P,x,sr); X.append(rasgos([p[0] for p in P],S,grupos(P,S))); Y.append(medidas(S)); V+=[s['son'] for s in S]; L+=[f"{ep[:4]}/{l[s['i']]}" for s in S]
    X,Y=np.concatenate(X),np.concatenate(Y); np.savez_compressed(H+'/manera_tuga.npz',X=X.astype('f4'),Y=Y.astype('f4'),V=np.array(V,'f4'),L=np.array(L)); print(X.shape,Y.shape,'desviacion',Y.std(0).round(2))
