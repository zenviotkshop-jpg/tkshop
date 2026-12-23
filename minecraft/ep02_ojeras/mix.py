# Banda sonora de "El Ojeras". Uso: mix.py info.json salida.wav salida_sin_musica.wav [voz.wav]
# Cada efecto se normaliza y lleva un TOPE en dB respecto a la musica: nunca puede sobresalir.
import numpy as np, wave, sys, json, os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../motor')); from sonido import *
I=json.load(open(sys.argv[1])); D=I['dur']; N=int(SR*D); db=lambda x:10**(x/20)
VOZ=None
if len(sys.argv)>4:
    v=wave.open(sys.argv[4]); x=np.frombuffer(v.readframes(v.getnframes()),np.int16).reshape(-1,v.getnchannels()).mean(1)/32768; assert v.getframerate()==SR; VOZ=np.zeros(N); n=min(N,len(x)); VOZ[:n]=x[:n]
def pon(b,t,x,g=1,pan=0):
    i=int(t*SR)
    if i>=N or i<0: return
    j=min(N,i+len(x)); b[i:j,0]+=x[:j-i]*g*np.cos((pan+1)*np.pi/4)*1.2; b[i:j,1]+=x[:j-i]*g*np.sin((pan+1)*np.pi/4)*1.2
FX={'pasog':(zancada,-5),'clic':(lambda:tic(.6),-13),'tic':(tic,-12),'aparece':(aparece,-3),'golpe':(golpe,-6),'temblor':(temblor,-10),'crujido':(crujido,-13),'fuuh':(lambda:soplo(.32),-12),'grito':(caida,-12),'caida':(caida,-12),'ronq':(ronquido,-9),'boing':(boing,-9),'bee':(lambda:bee(rng.uniform(330,410)),-9),'bonk':(bonk,-4),'caer':(caer,-7),'pasos':(pasos,-13),'grillo':(grillo,-16),'dong':(lambda:campana(116.5,4),-4),'pisoton':(golpe,-1),'misterio':(misterio,-8),'chirr':(chirr,-13),'murmullo':(murmullo,-12),'dado':(dados,-11),'gruñido':(grunido,-3),'bostezo':(bostezo,-2),'suspiro':(suspiro,-6),'blabla':(blabla,-8),'pagina':(pagina,-13),'ronqg':(lambda:ronquido(.55,2.4),-4),'fiesta':(lambda:np.concatenate([cascabel()*(1-i/9) for i in range(8)]),-12),'shh':(shh,-11),'pizc':(lambda:pizz(79,.4),-9),'pop':(lambda:pop(520),-10),'viento':(lambda:soplo(1.5,250,1400),-12),'risas':(lambda:risa((330,260,410)),-10),'risatuga':(lambda:risa((300,)),-8)}
def risa(tonos,d=1.1): # ja-ja-ja de uno o varios vecinos
    y=np.zeros(int(SR*d))
    for v,f in enumerate(tonos):
        s=.03*v
        while s<d-.16: c=garganta([f*1.08*(1-.25*s/d),f*.86*(1-.25*s/d)],[A_,A_],.12,.3)*np.hanning(int(SR*.12)); i=int(s*SR); y[i:i+len(c)]+=c; s+=.15+.012*v
    return y
# Mezcla intermedia (por defecto): solo suenan los efectos que cuentan la historia, sin pisarse, y todo mas suave. MEZCLA=completa: todos los efectos
SUAVE=os.environ.get('MEZCLA','media')!='completa'
PESO={'dong':9,'pisoton':9,'golpe':6,'gruñido':7,'ronqg':8,'bee':5,'bonk':6,'caer':4,'grito':4,'fuuh':3,'boing':4,'crujido':3,'temblor':4,'ronq':4,'misterio':3,'fiesta':3,'shh':6,'bostezo':8,'aparece':5,'caida':4,'pasog':3,'pop':3,'viento':3,'risas':5,'risatuga':6,'suspiro':5,'grillo':5}
if SUAVE:
    ok=[]
    for e in sorted((e for e in I['ev'] if e[1] in PESO),key=lambda e:-PESO[e[1]]*(.5+e[2]/2)):
        if all(abs(e[0]-o[0])>=1.1 for o in ok): ok.append(e)
    print('efectos:',len(ok),'de',len(I['ev'])); EVS=sorted(ok)
else: EVS=I['ev']
G_FX,G_MU=(db(-3.5),db(-3)) if SUAVE else (1,1)
fx=np.zeros((N,2)); nivel=lambda x:np.sqrt(np.convolve(x**2,np.ones(2205)/2205,'same').max()+1e-12)
for t,n,g in EVS: f,d=FX[n]; x=f(); pon(fx,t,x/nivel(x),db(d),0 if n in('dong','pisoton','aparece','bostezo','gruñido') else rng.uniform(-.2,.2))
# ---- musica (melodias de dominio publico, tocadas por este codigo) ----
P=I['pal']; ini=lambda i:next(p[1] for p in P if p[3]==i); fin=lambda i:[p[2] for p in P if p[3]==i][-1]; EV=lambda n:[e[0] for e in I['ev'] if e[1]==n]
mus=np.zeros((N,2))
def shchedryk(a,b,neg=.36,suave=0,caj=1,bajos=1,casc=1): # ostinato de campanas (Leontovych, 1916), sol menor
    k=0; baj=[43,41,39,38]
    while a+k*neg*3<b-.05:
        t0=a+k*neg*3; B=baj[k%4]
        for s,m,l in((0,70,1),(1,69,.5),(1.5,70,.5),(2,67,1)):
            t=t0+s*neg
            if t>=b: break
            if caj: pon(mus,t,caja(m+12,1.0),.20*(1-.4*suave),.25)
            pon(mus,t,pizz(m,.5),.42*(1-.5*suave),-.3)
            if k%8>=4: pon(mus,t,pizz(m-3 if m!=69 else 65,.5),.24,.3)
        if bajos:
            pon(mus,t0,tuba(B,.6),.50); pon(mus,t0+neg*2,pizz(B+12,.5),.34,.1)
        if casc:
            for s in(0,1,2): pon(mus,t0+s*neg,cascabel(),.10 if s==0 else .06,.4)
        k+=1
def toca(a,b,notas,neg,ins,g,pan=0,tr=0):
    t=a
    for m,l in notas:
        if t>=b: return t
        if m: pon(mus,t,ins(m+tr),g,pan)
        t+=l*neg
    return t
JB=[(64,1),(64,1),(64,2),(64,1),(64,1),(64,2),(64,1),(67,1),(60,1.5),(62,.5),(64,4),(65,1),(65,1),(65,1.5),(65,.5),(65,1),(64,1),(64,1),(64,.5),(64,.5),(67,1),(67,1),(65,1),(62,1),(60,4)]
NP=[(67,1.5),(69,.5),(67,1),(64,3),(67,1.5),(69,.5),(67,1),(64,3),(74,2),(74,1),(71,3),(72,2),(72,1),(67,3),(69,2),(69,1),(72,1.5),(71,.5),(69,1),(67,1.5),(69,.5),(67,1),(64,3),(69,2),(69,1),(72,1.5),(71,.5),(69,1),(67,1.5),(69,.5),(67,1),(64,3),(74,2),(74,1),(77,1.5),(74,.5),(71,1),(72,3),(76,3),(72,1.5),(67,.5),(64,1),(67,1.5),(65,.5),(62,1),(60,6)]
ACN=[(48,52,55)]*4+[(43,50,53),(43,50,53),(48,52,55),(48,52,55),(41,48,57),(41,48,57),(48,52,55),(48,52,55),(41,48,57),(41,48,57),(48,52,55),(48,52,55),(43,50,53),(43,50,53),(48,52,55),(48,52,55),(48,52,55),(43,50,53),(48,52,55),(48,52,55)]
def jingle(a,b,neg,ins=lambda m:pizz(m,.5),g=.45,tr=0,baj=1,casc=1):
    toca(a,b,JB*2,neg,ins,g,-.2,tr); ac=[48,48,48,48,53,48,50,43]; k=0
    while a+k*neg*2<b-.05:
        t=a+k*neg*2; r=ac[(k//2)%8]+tr
        if baj: pon(mus,t,tuba(r-(0 if k%2==0 else 5),.4),.40); pon(mus,t+neg,pizz(r+16,.35),.25,.3); pon(mus,t+neg,pizz(r+19,.35),.22,.3)
        if casc: [pon(mus,t+q*neg,cascabel(),.09,.4) for q in(0,1)]
        k+=1
pal=lambda i,n:[p[1] for p in P if p[3]==i][n]; fin_=lambda i,n:[p[2] for p in P if p[3]==i][n]
def nana(a,b,neg,g=.46,gc=.042,gp=.17):                                          # Noche de paz en caja de musica
    toca(a,b,NP*2,neg,caja,g,.1,0); k=0
    while a+k*neg*3<b-.3: c=ACN[k%24]; pon(mus,a+k*neg*3,colchon(c,min(neg*3+.5,b-a-k*neg*3)),gc); [pon(mus,a+(k*3+q)*neg,pizz(c[q]+12,.7),gp,-.3) for q in range(3) if a+(k*3+q)*neg<b-.05]; k+=1
tC,tT,tR,tE,tDo=ini('c1'),ini('d1'),ini('d3'),ini('e1'),ini('e2'); tH=ini('f2'); tN=ini('f3'); tK=pal('f4',2); tG=ini('g1'); tQ=ini('g3'); tG5=ini('g5'); tH1=ini('h1'); tH2=ini('h2'); tB=fin('h2')+.16; tI=ini('i1'); tI3=ini('i3'); tD=ini('i5'); tZ=pal('i6',6); tJ=ini('j1'); tJ3=ini('j3'); tJ5=ini('j5'); tJ6=ini('j6')
def lento(a,b,neg=.46): # el tema de Tuga: el villancico, lentisimo, con tuba
    jingle(a,b,neg,ins=lambda m:tuba(m-12,.6),g=.85,baj=0,casc=0); k=0
    while a+k*neg*2<b-.2: pon(mus,a+k*neg*2+neg,pizz(55+(k%2)*4,.4),.34,.3); k+=1
def cama_(a,b,ms,g=.05):
    if b-a>.3: pon(mus,a,colchon(ms,b-a),g)
shchedryk(.02+float(os.environ.get('ENTRA',0)),ini('b1')-.1); shchedryk(ini('b1'),tC-.15,suave=.6,casc=0)
lento(tC,tT-.1)
jingle(tT,ini('d2')-.05,.185); lento(ini('d2')+.05,tR-.45,.44)                  # Turbo a toda velocidad... y al paso de Tuga
nana(tR-.2,tE-.15,.50,.42,.050,.12)                                             # la cena del ano pasado: Noche de paz, en caja de musica
shchedryk(tE,tDo-.08,.44,suave=.5,bajos=0,casc=0)
cama_(tDo+.1,ini('e2')+2.6,(31,38,43),.10); shchedryk(ini('e3')-.1,ini('f1')-.1,.34,caj=0,casc=0)
shchedryk(ini('f1'),tH-.1,.29)                                                  # el viaje
nana(tH,tN-.08,.52,.40,.055,.10)                                                # las camitas
nana(tN,tK+.35,.40)                                                             # la nana del Ojeras... que con Tuga no funciona
cama_(tK+.5,tG-.1,(43,50,55),.03)
nana(tG,tQ-.1,.55,.30,.060,.08); cama_(tQ,ini('g4')-.05,(43,50,53),.035)
pon(mus,fin('g4')+.18,pizz(60,.5),.40,-.2); pon(mus,fin('g4')+.42,pizz(54,.6),.40,.2)
jingle(tG5,tH1-.12,.44,ins=lambda m:tuba(m-12,.6),g=.8,baj=0,casc=0)
nana(tH1,tH2-.1,.56,.40,.060,.10); cama_(tH2,tB-.05,(48,55,64),.05)             # casi silencio: "has tardado"
jingle(tB,tI-.1,.235,g=.5)                                                      # abrazo y despertar de todos
nana(tI,tI3-.1,.54,.34,.060,.10)
jingle(tI3,pal('i3',10)-.05,.30,g=.42); cama_(pal('i3',10),tD-.05,(48,55,60),.05)
for n,t in enumerate((tD,pal('i5',1))): pon(mus,t,caja((67,64)[n],2.4),.28,.1)
cama_(tD,tZ-.05,(48,55,60),.045); cama_(tZ+.3,tJ-.05,(48,55,64),.05)
jingle(tJ,tJ3-.08,.25,ins=lambda m:pizz(m,.5)+np.pad(caja(m+12,.5)*.35,(0,0))[:int(SR*.5)],g=.5)
nana(tJ3,tJ5-.1,.46,.38,.050,.14)
lento(tJ5,fin('j5')+.08,.46)
toca(tJ6-.1,D-.1,[(67,1.5),(69,.5),(67,1),(64,3),(67,1.5),(69,.5),(67,1),(64,4)],.46,caja,.36,.1); cama_(tJ6-.1,D-.1,(48,55,64),.05)
mus+=rev(mus,1.4,.24,N); fx+=rev(fx,1.5,.16,N)
import importlib.util as iu; sp=iu.spec_from_file_location('d',os.path.join(os.path.dirname(os.path.abspath(__file__)),'direccion.py')); DIR=iu.module_from_spec(sp); sp.loader.exec_module(DIR)
for l in getattr(DIR,'FRENOS',()): # la cinta entera se queda sin pilas: la musica se frena con la voz y vuelve de golpe
    n=0
    for tx,d in DIR.FRASES[l]:
        if 'frena' in d: k,s_,_=d['frena']; a,b=pal(l,n+k),fin_(l,n+len(tx.split(' '))-1)+.12
        n+=len(tx.split(' '))
    i,j=int(a*SR),int(b*SR); u=np.arange(j-i)/(j-i); ps=i+np.concatenate([[0],np.cumsum(2**(-(s_+7)*u[:-1]**1.1/12))]); z=np.stack([np.interp(ps,np.arange(i,j),mus[i:j,c]) for c in(0,1)],1); q=int(.05*SR); g=np.clip((1-u)/(q/(j-i)),0,1)[:,None]; mus[i:j]=z*g*(1-.35*u[:,None])+mus[i:j]*(1-g); print(f'freno {l}: {a:.2f}-{b:.2f}',end=' | ')
# ---- niveles ----
rms=lambda x:np.sqrt((x**2).mean()); mus/=rms(mus[np.abs(mus).max(1)>1e-3]); mus=np.tanh(mus*.42)/.42
REF=.10 # nivel eficaz de la musica sola
if VOZ is not None:
    from scipy.signal import fftconvolve; env=lambda x,d:np.maximum(0,fftconvolve(x,np.hanning(int(SR*d))/np.hanning(int(SR*d)).sum(),'same'))
    act=env(np.abs(VOZ),.1); act/=act.max(); hab=act>.05
    # la voz llega ya tratada y con el volumen de cada frase decidido (scripts/interpreta.py, direccion.py): aqui no se toca. Saturar o comprimir otra vez la estropea
    vz=VOZ/rms(VOZ[hab])*.135; vz[int((ini('i5')-.05)*SR):int((fin('i5')+.05)*SR)]*=db(-3) # la nana, cantada bajito
    # la musica se aparta con la voz y solo vuelve a subir en las pausas largas (mas de ~0,7 s), sin bombear entre frase y frase
    k=int(SR*.36); c=np.concatenate([[0],np.cumsum(hab)]); i=np.arange(N); cerca=(c[np.minimum(N,i+k)]-c[np.maximum(0,i-k)])>0; du=env(cerca.astype(float),.45)
    V_MU,V_PA,V_FX=[float(q) for q in os.environ.get('NIVELES','-12.5,-9,-16.5').split(',')] # dB respecto a la voz: musica con voz, musica en pausas, efectos
    # la musica tambien interpreta (direccion.py): sube con la accion, se encoge con los susurros y se calla un instante antes de los gritos y los remates
    k=0; X_=[]; Y_=[]
    for l,gs in DIR.FRASES.items():
        for tx,d in gs: q=len(tx.split(' ')); assert P[k][3]==l; e=d.get('e',0); X_+=[P[k][1],P[k+q-1][2]]; Y_+=[e*(2.2 if e>0 else 3.5)]*2; k+=q
    aut=env(np.interp(np.arange(N)/SR,X_,Y_)+20,.4)-20; par=np.zeros(N)
    for (l0,n0),(l1,n1) in DIR.PARADAS:
        a,b=fin_(l0,n0)+.02,pal(l1,n1)+.07; par[int(a*SR):int(b*SR)]=1; print(f'parada {l1}: {a:.2f}-{b:.2f}',end=' | ')
    par=np.maximum(0,fftconvolve(par,np.hanning(int(SR*.05))/np.hanning(int(SR*.05)).sum(),'same')); aut=aut-26*par
    gm=.135*db(V_PA+(V_MU-V_PA)*du+aut)/G_MU; gf=np.full(N,.135*db(V_FX)/G_FX/G_MU); voz2=np.stack([vz,vz],1)
else: gm=np.full(N,REF); gf=np.full(N,REF*db(-2.5)); voz2=np.zeros((N,2))
M_,F_=mus*gm[:,None]*G_MU,fx*gf[:,None]*G_FX*G_MU; tt=np.arange(N)/SR; cola=np.clip((D-tt)/.25,0,1)[:,None]
def sal(x,ruta,g=1.0):
    if VOZ is not None: # limitador muy rapido (1 ms): corta puntas sueltas. Uno lento (30 ms) bajaba el grito entero y dejaba toda la voz al mismo volumen
        import voz as Z; y=x*cola*g; e=Z.limitador(np.abs(y).max(1),SR,.90,.001)/np.maximum(np.abs(y).max(1),1e-9); y=y*np.minimum(e,1)[:,None]
    else: y=np.tanh(x*cola*g*1.1)/1.1
    y=y+0; y*=min(1,.91/np.abs(y).max()); o=wave.open(ruta,'wb'); o.setnchannels(2); o.setsampwidth(2); o.setframerate(SR); o.writeframes((y*32767).astype(np.int16).tobytes())
GS=1.12 if VOZ is not None else 1.5
if VOZ is not None: # comprobacion: cuanto queda cada cosa por debajo de la voz
    dB=lambda x:20*np.log10(x+1e-9); v=rms(vz[hab]); m=np.sqrt((M_**2).mean(1)); f_=np.sqrt(env((F_**2).mean(1),.2)); lejos=du<.05
    print('musica con voz',round(dB(rms(m[hab])/v),1),'| en pausas largas',round(dB(rms(m[lejos])/v),1),f'({lejos.mean()*D:.1f} s) | efectos, el mas fuerte con voz',round(dB(f_[hab].max()/v),1),'y sin voz',round(dB(f_[~hab].max()/v),1))
    print('voz por frase (dB):',' '.join(f"{q}:{dB(rms(vz[int(ini(q)*SR):int(fin(q)*SR)])/v):+.1f}" for q in dict.fromkeys(p[3] for p in P)))
sal(M_+F_+voz2,sys.argv[2],GS); sal(F_+voz2,sys.argv[3],GS)
print('dur',round(D,2),'efectos frente a musica (dB):',round(20*np.log10(rms(F_)/rms(M_)),1),'| peor momento:',round(20*np.log10(max(rms(F_[int(t*SR):int(t*SR)+13230]) for t,_,_ in EVS)/rms(M_)),1))
