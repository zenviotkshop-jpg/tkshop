"""Musica, efectos y mezcla del primer tramo del video 1.   sonido_inicio.py <voz.json> <voz.wav> <build> <salida.wav>
La musica es propia y cambia con la historia; los efectos salen de los EVENTOS que dejan los planos (build/*.json). La voz manda: la musica se aparta cuando hablan."""
import sys,os,json,glob; D=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,D+'/../motor'); import numpy as np,soundfile as sf; from scipy.signal import resample_poly,fftconvolve
import sonido as s; from sonido import SR,T,hz,junta,ruido,fft_filtro; from cuerdas import arco,coro,grave,tambor_g,picado; from functools import lru_cache
vj,vw,bd,sal=sys.argv[1:5]; V=json.load(open(vj)); LN=V['lineas']; DUR=V['dur']; ini=lambda i,n=0:LN[i]['w'][n][1]; fin=lambda i:LN[i]['b']; N=int(SR*DUR)+1; rng=np.random.default_rng(3)
class Pista:
    def __init__(p): p.y=np.zeros((N,2))
    def pon(p,t,x,g=1,pan=0,tope=None):
        i=int(round(t*SR)); x=np.stack([x,x],1) if x.ndim==1 else x
        if tope is not None: k=max(0,int((tope-t)*SR)); x=x[:k].copy(); f=min(len(x),int(SR*.05)); x[len(x)-f:]*=np.linspace(1,0,f)[:,None]
        j=min(N,i+len(x)); k=max(0,-i); i=max(0,i)
        if j>i: p.y[i:j]+=x[k:k+j-i]*np.array([min(1,1-pan),min(1,1+pan)])*g
mem=lru_cache(None); pz=mem(lambda m,d=.7:s.pizz(m,d)); ce=mem(lambda m:s.celesta(m)); ba=mem(lambda m,d=.32:s.bajo(m,d)); cl=mem(lambda m,d=.2:s.clarinete(m,d)); tr=mem(lambda m,d=.22:s.trompeta(m,d)); cj=mem(lambda m:s.caja(m)); pi=mem(lambda m:picado(m)); bo=mem(s.bombo); ta=mem(s.tambor); ch=mem(s.charles); pa=mem(lambda k:s.palma(k))
SEC=[] # (pista, nivel): cada parte de la musica se iguala por su cuenta
def parte(niv): p=Pista(); SEC.append((p,niv)); return p
# ---- 1. un millon: fiesta hasta que se pierde todo ----
a,b=0.0,ini('a1',9)-.05; p=parte(.085); q=60/152/2; i=0
while a+i*q<b:
    t=a+i*q; c=[(48,60,64,67),(53,60,65,69),(55,59,62,67),(48,64,67,72)][(i//4)%4]
    p.pon(t,ce(c[1:][i%3]+24),.30,.3*(-1)**i,b); p.pon(t,pz(c[1:][(i*2)%3]+12),.7,-.2,b)
    if i%4==0: [p.pon(t,tr(m,.3),.55,.1,b) for m in c[1:]]; p.pon(t,ba(c[0]-12),.8,0,b)
    if i%4==2: p.pon(t,ta(),.45,0,b)
    if i%2==0: p.pon(t,bo(),.55 if i%4==0 else .25,0,b)
    p.pon(t,ch(),.16,.3,b); i+=1
# ---- 2. de puntillas: el boli robado ----
def puntillas(a,b,niv=.050,q=.235):
    p=parte(niv); B=[36,None,43,None,41,None,43,None]; M=[72,None,75,74,None,72,None,None,67,None,70,None,71,None,None,None]
    for i in range(int((b-a)/q)+1):
        t=a+i*q
        if t>b-.05: break
        if B[i%8]: p.pon(t,pz(B[i%8]+12,.6),.95,-.1,b); p.pon(t,ba(B[i%8]),.35,0,b)
        else: [p.pon(t,pz(m,.35),.30,.25,b) for m in(60,63,67)]
        m=M[i%16]
        if m: p.pon(t,cl(m-12,.17),.42,.12,b); p.pon(t,ce(m+12),.13,-.3,b)
puntillas(ini('a2',0)-.05,ini('a4',0)-.05)
# ---- 3. nana, y el mundo se tuerce ----
a,b=ini('a4',2)-.1,ini('a4',9)-.03; p=parte(.040)
for i,m in enumerate((76,79,84,83,79,76,74,72,71,68)):
    t=a+i*.27
    if t<b: p.pon(t,cj(m),.8,.15*(-1)**i,b); p.pon(t,cj(m-12),.35,0,b)
# ---- 4. aventura: el prado ----
ACO=[(48,64,67,72),(43,62,67,71),(45,60,64,69),(41,60,65,69)]; MEL=[76,0,79,0,81,0,79,76, 74,0,76,0,74,71,0,0, 72,0,76,0,79,0,76,72, 69,0,72,0,74,0,0,0, 76,0,79,0,84,0,81,79, 74,0,79,0,83,0,81,0, 84,0,81,0,79,0,76,0, 77,76,74,0,72,0,0,0]
def aventura(a,b,niv=.052,q=.252,capas=3,desde=0):
    p=parte(niv)
    for k in range(int((b-a)/q)+1):
        t=a+k*q; i=k+desde
        if t>b-.06: break
        c=ACO[(i//8)%4]; m=MEL[i%64]
        if i%4==0: p.pon(t,ba(c[0]-12,.4),.75,0,b); p.pon(t,pz(c[0],.8),.5,-.1,b)
        if i%4==3 and capas>1: p.pon(t,ba(c[0]-5,.2),.35,0,b)
        if i%8 in(2,3,5,6): [p.pon(t+j*.011,pz(x,.45),.36 if i%8 in(2,6) else .24,.25,b) for j,x in enumerate(c[1:])]
        if m: p.pon(t,ce(m+12),.36,-.18,b); p.pon(t,pz(m,.5),.45,-.25,b)
        if m and capas>2: p.pon(t,cl(m-12,.2),.30,.1,b)
        if capas>1:
            p.pon(t,ch(),.13 if i%2 else .07,.35,b)
            if i%4==2: p.pon(t,pa(1.),.35,.1,b)
            if i%8 in(0,5): p.pon(t,bo(),.42,0,b)
        if capas>3 and i%4==0: [p.pon(t,tr(x,.24),.22,.05,b) for x in c[1:]]
aventura(ini('a5',0)-.05,ini('b3',0)-.10,capas=3); aventura(ini('a7',0)-.05,ini('a7',14)-.02,capas=2,desde=32); aventura(ini('a8',0)-.05,ini('a8',9)-.05,capas=3); aventura(ini('a9',0)-.05,ini('a10',0)-.02,capas=4,niv=.060)
# el arbol que flota: misterio tonto
p=parte(.030); a,b=ini('a8',9),fin('a8')+.05
for i in range(12):
    t=a+i*.27
    if t<b: p.pon(t,cj((76,79,82,85)[i%4]),.6,.4*(-1)**i,b)
p.pon(a,coro((58,64),max(.5,b-a-.5),.5,.5),.8)
# ---- 5. se va el sol ----
a,b=ini('a10',0),ini('b5',0)-.35; p=parte(.050); p.pon(a,arco((38,45,50),b-a-.3,1.2,.3,1100),1.0); m2=ini('a11',0); p.pon(m2,arco((51,56,57),max(.6,b-m2-.3),1.6,.3,1700),.55)
i=0; t=ini('a10',8)
while t<b-.1:
    p.pon(t,s.tic(.8 if i%2 else 1.),.35,.2*(-1)**i); i+=1; t+=max(.13,.30-.010*i)
for t in np.arange(m2,b,.72): p.pon(t,grave(26,.6,5),.8); p.pon(t+.17,grave(26,.5,6),.5)
# ---- 6. a construir: persecucion ----
a,r,b=ini('a12',0)-.06,ini('a13',6)-.02,fin('a13')+.02; p=parte(.066); q=60/164/2; R=[50,50,62,50,50,60,50,58, 46,46,58,46,46,57,46,58, 48,48,60,48,48,58,48,60, 45,45,57,45,49,52,57,61]; H=[74,0,0,77,0,76,74,0, 70,0,0,74,0,72,70,0, 72,0,0,76,0,74,72,0, 73,0,76,0,81,0,0,0]
for i in range(int((b-a)/q)+1):
    t=a+i*q
    if t>b-.04: break
    ma=t>=r; m=R[i%32] if not ma else [48,48,60,55,48,64,55,60][i%8]; h=H[i%32] if not ma else [84,0,79,0,76,0,79,0][i%8]
    p.pon(t,pi(m),1.0,-.15,b); p.pon(t,ba(m-12 if m>50 else m,.16),.5,0,b)
    if h: p.pon(t,pi(h),.55,.25,b); p.pon(t,pz(h,.4),.45,.2,b); ma and p.pon(t,ce(h+12),.25,-.2,b)
    if i%4==0: p.pon(t,bo(),.75,0,b)
    if i%4==2: p.pon(t,ta(),.55,0,b)
    p.pon(t,ch(),.20,.3,b)
# ---- 7. la casa: coro celestial, y nana ----
a,m=ini('a14',0)-.03,ini('a14',9)-.05; p=parte(.085); p.pon(a,coro((60,64,67,72,76),max(.8,m-a-.25),.12,.3),1.0); [p.pon(a+.05+i*.06,ce(x),.22,.3*(-1)**i) for i,x in enumerate((72,76,79,84,88,91,96))]
def nana(a,b,niv,q=.30):
    p=parte(niv); M=[79,0,76,0,72,0,76,0, 77,0,74,0,71,0,74,0, 76,0,72,0,69,0,72,0, 74,0,71,0,72,0,0,0]
    for i in range(int((b-a)/q)+1):
        t=a+i*q
        if t>b-.05: break
        c=[(48,64,67),(43,62,65),(45,60,64),(48,60,64)][(i//8)%4]
        if M[i%32]: p.pon(t,cj(M[i%32]),.7,.15,b)
        if i%4==0: p.pon(t,pz(c[0],.9),.7,-.1,b)
        if i%4==2: [p.pon(t,pz(x,.6),.32,-.2,b) for x in c[1:]]
nana(m,ini('a15',4)-.02,.040)
# frena como una cinta y se calla: falta algo
p=parte(.045); a=ini('a15',4); [p.pon(a+x,cj(m),1-.12*i,0,ini('b7',0)-.05) for i,(x,m) in enumerate(((0,71),(.34,68),(.75,65),(1.25,61)))]
p=parte(.075); f=fin('b7')+.24; p.pon(f,arco((38,44,45),1.2,.03,.4,2000),1.0); p.pon(f,tambor_g(30),.8); p.pon(f+.42,tambor_g(28),.6)
# ---- mezcla de la musica ----
voz,sr=sf.read(vw); voz=resample_poly(voz,SR//300,sr//300)[:N]; voz=np.pad(voz,(0,N-len(voz)))
mus=np.zeros((N,2))
for p,niv in SEC:
    e=(p.y**2).mean(1); a=e[e>e.max()*.004]; mus+=p.y*(1.22*niv/np.sqrt(a.mean()) if len(a) else 0)
mus=mus+s.rev(mus,1.4,.22,N); mus=fft_filtro(mus,45,11000); mus-=.25*fft_filtro(mus,1300,3300)
w=int(SR*.02); env=np.sqrt(np.convolve(voz**2,np.ones(w)/w,'same')); act=(env>.012).astype(float); k=np.exp(-np.arange(int(SR*.6))/(SR*.16)); k/=k.sum(); act=np.clip(fftconvolve(act,k)[:N]*1.35,0,1); mus*=(1-.52*act)[:,None]
# ---- efectos ----
# dentro del juego suenan los sonidos oficiales (build/mc_sonidos, que baja scripts/trae_minecraft.sh), con el tono al que los pone el juego y su pequeña variacion
MC=bd+'/mc_sonidos/'; vez={}
def mc(k,tono=1.,var=.08):
    def f():
        L=sorted(glob.glob(MC+k+'.wav')) or sorted(glob.glob(MC+k+'[0-9].wav')); i=vez[k]=vez.get(k,-1)+1; x,sr=sf.read(L[i%len(L)]); x=x if x.ndim==1 else x.mean(1); v=tono*(1+rng.uniform(-var,var)); n=int(len(x)*SR/sr/v); return np.interp(np.arange(n)*v*sr/SR,np.arange(len(x)),x)
    return f
def aguja(): t=T(.42); return ruido(.42,700,6000)*np.abs(np.sin(2*np.pi*(10*t-9*t*t)))*np.exp(-t*4)
def pixeles(): return junta(1.0,[(i*.075,np.sign(np.sin(2*np.pi*(880*.82**i)*T(.07)))*np.exp(-T(.07)*22),.5) for i in range(11)]+[(0,s.subida(.9),.7)])
FX=dict(caja=lambda:junta(1.4,[(0,s.golpe(),.5),(0,s.platillo(1.2),.8),(0,s.brillo(),.6)]),gloria=lambda:junta(1.6,[(0,s.brillo(),1),(0,s.platillo(1.4),.6)]),caida=lambda:junta(1.1,[(0,s.caida(),1),(0,s.puf(),.6)]),clinc=lambda:junta(1.1,[(0,s.timbre(2349),1),(.42,s.pop(700),.5)]),plop=lambda:junta(.4,[(0,s.pop(520),1),(.05,s.pop(780),.6)]),sello=lambda:junta(.5,[(0,s.bonk(),.8),(0,s.caer(),.7)]),puerta=lambda:junta(.9,[(0,s.toc(),.8),(.04,s.chirr(),.6),(.18,s.chirr(),.35)]),hop=lambda:s.boing(),garabato=lambda:junta(2.6,[(t,s.rasca()[:int(SR*.16)],rng.uniform(.5,1)) for t in np.arange(0,DG,.15)]),bolsillo=lambda:s.tela(),clic=lambda:s.junta(.3,[(0,s.tic(.7),1),(.03,s.bonk(),.4)]),goma=lambda:junta(.5,[(0,s.soplo(.16,700,5000),.8),(.13,s.palma(.8),1),(.13,s.pop(260),.6)]),misterio=lambda:s.misterio(),cuadrado=lambda:junta(.5,[(0,s.pop(330),1),(0,s.toc(),.7),(.06,np.sign(np.sin(2*np.pi*660*T(.09)))*np.exp(-T(.09)*24),.35)]),pixeles=pixeles,
 tictac=s.tictac,noche=lambda:s.golpe(),
 pasos_uno=mc('step_grass'),paso_hierba=mc('step_grass'),titulo=mc('random_click',.8,.02),boton=mc('random_click',1.,.02),mu=mc('mob_cow_say',1.,.03),golpe_madera=mc('step_wood',.62),rompe_madera=mc('dig_wood',.8),golpe_hierba=mc('step_grass',.62),rompe_hierba=mc('dig_grass',.8),golpe_tierra=mc('step_gravel',.62),rompe_tierra=mc('dig_gravel',.8),pon_tierra=mc('dig_gravel',.8),daño=mc('damage_hit'),pop=mc('random_pop',1.7,.2),logro=mc('random_toast',1.,0),nivel=mc('random_levelup',1.,0),zombi1=mc('mob_zombie_say'),zombi2=mc('mob_zombie_say'),zombi3=mc('mob_zombie_say'),esqueleto=mc('mob_skeleton_say'),arana=mc('mob_spider_say'),pececillo=mc('mob_silverfish_say'),mecha=mc('random_fuse',.6,0))
G=dict(caja=.42,gloria=.40,caida=.34,clinc=.24,plop=.30,sello=.34,puerta=.34,hop=.22,garabato=.22,bolsillo=.22,clic=.36,goma=.36,misterio=.22,cuadrado=.40,pixeles=.24,toc=.34,viento=.20,grillo=.14,pasos=.22,golpe=.52,crujido=.28,premio=.18,tierra=.42,triunfo=.30,aguja=.34,tictac=.16,noche=.38,pasos_uno=.20,paso_hierba=.24,titulo=.36,boton=.20,mu=.60,golpe_madera=.32,rompe_madera=.46,golpe_hierba=.24,rompe_hierba=.42,golpe_tierra=.26,rompe_tierra=.42,pon_tierra=.42,daño=.52,pop=.24,logro=.24,nivel=.26,zombi1=.40,zombi2=.40,zombi3=.38,esqueleto=.34,arana=.36,pececillo=.34,mecha=.44)
DG=max(.4,ini('a3',10)-ini('a3',3)-.35); fx=Pista(); EV=sorted(sum((json.load(open(f))['ev'] for f in glob.glob(bd+'/ep01_minecraft_*.json')),[])); ult={}
for t,n,g in EV:
    if n in('zombi1','esqueleto','arana') and ini('a11',5)-.1<t<fin('a11'): g*=.42 # que se entienda «they wake up»; el gruñido fuerte va justo detras
    if n not in FX: print('SIN SONIDO:',n); continue
    x=FX[n](); x=x/np.abs(x).max(); fx.pon(t,x,G[n]*g,rng.uniform(-.15,.15))
for t,n,g in ((fin('a11')+.02,'mob_zombie_say',.34),(ini('b5',0)+1.6,'mob_zombie_say',.10),(ini('a12',6),'mob_spider_say',.10),(ini('a14',6),'mob_zombie_say',.12),(ini('a14',12),'mob_skeleton_say',.10),(ini('b6',1),'mob_zombie_say',.14)): x=mc(n)(); fx.pon(t,x/np.abs(x).max(),g,rng.uniform(-.5,.5)) # la noche, de fondo
efx=fx.y; efx=efx+s.rev(efx,.8,.10,N)
mezcla=voz[:,None]*np.ones((1,2))+mus+efx; f=np.ones(N); k=int(SR*.25); f[-k:]=np.linspace(1,0,k); mezcla*=f[:,None]
sf.write(sal,mezcla*.8,SR); sf.write(sal[:-4]+'_musica.wav',mus,SR); sf.write(sal[:-4]+'_fx.wav',efx,SR); lv=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9); on=act>.6
print('dB voz %.1f | musica con voz %.1f, sin voz %.1f | efectos %.1f | pico %.2f'%(lv(voz[on]),lv(mus[on]),lv(mus[~on]),lv(efx),np.abs(mezcla).max()),'| eventos',len(EV))
