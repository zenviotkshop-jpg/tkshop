#!/usr/bin/env python3
"""Lee el guion con la voz de Tuga inventada aqui (motor/voces/), sin creditos: varias tomas de cada linea, y se queda con la que se entiende entera (lo comprueba Whisper), para donde debe, destaca la palabra importante y suena mas a persona.
Uso: voz_nueva.py <episodio> <salida.wav> <carpeta del reconocedor> [-n tomas] [-v voz] [-s a1,c2: otras tomas de esas lineas; se quedan solo si son mejores] [-u: tomas enteras, sin elegir frase a frase] [-r ritmo] [-o otra_salida.wav: con las mismas tomas] [-e a1=5,h2=8+2: esa toma, elegida a mano, o una por frase]     Despues: fonemas.py <episodio> <salida.wav> ... --entera e interpreta.py <episodio>, con GENERAL['actua'] bajo: esta voz ya actua sola.
direccion.py puede traer NUEVA=dict(voz='tuga',voces={'A':'abuelo'},dice={'Krampus':'Krampus'}): la voz de Tuga, la de cada personaje (los nombres de VOCES) y palabras que se escriben de otra manera para que las diga bien. QWEN: carpeta con el Python (py) y los modelos (base, whisper); ver GUIA.md."""
import sys,os; os.environ.setdefault('OPENBLAS_NUM_THREADS','1'); os.environ.setdefault('OMP_NUM_THREADS','1')
import re,json,pickle,hashlib,subprocess,unicodedata,importlib.util,numpy as np,soundfile as sf,librosa; H=os.path.dirname(os.path.abspath(__file__)); sys.path[:0]=[H,H+'/../motor']; import alinear,manera as MN,zeta; from talla import talla
from concurrent.futures import ProcessPoolExecutor; from difflib import SequenceMatcher
VO=os.path.abspath(os.environ.get('VOCES') or H+'/../motor/voces'); Q=os.environ.get('QWEN',''); PAUSA=.45; NUM={'3':'tres','4':'cuatro','10':'diez','17':'diecisiete','30':'treinta','100':'cien','300':'trescientos','1000':'mil'}
limpio=lambda t:re.sub(r'\*!?|[~|]','',' '.join(re.sub(r'^[\^_!]+','',w) for w in t.split(' '))); solo=lambda s:re.sub(r'[^a-z0-9 ]','',unicodedata.normalize('NFD',s.lower().replace('-',' ')).encode('ascii','ignore').decode()).split()
def fuerza(FR,l,t): # cuanto pesa cada palabra marcada de un trozo: ^^ y !! el doble que ^ y !
    m=[w for x,_ in FR.get(l,[]) for w in x.split(' ')]; c=[limpio(w) for w in m]; n=t.split(' '); i=next(i for i in range(len(c)-len(n)+1) if c[i:i+len(n)]==n); return [len(re.match(r'_*([\^!]+)',w).group(1)) for w in m[i:i+len(n)] if re.match(r'_*[\^!]',w)]
def trozos(l,FR): # [voz, texto, palabras con marca] de cada linea, partida solo donde cambia el personaje
    G=[]
    for t,d in FR.get(l[0],[(l[1],{})]):
        v=d.get('voz')
        if not G or G[-1][0]!=v: G.append((v,[],[]))
        n=len(' '.join(G[-1][1]).split()); G[-1][2].extend(n+j for j,w in enumerate(t.split(' ')) if re.match(r'_*[\^!]',w)); G[-1][1].append(limpio(t))
    assert ' '.join(' '.join(g[1]) for g in G)==re.sub(r'\*!?|[~|]','',l[1]),l[0]; return [(v,' '.join(t),k) for v,t,k in G]
def falla(t,o): # palabras que Whisper no ha oido como son
    a=[NUM.get(w,w) for w in solo(t)]; b=[NUM.get(w,w) for w in solo(o)]; m=[]
    for op,i,j,k,l in SequenceMatcher(None,a,b,autojunk=False).get_opcodes():
        if op!='equal' and SequenceMatcher(None,''.join(a[i:j]),''.join(b[k:l])).ratio()<.75: m.append((' '.join(a[i:j]) or '·')+'>'+(' '.join(b[k:l]) or '·'))
    return m
def juzga(a):
    sal,t,claves,asr=a; x,sr=sf.read(sal); x=librosa.resample(x if x.ndim==1 else x.mean(1),orig_sr=sr,target_sr=44100); sr=44100; e=np.sqrt(np.convolve(x**2,np.ones(882)/882,'same')); h=np.flatnonzero(e>e.max()*.012); cero=max(0,h[0]-1300); x=x[cero:h[-1]+4400].copy(); n=300; x[:n]*=np.linspace(0,1,n); x[-n:]*=np.linspace(1,0,n); ps=t.split(' '); mal=[]; md0=100*2**(np.median(MN.tono(x,sr,70,600)[1])/12); P=None
    for g in(1.,max(1.,min(1.35,md0/150))): # el reconocedor solo conoce voces de adulto: una aguda se le pasa mas lenta
        P=P or (lambda R:R and [(w,i,[(k,u/g,v/g) for k,u,v in F]) for w,i,F in R])(MN.alinea(x if g==1 else librosa.resample(x,orig_sr=sr,target_sr=int(sr*g)),sr,ps,asr+'/cmusphinx-es-5.2'))
    r=dict(mal=mal,t=len(x)/sr,x=None,foc=0.,rango=0.,med=md0,falta=0,sobra=0,nat=3.5,ok=P is not None,cl=[],voz=[],hab=len(x)/sr,cero=cero,pal=[(q[2][0][1],q[2][-1][2]) for q in P or []])
    if P:
        S=MN.silabas(P,x,sr,70,600); al={}; [al.__setitem__(s['i'],max(al.get(s['i'],-99),s['ini'],s['med'],s['fin'])) for s in S if s['ton']]; ot=[v for j,v in al.items() if j not in claves and re.sub(r'\W','',ps[j]).lower() not in MN.ATONAS]; b=np.median(ot) if ot else np.median([s['med'] for s in S])+1; f=[al[j]-b for j in claves if j in al]; m=[s['med'] for s in S]; r['cl']=[(next(s['a'] for s in S if s['i']==j and s['ton']),next(s['b'] for s in S if s['i']==j and s['ton']),float(al[j]-b)) for j in claves if j in al]
        hu=[P[j][2][0][1]-P[j-1][2][-1][2] for j in range(1,len(P))]; fu=[MN.signo(w) in('.','...','!','?',':') for w in ps[:-1]]; co=[MN.signo(w)!='' for w in ps[:-1]]; sm=float(np.median(m)); r['graves']=sum(min([min(s['med'],s['fin']) for s in S if s['i']==j] or [0])<sm-7 for j,w in enumerate(ps[:-1]) if not re.search(r'[.!?…:]["»]?$',w)); r.update(foc=float(np.mean(f)) if f else 0.,rango=float(np.ptp(np.percentile(m,[5,95]))),med=float(100*2**(np.median(m)/12)),falta=sum(q<.10 for q,u in zip(hu,fu) if u),sobra=sum(q>.16 for q,u in zip(hu,co) if not u)+sum(q>1.1 for q in hu))
    try:
        import speechmos,onnxruntime as ort; D=os.path.dirname(speechmos.__file__); o=ort.SessionOptions(); o.intra_op_num_threads=1; global _M; _M=globals().get('_M') or ort.InferenceSession(D+'/dnsmos_models/model_v8.onnx',o); y=librosa.resample(x.astype(np.float32),orig_sr=sr,target_sr=16000); n=int(9.01*16000); y=np.tile(y,int(np.ceil(n/len(y)))) if len(y)<n else y; y=y/np.abs(y).max()*.6; Z=[]
        for i in range(0,len(y)-n+1,64000): k=librosa.feature.melspectrogram(y=y[i:i+n][:-160],sr=16000,n_fft=321,hop_length=160,n_mels=120); Z.append(float(_M.run(None,{'input_1':((librosa.power_to_db(k,ref=np.max)+40)/40).T.astype(np.float32)[None]})[0][0][0]))
        r['nat']=float(np.mean(Z))
    except ImportError: pass
    c,v=MN.tono(x,sr,70,600)[1:]; r['voz']=c[v][::4]
    if P: r['hab']=len(x)/sr-sum(max(0,P[j][2][0][1]-P[j-1][2][-1][2]-.12) for j in range(1,len(P))) # hab: lo que tarda en decirlo, sin las pausas
    if P: x,r['zetas']=zeta.castiza(x,sr,[(k,u,v) for _,_,F in P for k,u,v in F])
    r['x']=(x/np.abs(x).max()*32000).astype(np.int16); return r
def frases(t): # las frases de un trozo: (primera palabra, la siguiente a la ultima)
    p=t.split(' '); c=[0]+[i+1 for i,w in enumerate(p[:-1]) if re.search(r'[.!?…]["»]?$',w) and not p[i+1][0].islower()]+[len(p)]; return list(zip(c,c[1:]))
def abre(f): x,sr=sf.read(f); return librosa.resample(x if x.ndim==1 else x.mean(1),orig_sr=sr,target_sr=44100)
def parte(a): # corta una toma en sus frases, por el punto mas callado de cada pausa, y juzga cada frase sola
    f,t,claves,asr,pal,cero=a; x=abre(f)[cero:]; e=np.convolve(x**2,np.ones(1764)/1764,'same'); ps=t.split(' '); F=frases(t); c=[0]
    for i,j in F[:-1]:
        p,q=int(pal[j-1][1]*44100),int(pal[j][0]*44100)
        if q-p<4400: return None # las dice seguidas: esta toma no se puede partir
        c.append(p+int(np.argmin(e[p:q])))
    a_=np.sqrt(e); m=float(np.median(a_[a_>a_.max()*.1])); R=[]
    for (i,j),u,v in zip(F,c,c[1:]+[len(x)]):
        y=x[u:v].copy(); n=min(220,len(y)//4); y[:n]*=np.linspace(0,1,n); y[-n:]*=np.linspace(1,0,n); g=f"{f[:-4].replace('_tomas/','_tomas/frases/')}_{i}.wav"; sf.write(g,y,44100,subtype='FLOAT'); r_=juzga((g,' '.join(ps[i:j]),[k-i for k in claves if i<=k<j],asr)); r_.pop('x'); R.append((g,r_,m))
    return R
def mejores(K,hz,vel,t,claves,pe): # K: por toma, sus frases juzgadas. El camino que mas suma; cambiar de toma cuesta un poco, y saltar de tono, mas
    F=frases(t); ps=t.split(' '); no=[[nota(k[n][1],hz,len(re.sub(r'\W','',' '.join(ps[i:j])))/vel,[w for w,c in zip(pe,claves) if i<=c<j]) for n,(i,j) in enumerate(F)] for k in K]; st=lambda a,b:abs(12*np.log2(a/b)); C=[(no[a][0],(a,)) for a in range(len(K))]
    for n in range(1,len(F)): C=[max((v+no[a][n]-(0 if w[-1]==a else .10+.04*max(0,st(K[a][n][1]['med'],K[w[-1]][n-1][1]['med'])-3)),w+(a,)) for v,w in C) for a in range(len(K))]
    return max(C),[sum(q) for q in no]
def une(a): sal,G,t,k,asr=a; m=np.median([g[2] for g in G]); sf.write(sal,np.concatenate([sf.read(g[0])[0]*m/g[2] for g in G]),44100,subtype='FLOAT'); return juzga((sal,t,k,asr))
def viste(a): # la talla, el tono y el ritmo del personaje (voces.json), y la palabra importante siempre por encima de las demas ('foco': semitonos)
    x,cl,v,md,ri=a; x=x/32768.; q=v.get('foco',1.8); sube=[(a_,b_,min(5.,q-k)) for a_,b_,k in cl if q-k>.4]
    if v.get('talla',1)==1 and not v.get('hz') and not sube and ri==1: return a[0]
    y=talla(x,44100,v.get('talla',1.),v.get('hz') or md,v.get('piso'),v.get('viveza',1.),md=md,sube=sube,ritmo=ri); return (y/np.abs(y).max()*32000).astype(np.int16)
def nota(r,hz,ideal,p=()): # lo que mas pesa, que se entienda; despues, que las palabras importantes no se caigan: es lo que hace que se siga la historia de oido
    q=[c[2] for c in r['cl']]; cl=float(np.average(np.clip(q,-9,2),weights=p if len(p)==len(q) else None)) if q else 0.; return -1.2*len(r['mal'])-(1.5 if not r['ok'] else 0)+.5*(r['nat']-3.5)+.11*cl+.03*min(r['rango'],16)-.25*r['falta']-.15*r['sobra']-.12*r.get('graves',0)-.08*max(0,abs(12*np.log2(r['med']/hz))-1.5)-.9*max(0,np.log2(r['hab']/ideal)+.06)-.5*max(0,-np.log2(r['hab']/ideal)-.35)
def reparto(ep,T,N,tuga=None,otra=()): # que hay que leer: [linea, texto, palabras marcadas, voz, tomas]
    L=alinear.guion(ep); sp=importlib.util.spec_from_file_location('d',f'{ep}/direccion.py'); D=importlib.util.module_from_spec(sp); sp.loader.exec_module(D); C=getattr(D,'NUEVA',{}); tuga=tuga or C.get('voz','tuga'); V=json.load(open(VO+'/voces.json')); U=[]
    for l in L:
        for v,t,k in trozos(l,D.FRASES):
            d=t; [d:=d.replace(a,b) for a,b in C.get('dice',{}).items()]; g=C.get('voces',{}).get(v,tuga) if v and v!='N' else tuga; h=hashlib.md5(f'{g}|{V[g]["texto"]}|{d}'.encode()).hexdigest()[:8]; n=N+(N if l[0] in otra else 0)
            U.append((l[0],t,k,g,[dict(sal=f'{os.path.abspath(T)}/{l[0]}_{h}_{s}.wav',texto=t,dice=d,ref=f'{VO}/{V[g]["archivo"]}',ref_texto=V[g]['texto'],semilla=s+1) for s in range(n)],fuerza(D.FRASES,l[0],t) if l[0] in D.FRASES else []))
    return U
if __name__=='__main__':
    A=sys.argv[1:]; ep,sal,asr=A[:3]; op=lambda k,d:A[A.index(k)+1] if k in A else d; N=int(op('-n',6)); T=sal[:-4]+'_tomas'; os.makedirs(T,exist_ok=True); U=reparto(ep,T,N,op('-v',None),[q for q in op('-s','').split(',') if q]); F=[r for u in U for r in u[4]]
    def corre(d): W=T+'/trabajo.json'; json.dump(d,open(W,'w'),ensure_ascii=False); subprocess.run([Q+'/py',os.path.abspath(H+'/../motor/clona.py'),W],check=True,env={**os.environ,'HF_HUB_OFFLINE':'1','TOKENIZERS_PARALLELISM':'false','OMP_NUM_THREADS':str(os.cpu_count())}); return W[:-5]+'_oido.json'
    if any(not os.path.exists(f['sal']) for f in F): corre(dict(modelo=Q+'/base',lote=int(op('-b',10)),frases=F))
    Jm=T+'/juicio.pkl'; j0=pickle.load(open(Jm,'rb')) if os.path.exists(Jm) else {}; W=[(r['sal'],t,k,asr) for _,t,k,_,R,_ in U for r in R]; cl=lambda a:(a[0],a[1],tuple(a[2]),os.path.getmtime(a[0])); fa=[a for a in W if cl(a) not in j0 or 'graves' not in j0[cl(a)] and j0[cl(a)]['ok']] # lo ya juzgado no se vuelve a juzgar
    if fa:
        with ProcessPoolExecutor(4) as ex: j0.update(zip([cl(a) for a in fa],ex.map(juzga,fa,chunksize=2)))
        pickle.dump(j0,open(Jm,'wb'))
    J=[dict(j0[cl(a)]) for a in W]
    X=[np.zeros(8820)]; B=[None]*len(U); hz={g:np.median([j['med'] for j,a in zip(J,[u[3] for u in U for _ in u[4]]) if a==g]) for g in {u[3] for u in U}}; vel=np.median([len(re.sub(r'\W','',t))/j['hab'] for j,t in zip(J,[u[1] for u in U for _ in u[4]])]); C=[]; i=0
    for l,t,k,g,R,pe in U: C.append(sorted(zip(J[i:i+len(R)],[r['sal'] for r in R]),key=lambda q:-nota(q[0],hz[g],len(re.sub(r'\W','',t))/vel,pe))); i+=len(R)
    mano=dict(q.split('=') for q in op('-e','').split(',') if q)
    # frase a frase: una toma acierta la primera frase y otra la segunda. Se parten todas por las pausas, se juzga cada frase y se queda la mejor de cada una
    os.makedirs(T+'/frases',exist_ok=True); Fm=T+'/frases.pkl'; f0=pickle.load(open(Fm,'rb')) if os.path.exists(Fm) else {}; i=0; Z=[]
    for u,(l,t,k,g,R_,pe) in enumerate(U): Z+=[(u,a,(a[0],t,k,asr,j['pal'],j['cero'])) for a,j in zip(W[i:i+len(R_)],J[i:i+len(R_)]) if len(frases(t))>1 and j['ok'] and not j['mal'] and '-u' not in A]; i+=len(R_)
    fa=[z for z in Z if cl(z[1]) not in f0 or f0[cl(z[1])] and 'graves' not in f0[cl(z[1])][0][1]]
    if fa:
        with ProcessPoolExecutor(4) as ex: f0.update(zip([cl(z[1]) for z in fa],ex.map(parte,[z[2] for z in fa],chunksize=2)))
        pickle.dump(f0,open(Fm,'wb'))
    H_=[]
    for u in dict.fromkeys(z[0] for z in Z):
        l,t,k,g,R_,pe=U[u]; K=[(z[1][0],f0[cl(z[1])]) for z in Z if z[0]==u and f0[cl(z[1])] and all(q[1]['ok'] and not q[1]['mal'] for q in f0[cl(z[1])])]
        if len(K)<2: continue
        (v,w),no=mejores([q[1] for q in K],hz[g],vel,t,k,pe); una=[a for a,q in enumerate(K) if q[0]==C[u][0][1]]; una=no[una[0]] if una else max(no)
        q=mano.get(l,'').split('+'); q=[next((a for a,(f,_) in enumerate(K) if f.endswith(f'_{c}.wav')),None) for c in q]
        if len(q)==len(frases(t)) and None not in q: w,v,una=q,9.,0.
        if v-una>.15 and len(set(w))>1: H_.append((u,(re.sub(r'_\d+\.wav$','_frases.wav',K[0][0]),[K[a][1][n] for n,a in enumerate(w)],t,k,asr),[re.search(r'_(\d+)\.wav$',K[a][0]).group(1) for a in w],v-una))
    with ProcessPoolExecutor(4) as ex: J2=list(ex.map(une,[h[1] for h in H_]))
    for (u,a,w,d),j in zip(H_,J2):
        if j['ok'] and not j['mal']: C[u].insert(0,(j,a[0])); print(f"    {U[u][0]}: frase a frase, tomas {'+'.join(w)}{' (a mano)' if d>8 else f' ({d:+.2f})'}")
    [C[u].sort(key=lambda q:not q[1].endswith(f"_{mano[U[u][0]]}.wav")) for u in range(len(U)) if U[u][0] in mano and '+' not in mano[U[u][0]]]
    M=T+'/oido.json'; O=json.load(open(M)) if os.path.exists(M) else {}
    for v in range(0,N,2): # Whisper escucha solo las dos mejores de cada trozo; si ninguna se entiende entera, las dos siguientes
        P=[(u,q) for u in range(len(U)) if B[u] is None for q in C[u][v:v+2]]; n=[q[1] for _,q in P if q[1] not in O]
        if n: O.update(json.load(open(corre(dict(whisper=Q+'/whisper',oye=n))))); json.dump(O,open(M,'w'),ensure_ascii=False)
        for u,q in P:
            q[0]['mal']=falla(U[u][1],O[q[1]])
            if B[u] is None and not q[0]['mal']: B[u]=q[0]
    for u in range(len(U)): B[u]=B[u] or min(C[u],key=lambda q:(len(q[0]['mal']) or 9))[0]
    def ritmo(b,u,v): q=v.get('ritmo',1.); return 1. if q==1 else float(np.clip(q*(b['hab']/(len(re.sub(r'\W','',u[1]))/vel))**.34,1.,q+.08)) # la voz inventada habla despacio: se aprieta, y mas la toma que va mas lenta
    V=json.load(open(VO+'/voces.json')); [v.update(ritmo=float(op('-r',0))) for v in V.values() if op('-r',0) and 'ritmo' in v]; sal=op('-o',sal); md={g:100*2**(np.median(np.concatenate([b['voz'] for b,u in zip(B,U) if u[3]==g]))/12) for g in {u[3] for u in U}}
    with ProcessPoolExecutor(4) as ex: Y=list(ex.map(viste,[(b['x'],b['cl'],V[u[3]],md[u[3]],ritmo(b,u,V[u[3]])) for b,u in zip(B,U)]))
    for b,y in zip(B,Y): b['x']=y; b['t']=len(y)/44100
    m=np.median([np.sqrt(((b['x']/32768.)**2).mean()) for b in B])
    for (l,t,k,g,R,_),b in zip(U,B): y=b['x']/32768.; X+=[y*m/np.sqrt((y**2).mean()),np.zeros(int(PAUSA*44100))]; print(f"{'OJO ' if b['mal'] or not b['ok'] else '    '}{l:3s} {b['t']:4.1f} s, {b['med']:3.0f} Hz, claves {' '.join(f'{c[2]:+.0f}' for c in b['cl'])}, recorrido {b['rango']:4.1f}, natural {b['nat']:.2f}{', a grave '+str(b['graves']) if b.get('graves') else ''}{', faltan pausas '+str(b['falta']) if b['falta'] else ''}{', pausas de mas '+str(b['sobra']) if b['sobra'] else ''} | {t[:70]} {'<<'+'; '.join(b['mal'])+'>>' if b['mal'] else ''}")
    x=np.concatenate(X); sf.write(sal,x/np.abs(x).max()*.9,44100,subtype='PCM_16'); q=lambda k:np.mean([b[k] for b in B]); print(f"{len(U)} trozos x {N} tomas, {len(x)/44100:.1f} s | palabras que no se entienden: {sum(len(b['mal']) for b in B)} | media: clave {q('foc'):+.1f}, recorrido {q('rango'):.1f} st, natural {q('nat'):.2f}")
