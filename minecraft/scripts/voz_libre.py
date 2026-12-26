#!/usr/bin/env python3
"""Lee el guion con la voz libre (motor/tts.py), sin gastar creditos: hace muchas tomas de cada frase y se queda con la que habla como Tuga (motor/manera.py), se entiende y suena viva. Al final le da la s de aqui y el temblor de una garganta de verdad (motor/textura.py).
Uso: voz_libre.py <episodio> <salida.wav> <carpeta del reconocedor> [-n tomas] [-m M1:4,F3:1] [-v velocidad] [-s a1,c2+: repetir esas lineas; con +, solo se cambia si la nueva es mejor; a1.2 es la segunda frase de a1]     Despues, como con cualquier grabacion: fonemas.py <episodio> <salida.wav> ... --entera e interpreta.py <episodio>
La carpeta del reconocedor es la de oye.py. direccion.py puede traer LIBRE=dict(mezcla={...},vel=1.27,voces={'A':{'M5':1}},dice={'Krampus':'Crampus'}): la mezcla de Tuga, la de cada personaje (los nombres de VOCES) y palabras que se escriben de otra manera para que las pronuncie bien."""
import sys,os; os.environ.setdefault('OPENBLAS_NUM_THREADS','1'); os.environ.setdefault('OMP_NUM_THREADS','1')
import re,json,time,pickle,importlib.util,numpy as np,soundfile as sf,librosa; H=os.path.dirname(os.path.abspath(__file__)); sys.path[:0]=[H,H+'/../motor']; import alinear,manera as MN,textura as TX
from concurrent.futures import ProcessPoolExecutor; from difflib import SequenceMatcher; from oye import lim
TUGA={'M1':4,'M4':1,'F3':1}; VEL=1.27; PAUSA=.38; V=DEC=ASR=MO=None
FINAL={'...':('...?','?','...'),'?':('?',),'!':('!','.','...'),'.':('.','...','!','.'),':':(':','.','...'),',':('...?',',','?','...')}; COMA=(None,'...?','?') # con que signo se le escribe el final: los «...» de Tuga se quedan en alto, y esta voz solo lo hace si le parece media pregunta; con punto, a veces se hunde. COMA: lo mismo a mitad de la frase, donde direccion.py la parte: Tuga deja en alto seis comas de cada diez, y esta voz las deja caer todas
def abre(asr,man=True):
    global V,DEC,ASR,MO; from tts import Voz; from pocketsphinx import Decoder
    V=Voz(1); ASR=asr; DEC=Decoder(hmm=f'{asr}/cmusphinx-es-5.2/model_parameters/voxforge_es_sphinx.cd_ptm_4000',lm=f'{asr}/es-20k.lm.gz',dict=f'{asr}/es.dict',loglevel='FATAL'); MO=MN.Manera() if man else None
def limpia(y,sr): e=np.sqrt(np.convolve(y**2,np.ones(882)/882,'same')); h=np.flatnonzero(e>e.max()*.012); y=y[max(0,h[0]-1300):h[-1]+3500].copy(); m=300; y[:m]*=np.linspace(0,1,m); y[-m:]*=np.linspace(1,0,m); return y
def enfatiza(t,k,como): # la voz libre deja caer la ultima palabra, que casi siempre es la importante, y la frase no se entiende. Con exclamaciones la levanta (medido: de -3 a +2,5 semitonos). como: 1 la frase entera entre exclamaciones, 2 solo desde la palabra importante, tras una coma, 3 lo mismo tras suspensivos
    if not como or k<0 or '¡' in t or '¿' in t: return t
    p=t.split(' '); u=re.sub(r'[.!?…,:]+(["»]?)$',r'\1',' '.join(p[k:])) if k else ''; a=re.sub(r'[.,;:!?…]+$','',' '.join(p[:k]))
    return '¡'+re.sub(r'[.!?…,:]+$','',t)+'!' if como==1 or not k or '«' in t else f"{a}{',' if como==2 else '...'} ¡{u}!"
def toma(a):
    k,g,mez,vel,sem,modo,fin,com,alto,seguido,claves,enf=a; sr=V.sr; t=' '.join(g); g0=g; ps=t.split(' '); nw=np.cumsum([len(q.split(' ')) for q in g]); g=[TX.zeta(re.sub(',(?= )','',q) if seguido else q) for q in [*(re.sub(r',$',com,q) if com and u>0 else q for q,u in zip(g[:-1],alto)),re.sub(r'[.!?…,:]+(?=[»"]?$)',fin,g[-1])]]
    if enf and claves: z=len(g)-1; q=claves[-1]-(nw[-2] if z else 0); g=[*g[:-1],enfatiza(g[-1],int(q),enf)] if q>=0 else g
    # g: los tramos de direccion.py; entre uno y otro tiene que haber silencio
    if modo==2 and len(g)>1: # tramo a tramo: para seguro
        Y=[limpia(V.di(q,mez,vel,sem+i),sr) for i,q in enumerate(g)]; R=np.sqrt((Y[0]**2).mean()); y=np.concatenate([c for q in Y for c in(q*(R/np.sqrt((q**2).mean()))**.6,np.zeros(int(.2*sr)))][:-1])
    else: y=limpia(V.di(marca(g,';') if modo==1 else ' '.join(g),mez,vel,sem),sr)
    e=np.sqrt(np.convolve(y**2,np.ones(441)/441,'same')); c=np.flatnonzero(np.diff(np.concatenate([[0],(e<np.percentile(e,92)*.03).astype(int),[0]]))).reshape(-1,2); fu=np.percentile(e,92); C=[(p+q)/2/len(y) for p,q in c if q-p>.12*sr and e[q:].max(initial=0)>.35*fu]; n=np.cumsum([len(lim(q)) for q in g]); falta=sum(not any(abs(m-u)<.2 for m in C) for u in n[:-1]/n[-1])
    P=MN.alinea(y,sr,ps,ASR+'/cmusphinx-es-5.2')
    if not P: return k,None
    hu=[P[j][2][0][1]-P[j-1][2][-1][2] for j in range(1,len(P))]; falta=max(falta,sum(hu[j-1]<.08 for j in nw[:-1])); sobra=sum(q>.12 for j,q in enumerate(hu,1) if j not in nw) # interpreta.py corta ahi: el hueco tiene que verse tambien entre las palabras. sobra: pausas a mitad de un tramo, que Tuga no hace
    z=np.concatenate([np.zeros(4000),librosa.resample(y,orig_sr=sr,target_sr=16000),np.zeros(4800)]); z=(np.clip(z/np.abs(z).max()*.7,-1,1)*32767).astype('<i2').tobytes(); DEC.start_utt(); DEC.process_raw(z,full_utt=True); DEC.end_utt(); o=DEC.hyp(); o=o.hypstr if o else ''; ent=SequenceMatcher(None,lim(t).replace(' ',''),lim(o).replace(' ','')).ratio()
    S=MN.silabas(P,y,sr); G=MN.grupos(P,S); A=MN.medidas(S); pk=lambda s:max(s['ini'],s['med'],s['fin']); al={}; [al.__setitem__(s['i'],max(al.get(s['i'],-99),pk(s))) for s in S if s['ton']]; otras=[v for j,v in al.items() if j not in claves and lim(ps[j]) and MN.re.sub(r'\W','',ps[j]).lower() not in MN.ATONAS]; de=np.median(otras) if otras else np.median([s['med'] for s in S])+1; fo=[al[j]-de for j in claves if j in al]; foc=float(np.average(fo,weights=[1]*(len(fo)-1)+[2])) if fo else 0.; sg=lambda i:MN.signo(ps[i]) if MN.signo(ps[i]) not in('...',',') else ';' if i+1 not in nw else MN.signo(ps[i]) if alto[int(np.searchsorted(nw,i,'right'))]>0 else '.' if '..' in ps[i] else ';'; f=[(sg(S[q[-1]]['i']),float(A[q[-1],2]),float(A[q[-1],3])) for q in G]; W=MO.objetivo(ps,S,G) if MO else A; cor=lambda u,v:float(np.nan_to_num(np.corrcoef(u,v)[0,1])) if len(u)>2 and np.std(u)>0 and np.std(v)>0 else 0.; no=[j for j in range(len(S)) if j not in {q[-1] for q in G}] or [0]
    return k,dict(y=(np.clip(y/np.abs(y).max()*.95,-1,1)*32767).astype(np.int16),ent=ent,falta=falta,sobra=sobra,oye=o,med=100*2**(np.median([s['med'] for s in S])/12),fin=f,viva=MN.viva(y,sr),rango=float(np.ptp(np.percentile(A[:,1],[8,95]))),hunde=float(-A[no,1].min()),mel=cor(A[:,:3].ravel(),W[:,:3].ravel()),rit=cor(A[:,3],W[:,3]),sig=fin,modo=modo,foc=foc,enf=enf)
def nota(r,hz): # que se entienda, que pare donde debe, que suene viva y que hable como Tuga
    n=r['ent']-.4*r['falta']-.10*r.get('sobra',0)+.6*min(r['viva'],.30)+.010*min(r['rango'],13)+.10*r['rit']+.06*r['mel']-.035*max(0,abs(12*np.log2(r['med']/hz))-1)-.03*max(0,r['hunde']-8)+.035*float(np.clip(r.get('foc',0),-6,5)); z=[] # foc: cuantos semitonos queda la palabra importante por encima de las demas
    for s,f,d in r['fin']: z.append(.10*np.clip(d,-.3,1.1)+(.24*np.clip(f/6,-1,1) if s=='...' else .30*np.clip(f/8,-1,1) if s=='?' else .16*np.clip(f/5,-1,1)-.03*max(0,f-9) if s==',' else -.03*max(0,-f-8)-.05*max(0,f-1) if s=='.' else 0)) # los «...» y las comas, en alto; en el punto baja, pero sin hundirse; la ultima silaba, larga
    return n+float(np.mean(z)) if z else n
limpio=lambda t:re.sub(r'\*!?|[~|]','',' '.join(re.sub(r'^[\^_!]+','',w) for w in t.split(' '))) # sin las marcas de direccion.py ni las de los subtitulos
def trozos(l,FR): # una toma por frase, hasta el punto (los suspensivos tambien cortan): [los tramos de direccion.py que la forman]
    P=[limpio(t) for t,_ in FR[l[0]]] if l[0] in FR else [q.strip() for q in re.findall(r'.+?(?:[.!?…]+["»]?(?=\s|$)|$)\s*',limpio(l[1])) if q.strip()]; assert ' '.join(P)==re.sub(r'\*!?|[~|]','',l[1]),(l[0],P); G=[]; v0=corta=None; X=[d.get('voz') for _,d in FR[l[0]]] if l[0] in FR else [None]*len(P)
    for q,v,d in zip(P,X,[d for _,d in FR[l[0]]] if l[0] in FR else [{}]*len(P)): # [voz del personaje, tramos, como acaba cada uno]; cada personaje, en su propia toma
        if corta is not False or v!=v0: G.append((v,[],[]))
        G[-1][1].append(q); G[-1][2].append(MN.arriba(q,d)); v0=v; corta=bool(re.search(r'[.!?…]["»]?$',q))
    return G
def marca(g,c): return ' '.join(q if i==len(g)-1 else re.sub(r'[,;:]?$',c,q) for i,q in enumerate(g)) # con punto y coma o suspensivos, para que pare donde hace falta
if __name__=='__main__':
    A=sys.argv[1:]; ep,sal,asr=A[:3]; op=lambda k,d:A[A.index(k)+1] if k in A else d; N=int(op('-n',18)); L=alinear.guion(ep); f=f'{ep}/direccion.py'; C={}; FR={}
    PM={} # por cada trozo: que palabras llevan marca en direccion.py, y si va en voz baja (ahi no se le ponen exclamaciones)
    if os.path.exists(f): sp=importlib.util.spec_from_file_location('d',f); D=importlib.util.module_from_spec(sp); sp.loader.exec_module(D); C=getattr(D,'LIBRE',{}); FR=D.FRASES
    mez={p.split(':')[0]:float(p.split(':')[1]) for p in op('-m','').split(',') if p} or C.get('mezcla',TUGA); vel=float(op('-v',C.get('vel',VEL))); U=[]; CL=[]; EN=[]
    for l in L:
        for v,g,h in trozos(l,FR):
            for a,b in C.get('dice',{}).items(): g=[q.replace(a,b) for q in g]
            m=C.get('voces',{}).get(v,mez); U.append((l[0],g,m,h)); n=sum(len(q.split(' ')) for q in g); R0=PM.setdefault(l[0],[(w,d.get('e',0)) for t,d in FR.get(l[0],[]) for w in t.split(' ')]); q=sum(len(' '.join(u[1]).split(' ')) for u in U[:-1] if u[0]==l[0]); X=R0[q:q+n]; CL.append([j for j,(w,e) in enumerate(X) if re.match(r'_*[\^!]',w)]); EN.append(not X or X[-1][1]>-.35)
    cl=lambda u:json.dumps([2,u[1],u[2],vel]+([u[3]] if min(u[3])<0 else []),ensure_ascii=False); G=sal[:-4]+'_tomas.pkl'; otra=op('-s','').split(','); H=pickle.load(open(G,'rb')) if os.path.exists(G) else {} # las frases que no cambian no se repiten; -s a1,c2 las repite con otras tomas
    pide=lambda k,m='':{U[k][0]+m,f'{U[k][0]}.{sum(u[0]==U[k][0] for u in U[:k+1])}{m}'}&set(otra); F=[k for k,u in enumerate(U) if cl(u) not in H or pide(k) or pide(k,'+')]; mov=int(time.time())%997 if '-s' in A else 0; R=[]
    if F:
        si=lambda u:('.','...') if u[3][-1]<0 and MN.signo(u[1][-1])!='!' else FINAL.get(MN.signo(u[1][-1]),('.','...','!'))
        with ProcessPoolExecutor(4,initializer=abre,initargs=(asr,)) as ex: R=[r for r in ex.map(toma,[(k,U[k][1],U[k][2],vel,(s+mov)*101+k,s%3,si(U[k])[(s//3+s)%len(si(U[k]))],COMA[s//3%3],U[k][3],s%2,CL[k],(0,1,2,1,3,2)[s%6] if EN[k] else 0) for k in F for s in range(N)],chunksize=2) if r[1]]
    mz=lambda u:json.dumps(u[2]); med={}
    for u in U: med.setdefault(mz(u),[r['med'] for k,r in R if mz(U[k])==mz(u)] or [H[cl(q)]['med'] for q in U if mz(q)==mz(u) and cl(q) in H])
    for k in F: H[cl(U[k])]=max([r for q,r in R if q==k]+([H[cl(U[k])]] if pide(k,'+') and cl(U[k]) in H else []),key=lambda r:nota(r,np.median(med[mz(U[k])]))+(r['ent']-.10*r['rit']-.06*r['mel'] if mz(U[k])!=json.dumps(mez) else 0)) # los demas personajes no tienen que hablar como Tuga: en ellos manda que se entienda
    pickle.dump({cl(u):H[cl(u)] for u in U},open(G,'wb')); B=[H[cl(u)] for u in U]
    with ProcessPoolExecutor(4) as ex: Y=list(ex.map(TX.pule,[b['y']/32768. for b in B],[44100]*len(B),range(len(B))))
    ref=np.median([np.sqrt((y**2).mean()) for y in Y]); o=[np.zeros(8820)]
    for (l,g,_,_),b,y in zip(U,B,Y): t=' '.join(g); o+=[y*ref/np.sqrt((y**2).mean()),np.zeros(int(PAUSA*44100))]; print(f"{'OJO ' if b['ent']<.7 or b['falta'] or b['hunde']>10 else '    '}{l} se entiende {b['ent']:.2f}, viva {b['viva']:.2f}, {b['med']:.0f} Hz, clave {b.get('foc',0):+.1f}, acaba {' '.join(f'{s}{f:+.0f}' for s,f,d in b['fin'])} | {t}  =>  {b['oye']}")
    x=np.concatenate(o); sf.write(sal,x/np.abs(x).max()*.9,44100,subtype='PCM_16'); m=lambda k:np.mean([b[k] for b in B]); alt=[f for b in B for s,f,d in b['fin'] if s=='...']; print(f"{len(U)} frases x {N} tomas, {len(x)/44100:.1f} s | media: se entiende {m('ent'):.2f}, viva {m('viva'):.2f}, recorrido {m('rango'):.1f} st, ultima silaba {np.mean([d for b in B for _,_,d in b['fin']]):+.2f} octavas, los «...» acaban a {np.median(alt) if alt else 0:+.1f} st")
