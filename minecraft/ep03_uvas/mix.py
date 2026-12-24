# Banda sonora de "Las doce uvas". Uso: mix.py info.json salida.wav salida_sin_musica.wav [voz.wav]
# Melodias de dominio publico tocadas por este codigo. Cada cosa tiene su tema: el Reloj, «En la gruta del rey de la montana» (Grieg); Turbo, el cancan de Offenbach a toda velocidad;
# Tuga, ese mismo cancan lentisimo; la playa, la Gymnopedie n. 1 de Satie; la abuela, un cumpleanos feliz atascado que no termina hasta que cumple los ochenta
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../motor')); from mezcla import *
M=Mezcla(__file__); pon,toca,ini,fin,cuando=M.pon,M.toca,M.ini,M.fin,M.cuando
# ---- efectos: (sonido, tope en dB respecto a la musica) ----
uva=lambda k:(lambda:pizz(72+[0,4,7,12][k],.4))
FX=dict(dong=(lambda:campana(116.5,4),-4),masca=(masca,-8),piedra=(piedra,-3),bote=(bote,-9),pop=(lambda:pop(520),-10),fiesta=(matasuegras,-9),pagina=(pagina,-14),risas=(lambda:risa((430,520,610)),-9),golpe=(golpe,-6),sorbo=(sorbo,-6),fuuh=(lambda:soplo(.34),-12),metra=(metralla,-8),gulp=(gulp,-7),ding=(timbre,-10),mascalento=(mascalento,-8),gente=(murmullo,-15),rompe=(rompe,-4),arena=(arena,-11),rueda=(rueda,-13),olas=(olas,-9),plato=(loza,-13),brillo=(brillo,-12),gaviota=(gaviota,-14),bostezo=(lambda:bostezo(1.5,1.5),-5),relame=(relame,-6),caracol=(caracol,-10),bombilla=(bombilla,-7),tic=(lambda:tic(.8),-11),susto=(susto,-5),oeste=(lambda:guitarra(38,1.6),-7),miro=(miro,-6),para=(frenazo,-3),oeste2=(ventisca,-9),boing=(boing,-9),lluvia=(lluvia,-11),pico=(lambda:junta(.5,[(q,pico(),1) for q in(0,.10,.20)]),-9),viento=(ventisca,-11),soplo=(soplido_g,-5),lametazo=(lametazo,-5),gota=(gota,-9),tictac=(tictac,-11),respira=(respira,-11),grito=(gritos,-9),corazon=(corazon,-4),parpadeo=(parpadeo,-5),cohete=(cohete,-6),tripas=(tripas,-6),pasos=(pasos,-13),crac=(crac,-4),duro=(duro,-8),soplido=(lambda:soplo(.4,300,4000),-9),**{f'uva{k}':(uva(k),-10) for k in range(4)})
# lo que pesa cada efecto: con 0 o sin poner no suena. Mezcla intermedia: solo los que cuentan la historia, separados al menos 1,1 s
PESO=dict(dong=9,piedra=9,rompe=8,sorbo=7,metra=7,gulp=3,bote=5,risas=5,fiesta=4,mascalento=6,olas=6,gaviota=2,bostezo=7,relame=7,caracol=3,bombilla=7,susto=6,oeste=4,miro=7,para=9,oeste2=6,soplo=8,lametazo=8,boing=5,lluvia=3,pico=4,viento=3,gota=5,respira=3,grito=4,corazon=6,parpadeo=8,cohete=6,tripas=7,crac=8,duro=3,soplido=5,ding=2,golpe=3,arena=3,rueda=2,uva1=2,masca=4)
M.efectos(FX,PESO,centro=('dong','para','piedra','miro','soplo','corazon'))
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
# ---- 1. La norma ----
tA,tB,tC=ini('a3')-.12,ini('a4')-.10,ini('a5')-.10; tN=ini('b1')-.10; tB2=ini('b2')-.08; tCA=fin('b2')+.10
gruta(.05,fin('a1')+.10,.40,.37,caj=.13)
gruta(ini('a2')-.06,tA-.05,.37,.36,caj=.10)
gruta(tA,tB-.05,.30,.29,ton=5,g=.46)                                          # el perchero: el mismo tema, mas agudo y mas saltarin
# la abuela: cumpleanos feliz... que cada ano vuelve a empezar
tCu=ini('a4',9)-.05; anos=[t for t in cuando('pagina',tCu,tC)] or [ini('a4',12)]
[pon(tB+k*.40,pizz(m,.5),.36,-.2) for k,m in enumerate((60,64,67,64)*3) if tB+k*.40<tCu-.08]
toca(tCu,anos[0]-.04,CUMPLE,.27,CJ,.40,.1); pon(tCu,colchon((48,52,55),max(.5,anos[0]-tCu)),.05)
for i,(p,q) in enumerate(zip(anos,anos[1:]+[tC-.06])): toca(p-.02,q,CUMPLE*3,.155,CJ,.36,.1,i+1); pon(p-.02,pizz(48+i+1,.5),.36); pon((p+q)/2,pizz(55+i+1,.4),.26,.3)
cancan(tC,tN-.12,.235,ins=PZ,g=.50,tr=12,ac=.20)                                    # los ninos, a saltitos
# ---- 2. El Reloj ----
gruta(tN,tB2-.02,.36,.33,tr=0,ins=TU,g=.62,baj=0,g2=.5,caj=.12); gruta(tB2,fin('b2',4)+.15,.24,.16,caj=.12); gruta(fin('b2',4)+.18,ini('b2',7)-.06,.15,.12,caj=.10,g=.46)
cama(ini('b2',7)-.03,tCA+.25,(35,42,47),.07); [pon(ini('b2',7)+k*.30,pizz(m,.6),.42) for k,m in enumerate((59,57,54,47))]
# ---- 3. Turbo y Tuga ----
tT,tU=ini('c1')-.12,ini('c2')-.12; cancan(tT,tU-.08,.150,ins=CL,g=.50,tam=.10); cancan(tT,tU-.08,.150,ins=PZ,g=.30,tr=24,baj=0,ac=0)
tE=ini('c3')-.06; cancan(tU,tE-.06,.47,ins=TU,g=.80,tr=-12,baj=0,ac=.30)              # el mismo cancan, a paso de tortuga
cancan(tE,fin('c3')+.30,.30,ins=PZ,g=.46,tr=12,baj=.36,ac=.18,desde=25)
tM=cuando('pagina',fin('c3'),ini('c5')); [pon(t,x,g,p) for i,t in enumerate(tM) for x,g,p in((pizz((60,62,64,65,67,69,71,72,74)[i%9],.6),.40,-.2),(caja((60,62,64,65,67,69,71,72,74)[i%9]+12,1.2),.20,.2))]
cama(ini('c4',4)-.05,ini('c5')-.05,(45,52,57),.045)
satie(ini('c5')-.12,ini('d1')-.10,.44,.34,.045,.0)
# ---- 4. Arena en los pies ----
tD,tD2=ini('d1')+.02,ini('d2')-.05; gruta(tD+.05,tD2-.35,.46,.44,g=.36,caj=.10,baj=0,g2=.26); tE1=ini('e1')-.10
satie(tD2,tE1-.25,.50)
# ---- 5. Este ano: ocho uvas, ocho notas ----
esc=cuando('uva0',tE1,ini('e2'))+cuando('uva1',tE1,ini('e2'))+cuando('uva2',tE1,ini('e2'))+cuando('uva3',tE1,ini('e2')); esc=sorted(esc)[:8]; t8=esc[0] if esc else ini('e1',11)
[pon(tE1+k*.42,pizz(m,.6),.38,-.2) for k,m in enumerate((48,55,60,55)*3) if tE1+k*.42<t8-.10]; cama(tE1,t8-.02,(48,55,64),.045)
for t,m in zip(esc,(60,62,64,65,67,69,71,72)): pon(t,pizz(m,.6),.46,-.1); pon(t,caja(m+12,1.0),.26,.2)
tE2=ini('e2')-.08; satie(max(ini('e1',13)-.08,t8+.80),tE2-.05,.40,.40,.060,.0,tr=-2)
tE3=ini('e3')-.08; tF=ini('f1')-.10; gruta(tE2+.10,tE3-.05,.50,.40,g=.48,caj=.12); gruta(tE3,tF-.05,.34,.30,tr=0,ins=TU,g=.62,baj=0,g2=.45)
tG=ini('f2')-.08; cancan(tF,tG-.10,.42,ins=TU,g=.72,tr=-12,baj=0,ac=.30)               # la idea viene en caracol
# ---- 6. El reloj de clase: cada vez mas despacio ----
tMi=ini('f2',12)-.05; t,k,n=tG,0,.34
while t<tMi-.12: pon(t,tic((1.0,.76)[k%2]),.16,(-.2,.2)[k%2]); pon(t,pizz((60,67)[k%2],.5),.40,-.1); pon(t,pizz(48,.5),.26); t+=n; n*=1.115; k+=1
cama(tMi,ini('f3')-.10,(38,45,46),.085); [pon(tMi+q*.40,pizz(38,.8),.34) for q in range(6) if tMi+q*.40<ini('f3')-.2]
# ---- 7. El duelo (melodia propia, a lo pelicula del oeste) ----
SILBO=[(74,1.5),(72,.5),(69,2),(67,.5),(69,.5),(72,1),(69,2),(74,1.5),(76,.5),(77,2),(76,.5),(74,.5),(73,1),(74,3)]
def oeste(a,b,neg,g=.50,sil=1,red=0):
    if sil: toca(a,b,SILBO,neg,lambda m,d:silba(m,d*.96,m-1.2),g,.1)
    k=0
    while a+k*neg<b-.06:
        t=a+k*neg; r=(38,0,45,50,36,0,43,48)[k%8]
        if r: pon(t,guitarra(r,1.2),.42,-.3)
        if k%4==3: pon(t+neg/2,guitarra(r-5,.7),.26,-.3) if t+neg/2<b-.06 else 0
        if k%2: pon(t,tambor(),.16,.2)
        k+=1
    if red: pon(max(a,b-red),redoble(min(red,b-a)),.16)
tP=ini('f3',6)-.02; oeste(ini('f3')-.10,tP,.36); tF4=ini('f4')-.06; tF5=ini('f5')-.10; tG1=ini('g1')-.10
oeste(tF4,tF5-.05,.38,red=.9)
oeste(tF5,tG1-.12,.38,sil=0); toca(tF5+.05,tG1-.12,[(62,.5),(65,.5),(69,.5),(74,2)],.36,TR,.40,.1)
gruta(tG1,ini('g1',9)-.10,.26,.20,caj=.12,g=.50)                                      # le hace de todo
# ---- 8. Una a una: el tema de Turbo, al paso de Tuga ----
tG2,tG4=ini('g2')-.10,ini('g4')-.06; cancan(tG2,ini('g3')-.06,.40,ins=CJ,g=.40,tr=12,baj=0,ac=.12,cam=.045); cancan(ini('g3')-.06,tG4-.10,.50,ins=CJ,g=.42,tr=12,baj=0,ac=.0,cam=.060)
esc=[ini('g4',0),ini('g4',1),ini('g4',2),ini('g4',3),ini('g4',5),ini('g4',7)]; AC=[(48,52,55),(50,53,57),(52,55,59),(53,57,60),(55,59,62),(60,64,67)] # abril, mayo, junio, julio... y agosto: sube un acorde cada mes
for i,(p,q) in enumerate(zip(esc,esc[1:]+[ini('g5')-.04])): c=AC[i]; pon(p-.04,colchon(c,max(.35,q-p+.15)),.055+.010*i); pon(p-.04,tuba(c[0]-12,.5),.40); [pon(p-.04+j*.085,x,g,.15*(j%3-1)) for j in range(int(max(3,(q-p)/.085))) for x,g in((pizz(c[j%3]+12+12*(j//3%2),.4),.30+.03*i),(caja(c[j%3]+24,.8),.10+.02*i)) if p+j*.085<q-.05]
cancan(ini('g5')-.02,ini('g6')-.10,.26,ins=PZ,g=.48,tr=12,ac=.22,desde=25,tam=.05); cancan(ini('g5')-.02,ini('g6')-.10,.26,ins=CL,g=.24,tr=12,baj=0,ac=0,desde=25)
# ---- 9. La ultima... y feliz ano ----
tK,tH=ini('g6')-.06,ini('h1')-.08; b=ini('g6',7)-.04; pon(tK,redoble(max(.4,b-tK)),.34); [pon(tK+k*.36,pizz((47,48)[k%2],.6),.46) for k in range(12) if tK+k*.36<b-.05]; cama(tK,b,(47,53,59),.05)
TIEMPOS=[(60,1),(65,1.5),(65,.5),(65,1),(69,1),(67,1.5),(65,.5),(67,1),(69,1),(65,1.5),(65,.5),(69,1),(72,1),(74,3),(74,1),(72,1.5),(69,.5),(69,1),(65,1),(67,1.5),(65,.5),(67,1),(69,1),(65,1.5),(62,.5),(62,1),(60,1),(65,4)] # Auld Lang Syne, la de brindar en Nochevieja, a ritmo de polca
tH3=ini('h3')-.10; n=.205; toca(tH,tH3-.12,TIEMPOS,n,TR,.46,-.15,0,1); toca(tH,tH3-.12,TIEMPOS,n,CL,.30,.2,12,1); pon(tH,platillo(),.22,.2)
for k in range(200):
    t=tH+n+k*n
    if t>=tH3-.14: break
    r,c=[(41,(57,60)),(48,(58,64)),(41,(57,60)),(46,(58,62)),(41,(57,60)),(48,(58,64)),(46,(58,62)),(41,(57,60))][k//4%8]
    if k%2==0: pon(t,tuba(r if k%4==0 else r+7 if r<46 else r-5,.3),.44)
    else: [pon(t,pizz(m,.3),.24,.3) for m in c]; pon(t,tambor(),.15,.2)
# ---- 10. El Reloj sin cenar, y el turron ----
tTu=ini('h3',6)-.08; tH4=ini('h4')-.10; tI=ini('i1')-.10
gruta(tH3+.02,tTu-.08,.50,.52,tr=0,ins=TU,g=.66,baj=0,g2=.30); gruta(tTu,ini('h3',11)-.05,.27,.25,caj=.10); cama(ini('h3',11)-.02,tH4+.02,(35,42),.05)
gruta(tH4,tI-.12,.36,.36,tr=0,ins=TU,g=.60,baj=0,g2=.42); [pon(tH4+k*.36,bonk(),.10) for k in range(9) if tH4+k*.36<tI-.2]
# ---- 11. Marzo: por fin se acaba el cumpleanos ----
tJ=ini('i2')-.14; n=.36; toca(tI,tJ-.02,CUMFIN,n,CJ,.46,.1); toca(tI,tJ-.02,CUMFIN,n,CL,.24,-.2,-12)
for t,c in((tI,(41,(57,60,65))),(tI+n,(43,(55,60,64))),(tI+n*3,(43,(55,59,65))),(tI+n*4,(48,(55,60,64)))):
    if t<tJ-.2: pon(t,tuba(c[0],.5),.42); [pon(t+.02,pizz(m,.6),.24,.3) for m in c[1]]
pon(tI+n*4,colchon((48,55,64),max(.4,tJ-tI-n*4)),.05)
# ---- 12. El mar... y octubre ----
tO=fin('i4')+.30; satie(tJ,fin('i4')+.12,.52,.44,.070,.17)
[pon(tO+q,caja(m,2.2),g,.1) for q,m,g in((0,69,.26),(.20,73,.30),(.40,74,.44))]; cama(tO+.38,M.D-.05,(50,57,66),.075); pon(tO+.40,pizz(38,1.2),.40)
M.termina()
