"""Melodias que vuelven de un episodio a otro, tocadas por codigo: todas de dominio publico (Grieg, Offenbach, Satie, Auld Lang Syne) o propias. Uso en un mix.py: from temas import *; usa(M)"""
from mezcla import *
def usa(M): global pon,toca; pon,toca=M.pon,M.toca
# ---- temas ----
PZ=lambda m,d=.5:pizz(m,.5); TU=lambda m,d=.5:tuba(m,min(.6,d+.25)); CL=lambda m,d=.3:clarinete(m,max(.10,d*.82)); TR=lambda m,d=.3:trompeta(m,max(.12,d*.85)); CJ=lambda m,d=1:caja(m,1.6)
GRUTA=[(47,.5),(49,.5),(50,.5),(52,.5),(54,.5),(50,.5),(54,1),(53,.5),(49,.5),(53,1),(52,.5),(48,.5),(52,1),(47,.5),(49,.5),(50,.5),(52,.5),(54,.5),(50,.5),(54,.5),(59,.5),(57,.5),(54,.5),(50,.5),(54,.5),(57,2)]
def gruta(a,b,n0,n1=None,g=.52,tr=12,ins=PZ,caj=0,baj=1,chas=1,g2=.34,ton=0): # el tema del Reloj; de n0 a n1 segundos por negra: se va acelerando
    if b-a<.3: return
    n1=n1 or n0; neg=lambda t:n0+(n1-n0)*np.clip((t-a)/(b-a),0,1); toca(a,b,GRUTA,neg,ins,g,-.2,tr+ton,1)
    if caj: toca(a,b,GRUTA,neg,CJ,caj,.3,tr+ton+12,1)
    t,k=a,0
    while t<b-.05:
        n=neg(t)
        c=((59,62),(59,62),(56,61),(55,60),(59,62),(59,62),(59,62),(57,62))[k%16//2]
        if baj: pon(t,tuba((35,30)[k%2]+12+ton,min(.45,n)),.40)
        if chas and t+n/2<b-.05: [pon(t+n/2,pizz(m+ton,.3),g2*.6,.33) for m in c]
        t+=n; k+=1
CANCAN=[(60,2),(62,.5),(65,.5),(64,.5),(62,.5),(67,1),(67,1),(67,.5),(69,.5),(64,.5),(65,.5),(62,1),(62,1),(62,.5),(65,.5),(64,.5),(62,.5),(60,.5),(72,.5),(71,.5),(69,.5),(67,.5),(65,.5),(64,.5),(62,.5),(60,2),(62,.5),(65,.5),(64,.5),(62,.5),(67,1),(67,1),(67,.5),(69,.5),(64,.5),(65,.5),(62,1),(62,1),(62,.5),(65,.5),(64,.5),(62,.5),(60,.5),(67,.5),(62,.5),(64,.5),(60,1),(60,1)]
CAC=[(48,(64,67)),(43,(65,71)),(48,(64,67)),(48,(64,67)),(43,(65,71)),(43,(65,71)),(48,(64,67)),(43,(65,71)),(48,(64,67)),(43,(65,71)),(48,(64,67)),(48,(64,67)),(43,(65,71)),(43,(65,71)),(43,(65,71)),(48,(64,67))] # bajo y acorde de cada compas (2 negras)
def cancan(a,b,neg,ins=CL,g=.5,tr=12,baj=.42,ac=.24,tam=0,cam=0,desde=0): # el tema de los hermanos: Turbo, rapidisimo; Tuga, el mismo a paso de tortuga
    toca(a,b,CANCAN[desde:],neg,ins,g,-.15,tr,1); k=0
    while a+k*neg*2<b-.05:
        t=a+k*neg*2; r,c=CAC[8+k%8 if desde else k%16]
        if baj: pon(t,tuba(r,min(.6,neg+.1)),baj)
        if ac and t+neg<b-.05: [pon(t+neg,pizz(m,.35),ac,.3) for m in c]
        if tam: [pon(t+q*neg,cascabel(),tam*(.6 if q%1 else 1),.35) for q in(0,.5,1,1.5) if t+q*neg<b-.05]
        if cam: pon(t,colchon((r,)+tuple(m-12 for m in c),min(neg*2+.4,max(.3,b-t))),cam)
        k+=1
SATIE=[(0,1),(78,1),(81,1),(79,1),(78,1),(73,1),(71,1),(73,1),(74,1),(69,3),(66,6),(0,1),(78,1),(81,1),(79,1),(78,1),(73,1),(71,1),(73,1),(74,1),(69,3),(73,3),(78,3),(64,6)]
def satie(a,b,neg,g=.40,gc=.055,gp=.16,tr=0): # el verano que Tuga no ha visto
    toca(a,b,SATIE,neg,lambda m,d:caja(m,2.2),g,.1,tr); k=0
    while a+k*neg*3<b-.3:
        t=a+k*neg*3; r,c=((43,(59,62,66)),(38,(57,61,66)))[k%2]; pon(t,colchon((r+tr,)+tuple(m+tr for m in c),min(neg*3+.6,b-t)),gc)
        if gp: pon(t,pizz(r+12+tr,1.1),gp*1.5,-.2); [pon(t+neg,pizz(m+tr,.9),gp*.55,-.3) for m in c if t+neg<b-.1]
        k+=1
CUMPLE=[(67,.75),(67,.25),(69,1),(67,1),(72,1),(71,2)]; CUMFIN=[(77,.75),(77,.25),(76,1),(72,1),(74,1),(72,2.6)]
def cama(a,b,ms,g=.05):
    if b-a>.3: pon(a,colchon(ms,b-a),g)
# el cancan visto en un espejo: cada nota que sube, baja (sobre las teclas blancas, asi que sale en la menor y triste). Es la musica del otro lado
BL=[0,2,4,5,7,9,11]; ESPEJO=[(12*((75-i)//7)+BL[(75-i)%7],d) for i,d in((7*(m//12)+BL.index(m%12),d) for m,d in CANCAN)]
INI=[0,1,5,7,11,13,17,21,25,26,30,32,36,38,42,46] # nota en la que empieza cada compas del cancan (y del espejo)
ACE=[(45,(57,60,64)),(48,(55,60,64)),(50,(57,62,65)),(41,(57,60,65)),(40,(55,59,64)),(48,(55,60,64)),(45,(57,60,64)),(43,(55,59,62))]*2; ACE[14]=(50,(57,62,65)); ACE[15]=(45,(57,60,64))
CE=lambda m,d=1:celesta(m,1.7)*.8+caja(m,1.7)*.45 # cristal
def espejo(a,b,neg,g=.34,gc=.055,tr=12,comp=0,ins=CE,baj=0,pz=0):
    if b-a<.3: return
    k=0; toca(a,b,ESPEJO[INI[comp]:]+ESPEJO[:INI[comp]],neg,ins,g,.12,tr,1)
    while a+k*neg*2<b-.3:
        t=a+k*neg*2; r,c=ACE[(comp+k)%16]; d=min(neg*2+.45,b-t)
        if gc: pon(t,colchon((r,)+c,d),gc)
        if baj: pon(t,tuba(r,min(.8,neg*1.6)),baj)
        if pz: [pon(t+q*neg,pizz(c[j],.7),pz,-.3) for q,j in((0,0),(.5,1),(1,2),(1.5,1)) if t+q*neg<b-.05]
        k+=1
TIEMPOS=[(60,1),(65,1.5),(65,.5),(65,1),(69,1),(67,1.5),(65,.5),(67,1),(69,1),(65,1.5),(65,.5),(69,1),(72,1),(74,3),(74,1),(72,1.5),(69,.5),(69,1),(65,1),(67,1.5),(65,.5),(67,1),(69,1),(65,1.5),(62,.5),(62,1),(60,1),(65,4)] # Auld Lang Syne, la de brindar en Nochevieja
ACP=[(41,(57,60)),(48,(58,64)),(41,(57,60)),(46,(58,62)),(41,(57,60)),(48,(58,64)),(46,(58,62)),(41,(57,60))]
def polca(a,b,n=.205,ins=TR,g=.46,ins2=CL,g2=.30,baj=.44,ac=.24,tam=.15,plat=.22): # la de brindar, a ritmo de polca: los que celebran
    if b-a<.2: return
    if plat: pon(a,platillo(),plat,.2)
    toca(a,b,TIEMPOS,n,ins,g,-.15,0,1); k=0
    if g2: toca(a,b,TIEMPOS,n,ins2,g2,.2,12,1)
    while a+n+k*n<b-.03:
        t=a+n+k*n; r,c=ACP[k//4%8]
        if k%2==0: pon(t,tuba(r if k%4==0 else r+7 if r<46 else r-5,.3),baj)
        else: [pon(t,pizz(m,.3),ac,.3) for m in c]; pon(t,tambor(),tam,.2)
        k+=1
def aroma(a,b,n=.26,g=.40): # la misma, en caja de musica: el olor a pan
    if b-a<.2: return
    toca(a,b,TIEMPOS,n,CJ,g,.1,12,1); pon(a,colchon((41,57,60,65),max(.7,b-a+.2)),.07)
def solemne(a,b,n=.25,g=.36): # el alcalde
    toca(a,b,[(60,1),(67,.5),(67,.5),(72,1),(67,.5),(64,.5)],n,TR,g,.1,0,1); toca(a,b,[(48,1),(55,1)],n,TU,g*1.9,-.1,-12,1); k=0
    while a+k*n<b-.05: pon(a+k*n,tambor(),.16,.2); k+=1
CHIRI=[(79,.5),(79,.5),(76,1),(0,.5),(74,.5),(72,.5),(72,.5),(72,1),(0,1)]
def chiringuito(a,b,n=.21): # Benidorm (melodia propia)
    toca(a,b,CHIRI,n,TR,.42,-.1,0,1); toca(a,b,CHIRI,n,CL,.30,.2,-3,1); k=0
    while a+k*n/2<b-.05:
        t=a+k*n/2; pon(t,cascabel(),.12 if k%2 else .22,.3)
        if k%4==0: pon(t,tuba((48,43)[k//4%2],.3),.48)
        if k%4==2: [pon(t,pizz(m,.3),.24,.3) for m in(64,67,72)]
        if k%8>5: pon(t,tambor(),.15,.2)
        k+=1
def futuro(a,b,neg,bus,g=.66,desde=0): # el cancan de los hermanos en el pueblo nuevo: sintetizadores, bombo y bajo a corcheas
    SI=lambda m,d=.3:sierra(m,d*.95); toca(a,b,CANCAN[desde:],neg,SI,g,-.12,12,1,bus); toca(a,b,CANCAN[desde:],neg,SI,g*.40,.35,24,1,bus); k=0
    while a+k*neg*2<b-.05:
        t=a+k*neg*2; r,c=CAC[8+k%8 if desde else k%16]; pon(t,bombo(),.50,0,bus)
        for q in range(4):
            if t+q*neg/2<b-.05: pon(t+q*neg/2,sierra(r-12+(12 if q==3 else 0),neg*.5),(.20,.40,.46,.40)[q],0,bus)
        for q in(.5,1,1.5):
            if t+q*neg<b-.05: pon(t+q*neg,charles(),.20 if q==1 else .11,.3,bus)
        if k%2 and t<b-.1: pon(t,palma(.9),.42,.1,bus)
        if t+neg*.3<b-.1: [pon(t+neg*.3,sierra(m,min(neg*1.6,b-t)),.15,p,bus) for m,p in zip(c+(c[0]+12,),(-.6,.6,.1))]
        k+=1
