"""Musica, efectos y mezcla del video 1, de dormirse a la mejor patata del mundo (minuto 8).   sonido_inicio.py <voz.json> <voz.wav> <build> <salida.wav>
La musica es propia y cambia con la historia; los efectos salen de los EVENTOS que dejan los planos (build/*.json). La voz manda: la musica se aparta cuando hablan."""
import sys,os,json,glob; D=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,D+'/../motor'); import numpy as np,soundfile as sf; from scipy.signal import resample_poly,fftconvolve
import sonido as s; from sonido import SR,T,hz,junta,ruido,fft_filtro; from cuerdas import arco,coro,grave,tambor_g,picado; from functools import lru_cache
vj,vw,bd,sal=sys.argv[1:5]; V=json.load(open(vj)); LN=V['lineas']; DUR=V['dur']; ini=lambda i,n=0:LN[i]['w'][n][1]; fin=lambda i:LN[i]['b']; N=int(SR*DUR)+1; rng=np.random.default_rng(3)
class Pista:
    """solo guarda el trozo que suena (crece de diez en diez segundos): con cien partes de musica, una pista entera por parte no cabe en memoria"""
    def __init__(p): p.i0=0; p.y=np.zeros((0,2),np.float32)
    def cabe(p,i,j):
        if not len(p.y): p.i0=i; p.y=np.zeros((min(N-i,j-i+SR*10),2),np.float32); return
        if i<p.i0: p.y=np.concatenate([np.zeros((p.i0-i,2),np.float32),p.y]); p.i0=i
        if j>p.i0+len(p.y): p.y=np.concatenate([p.y,np.zeros((min(N-p.i0-len(p.y),j-p.i0-len(p.y)+SR*10),2),np.float32)])
    def entera(p): y=np.zeros((N,2)); y[p.i0:p.i0+len(p.y)]=p.y; return y
    def pon(p,t,x,g=1,pan=0,tope=None):
        i=int(round(t*SR)); x=np.stack([x,x],1) if x.ndim==1 else x
        if tope is not None: k=max(0,int((tope-t)*SR)); x=x[:k].copy(); f=min(len(x),int(SR*.05)); x[len(x)-f:]*=np.linspace(1,0,f)[:,None]
        j=min(N,i+len(x)); k=max(0,-i); i=max(0,i)
        if j>i: p.cabe(i,j); p.y[i-p.i0:j-p.i0]+=(x[k:k+j-i]*np.array([min(1,1-pan),min(1,1+pan)])*g).astype(np.float32)
mem=lru_cache(None); pz=mem(lambda m,d=.7:s.pizz(m,d)); ce=mem(lambda m:s.celesta(m)); ba=mem(lambda m,d=.32:s.bajo(m,d)); cl=mem(lambda m,d=.2:s.clarinete(m,d)); tr=mem(lambda m,d=.22:s.trompeta(m,d)); cj=mem(lambda m:s.caja(m)); pi=mem(lambda m:picado(m)); bo=mem(s.bombo); ta=mem(s.tambor); ch=mem(s.charles); pa=mem(lambda k:s.palma(k))
SEC=[] # (pista, nivel): cada parte de la musica se iguala por su cuenta
def parte(niv): p=Pista(); SEC.append((p,niv)); return p
# ---- 1. se duerme: nana de cajita, y al final se tuerce ----
a,b=.10,fin('o1')+.50; p=parte(.050)
for i,m in enumerate((84,79,76,79,83,79,74,79,81,76,72,71)):
    t=a+i*.245
    if t<b: p.pon(t,cj(m-(1 if t>fin('o1')+.1 else 0)),.9,.15*(-1)**i,b); i%2==0 and p.pon(t,cj(m-24),.4,-.1,b)
t0=ini('o2',1)-.10; p=parte(.085); p.pon(t0,coro((60,64,67,72,76,79),max(1.,fin('o2')-t0),.06,.5),1.); p.pon(t0,arco((36,48,55),max(1.,fin('o2')-t0),.05,.5,1800),.7); [p.pon(t0+i*.055,ce(x),.25,.3*(-1)**i) for i,x in enumerate((72,76,79,84,88,91,96,100))]
def puntillas(a,b,niv=.050,q=.235,mayor=False):
    p=parte(niv); B=[36,None,43,None,41,None,43,None]; M=[72,None,75,74,None,72,None,None,67,None,70,None,71,None,None,None]; y=1 if mayor else 0; alza=lambda m:m+(y if m%12 in(3,8,10) else 0)
    for i in range(int((b-a)/q)+1):
        t=a+i*q
        if t>b-.05: break
        if B[i%8]: p.pon(t,pz(B[i%8]+12,.6),.95,-.1,b); p.pon(t,ba(B[i%8]),.35,0,b)
        else: [p.pon(t,pz(alza(m),.35),.30,.25,b) for m in(60,63,67)]
        m=M[i%16]
        if m: p.pon(t,cl(alza(m)-12,.17),.42,.12,b); p.pon(t,ce(alza(m)+12),.13,-.3,b)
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
q=60/164/2; R=[50,50,62,50,50,60,50,58, 46,46,58,46,46,57,46,58, 48,48,60,48,48,58,48,60, 45,45,57,45,49,52,57,61]; H=[74,0,0,77,0,76,74,0, 70,0,0,74,0,72,70,0, 72,0,0,76,0,74,72,0, 73,0,76,0,81,0,0,0]
def persigue(a,r,b,niv=.066,sube=()):
    """carrera en menor; desde r, en mayor. sube: momentos en los que la musica sube un tono"""
    p=parte(niv)
    for i in range(int((b-a)/q)+1):
        t=a+i*q
        if t>b-.04: break
        k=2*sum(t>=x for x in sube); ma=t>=r; m=k+(R[i%32] if not ma else [48,48,60,55,48,64,55,60][i%8]); h=H[i%32] if not ma else [84,0,79,0,76,0,79,0][i%8]
        p.pon(t,pi(m),1.0,-.15,b); p.pon(t,ba(m-12 if m>50 else m,.16),.5,0,b)
        if h: h+=k; p.pon(t,pi(h),.55,.25,b); p.pon(t,pz(h,.4),.45,.2,b); ma and p.pon(t,ce(h+12),.25,-.2,b)
        if i%4==0: p.pon(t,bo(),.75,0,b)
        if i%4==2: p.pon(t,ta(),.55,0,b)
        p.pon(t,ch(),.20,.3,b)
persigue(ini('a12',0)-.06,ini('a13',6)-.02,fin('a13')+.02)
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
# ---- 8. el creeper ----
def tension(a,b,ms=(38,44,45),niv=.055,at=.8,late=0,br=1300):
    p=parte(niv); p.pon(a,arco(ms,max(.5,b-a-.25),min(at,(b-a)*.5),.25,br),1.0)
    if late: [p.pon(t,grave(26,.6,5),.8,0,b) for t in np.arange(a,b-.3,late)]; [p.pon(t+.17,grave(26,.5,6),.5,0,b) for t in np.arange(a,b-.3,late)]
def pum(t,niv=.085): p=parte(niv); p.pon(t,arco((38,44,45),1.0,.03,.4,2000),1.0); p.pon(t,tambor_g(30),.8)
pum(ini('c1',0)-.12,.070); tension(ini('c1',0)+.6,fin('c1')+.15,(38,45,50,51),.050); tension(ini('c2',0),ini('c2',2)-.05,(39,46,51),.045,.3)
# ---- 9. has muerto: trombon triste ----
p=parte(.060); a=ini('c3',5)-.04; [p.pon(a+x,tr(m-12,d),1-.1*i,0,ini('b8',0)+1.) for i,(x,m,d) in enumerate(((0,63,.24),(.26,62,.24),(.52,61,.24),(.78,60,.75)))]
puntillas(ini('c4',0)-.04,ini('c4',11)-.12,.046,.225,True); aventura(ini('c4',11)+.02,fin('c4')+.10,capas=3,niv=.052); puntillas(ini('c5',0)-.03,ini('c5',-2)-.12,.044)
p=parte(.040); a=fin('b9')+.02; p.pon(a,cj(63),.8); p.pon(a+.16,cj(60),.8)
tension(ini('c6',0)-.05,fin('c6')+.30,(38,44,45,51),.050,.7,.62)
# ---- 10. la torre: carrera que sube un tono con cada «Again!» ----
persigue(ini('c7',0)-.05,ini('c8',0)-.05,ini('c8',12)+.02,.062,[ini('c7',k)-.02 for k in(22,24,26)])
tension(ini('b10',0)-.05,fin('c9')+.15,(37,43,44,50),.055,.25,.40)
# ---- 11. sale el sol, y arden ----
a,m,b=ini('c10',0)-.10,ini('c10',9)-.02,ini('c11',0)-.12; p=parte(.066); p.pon(a,arco((43,50,55,59),m-a,(m-a)*.55,.2,1900),1.); p.pon(a+.7,coro((62,67,71,74),max(.8,m-a-.8),1.1,.3),.8); [p.pon(a+.9+i*.21,ce(x),.20,.3*(-1)**i,m) for i,x in enumerate((67,71,74,79,83,86,91,95))]
aventura(m,b,capas=4,niv=.062,desde=32)
# ---- 12. hambre, y duelo con la vaca ----
aventura(ini('c11',0)-.05,ini('c11',5)-.05,capas=2,niv=.044); puntillas(ini('c11',9)-.05,ini('b12',0)-.05,.044)
a,b=ini('c13',0)-.05,ini('b13',0)-.70; p=parte(.050); p.pon(a,arco((40,47,52),b-a,.8,.25,1000),.55)
for i,(x,m) in enumerate(((.0,64),(.22,69),(.44,64),(.66,69),(.88,64),(1.9,60),(2.35,62),(2.8,57))): # silbido de duelo del oeste, inventado
    if a+ini('c13',5)-ini('c13',0)+x<b: p.pon(a+ini('c13',5)-ini('c13',0)+x,s.silba(m+12,.20 if x<.9 else .42),.55,.1,b)
[p.pon(a+x,s.guitarra(m,1.4),.8,-.15,b) for x,m in ((0,40),(.9,47),(1.8,40),(2.7,47),(3.6,40),(4.5,47))]
# ---- 13. a andar, y la aldea ----
a,m,b=ini('c14',0)-.05,ini('c14',12)-.05,ini('c16',0)-.12; aventura(a,m,capas=3,niv=.054); p=parte(.080); p.pon(m,coro((60,64,67,72,76),max(1.,ini('c15',0)-m),.10,.4),1.); p.pon(m,arco((48,55,64,67),max(1.,ini('c15',0)-m),.10,.4,2400),.8); [p.pon(m+i*.06,ce(x),.24,.3*(-1)**i) for i,x in enumerate((72,76,79,84,88,91,96))]
aventura(ini('c15',0)-.05,b,capas=4,niv=.062)
# ---- 14. el carnicero, y puerta tras puerta ----
puntillas(ini('b14',0)-.05,ini('k2',0)-.06,.044,.225); puntillas(ini('c17',0)-.05,ini('c17',5)-.12,.048,.19)
a,b=ini('c17',5)-.05,ini('c18',0)-.05; p=parte(.046); p.pon(a,arco((45,52,57,60),b-a,.5,.35,1500),1.); [p.pon(a+i*.36,cj(m),.7,.15,b) for i,m in enumerate((76,74,72,71,69,68,69)) if a+i*.36<b]
# ---- 15. se va el sol, otra vez ----
a,b=ini('c18',3)-.05,ini('b16',0)-.10; tension(a,b,(38,45,50,53),.052,1.0,.72,1200); persigue(ini('b16',0)-.04,9e9,ini('c19',4)-.10,.060)
# ---- 16. Norm: la unica puerta que se abre ----
a=ini('c19',7)-.10; p=parte(.058); p.pon(a,coro((60,64,67,71),max(1.4,ini('c20',0)-a),.5,.5),1.); p.pon(a,arco((48,55,64),max(1.4,ini('c20',0)-a),.6,.5,1700),.7); nana(ini('c20',0)-.05,ini('c21',8)-.05,.044,.29)
a,b=ini('c20',7),ini('c21',0); p=parte(.034); [p.pon(a+i*(b-a)/3,arco(c,(b-a)/3+.2,.7,.5,1700),1.) for i,c in enumerate(((48,55,64),(45,52,60),(43,55,62)))]
# ---- 17. llaman, y es el clerigo ----
tension(ini('b18',0)-.05,fin('b18')+.15,(39,45,46),.040,.6); a,b=fin('b18')+.20,ini('k4',6)-.06; p=parte(.062); p.pon(a,arco((33,40,45,46),b-a,.8,.12,1100),1.); p.pon(a+.3,coro((57,60,64),max(1.,b-a-.4),1.2,.15),.8); [p.pon(t,grave(26,.7,4),.7,0,b) for t in np.arange(a+.1,b-.4,.95)]
# el dragon
a,b=ini('k4',6)-.06,ini('k5',0)-.10; p=parte(.105); p.pon(a,arco((33,45,46,52),b-a,.06,.25,2300),1.); p.pon(a,coro((57,58,64,69),b-a,.10,.25),1.); [p.pon(a+i*.29,tambor_g(30+(i%2)*3),.9,0,b) for i in range(int((b-a)/.29))]; m=fin('k4')+.10; [p.pon(m,tr(x,.9),.5,0,b) for x in(45,52,57,58)]
# el precio
a,b=ini('k5',0)-.05,ini('b19',0)-.02; p=parte(.050); p.pon(a,arco((38,45,50),b-a,.4,.2,1200),1.); m=ini('k5',2)-.05; [p.pon(m+i*.05,ce(x),.30,.3*(-1)**i) for i,x in enumerate((79,83,86,91,95,98,103))]
a=ini('b19',2)-.02; p=parte(.088); [p.pon(a,tr(x,.35),.6) for x in(50,57,62,65)]; p.pon(a,tambor_g(33),1.); m=fin('b19')+.10; [p.pon(m,tr(x,1.0),.55) for x in(46,53,58,61)]; p.pon(m,tambor_g(28),1.); p.pon(m,arco((34,46,53),.9,.03,.35,2000),.8)
# ---- 18. los cascos de los que lo intentaron ----
tension(ini('k6',0)-.05,ini('k7',0)-.12,(33,40,45,46),.046,.5,.80,1100)
a,b=ini('k7',0)-.10,ini('r1',9)-.04; p=parte(.074); p.pon(a,arco((33,45,48,52),b-a,.25,.3,1500),1.); p.pon(ini('r1',0)-.08,coro((57,60,64,69),max(1.2,b-ini('r1',0)),.12,.4),1.); [p.pon(t,tambor_g(30),.7,0,b) for t in(ini('r1',0)-.08,ini('r1',4)-.02)]; [p.pon(t,grave(26,.7,4),.6,0,b) for t in np.arange(a+.2,b-.4,.95)]
p=parte(.040); a=ini('r1',9)-.02; [p.pon(a+i*.20,cj(m),.8,.15*(-1)**i) for i,m in enumerate((81,80,79,78,77,76))]; p.pon(fin('r1')+.03,pz(48,.8),1.); p.pon(fin('r1')+.17,pz(42,.9),1.); a=fin('k8')+.10; p.pon(a,cj(63),.8); p.pon(a+.16,cj(57),.8)
# ---- 19. una patata: comersela o plantarla ----
puntillas(ini('r2',0)-.05,ini('r2',12)-.06,.046,.225,True); p=parte(.040); a=ini('r2',12)-.02; p.pon(a,coro((60,64,67),max(.8,ini('r2',14)-a),.3,.3),.7); [p.pon(ini('r2',14)+i*.06,ce(x),.35,.3*(-1)**i) for i,x in enumerate((72,76,79,84,88))]
a,b=ini('r3',0)-.05,ini('r4',0)-.08; p=parte(.052); n=max(1,int((b-a)/1.1)); [p.pon(a+i*(b-a)/n,arco(((48,55,64),(45,52,60),(43,55,62),(41,53,60))[i%4],(b-a)/n+.2,.45,.4,1700),1.,0,b+.1) for i in range(n)]
tension(ini('r4',0)-.05,ini('r4',9)-.06,(38,44,45),.044,.5,.72); aventura(ini('r4',9)-.04,ini('r5',0)-.05,capas=2,niv=.046,desde=32)
# ---- 20. dia 3: plantar y esperar ----
aventura(ini('r5',0)-.05,ini('r5',17)-.05,capas=4,niv=.058); p=parte(.030); a,b=ini('r5',17)-.02,ini('r7',0)-.10
for i in range(int((b-a)/.36)): p.pon(a+i*.36,pz((60,55)[i%2],.3),.7,.2*(-1)**i,b); i%8==5 and p.pon(a+i*.36,cj((76,74,72)[(i//8)%3]),.6,0,b)
# ---- 21. los huesos ----
tension(ini('r7',0)-.05,ini('r7',4)-.05,(38,45,50,51),.046,.4,.62); a,m=ini('r7',4)-.05,ini('r7',9)-.05; p=parte(.056); p.pon(a,arco((43,50,55,59),m-a+.1,(m-a)*.5,.2,1900),1.,0,m+.05); puntillas(ini('r7',9)-.04,ini('r8',0)-.06,.044,.21,True)
puntillas(ini('r8',0)-.04,ini('r8',10)-.05,.046,.19,True); a,b=ini('r8',10)-.05,ini('r8',13)-.03; p=parte(.050); n=max(3,int((b-a)/.10)); [p.pon(a+i*(b-a)/n,pz(60+int(i*19/n),.25),.5+.5*i/n,0,b) for i in range(n)]
a=ini('r8',13)-.03; p=parte(.070); p.pon(a,coro((60,64,67,72,76),max(.9,fin('b23')-a),.04,.3),.9); [p.pon(a+i*.045,ce(x),.35,.3*(-1)**i) for i,x in enumerate((72,76,79,84,88,91,96,100))]
# ---- 22. cuatro, dieciseis, un campo entero ----
aventura(ini('r9',0)-.05,ini('r9',5)-.03,capas=2,niv=.048,q=.235); aventura(ini('r9',5)-.03,ini('r9',9)-.03,capas=3,niv=.054,q=.235,desde=16); a,m=ini('r9',9)-.03,ini('r9',13)-.06; aventura(a,m,capas=4,niv=.058,q=.235,desde=32); p=parte(.084); b=ini('r10',0)-.08; p.pon(m,coro((60,64,67,72,76),max(1.,b-m),.06,.3),1.); p.pon(m,arco((48,55,64,67),max(1.,b-m),.06,.3,2400),.8); [p.pon(m+i*.06,ce(x),.24,.3*(-1)**i) for i,x in enumerate((72,76,79,84,88,91,96))]
# ---- 23. la verde, y Norm ----
a,b=ini('r10',0)-.05,ini('r11',0)-.10; puntillas(a,ini('r10',6)-.10,.042); tension(ini('r10',6)-.08,b,(39,45,46,51),.046,.10,.60); nana(ini('r11',0)-.05,ini('r12',0)-.12,.046,.29); a=ini('r11',3)-.08; p=parte(.036); p.pon(a,arco((48,55,64,67),max(1.2,ini('b24',0)-a),.5,.5,1700),1.)
# ---- 24. veintiseis patatas, un diamante ----
puntillas(ini('r12',0)-.04,ini('r12',14)-.06,.044,.225); a,b=ini('r12',14)-.04,ini('r13',0)-.04; p=parte(.048); p.pon(a,coro((55,59,62,67),max(.9,b-a),(b-a)*.6,.1),1.,0,b); n=max(3,int((b-a)/.13)); [p.pon(a+i*(b-a)/n,ce(67+int(i*24/n)),.3+.4*i/n,.3*(-1)**i,b) for i in range(n)]
aventura(ini('r13',0)-.04,ini('r14',0)-.06,capas=4,niv=.064,desde=0); p=parte(.058); a=ini('r14',0)-.04; [p.pon(a+x,tr(m-12,d),1-.1*i) for i,(x,m,d) in enumerate(((0,63,.24),(.26,62,.24),(.52,61,.24),(.78,60,.75)))]; puntillas(a+1.75,ini('r15',0)-.10,.036,.225)
# ---- 25. el puesto ----
aventura(ini('r15',0)-.05,ini('r16',0)-.10,capas=4,niv=.060,desde=32)
a,b=ini('r16',0)-.05,ini('b26',2)-.10; p=parte(.050); p.pon(a,arco((40,47,52),b-a,.6,.25,1000),.55)
for x,m in ((.0,64),(.22,69),(.44,64),(.66,69),(.88,64),(1.9,60),(2.35,62),(2.8,57)): # el mismo silbido de duelo que con la vaca
    if ini('r16',3)+x<b: p.pon(ini('r16',3)+x,s.silba(m+12,.20 if x<.9 else .42),.55,.1,b)
[p.pon(a+x,s.guitarra(m,1.4),.8,-.15,b) for x,m in ((0,40),(.9,47),(1.8,40),(2.7,47),(3.6,40),(4.5,47)) if a+x<b]; p=parte(.055); a=ini('b26',2)-.06; p.pon(a,pz(45,.9),1.); p.pon(fin('b26')+.10,tr(57,.18),.6); p.pon(fin('b26')+.30,tr(62,.45),.7)
# ---- 26. por fin, comer ----
a,m,b=ini('r17',0)-.05,ini('r17',10)-.05,ini('r18',0)-.10; p=parte(.058); n=2; [p.pon(a+i*(m-a)/n,arco(((48,55,64),(43,55,62,67))[i],(m-a)/n+.25,.5,.3,1800),1.,0,m+.15) for i in range(n)]; p.pon(a+.4,coro((60,64,67),max(1.,m-a-.4),(m-a)*.7,.1),.7,0,m+.1); aventura(m,b,capas=4,niv=.066,desde=32)
# ---- 27. la cola hasta el pozo ----
aventura(ini('r18',0)-.05,ini('r18',11)-.05,capas=4,niv=.058,q=.215); aventura(ini('r18',11)-.05,fin('b27')+.10,capas=4,niv=.066,q=.215,desde=32)
# ---- 28. cuarenta diamantes ----
a,m=ini('r19',0)-.06,ini('r19',2)-.06; p=parte(.085); p.pon(a,coro((60,64,67,72,76),max(.9,m-a),.05,.3),1.); p.pon(a,arco((48,55,64,67),max(.9,m-a),.05,.3,2400),.8); [p.pon(a+i*.055,ce(x),.25,.3*(-1)**i) for i,x in enumerate((72,76,79,84,88,91,96,100))]
nana(m,ini('r19',10)-.05,.040); aventura(ini('r19',10)-.05,ini('r20',0)-.12,capas=4,niv=.064)
# ---- 29. el horno viejo ----
a,m,g,b=ini('r20',0)-.05,ini('r20',11)-.04,ini('r20',14)-.06,ini('b28',0)-.08; p=parte(.046); p.pon(a,arco((38,45,50),m-a,.6,.15,1200),1.); [p.pon(a+.3+i*.30,cj((74,77,81,80)[i%4]),.6,.3*(-1)**i,m) for i in range(int((m-a-.3)/.30))]; p=parte(.050); p.pon(m,ce(84),.8); p.pon(m+.09,ce(91),.8); p.pon(m+.2,coro((57,62,65),max(.8,g-m-.2),(g-m)*.7,.08),.8,0,g); p=parte(.080); p.pon(g,coro((62,66,69,74,78),max(1.,b-g),.05,.35),1.); p.pon(g,arco((50,57,66,69),max(1.,b-g),.05,.3,2400),.8); [p.pon(g+i*.055,ce(x),.25,.3*(-1)**i) for i,x in enumerate((74,78,81,86,90,93,98))]
nana(b,fin('b28')+.05,.036); p=parte(.050); a=ini('n5',0)+.42; [p.pon(a+i*.13,pz(m,.3),.9,.2*(-1)**i) for i,m in enumerate((64,62,60,58,57,55,53,52))]; 
# ==== minuto 5 a 8 ====
def brillan(a,n=8,g=.25,p=None): p=p or parte(.050); [p.pon(a+i*.055,ce(x),g,.3*(-1)**i) for i,x in enumerate((72,76,79,84,88,91,96,100)[:n])]
def acorde(a,b,niv=.082,m=0): p=parte(niv); d=max(.9,b-a); p.pon(a,coro(tuple(x+m for x in(60,64,67,72,76)),d,.05,.3),1.); p.pon(a,arco(tuple(x+m for x in(48,55,64,67)),d,.05,.3,2400),.8); brillan(a,8,.25,p)
def triste(a,b,niv=.044,paso=1.25,C=((45,52,57,60),(41,53,57,60),(48,55,60,64),(43,55,59,62)),M=(76,0,72,0,69,0,72,71, 0,0,69,0,65,0,69,67)):
    """despacio y en menor: la cuerda sostiene y la cajita canta"""
    p=parte(niv); n=max(1,round((b-a)/paso)); q=(b-a)/n
    for i in range(n): p.pon(a+i*q,arco(C[i%4],q+.35,.5,.45,1500),1.,0,b+.15)
    for i in range(int((b-a)/(q/2))):
        if M[i%16]: p.pon(a+i*q/2+.02,cj(M[i%16]),.55,.12,b)
def cosaco(a,b,niv=.062,q=.205,sube=()):
    """los cerdos bailan: tuba y palmas, cada vez con mas gente"""
    p=parte(niv); B=[38,0,45,0,38,0,45,0,43,0,50,0,45,0,40,0]; H=[62,0,65,62,69,0,65,0,67,0,70,67,69,68,69,0]
    for i in range(int((b-a)/q)+1):
        t=a+i*q
        if t>b-.05: break
        k=2*sum(t>=x for x in sube); m,h=B[i%16],H[i%16]
        if m: p.pon(t,ba(m+k-12,.28),.9,0,b); p.pon(t,tr(m+k,.16),.30,-.1,b)
        else: [p.pon(t,pz(x+k,.3),.42,.2,b) for x in(57,62,65)]; p.pon(t,pa(1.),.30,.2,b)
        if h: p.pon(t,cl(h+k,.17),.5,.1,b); p.pon(t,pi(h+k),.35,-.2,b)
        if i%4==0: p.pon(t,bo(),.6,0,b)
        p.pon(t,ch(),.16 if i%2 else .08,.35,b)
# ---- 30. dia 17: asadas, fritas, tiendas ----
aventura(ini('s1',0)-.05,ini('s2',0)-.10,capas=4,niv=.062); a,m,g=ini('s2',0)-.05,ini('s2',5)-.03,ini('s2',15)-.05; puntillas(a,m,.040); puntillas(m,g,.044,.21,True)
p=parte(.050); p.pon(g,coro((57,62,65,69),max(1.,ini('b29',0)-g),(ini('b29',0)-g)*.75,.06),1.,0,ini('b29',0)-.03); acorde(ini('b29',0)-.06,ini('s3',0)-.05,.080,2)
aventura(ini('s3',0)-.05,ini('s3',12)-.04,capas=3,niv=.054,q=.225); aventura(ini('s3',12)-.04,ini('s3',18)-.04,capas=4,niv=.062,q=.215,desde=16); aventura(ini('s3',18)-.04,ini('s4',0)-.08,capas=4,niv=.066,q=.205,desde=32)
# mil, diez mil, cien mil: tres escalones, y de golpe el cansancio
for w,m,g in ((0,0,.066),(3,2,.074),(5,4,.084)): acorde(ini('s4',w)-.05,ini('s4',{0:3,3:5,5:8}[w])-.10,g,m)
triste(ini('s4',8)-.05,ini('s5',0)-.10,.036,1.1); nana(ini('s5',0)-.05,ini('b30',0)-.05,.040,.31); p=parte(.040); a=fin('n6')+.06; [p.pon(a+x,cj(m),1-.2*i) for i,(x,m) in enumerate(((0,69),(.24,65),(.50,62)))]
# el pueblo lleno, y la idea
a,m,b=ini('s6',0)-.05,ini('s6',18)-.06,ini('s7',0)-.10; puntillas(a,m,.044,.25); tension(m,b,(33,40,45,46),.054,.8,.62,1300)
# ---- 31. el Nether ----
a,m,b=ini('s7',0)-.10,ini('s7',5)-.05,ini('b31',0)-.12; p=parte(.088); p.pon(a,arco((26,38,45,46,50),max(1.,m-a),.05,.3,2300),1.); p.pon(a,coro((57,58,62,65),max(1.,m-a),.08,.3),.9); [p.pon(a+x,tambor_g(26),1.) for x in(0,.42)]; persigue(m,9e9,ini('s7',12)-.05,.052); tension(ini('s7',12)-.05,b,(33,39,45,51),.054,.2,.5)
p=parte(.050); [p.pon(fin('b31')+.42+i*.20,pz(m,.3),.9) for i,m in enumerate((45,44))] # silencio de cerdos
a,m=ini('s8',0)-.05,ini('s8',4)-.10; p=parte(.040); p.pon(a,arco((38,45,50),max(.6,m-a),.3,.1,1200),1.,0,m); cosaco(m,ini('s9',0)-.05,.068); tension(ini('s9',0)-.05,ini('b32',0)-.05,(38,44,45,51),.056,.4,.50)
persigue(fin('b32')+.02,9e9,ini('s10',0)-.08,.070)
cosaco(ini('s10',0)-.05,ini('s10',7)-.05,.070,.19,[ini('s10',2)-.03,ini('s10',4)-.03]); puntillas(ini('s10',7)-.04,ini('s10',11)-.05,.042,.235,True); nana(ini('s10',11)-.05,fin('b33')+.02,.040,.34)
p=parte(.060); a=ini('s11',0)-.02; [p.pon(a+x,tr(m-12,d),1-.1*i) for i,(x,m,d) in enumerate(((0,63,.24),(.26,62,.24),(.52,61,.24),(.78,60,.75)))]; puntillas(a+1.75,ini('s11',5)-.05,.036,.23); tension(ini('s11',5)-.05,ini('s12',0)-.05,(38,44,45),.044,.3)
a,b=ini('s12',0)-.05,ini('s13',0)-.12; p=parte(.052); p.pon(a,arco((33,45,46,52),b-a,.4,.3,1500),1.); [p.pon(a+.3+i*.33,cj(m),.7,.2*(-1)**i,b) for i,m in enumerate((69,70,76,75,69,70,64))]
# ---- 32. la mansion ----
acorde(ini('s13',0)-.05,ini('s13',7)-.05,.060); a=ini('s13',7)-.05; acorde(a,ini('s13',10)-.05,.080,2); aventura(ini('s13',10)-.05,ini('s13',17)-.05,capas=3,niv=.054); a,b=ini('s13',17)-.05,ini('s13',21)-.05; p=parte(.050); n=max(4,int((b-a)/.11)); [p.pon(a+i*(b-a)/n,pz(55+int(i*24/n),.25),.5+.5*i/n,0,b) for i in range(n)]; acorde(b,ini('s14',0)-.05,.088,5)
aventura(ini('s14',0)-.05,ini('s15',0)-.08,capas=4,niv=.066,q=.225,desde=32)
# ---- 33. el portero ----
puntillas(ini('s15',0)-.05,ini('s15',12)-.06,.044,.235,True); triste(ini('s15',12)-.05,ini('b35',0)-.08,.040,1.2); a=fin('b35')+.18; p=parte(.042); [p.pon(a+x,cj(m),1-.12*i) for i,(x,m) in enumerate(((0,72),(.30,69),(.62,65),(1.0,64)))]
# ---- 34. suena la campana ----
tension(ini('s17',0)-.05,ini('s17',2)-.04,(38,45,46),.040,.5); pum(ini('k11',0)-.10,.075); persigue(ini('s18',0)-.05,9e9,ini('s18',6)-.02,.070); tension(ini('s18',6)+.35,ini('b36',0)-.05,(38,45,50),.044,.5,.62)
p=parte(.070); a=ini('b36',1)-.05; p.pon(a,arco((38,44,50,51),max(.8,ini('s19',0)-a),.04,.3,1900),1.); p.pon(a,tambor_g(28),1.)
a,b=ini('s19',0)-.05,ini('b37',0)-.05; triste(a,b,.046,1.15,((38,45,50,53),(34,46,50,53),(43,50,55,58),(45,52,57,61)),(74,0,69,0,65,0,69,0,70,0,67,0,69,0,0,0)); [p.pon(t,grave(26,.6,5),.55) for t in np.arange(a+.2,b-.3,.80)]
a,b=ini('s20',0)-.05,ini('n7',0)-.12; p=parte(.066); n=3; [p.pon(a+i*(b-a)/n,arco(((38,45,50,53),(34,46,53,58),(45,52,57,61,64))[i],(b-a)/n+.3,.35,.35,1700+300*i),.8+.15*i,0,b+.15) for i in range(n)]; p.pon(a+(b-a)*.45,coro((62,65,69),max(1.,(b-a)*.55),.9,.2),.7,0,b+.1)
p=parte(.040); [p.pon(fin('n7')+.16+x,grave(26,.6,5),1.) for x in(0,.62)] # tras la puerta no hay musica: solo golpes
# ---- 35. sigue ahi ----
a,b=ini('s21',4)-.05,ini('s22',0)-.10; p=parte(.036); p.pon(a,arco((45,52,57),max(1.,b-a),1.4,.4,1100),1.); m=ini('s21',9)-.04; p.pon(m,arco((33,45,56),max(.8,b-m),.08,.4,1500),.9); triste(ini('s22',0)-.05,ini('k12',0)-.10,.046,1.1,((41,53,57,60),(43,55,59,62),(45,52,57,64),(45,52,57,60)),(72,0,69,0,67,0,65,0,64,0,0,0,0,0,0,0))
a,b=ini('k12',0)-.10,ini('k13',0)-.06; p=parte(.044); p.pon(a,arco((38,45,50),max(.8,b-a),.3,.2,1200),1.); p.pon(a,coro((57,62,65),max(.8,b-a),.3,.2),.6); p=parte(.070); a=ini('k13',0)-.05; p.pon(a,arco((26,38,45,49),max(.8,ini('s23',0)-a),.03,.3,2000),1.); p.pon(a,tambor_g(26),1.)
a,b=ini('s23',0)-.05,ini('b39',0)-.12; p=parte(.048); [p.pon(ini('s23',w)-.03,arco(c,.9,.03,.5,1700),1.) or p.pon(ini('s23',w)-.03,tambor_g(30-i),.8) for i,(w,c) in enumerate(((0,(45,52,57)),(4,(43,50,55)),(6,(41,48,53)),(8,(40,47,52))))]
# ---- 36. la cura ----
nana(ini('s24',0)-.05,ini('s24',5)-.05,.036,.34); a,m,b=ini('s24',5)-.05,ini('s24',9)-.05,ini('b40',0)-.05; p=parte(.044); n=max(2,round((b-a)/1.5)); [p.pon(a+i*(b-a)/n,arco(((48,55,60,64),(43,55,59,62),(45,52,57,60),(41,53,57,60))[i%4],(b-a)/n+.4,.6,.5,1600),1.,0,b+.2) for i in range(n)]; [p.pon(a+.1+i*.42,cj(m),.6,.2*(-1)**i,b) for i,m in enumerate((79,76,72,76,77,74,71,74,76,72,69,72,74,71,67,71)) if a+.1+i*.42<b]
p=parte(.040); a=fin('b40')+.05; p.pon(a,arco((41,48,57),max(.7,ini('s25',0)-a),.2,.3,1400),1.)
a,b=ini('s25',0)-.05,fin('s25')+.60; p=parte(.066); p.pon(a,arco((43,50,55,59,62),b-a,(b-a)*.75,.10,2000),1.); p.pon(a+.4,coro((62,67,71,74),max(.8,b-a-.4),(b-a)*.6,.08),.8); n=9; [p.pon(a+.5+i*(b-a-.55)/n,ce(m),.22,.3*(-1)**i) for i,m in enumerate((67,71,74,79,83,86,91,95,98))]
acorde(b,ini('n8',0)-.03,.066); aventura(ini('b41',0)-.05,ini('s26',0)-.10,capas=4,niv=.072,q=.215,desde=32)
a,b=ini('s26',0)-.05,ini('s26',11)-.05; puntillas(a,b,.040,.245); p=parte(.042); a=ini('s26',11)-.05; [p.pon(a+x,cj(m),1-.1*i) for i,(x,m) in enumerate(((0,72),(.30,71),(.60,69),(.95,67)))]; p.pon(ini('s26',14)-.03,pz(43,.9),1.)
# ---- 37. la mejor patata ----
a,b=ini('s27',0)-.05,V['dur']-.10; p=parte(.056); C=((48,55,60,64),(43,55,59,62),(45,52,57,60),(41,53,57,60),(48,55,60,64),(41,53,57,65),(43,55,59,65)); n=len(C); q=(b-1.3-a)/n; [p.pon(a+i*q,arco(c,q+.45,.55,.5,1750),1.) for i,c in enumerate(C)]; p.pon(b-1.3,arco((36,48,55,60,64),1.3,.25,.7,1900),1.)
M=(79,0,76,0,72,0,76,0, 77,0,74,0,71,0,74,0, 76,0,72,0,69,0,72,0, 74,0,71,0,72,0,0,0); [p.pon(a+i*q/4,cj(M[i%32]),.75,.15,b-.9) for i in range(int((b-1.3-a)/(q/4))) if M[i%32]]; m=ini('s28',0)-.05; p.pon(m,coro((60,64,67,72),max(1.5,b-m),1.0,.8),.6); [p.pon(b-1.3+i*.10,ce(x),.3,.3*(-1)**i) for i,x in enumerate((72,76,79,84,88))]
# ---- mezcla de la musica ----
voz,sr=sf.read(vw); voz=resample_poly(voz,SR//300,sr//300)[:N]; voz=np.pad(voz,(0,N-len(voz)))
mus=np.zeros((N,2))
for p,niv in SEC:
    if not len(p.y): continue
    e=(p.y**2).mean(1); a=e[e>e.max()*.004]; mus[p.i0:p.i0+len(p.y)]+=p.y*(1.22*niv/np.sqrt(a.mean()) if len(a) else 0)
mus=mus+s.rev(mus,1.4,.22,N); mus=fft_filtro(mus,45,11000); mus-=.25*fft_filtro(mus,1300,3300)
w=int(SR*.02); env=np.sqrt(np.convolve(voz**2,np.ones(w)/w,'same')); act=(env>.012).astype(float); k=np.exp(-np.arange(int(SR*.6))/(SR*.16)); k/=k.sum(); act=np.clip(fftconvolve(act,k)[:N]*1.35,0,1); mus*=(1-.52*act)[:,None]
CLARO=[('r13',4,fin('r13')),('r17',9,fin('r17')),('r19',0,ini('r19',2)-.05),('s3',23,fin('s3')),('s8',4,fin('s8')),('k11',0,fin('k11')),('s24',3,ini('s24',5)-.05)] # «diamond!», «you eat!» y «Forty diamonds!»: aqui la musica entra fuerte y se baja un poco mas
for i,j,b in CLARO: a=ini(i,j)-.10; m=np.ones(N); x,y=int(a*SR),int(b*SR); r=int(.10*SR); m[x:y]=.50; m[x-r:x]=np.linspace(1,.5,r); m[y:y+r]=np.linspace(.5,1,r); mus*=m[:,None]
# ---- efectos ----
# dentro del juego suenan los sonidos oficiales (build/mc_sonidos, que baja scripts/trae_minecraft.sh), con el tono al que los pone el juego y su pequeña variacion
MC=bd+'/mc_sonidos/'; vez={}
def mc(k,tono=1.,var=.08):
    def f():
        L=sorted(glob.glob(MC+k+'.wav')) or sorted(glob.glob(MC+k+'[0-9].wav')); i=vez[k]=vez.get(k,-1)+1; x,sr=sf.read(L[i%len(L)]); x=x if x.ndim==1 else x.mean(1); v=tono*(1+rng.uniform(-var,var)); n=int(len(x)*SR/sr/v); return np.interp(np.arange(n)*v*sr/SR,np.arange(len(x)),x)
    return f
def mez(*c): # varios sonidos a la vez: (segundo, funcion, volumen)
    L=[(t,(lambda x:x/np.abs(x).max())(f()),g) for t,f,g in c]; return junta(max(t+len(x)/SR for t,x,_ in L)+.05,L)
def canta_gallo(): # dos gallinas del corral no hay: tres campanillas de buenos dias
    return junta(1.4,[(0,s.celesta(79),1),(.13,s.celesta(84),1),(.26,s.celesta(88),1)])
def aguja(): t=T(.42); return ruido(.42,700,6000)*np.abs(np.sin(2*np.pi*(10*t-9*t*t)))*np.exp(-t*4)
def pixeles(): return junta(1.0,[(i*.075,np.sign(np.sin(2*np.pi*(880*.82**i)*T(.07)))*np.exp(-T(.07)*22),.5) for i in range(11)]+[(0,s.subida(.9),.7)])
FX=dict(caja=lambda:junta(1.4,[(0,s.golpe(),.5),(0,s.platillo(1.2),.8),(0,s.brillo(),.6)]),gloria=lambda:junta(1.6,[(0,s.brillo(),1),(0,s.platillo(1.4),.6)]),caida=lambda:junta(1.1,[(0,s.caida(),1),(0,s.puf(),.6)]),clinc=lambda:junta(1.1,[(0,s.timbre(2349),1),(.42,s.pop(700),.5)]),plop=lambda:junta(.4,[(0,s.pop(520),1),(.05,s.pop(780),.6)]),sello=lambda:junta(.5,[(0,s.bonk(),.8),(0,s.caer(),.7)]),puerta=lambda:junta(.9,[(0,s.toc(),.8),(.04,s.chirr(),.6),(.18,s.chirr(),.35)]),hop=lambda:s.boing(),bolsillo=lambda:s.tela(),clic=lambda:s.junta(.3,[(0,s.tic(.7),1),(.03,s.bonk(),.4)]),goma=lambda:junta(.5,[(0,s.soplo(.16,700,5000),.8),(.13,s.palma(.8),1),(.13,s.pop(260),.6)]),misterio=lambda:s.misterio(),cuadrado=lambda:junta(.5,[(0,s.pop(330),1),(0,s.toc(),.7),(.06,np.sign(np.sin(2*np.pi*660*T(.09)))*np.exp(-T(.09)*24),.35)]),pixeles=pixeles,
 tictac=s.tictac,noche=lambda:s.golpe(),
 pasos_uno=mc('step_grass'),paso_hierba=mc('step_grass'),titulo=mc('random_click',.8,.02),boton=mc('random_click',1.,.02),mu=mc('mob_cow_say',1.,.03),golpe_madera=mc('step_wood',.62),rompe_madera=mc('dig_wood',.8),golpe_hierba=mc('step_grass',.62),rompe_hierba=mc('dig_grass',.8),golpe_tierra=mc('step_gravel',.62),rompe_tierra=mc('dig_gravel',.8),pon_tierra=mc('dig_gravel',.8),daño=mc('damage_hit'),pop=mc('random_pop',1.7,.2),logro=mc('random_toast',1.,0),nivel=mc('random_levelup',1.,0),zombi1=mc('mob_zombie_say'),zombi2=mc('mob_zombie_say'),zombi3=mc('mob_zombie_say'),esqueleto=mc('mob_skeleton_say'),arana=mc('mob_spider_say'),pececillo=mc('mob_silverfish_say'),mecha=mc('random_fuse',.6,0),
 bostezo=lambda:s.bostezo(1.0,1.15),mundo=lambda:junta(1.8,[(0,s.brillo(),1),(0,s.platillo(1.5),.55),(0,s.golpe(),.5)]),susto=lambda:s.susto(),explota=lambda:mez((0,mc('random_explode',.95,.05),1),(0,s.golpe,.7)),golpe_grave=lambda:s.golpe(),nada=lambda:s.pop(420),paso_tierra=mc('step_gravel'),paso_madera=mc('step_wood',.8),arana_pasos=lambda:mez(*[(i*.13,mc('mob_spider_step',1.,.12),1-.08*i) for i in range(6)]),amanece=lambda:s.pajarito(),prende=mc('fire_ignite',1.,.02),fuego=lambda:mc('fire_fire',1.,.02)()[:int(SR*2.6)],zombi_ay=lambda:mez((0,mc('mob_zombie_hurt'),1),(.28,mc('mob_zombie_hurt',.92),.8),(.62,mc('mob_zombie_hurt',1.05),.6)),gallo=canta_gallo,tripas=lambda:s.tripas(1.0),come=lambda:mez(*[(i*.2,mc('random_eat'),1) for i in range(4)]),come_hierba=lambda:mez(*[(i*.22,mc('step_grass',1.2),1) for i in range(3)]),aldea=lambda:s.maravilla(),campana=mc('block_bell_bell_use0',1.,.01),hrmm=mc('mob_villager_idle',1.,.03),hrmm2=mc('mob_villager_haggle',1.,.03),hrmm_no=mc('mob_villager_no',1.,.03),hrmm_no2=mc('mob_villager_no',.86,.03),hrmm_suave=mc('mob_villager_idle',.9,.02),portazo=lambda:mez((0,mc('random_door_close',1.,.05),1),(.02,s.portazo,.35)),puerta_abre=mc('random_door_open',.95,.03),toc=lambda:mez((0,mc('step_wood',.55,.03),.7),(0,s.toc,1)),paso_piedra=mc('step_stone'),marco=mc('block_itemframe_add_item',1.,.05),aire=lambda:s.soplo(.16,700,5000),azada=lambda:mez((0,mc('dig_gravel',.9),1),(.02,mc('step_gravel',.7),.7)),planta=mc('dig_grass',1.15),abono=mc('item_bonemeal_bonemeal',1.,.05),brota=lambda:mez((0,mc('random_pop',1.3,.02),1),(.09,mc('random_pop',1.6,.02),1),(.18,mc('random_pop',2.0,.02),1),(.18,lambda:s.brillo(),.5)),hueso=lambda:mez((0,mc('dig_bone_block',.95,.03),1),(.03,mc('random_break',1.2,.03),.5)),trueque=mc('mob_villager_yes',1.,.02),orbe=mc('random_orb',1.,.05),gemas=mc('random_orb',1.35,.15),cartel=lambda:mez((0,mc('dig_wood',.8,.02),1),(.05,mc('step_wood',.6),.6)),premio=lambda:junta(1.2,[(i*.07,s.celesta(m),1) for i,m in enumerate((76,79,84,88))]),triunfo=lambda:junta(1.6,[(i*.09,s.celesta(m),1) for i,m in enumerate((72,76,79,84,88,91))]),mordisco=mc('random_eat',1.,.08),eructo=mc('random_burp',1.,.02),crepita=mc('block_furnace_fire_crackle',1.,.05),alas=mc('mob_enderdragon_wings',.95,.05),rugido=lambda:mc('mob_enderdragon_growl',.95,.03)()[:int(SR*2.4)])
G=dict(paso_piedra=.24,marco=.42,aire=.26,azada=.50,planta=.44,abono=.42,brota=.50,hueso=.46,trueque=.46,orbe=.28,gemas=.22,cartel=.52,mordisco=.44,eructo=.42,crepita=.40,caja=.42,gloria=.40,caida=.34,clinc=.24,plop=.30,sello=.34,puerta=.34,hop=.22,garabato=.22,bolsillo=.22,clic=.36,goma=.36,misterio=.22,cuadrado=.40,pixeles=.24,viento=.20,grillo=.14,pasos=.22,golpe=.52,crujido=.28,premio=.18,tierra=.42,triunfo=.30,aguja=.34,tictac=.16,noche=.38,pasos_uno=.20,paso_hierba=.24,titulo=.36,boton=.20,mu=.60,golpe_madera=.32,rompe_madera=.46,golpe_hierba=.24,rompe_hierba=.42,golpe_tierra=.26,rompe_tierra=.42,pon_tierra=.42,daño=.52,pop=.24,logro=.24,nivel=.26,zombi1=.40,zombi2=.40,zombi3=.38,esqueleto=.34,arana=.36,pececillo=.34,mecha=.50,toc=.62,bostezo=.26,mundo=.46,susto=.24,explota=.85,golpe_grave=.50,nada=.26,paso_tierra=.22,paso_madera=.26,arana_pasos=.30,amanece=.16,prende=.40,fuego=.34,zombi_ay=.36,gallo=.26,tripas=.34,come=.36,come_hierba=.22,aldea=.20,campana=.34,hrmm=.52,hrmm2=.36,hrmm_no=.46,hrmm_no2=.40,hrmm_suave=.40,portazo=.62,puerta_abre=.50,alas=.44,rugido=.80)
# minuto 5 a 8
trozo=lambda f,d,s0=0.,fo=.25:lambda:(lambda x:x*np.minimum(1,np.arange(len(x))/(SR*.01))*np.clip((len(x)-np.arange(len(x)))/(SR*fo),0,1))(f()[int(SR*s0):int(SR*(s0+d))]); coro_de=lambda L:lambda:mez(*L)
FX.update(hachazo=lambda:mez((0,mc('dig_wood',1.15,.02),1),(.13,mc('dig_wood',1.3,.02),.8),(.26,mc('dig_wood',1.45,.02),.8)),freir=lambda:mez((0,trozo(mc('random_fizz',.55,.02),1.4),.6),(0,mc('block_furnace_fire_crackle',1.5,.05),1),(.35,mc('block_furnace_fire_crackle',1.7,.05),.9)),toast=mc('random_toast',1.,0),tienda=lambda:mez((0,mc('dig_wood',.8,.03),1),(.05,mc('random_pop',1.4,.05),.5),(.09,lambda:s.celesta(84),.35)),vagoneta=trozo(mc('minecart_base',1.1,.02),2.2,.0,.6),silbato=lambda:junta(1.1,[(0,s.clarinete(76,.24),1),(0,s.clarinete(79,.24),.9),(0,s.clarinete(83,.24),.7),(.34,s.clarinete(76,.55),1),(.34,s.clarinete(79,.55),.9),(.34,s.clarinete(83,.55),.7)]),campanilla=mc('block_bell_bell_use0',1.8,.01),grillos=lambda:mez(*[(i*.33,s.grillo,1-.15*i) for i in range(4)]),nana_nota=lambda:junta(2.2,[(0,s.caja(72),1),(.16,s.caja(76),.9),(.32,s.caja(79),.8)]),portal_abre=trozo(mc('portal_trigger',1.,0),1.7,.0,.4),portal_viaja=trozo(mc('portal_travel',1.,0),1.5,.0,.5),portal_llega=lambda:mez((0,trozo(mc('portal_travel',.85,0),1.8,.6,.9),1),(0,s.golpe,.4)),
 daño=mc('damage_hit'),chisporrotea=mc('random_fizz',1.2,.1),lava=trozo(mc('liquid_lava',.9,.02),2.2,.0,.7),lava_plop=mc('liquid_lavapop',.9,.05),cerdo=mc('mob_piglin_idle',.95,.03),cerdo_enfado=mc('mob_piglin_angry',1.,.03),espadas=lambda:mez(*[(i*.045,(lambda f:lambda:s.timbre(f)*np.exp(-T(len(s.timbre(f))/SR)[:len(s.timbre(f))]*7))(1900+260*i),1-.1*i) for i in range(4)]),viento=lambda:s.ventisca(1.5),cerdo_duda=mc('mob_piglin_jealous',1.,.03),cerdo_mira=mc('mob_piglin_admire',1.,.02),cerdos_fiesta=lambda:mez(*[(i*.21,mc('mob_piglin_celebrate',1.,.10),1-.08*i) for i in range(5)]),fantasma=mc('mob_ghast_moan',.95,.02),fantasma_carga=mc('mob_ghast_charge',1.,.02),fantasma_grita=mc('mob_ghast_scream',1.,.03),bola_fuego=mc('mob_ghast_fireball',1.,.02),devuelve=lambda:mez((0,mc('damage_hit',.9,.02),1),(0,lambda:s.palma(1.),.8),(.02,mc('random_bow',.8,.02),.8)),cama=mc('dig_cloth',.85,.03),
 lluvia=lambda:trozo(mc('ambient_weather_rain',1.,.02),3.2,0.,.9)(),trueno=trozo(mc('ambient_weather_thunder',.95,.03),3.0,0.,1.2),trueno_lejos=lambda:fft_filtro(trozo(mc('ambient_weather_thunder',.8,.03),2.6,0.,1.2)(),30,420),chapuzon=mc('random_splash',1.,.03),puerta_cierra=lambda:mez((0,mc('random_door_close',.92,.03),1),(.01,mc('dig_wood',.6,.02),.6)),corren=lambda:mez(*[(i*.085,mc('step_grass',1.1,.15),1-.02*i) for i in range(16)]),zombi=mc('mob_zombie_say',.95,.05),corazon_golpe=lambda:junta(1.0,[(0,s.corazon(),1)]),cristal_toc=lambda:mez((0,mc('step_stone',1.6,.05),1),(.0,lambda:s.toc(),.5)),porton=lambda:mez((0,mc('mob_zombie_wood',.9,.04),1),(0,s.golpe,.5)),zal_dice=mc('mob_zombie_villager_say',1.,.02),cobra=lambda:mez((0,s.golpe,.8),(.02,mc('random_anvil_use',.8,.02),.5)),pierde=lambda:mez((0,mc('random_glass',.8,.03),.8),(.04,s.caida,.6)),pocion_lanza=mc('random_bow',.6,.03),pocion_rompe=lambda:mez((0,mc('random_glass',1.,.03),1),(.03,mc('random_fizz',1.4,.03),.4)),cura_empieza=trozo(mc('mob_zombie_remedy',1.,.02),2.6,0.,.7),cura_tiembla=lambda:mez(*[(i*.09,mc('mob_zombie_villager_hurt',.8+.05*i,.02),.35+.08*i) for i in range(6)]),cura=lambda:mez((0,(trozo(mc('mob_zombie_unfect',1.,.0),3.0,0.,.8) if glob.glob(MC+'mob_zombie_unfect*') else s.brillo),1),(0,s.brillo,.8),(.0,s.golpe,.4)),estrellas=lambda:junta(2.4,[(i*.27,s.celesta(m),.6) for i,m in enumerate((91,88,84,86,79,83,76))]),cuerda_triste=lambda:s.caja(69),dragon_lejos=lambda:fft_filtro(mc('mob_enderdragon_growl',.7,.02)()[:int(SR*2.2)],40,700))
G.update(hachazo=.46,freir=.40,toast=.26,tienda=.44,vagoneta=.42,silbato=.24,campanilla=.20,grillos=.14,nana_nota=.20,portal_abre=.44,portal_viaja=.44,portal_llega=.50,chisporrotea=.34,lava=.40,lava_plop=.40,cerdo=.52,cerdo_enfado=.46,espadas=.24,viento=.20,cerdo_duda=.50,cerdo_mira=.44,cerdos_fiesta=.46,fantasma=.50,fantasma_carga=.52,fantasma_grita=.50,bola_fuego=.50,devuelve=.60,cama=.44,lluvia=.26,trueno=.44,trueno_lejos=.36,chapuzon=.46,puerta_cierra=.60,corren=.42,zombi=.40,corazon_golpe=.50,cristal_toc=.40,porton=.62,zal_dice=.44,cobra=.34,pierde=.34,pocion_lanza=.42,pocion_rompe=.50,cura_empieza=.46,cura_tiembla=.30,cura=.52,estrellas=.16,cuerda_triste=.18,dragon_lejos=.40)
FX['rugido_l']=FX['dragon_lejos']; G['rugido_l']=.4
fx=Pista(); EV=sorted(sum((json.load(open(f))['ev'] for f in [f'{bd}/ep01_minecraft_{x}.json' for x in('dormir','inicio','aldea','fin_dragon','precio','puesto','imperio','nether','mansion','cura')]),[])); ult={}
for t,n,g in EV:
    if n in('zombi1','esqueleto','arana') and ini('a11',5)-.1<t<fin('a11'): g*=.42 # que se entienda «they wake up»; el gruñido fuerte va justo detras
    if t>fin('b19') and n in('trueque','orbe','mordisco','gloria','gemas','cerdos_fiesta','pop','zombi','cura_empieza','vagoneta','silbato') and any(ini(i,j)-.12<t<b for i,j,b in CLARO): g*=.30 # las frases que son el golpe del chiste, limpias
    if n not in FX: print('SIN SONIDO:',n); continue
    x=FX[n](); x=x/np.abs(x).max(); fx.pon(t,x,G[n]*g,rng.uniform(-.15,.15))
for t,n,g in ((fin('a11')+.02,'mob_zombie_say',.34),(ini('b5',0)+1.6,'mob_zombie_say',.10),(ini('a12',6),'mob_spider_say',.10),(ini('a14',6),'mob_zombie_say',.12),(ini('a14',12),'mob_skeleton_say',.10),(ini('b6',1),'mob_zombie_say',.14),(ini('c4',13),'mob_zombie_say',.08),(ini('c8',4),'mob_zombie_say',.10),(ini('c19',2),'mob_zombie_say',.12),(ini('c21',2),'mob_villager_idle',.10)): x=mc(n)(); fx.pon(t,x/np.abs(x).max(),g,rng.uniform(-.5,.5)) # la noche, de fondo
def lecho(a,b,k,tono,g,paso=.75): # un sonido de fondo sin cortes: trozos que se cruzan
    t=a; n=0
    while t<b:
        x=mc(k,tono,.03)(); x=x/np.abs(x).max(); d=len(x)/SR; f=int(SR*d*(1-paso)); x[:f]*=np.sin(np.linspace(0,np.pi/2,f)); x[-f:]*=np.cos(np.linspace(0,np.pi/2,f)); fx.pon(t,x,g*min(1,.35+(t-a)*.6),.25*(-1)**n,b+.4); t+=d*paso; n+=1
lecho(ini('s15',16)+.35,ini('s17',0)-.10,'ambient_weather_rain',1.,.13); lecho(ini('s7',5)-.2,fin('b33'),'liquid_lava',.8,.07); lecho(fin('b33')+1.2,ini('s13',0)-.4,'fire_fire',.9,.07)
efx=fx.entera(); efx=efx+s.rev(efx,.8,.10,N)
mezcla=voz[:,None]*np.ones((1,2))+mus+efx; f=np.ones(N); k=int(SR*.35); f[-k:]=np.linspace(1,0,k); mezcla*=f[:,None]; pico=np.abs(mezcla).max(); h=np.abs(mezcla)>.95; mezcla[h]=np.sign(mezcla[h])*(.95+.27*np.tanh((np.abs(mezcla[h])-.95)/.27)) # los golpes que se pasan, redondeados y no cortados
sf.write(sal,mezcla*.8,SR); sf.write(sal[:-4]+'_musica.wav',mus,SR); sf.write(sal[:-4]+'_fx.wav',efx,SR); lv=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9); on=act>.6
print('dB voz %.1f | musica con voz %.1f, sin voz %.1f | efectos %.1f | pico %.2f'%(lv(voz[on]),lv(mus[on]),lv(mus[~on]),lv(efx),pico),'| eventos',len(EV))
