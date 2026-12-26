#!/usr/bin/env python3
"""Lee el guion con la voz de Tuga inventada aqui (motor/voces/), sin creditos: varias tomas de cada linea, y se queda con la que se entiende entera (lo comprueba Whisper), para donde debe, destaca la palabra importante y suena mas a persona.
Uso: voz_nueva.py <episodio> <salida.wav> <carpeta del reconocedor> [-n tomas] [-v voz] [-s a1,c2: otras tomas de esas lineas; se quedan solo si son mejores]     Despues: fonemas.py <episodio> <salida.wav> ... --entera e interpreta.py <episodio>, con GENERAL['actua'] bajo: esta voz ya actua sola.
direccion.py puede traer NUEVA=dict(voz='tuga',voces={'A':'abuelo'},dice={'Krampus':'Krampus'}): la voz de Tuga, la de cada personaje (los nombres de VOCES) y palabras que se escriben de otra manera para que las diga bien. QWEN: carpeta con el Python (py) y los modelos (base, whisper); ver GUIA.md."""
import sys,os; os.environ.setdefault('OPENBLAS_NUM_THREADS','1'); os.environ.setdefault('OMP_NUM_THREADS','1')
import re,json,hashlib,subprocess,unicodedata,importlib.util,numpy as np,soundfile as sf,librosa; H=os.path.dirname(os.path.abspath(__file__)); sys.path[:0]=[H,H+'/../motor']; import alinear,manera as MN,zeta; from talla import talla
from concurrent.futures import ProcessPoolExecutor; from difflib import SequenceMatcher
VO=os.path.abspath(os.environ.get('VOCES') or H+'/../motor/voces'); Q=os.environ.get('QWEN',''); PAUSA=.45; NUM={'3':'tres','4':'cuatro','10':'diez','17':'diecisiete','30':'treinta','100':'cien','300':'trescientos','1000':'mil'}
limpio=lambda t:re.sub(r'\*!?|[~|]','',' '.join(re.sub(r'^[\^_!]+','',w) for w in t.split(' '))); solo=lambda s:re.sub(r'[^a-z0-9 ]','',unicodedata.normalize('NFD',s.lower().replace('-',' ')).encode('ascii','ignore').decode()).split()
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
    sal,t,claves,asr=a; x,sr=sf.read(sal); x=librosa.resample(x if x.ndim==1 else x.mean(1),orig_sr=sr,target_sr=44100); sr=44100; e=np.sqrt(np.convolve(x**2,np.ones(882)/882,'same')); h=np.flatnonzero(e>e.max()*.012); x=x[max(0,h[0]-1300):h[-1]+4400].copy(); n=300; x[:n]*=np.linspace(0,1,n); x[-n:]*=np.linspace(1,0,n); ps=t.split(' '); mal=[]; md0=100*2**(np.median(MN.tono(x,sr,70,600)[1])/12); P=None
    for g in(1.,max(1.,min(1.35,md0/150))): # el reconocedor solo conoce voces de adulto: una aguda se le pasa mas lenta
        P=P or (lambda R:R and [(w,i,[(k,u/g,v/g) for k,u,v in F]) for w,i,F in R])(MN.alinea(x if g==1 else librosa.resample(x,orig_sr=sr,target_sr=int(sr*g)),sr,ps,asr+'/cmusphinx-es-5.2'))
    r=dict(mal=mal,t=len(x)/sr,x=None,foc=0.,rango=0.,med=md0,falta=0,sobra=0,nat=3.5,ok=P is not None,cl=[],voz=[])
    if P:
        S=MN.silabas(P,x,sr,70,600); al={}; [al.__setitem__(s['i'],max(al.get(s['i'],-99),s['ini'],s['med'],s['fin'])) for s in S if s['ton']]; ot=[v for j,v in al.items() if j not in claves and re.sub(r'\W','',ps[j]).lower() not in MN.ATONAS]; b=np.median(ot) if ot else np.median([s['med'] for s in S])+1; f=[al[j]-b for j in claves if j in al]; m=[s['med'] for s in S]; r['cl']=[(next(s['a'] for s in S if s['i']==j and s['ton']),next(s['b'] for s in S if s['i']==j and s['ton']),float(al[j]-b)) for j in claves if j in al]
        hu=[P[j][2][0][1]-P[j-1][2][-1][2] for j in range(1,len(P))]; fu=[MN.signo(w) in('.','...','!','?',':') for w in ps[:-1]]; co=[MN.signo(w)!='' for w in ps[:-1]]; r.update(foc=float(np.mean(f)) if f else 0.,rango=float(np.ptp(np.percentile(m,[5,95]))),med=float(100*2**(np.median(m)/12)),falta=sum(q<.10 for q,u in zip(hu,fu) if u),sobra=sum(q>.16 for q,u in zip(hu,co) if not u)+sum(q>1.1 for q in hu))
    try:
        import speechmos,onnxruntime as ort; D=os.path.dirname(speechmos.__file__); o=ort.SessionOptions(); o.intra_op_num_threads=1; global _M; _M=globals().get('_M') or ort.InferenceSession(D+'/dnsmos_models/model_v8.onnx',o); y=librosa.resample(x.astype(np.float32),orig_sr=sr,target_sr=16000); n=int(9.01*16000); y=np.tile(y,int(np.ceil(n/len(y)))) if len(y)<n else y; y=y/np.abs(y).max()*.6; Z=[]
        for i in range(0,len(y)-n+1,64000): k=librosa.feature.melspectrogram(y=y[i:i+n][:-160],sr=16000,n_fft=321,hop_length=160,n_mels=120); Z.append(float(_M.run(None,{'input_1':((librosa.power_to_db(k,ref=np.max)+40)/40).T.astype(np.float32)[None]})[0][0][0]))
        r['nat']=float(np.mean(Z))
    except ImportError: pass
    c,v=MN.tono(x,sr,70,600)[1:]; r['voz']=c[v][::4]
    if P: x,r['zetas']=zeta.castiza(x,sr,[(k,u,v) for _,_,F in P for k,u,v in F])
    r['x']=(x/np.abs(x).max()*32000).astype(np.int16); return r
def viste(a): # la talla y el tono del personaje (voces.json), y la palabra importante siempre por encima de las demas ('foco': semitonos)
    x,cl,v,md=a; x=x/32768.; q=v.get('foco',1.8); sube=[(a_,b_,min(5.,q-k)) for a_,b_,k in cl if q-k>.4]
    if v.get('talla',1)==1 and not v.get('hz') and not sube: return a[0]
    y=talla(x,44100,v.get('talla',1.),v.get('hz') or md,v.get('piso'),v.get('viveza',1.),md=md,sube=sube); return (y/np.abs(y).max()*32000).astype(np.int16)
def nota(r,hz,ideal): return -1.2*len(r['mal'])-(1.5 if not r['ok'] else 0)+.5*(r['nat']-3.5)+.05*float(np.clip(r['foc'],-6,6))+.03*min(r['rango'],16)-.25*r['falta']-.15*r['sobra']-.08*max(0,abs(12*np.log2(r['med']/hz))-1.5)-.5*max(0,abs(np.log2(r['t']/ideal))-.2)
def reparto(ep,T,N,tuga=None,otra=()): # que hay que leer: [linea, texto, palabras marcadas, voz, tomas]
    L=alinear.guion(ep); sp=importlib.util.spec_from_file_location('d',f'{ep}/direccion.py'); D=importlib.util.module_from_spec(sp); sp.loader.exec_module(D); C=getattr(D,'NUEVA',{}); tuga=tuga or C.get('voz','tuga'); V=json.load(open(VO+'/voces.json')); U=[]
    for l in L:
        for v,t,k in trozos(l,D.FRASES):
            d=t; [d:=d.replace(a,b) for a,b in C.get('dice',{}).items()]; g=C.get('voces',{}).get(v,tuga) if v and v!='N' else tuga; h=hashlib.md5(f'{g}|{V[g]["texto"]}|{d}'.encode()).hexdigest()[:8]; n=N+(N if l[0] in otra else 0)
            U.append((l[0],t,k,g,[dict(sal=f'{os.path.abspath(T)}/{l[0]}_{h}_{s}.wav',texto=t,dice=d,ref=f'{VO}/{V[g]["archivo"]}',ref_texto=V[g]['texto'],semilla=s+1) for s in range(n)]))
    return U
if __name__=='__main__':
    A=sys.argv[1:]; ep,sal,asr=A[:3]; op=lambda k,d:A[A.index(k)+1] if k in A else d; N=int(op('-n',6)); T=sal[:-4]+'_tomas'; os.makedirs(T,exist_ok=True); U=reparto(ep,T,N,op('-v',None),[q for q in op('-s','').split(',') if q]); F=[r for u in U for r in u[4]]
    def corre(d): W=T+'/trabajo.json'; json.dump(d,open(W,'w'),ensure_ascii=False); subprocess.run([Q+'/py',os.path.abspath(H+'/../motor/clona.py'),W],check=True,env={**os.environ,'HF_HUB_OFFLINE':'1','TOKENIZERS_PARALLELISM':'false','OMP_NUM_THREADS':str(os.cpu_count())}); return W[:-5]+'_oido.json'
    if any(not os.path.exists(f['sal']) for f in F): corre(dict(modelo=Q+'/base',lote=int(op('-b',10)),frases=F))
    with ProcessPoolExecutor(4) as ex: J=list(ex.map(juzga,[(r['sal'],t,k,asr) for _,t,k,_,R in U for r in R],chunksize=2))
    X=[np.zeros(8820)]; B=[None]*len(U); hz={g:np.median([j['med'] for j,a in zip(J,[u[3] for u in U for _ in u[4]]) if a==g]) for g in {u[3] for u in U}}; vel=np.median([len(re.sub(r'\W','',t))/j['t'] for j,t in zip(J,[u[1] for u in U for _ in u[4]])]); C=[]; i=0
    for l,t,k,g,R in U: C.append(sorted(zip(J[i:i+len(R)],[r['sal'] for r in R]),key=lambda q:-nota(q[0],hz[g],len(re.sub(r'\W','',t))/vel))); i+=len(R)
    M=T+'/oido.json'; O=json.load(open(M)) if os.path.exists(M) else {}
    for v in range(0,N,2): # Whisper escucha solo las dos mejores de cada trozo; si ninguna se entiende entera, las dos siguientes
        P=[(u,q) for u in range(len(U)) if B[u] is None for q in C[u][v:v+2]]; n=[q[1] for _,q in P if q[1] not in O]
        if n: O.update(json.load(open(corre(dict(whisper=Q+'/whisper',oye=n))))); json.dump(O,open(M,'w'),ensure_ascii=False)
        for u,q in P:
            q[0]['mal']=falla(U[u][1],O[q[1]])
            if B[u] is None and not q[0]['mal']: B[u]=q[0]
    for u in range(len(U)): B[u]=B[u] or min(C[u],key=lambda q:(len(q[0]['mal']) or 9))[0]
    V=json.load(open(VO+'/voces.json')); md={g:100*2**(np.median(np.concatenate([b['voz'] for b,u in zip(B,U) if u[3]==g]))/12) for g in {u[3] for u in U}}
    with ProcessPoolExecutor(4) as ex: Y=list(ex.map(viste,[(b['x'],b['cl'],V[u[3]],md[u[3]]) for b,u in zip(B,U)]))
    for b,y in zip(B,Y): b['x']=y
    m=np.median([np.sqrt(((b['x']/32768.)**2).mean()) for b in B])
    for (l,t,k,g,R),b in zip(U,B): y=b['x']/32768.; X+=[y*m/np.sqrt((y**2).mean()),np.zeros(int(PAUSA*44100))]; print(f"{'OJO ' if b['mal'] or not b['ok'] else '    '}{l:3s} {b['t']:4.1f} s, {b['med']:3.0f} Hz, clave {b['foc']:+.1f}, recorrido {b['rango']:4.1f}, natural {b['nat']:.2f}{', faltan pausas '+str(b['falta']) if b['falta'] else ''}{', pausas de mas '+str(b['sobra']) if b['sobra'] else ''} | {t[:70]} {'<<'+'; '.join(b['mal'])+'>>' if b['mal'] else ''}")
    x=np.concatenate(X); sf.write(sal,x/np.abs(x).max()*.9,44100,subtype='PCM_16'); q=lambda k:np.mean([b[k] for b in B]); print(f"{len(U)} trozos x {N} tomas, {len(x)/44100:.1f} s | palabras que no se entienden: {sum(len(b['mal']) for b in B)} | media: clave {q('foc'):+.1f}, recorrido {q('rango'):.1f} st, natural {q('nat'):.2f}")
