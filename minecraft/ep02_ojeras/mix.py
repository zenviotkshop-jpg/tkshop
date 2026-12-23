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
FX={'pasog':(zancada,-5),'clic':(lambda:tic(.6),-13),'tic':(tic,-12),'aparece':(aparece,-3),'golpe':(golpe,-6),'temblor':(temblor,-10),'crujido':(crujido,-13),'fuuh':(lambda:soplo(.32),-12),'grito':(caida,-12),'caida':(caida,-12),'ronq':(ronquido,-9),'boing':(boing,-9),'bee':(lambda:bee(rng.uniform(330,410)),-9),'bonk':(bonk,-4),'caer':(caer,-7),'pasos':(pasos,-13),'grillo':(grillo,-16),'dong':(lambda:campana(116.5,4),-4),'pisoton':(golpe,-1),'misterio':(misterio,-8),'chirr':(chirr,-13),'murmullo':(murmullo,-12),'dado':(dados,-11),'gruñido':(grunido,-3),'bostezo':(bostezo,-2),'suspiro':(suspiro,-6),'blabla':(blabla,-8),'pagina':(pagina,-13),'ronqg':(lambda:ronquido(.55,2.4),-4),'fiesta':(lambda:np.concatenate([cascabel()*(1-i/9) for i in range(8)]),-12),'shh':(shh,-11),'pizc':(lambda:pizz(79,.4),-9)}
# Mezcla intermedia (por defecto): solo suenan los efectos que cuentan la historia, sin pisarse, y todo mas suave. MEZCLA=completa: todos los efectos
SUAVE=os.environ.get('MEZCLA','media')!='completa'
PESO={'dong':9,'pisoton':9,'golpe':6,'gruñido':7,'ronqg':8,'bee':5,'bonk':6,'caer':4,'grito':4,'fuuh':3,'boing':4,'crujido':3,'temblor':4,'ronq':4,'misterio':3,'fiesta':3,'shh':6,'bostezo':8,'aparece':5,'caida':4}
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
tT=ini('d1'); tS=ini('d2'); tE1=ini('e1'); tE=ini('e2'); tF=ini('f1'); tO=ini('f3'); tL=[p[1] for p in P if p[3]=='f3'][6]; tB=ini('f5'); tG1=ini('g1'); tV=ini('g2'); tQ=ini('g4'); t4=ini('g5'); t5=ini('g6'); t6=ini('g7'); pz=EV('pisoton'); tc=pz[-1]; tH=ini('h1'); t3=ini('h3')
def nana(a,b,neg,g=.46,gc=.042,gp=.17):                                          # Noche de paz en caja de musica
    toca(a,b,NP*2,neg,caja,g,.1,0); k=0
    while a+k*neg*3<b-.3: c=ACN[k%24]; pon(mus,a+k*neg*3,colchon(c,min(neg*3+.5,b-a-k*neg*3)),gc); [pon(mus,a+(k*3+q)*neg,pizz(c[q]+12,.7),gp,-.3) for q in range(3) if a+(k*3+q)*neg<b-.05]; k+=1
shchedryk(.02,ini('c1')-.1); shchedryk(ini('c1'),tT-.15,suave=.6,casc=0)
jingle(tT,tS-.1,.185)                                                          # Turbo: el villancico, a toda velocidad
nana(tS+.05,tE1-.15,.50,.42,.050,.12)                                           # el recuerdo de la bufanda
jingle(tE1,tE-.1,.46,ins=lambda m:tuba(m-12,.6),g=.85,baj=0,casc=0)           # Tuga: el mismo villancico, lentisimo, con tuba
k=0
while tE1+k*.92<tE-.2: pon(mus,tE1+k*.92+.46,pizz(55+(k%2)*4,.4),.34,.3); k+=1
shchedryk(tE,pz[0]-.05,.34,caj=0,casc=0); a=pz[0]+.2; pon(mus,a,colchon((31,38,43),tF-a-.5),.10)
shchedryk(ini('e4'),tF-.55,.40,suave=.5,caj=1,bajos=0,casc=0)
jingle(tF,tO-.08,.235)                                                         # fiesta dentro del saco
shchedryk(tO,tL-.05,.36,suave=.6,caj=0,casc=0); nana(tL,tB-.03,.40)            # el Ojeras quiere su cuento... y ¡DONG!
pon(mus,tB+.25,colchon((31,38,43),tG1-tB-.3),.09)
shchedryk(tG1,tV-.1,.27)                                                       # carrera por el bosque
jingle(tV,tQ-.1,.42,ins=lambda m:tuba(m-15,.6),g=.8,baj=0,casc=0); pon(mus,tV,colchon((34,41,45),tQ-tV-.1),.08)
k=0
while tV+k*.84<tQ-.2: pon(mus,tV+k*.84+.42,pizz(46+(k%2)*6,.5),.36,.3); k+=1
jingle(tQ,t4-.08,.20)                                                          # le quitan el saco
nana(t4,t5-.1,.42)
for t,m in((t5,64),(t5+.5,60),(t6,59),(t6+.45,55)):
    if t<tc-.1: pon(mus,t,caja(m,2.4),.44,.1)
pon(mus,t5,colchon((36,43,52),max(1,tc-t5-.2)),.04); pon(mus,tc+.55,colchon((36,43,52),max(1.2,tH-tc-.4)),.05)
jingle(tH,t3-.05,.25,ins=lambda m:pizz(m,.5)+np.pad(caja(m+12,.5)*.35,(0,0))[:int(SR*.5)],g=.5)
toca(t3,D-.1,[(67,1.5),(69,.5),(67,1),(64,3),(67,1.5),(69,.5),(67,1),(64,4)],.36,caja,.34,.1)
mus+=rev(mus,1.4,.24,N); fx+=rev(fx,1.5,.16,N)
# ---- niveles ----
rms=lambda x:np.sqrt((x**2).mean()); mus/=rms(mus[np.abs(mus).max(1)>1e-3]); mus=np.tanh(mus*.42)/.42
REF=.10 # nivel eficaz de la musica sola
if VOZ is not None:
    act=np.convolve(np.abs(VOZ),np.ones(4410)/4410,'same'); act=act/act.max(); vz=VOZ/rms(VOZ[act>.12])*.135; du=np.convolve((act>.05).astype(float),np.hanning(8820)/np.hanning(8820).sum(),'same')
    gm=REF*db(-9.5)*(1-.35*du); gf=REF*db(-10)*(1-.25*du); voz2=np.stack([vz,vz],1)
else: gm=np.full(N,REF); gf=np.full(N,REF*db(-2.5)); voz2=np.zeros((N,2))
M_,F_=mus*gm[:,None]*G_MU,fx*gf[:,None]*G_FX*G_MU; tt=np.arange(N)/SR; cola=np.clip((D-tt)/.25,0,1)[:,None]
def sal(x,ruta,g=1.0):
    y=np.tanh(x*cola*g*1.1)/1.1; y*=min(1,.88/np.abs(y).max()); o=wave.open(ruta,'wb'); o.setnchannels(2); o.setsampwidth(2); o.setframerate(SR); o.writeframes((y*32767).astype(np.int16).tobytes())
sal(M_+F_+voz2,sys.argv[2],1.0 if VOZ is not None else 1.5); sal(F_+voz2,sys.argv[3],1.0 if VOZ is not None else 1.5)
print('dur',round(D,2),'efectos frente a musica (dB):',round(20*np.log10(rms(F_)/rms(M_)),1),'| peor momento:',round(20*np.log10(max(rms(F_[int(t*SR):int(t*SR)+13230]) for t,_,_ in EVS)/rms(M_)),1))
