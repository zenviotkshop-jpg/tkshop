# Banda sonora de "Los desaparecidos". Uso: mix.py info.json salida.wav salida_sin_musica.wav [voz.wav]
# Cada cosa tiene su tema (motor/temas.py). El misterio, «En la gruta del rey de la montana» (Grieg); los dos hermanos, el cancan de Offenbach: Turbo a toda velocidad, Tuga a paso de tortuga.
# En el otro lado suena ese mismo cancan visto en un espejo, triste y con la cinta floja: se oye en cada pista del principio, antes de saber que es. Los que celebran, «Auld Lang Syne» a ritmo de polca.
# En los columpios, el cancan vuelve a sonar del derecho; y cuando aparece Turbo, con todo
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../motor')); from mezcla import *; from temas import *
M=Mezcla(__file__); usa(M); pon,toca,ini,fin,cuando=M.pon,M.toca,M.ini,M.fin,M.cuando
# ---- efectos: (sonido, tope en dB respecto a la musica) ----
FX=dict(dong=(lambda:campana(116.5,4),-4),puf=(puf,-6),bote=(bote,-9),pasitos=(pasitos,-14),pop=(lambda:pop(520),-10),fuuh=(lambda:soplo(.34),-12),olas=(olas,-10),golpe=(golpe,-7),soplido=(lambda:soplo(.4,300,4000),-9),toc=(toc,-12),viento=(ventisca,-11),brillo=(brillo,-12),chirria=(chirr,-10),tictac=(tictac,-10),llama=(llama_,-8),aplauso=(aplauso,-12),metra=(metralla,-8),gulp=(gulp,-7),ding=(timbre,-10),mascalento=(mascalento,-8),fiesta=(matasuegras,-9),masca=(masca,-9),boing=(boing,-9),desliza=(desliza,-10),otrolado=(otrolado,-4),portazo=(portazo,-6),cortina=(cortina,-8),barre=(barre,-9),remolino=(remolino,-7),latido=(corazon,-6),tiembla=(tiembla,-9),caracol=(caracol,-10),bombilla=(bombilla,-7),tiza=(tiza,-9),palmada=(palmada,-5),estallido=(estallido,-3),cohete=(cohete,-7),silba=(silbido,-9),aparece=(reaparece,-4),
 gira=(gira,-12),giran=(giran,-8),clac=(clac,-9),motores=(motores,-9),tela=(tela,-10),pitido=(lambda:pitido(dPi),-7),final=(subida,-7))
# lo que pesa cada efecto: con 0 o sin poner no suena. Mezcla intermedia: solo los que cuentan la historia y sin pisarse
PESO=dict(dong=9,puf=8,otrolado=9,estallido=9,aparece=9,palmada=9,llama=7,cortina=8,remolino=7,metra=6,gulp=2,portazo=7,golpe=3,latido=6,bombilla=7,caracol=4,silba=7,chirria=6,tictac=6,masca=3,mascalento=5,fiesta=4,bote=4,boing=6,desliza=3,viento=4,brillo=4,olas=5,tiembla=6,tiza=5,barre=5,cohete=5,aplauso=5,soplido=7,ding=2,toc=2,giran=6,clac=3,motores=8,tela=4,pitido=12,final=9)
tPi=cuando('pitido')[0]; dPi=fin('i7',6)-tPi                                                                   # tapa «ria gigante»
if M.VOZ is not None: x=np.abs(M.VOZ); q=pitido(dPi); i=int(tPi*SR); M.VOZ[i:i+len(q)]+=q*rms(M.VOZ[x>x.max()*.08])*.62; PESO['pitido']=0 # con voz, el pitido va en la pista de la voz: la musica se aparta igual
M.efectos(FX,PESO,sep=1.5,centro=('dong','puf','otrolado','estallido','aparece','latido','pitido','motores','final'))
primero=lambda ef,a,b,si:(cuando(ef,a,b) or [si])[0]
cen=lambda t,ms,n=.13,g=.26,ins=celesta: [pon(t+k*n,ins(m,1.3),g,-.2+.1*(k%5)) for k,m in enumerate(ms)] # notas sueltas
# ---- 1. La norma ----
tDe=ini('a1',10)-.03; tA2=ini('a2')-.05; tPu=ini('a2',5)-.02; tSo=ini('a2',6)-.04; tA3=ini('a3')-.10
gruta(.05,tDe-.05,.40,.36,caj=.13); pon(tDe,tuba(33,1.0),.50); cama(tDe,tA2+.12,(33,45,52,57),.039)            # con «desapareces» se corta en seco
gruta(tA2,tPu-.05,.33,.22,caj=.12)
espejo(tSo,tA3-.05,.36,g=.40,gc=.030)                                                                          # tu plato, con una uva: primera pista
# a donde van: tres teorias
tAl=ini('a3',5)-.06; tAb=ini('a3',12)-.06; tLu=primero('fuuh',tAl,tAb,ini('a3',11)); tBe=primero('olas',tAb,ini('a4'),ini('a3',16)); tA4=ini('a4')-.10
gruta(tA3,tAl-.04,.28,.26,ton=5,g=.46); solemne(tAl,tLu-.04,.24)
cama(tLu,tAb+.1,(48,55,64,66),.036); pon(tLu,silba(88,max(.5,tAb-tLu-.02),79),.30,.15); cen(tLu,(72,76,78,83,88,90))
[pon(tAb+k*.21,pizz(m,.5),.46,-.2) for k,m in enumerate((48,55,60,55,48,55,60,55,48)) if tAb+k*.21<tBe-.06]; chiringuito(tBe,tA4-.05)
tB1=ini('b1')-.08; n=(fin('a4')-tA4)/8.4                                                                       # se apagan las velas
for k,m in enumerate((69,67,65,64,62,60,59,57,52)): pon(tA4+k*n,pizz(m,.8),.42,-.2); pon(tA4+k*n,caja(m+12,1.5),.24,.2)
cama(tA4,tB1-.02,(45,52,57),.039); pon(ini('a4',8)-.03,tuba(33,.9),.5)
# ---- 2. Cosas raras: en cada pista suena, sin que se sepa, la musica del otro lado ----
tB2=ini('b2')-.08; tPn=ini('b2',6)-.06; tB3=ini('b3')-.10; tB4=ini('b4')-.10; tB5=ini('b5')-.10; tQu=ini('b5',6)-.06; tAc=ini('b5',12)-.05; tC1=ini('c1')-.12
gruta(tB1,tB2-.05,.44,.40,g=.46,caj=.15,g2=.22)
espejo(tB2,tPn-.06,.42,g=.36,gc=.036); aroma(tPn,tB3-.06)
espejo(tB3,tB4-.08,.44,g=.36,gc=.030,comp=2)
gruta(tB4,tB5-.08,.33,.33,tr=0,ins=TU,g=.62,baj=0,g2=.42,caj=.10)
espejo(tB5,tQu-.05,.36,g=.38,gc=.033,comp=9); solemne(tQu,tAc-.06,.25)
for q,b,c in((0,43,(59,62,65)),(.42,48,(60,64,67))): pon(tAc+q,tuba(b,.4),.5); [pon(tAc+q,pizz(m,.5),.30,.2) for m in c]
# ---- 3. Turbo, Tuga y la uva ----
tC2=ini('c2')-.12; tC3=ini('c3')-.06; tD1=ini('d1')-.12; tCa=ini('d1',6)-.04; tD2=ini('d2')-.10; tVu=ini('d2',5)-.05; tD3=ini('d3')-.08; dg=primero('dong',tVu,tD3,ini('d2',9))
cancan(tC1,tC2-.08,.150,ins=CL,g=.50,tam=.10); cancan(tC1,tC2-.08,.150,ins=PZ,g=.30,tr=24,baj=0,ac=0)
cancan(tC2,tC3-.06,.47,ins=TU,g=.80,tr=-12,baj=0,ac=.30)
cancan(tC3,tD1-.06,.27,ins=PZ,g=.46,tr=12,ac=.20); cancan(tC3,tD1-.06,.27,ins=CL,g=.24,tr=0,baj=0,ac=0)
cancan(tD1,tCa-.03,.23,ins=PZ,g=.46,tr=12,ac=.20,desde=25); cancan(tD1,tCa-.03,.23,ins=CL,g=.28,tr=0,baj=0,ac=0,desde=25)
pon(tCa,silba(64,.55,88),.40); t,k=tCa+.36,0                                                                 # se cae... y rueda
while t<tD2-.05: pon(t,pizz((64,65)[k%2]+(k//4)%3,.3),.34,.2-.05*(k%8)); t+=.095; k+=1
cancan(tD2,dg,.140,ins=CL,g=.50,tam=.10); cancan(tD2,dg,.140,ins=TR,g=.30,tr=0,baj=0,ac=0)
M.freno(tVu,dg-.03,11); M.silencio(dg-.02,dg+.75)                                                              # vuelve a camara lenta... y tarde
# ---- 4. El otro lado ----
tOt=primero('otrolado',tD3,ini('d4'),ini('d3',3)); tYo=ini('d3',5)-.05; tD4=ini('d4')-.08; tE1=ini('e1')-.06; tNa=ini('e1',6)-.04; tE2=ini('e2')-.06; tOl=ini('e2',1)-.06; tE3=ini('e3')-.10
cama(tOt+.1,tYo+.3,(33,40,57),.033); cen(tYo,(81,79,76),.42,.36,CE); cama(tYo,tD4+.2,(45,52,60,64),.033)
espejo(tD4,tNa-.05,.46,g=.42,gc=.044,baj=.26); pon(ini('d4',5)-.02,golpe(),.12)
cama(tNa,tOl,(40,47,52),.033); cen(tNa+.45,(88,),.3,.30,CE); cen(tE2,(76,83),.34,.30,CE)
aroma(tOl,tE3-.05,.25,g=.44)
# el panadero cree que ha vuelto uno: fiesta... hasta que la cinta se para
tE4=ini('e4')-.06; tNo=ini('e4',3)-.05; tSi=ini('e4',4)-.05; tE5=ini('e5')-.10; tBr=min(fin('e3')-.55,ini('e3',13)-.02)
polca(tE3,tE4-.02,.195); M.freno(tBr,tE4-.04,10)
[pon(tE4+q,pizz(m,.8),.44) for q,m in((.05,60),(.55,54))]; cama(tE4+.5,tNo,(42,54,60),.028)
pon(tNo,pizz(67,.5),.44); pon(tNo+.16,pizz(74,.6),.44); polca(tSi,fin('e4')+.04,.175,ins=CL,g=.44,g2=0,plat=0)
# estaban aqui, a nuestro lado
tAq=ini('e5',9)-.06; tRe=ini('e5',14)-.06; tE6=ini('e6')-.10; tAr=ini('e6',8)-.06; tE7=ini('e7')-.08; tNs=ini('e7',4)-.05; tF1=ini('f1')-.10
espejo(tE5,tAq-.04,.44,g=.38,gc=.033); espejo(tAq,tRe-.05,.40,g=.46,gc=.050,baj=.32,pz=.20,comp=8)
gruta(tRe,tE6-.05,.33,.33,tr=0,ins=TU,g=.62,baj=0,g2=.34,caj=.16); [pon(tRe+k*.33,caja(m,1.4),.20,.3) for k,m in enumerate((81,79,76,77)) if tRe+k*.33<tE6-.1]
espejo(tE6,tAr-.05,.42,g=.42,gc=.036,pz=.14,comp=1); solemne(tAr,tE7-.05,.24,g=.28)
espejo(tE7,tNs-.03,.44,g=.36,gc=.033,tr=0,comp=4); cama(tNs,tF1+.1,(38,45,53,57,64),.044); cen(tNs,(81,77,76,69),.30,.38,CE); pon(tNs,tuba(38,.9),.45)
# ---- 5. Un ano alli ----
tRm=ini('f1',5)-.05; tEr=ini('f1',13)-.06; tF2=ini('f2')-.08; tDo=ini('f2',4)-.05; tF3=ini('f3')-.10; tCo=ini('f3',7)-.06; tF4=ini('f4')-.08; tTr=ini('f4',7)-.05; tF5=ini('f5')-.08
espejo(tF1,tRm-.04,.24,g=.34,gc=.025,pz=.34)
cama(tRm,tEr,(45,57,60),.033); cancan(tRm,tEr-.05,.125,ins=PZ,g=.34,tr=24,baj=0,ac=0); cancan(tRm+.06,tEr-.05,.125,ins=CJ,g=.18,tr=24,baj=0,ac=0) # el viento lleva el tema de Turbo escondido
cancan(tEr,tF2-.05,.56,ins=CJ,g=.46,tr=12,baj=0,ac=.10,cam=.041)                                              # era el, buscandolo
esc=(60,62,64,65,67,69,71,72,74,76,77,79); d=(tDo-tF2)/12.2
for k,m in enumerate(esc): pon(tF2+k*d,pizz(m,.6),.42,-.2+.035*k); pon(tF2+k*d,caja(m+12,1.0),.20,.2)
solemne(tDo,tF3-.06,.22); gruta(tF3,tCo-.05,.38,.30,g=.48,caj=.13)
cama(tCo,tF4-.02,(33,40,45,46),.044); [pon(tCo+k*.42,tuba(33,.35),.36) for k in range(9) if tCo+k*.42<tF4-.15]
cancan(tF4,tTr-.05,.44,ins=TU,g=.78,tr=-12,baj=0,ac=.26); [pon(tTr+k*.17,trompeta(m,.16 if k<2 else .45),.34) for k,m in enumerate((56,55,54))]
# ---- 6. La idea, que llega en caracol ----
tBo=primero('bombilla',tF5,ini('f6'),ini('f5',6)); tF6=ini('f6')-.08; tQp=ini('f6',4)-.05; tF7=ini('f7')-.10; tMi=ini('f7',6)-.05; tVo=ini('f7',8)-.05; tPa=primero('palmada',tVo,ini('f8'),fin('f7')); tF8=ini('f8')-.10; tFi=primero('dong',fin('f8'),ini('g1'),fin('f8')+.5); tG1=ini('g1')-.06
cancan(tF5,tBo-.05,.42,ins=TU,g=.74,tr=-12,baj=0,ac=.30); cen(tBo,(72,76,79,84),.07,.36,pizz); cama(tBo,tF6,(48,55,64,67),.033)
t,k=tF6,0
while t<tF7-.34:                                                                                               # el razonamiento: cada vuelta, medio tono mas arriba
    s=k//8; m=(57,60,64,60,57,60,64,60)[k%8]+s; pon(t,pizz(m,.4),.42,-.2+.4*(k%2)); (k%4==0) and pon(t,tuba(33+12+s,.4),.44); (t>tQp) and pon(t,caja(m+12,.9),.20,.3); t+=.150; k+=1
cama(tQp,tF7-.10,(44,53,59,62),.039)
gruta(tF7,tMi-.05,.25,.20,g=.50,caj=.10); cama(tMi,tVo,(33,40,45,46),.044); pon(tMi,tuba(33,.8),.5)
for k,c in enumerate(((45,57,60,64),(41,57,60,65),(43,59,62,67),(44,59,62,68))):
    p=tVo+(tPa-tVo)*k/4; pon(p,tuba(c[0],.5),.46); pon(p,colchon(c[1:],max(.40,(tPa-tVo)/4+.1)),.041); [pon(p+j*.05,pizz(m+12,.5),.30,.15*(j-1)) for j,m in enumerate(c[1:])]
tNd=ini('f8',3)-.05; q=tNd; gruta(tF8,q-.05,.20,.17,g=.50,caj=.10); pon(q,redoble(max(.4,tFi-.05-q)),.36); t,k=q,0
while t<tFi-.06: pon(t,pizz((45,46,48,46)[k%4]+12*(k//4%2),.35),.44); t+=.17-.075*(t-q)/max(.3,tFi-q); k+=1
cama(q,tFi-.03,(33,45,51,57),.036); M.silencio(tFi-.02,tG1-.03)                                               # todo negro: ni una nota
# ---- 7. Han vuelto... menos uno ----
tVe=ini('g1',3)-.06; tBn=ini('g1',7)-.05; tG2=ini('g2')-.08; tTo=ini('g2',4)-.05; tUn=ini('g2',5)-.03; tG3=ini('g3')-.10; tG4=ini('g4')-.08; tSe=ini('g4',8)-.05; tPr=ini('g4',12)-.05; tH1=ini('h1')-.10
polca(tG1,tVe-.05,.195,g=.50); [pon(tVe+k*.21,pizz(m,.5),.46,-.2) for k,m in enumerate((48,55,60,55,48,55,60,55,48)) if tVe+k*.21<tBn-.06]; chiringuito(tBn,tG2-.05)
polca(tG2,tUn,.205,plat=0); M.freno(tTo,tUn,9)
cama(tUn+.1,tG3,(45,52),.028); espejo(tG3,tG4-.08,.50,g=.42,gc=.033)                                           # su plato, con una uva: la misma musica que en el primer minuto
cancan(tG4,tSe-.05,.150,ins=CJ,g=.40,tr=12,baj=.20,ac=.14); cancan(tG4,tSe-.05,.150,ins=CL,g=.22,tr=0,baj=0,ac=0) # un recuerdo
cama(tSe,tPr+.1,(45,53,60,64),.039); cen(tSe,(72,69),.55,.40,CE); df=primero('dong',tPr,tH1,fin('g4'))
cancan(tPr,df-.02,.52,ins=CJ,g=.44,tr=12,baj=0,ac=0,cam=.041); M.silencio(df-.02,df+.30); espejo(df+.35,tH1-.03,.50,g=.36,gc=.039,comp=14)
# ---- 8. La espera, en el columpio: el cancan otra vez del derecho ----
tH2=ini('h2')-.10; tWi=primero('cortina',tH2,ini('h3'),ini('h2',13)); tH3=ini('h3')-.08; tH4=ini('h4')-.06; dh=primero('dong',tH4,ini('h4',7),ini('h4',3)); tAp=primero('aparece',tH4,ini('h5'),ini('h4',7)); tH5=ini('h5')-.06; tHa=ini('h5',8)-.05; tFn=fin('h5')+.12
cancan(tH1,tH2-.05,.32,ins=PZ,g=.48,tr=12,baj=.34,ac=.18)
nh=.46; cancan(tH2,tH3-.05,nh,ins=CJ,g=.46,tr=12,baj=0,ac=.12,cam=.039); t=tH2
for m,l in CANCAN*2:                                                                                           # al verse los dos columpios, entra la segunda voz
    if t>=tH3-.08: break
    if t>=tWi-.02: pon(t,celesta(m+24,1.6),.36,.35); pon(t,clarinete(m,max(.12,l*nh*.9)),.22,-.35)
    t+=l*nh
cancan(tH3,tH4-.05,.25,ins=PZ,g=.46,tr=12,ac=.20); cancan(tH3,tH4-.05,.25,ins=CL,g=.24,tr=0,baj=0,ac=0)
pon(tH4,redoble(max(.3,dh-tH4)),.26); cama(tH4,dh,(43,55,59,65),.033); M.silencio(dh-.02,tAp-.06)
pon(tAp,platillo(),.26,.2); [cancan(tAp,tH5-.05,.165,ins=i,g=g,tr=r,baj=b,ac=a,tam=c) for i,g,r,b,a,c in((TR,.44,0,.46,.26,.10),(CL,.30,12,0,0,0),(CE,.24,12,0,0,0))]
cancan(tH5,tHa-.05,.42,ins=CJ,g=.44,tr=12,baj=0,ac=.10,cam=.041); cama(tHa,tFn+.1,(43,55,59,65),.030)
nf=.185; FIN=CANCAN[38:42]+[(60,.5),(67,.5),(62,.5),(64,.5),(60,1)]                                            # y se acaba como los cancanes
tI1=ini('i1')-.10
for i,g,r in((TR,.46,0),(CL,.32,12),(CE,.26,12)): toca(tFn,tI1-.02,FIN,nf,i,g,-.1,r)
for k,(b,c) in enumerate(((43,(59,62,65)),(43,(59,62,65)),(48,(60,64,67)),(43,(59,62,65)))): pon(tFn+k*nf,tuba(b,.3),.46); [pon(tFn+(k+.5)*nf,pizz(m,.3),.26,.3) for m in c]
tu=tFn+4*nf; pon(tu,platillo(),.26,.2); pon(tu,tuba(36,.9),.55); pon(tu,colchon((48,55,64,72),max(.5,tI1-tu+.10)),.044); cen(tu,(84,88,91,96),.07,.34,CE)
# ---- 9. El marcador: vuelve el tema del Reloj; y cuando se ve el bulto, el cancan de los hermanos con sintetizadores, sonando debajo de la lona ----
tVs=ini('i1',6)-.10; tI2=ini('i2')-.10; tI3=ini('i3')-.08; tAu=ini('i3',3)-.06; tI4=ini('i4')-.08; tI5=ini('i5')-.08; tBu=ini('i5',2)-.08; tI6=ini('i6')-.10; tMy=ini('i6',3)-.06; tI7=ini('i7')-.08; tVl=ini('i7',7)-.08; tI8=ini('i8')-.10; tDs=ini('i8',1)-.06; fPi=tPi+dPi
gruta(tI1,tVs-.03,.30,.27,g=.50,caj=.14); M.silencio(tVs-.02,tVs+.34); cama(tVs+.34,tI2+.05,(33,45,51,57),.040); pon(tVs+.36,caja(88,1.4),.26,.2)
gruta(tI2,tI3-.05,.40,.38,tr=0,ins=TU,g=.66,baj=0,g2=.34,caj=.12)
n=(tAu-.06-tI3)/4; [(pon(tI3+k*n,tuba(b,.4),.50),pon(tI3+k*n,clarinete(b+24,n*.8),.26,-.2)) for k,b in enumerate((48,47,46,45))]                  # cuatro notas, que bajan: somos cuatro
chiringuito(tAu,tI4-.05)                                                                                       # la abuela trae su musica, la de Benidorm
q=tI4; pon(tI5,redoble(max(.4,tBu-.03-tI5)),.30); cama(q,tBu,(43,50,55,59,65),.036); [pon(q+k*(tBu-q)/7,pizz(m,.4),.40,-.2+.07*k) for k,m in enumerate((55,59,62,65,67,71,74))]
FU=np.zeros((M.N,2)); futuro(tBu,M.D,.236,FU); pon(tBu,platillo(),.24,.2); pon(tBu,tuba(36,1.0),.55)
M.tapada(FU,[(0,.16),(tI6,.16),(tI6+.40,.72),(tMy-.02,.80),(tMy+.20,.10),(tI7,.16),(tPi-.05,.66),(tPi,.02),(fPi,.02),(fPi+.15,.30),(tVl+.4,.40),(tI8,.34),(tDs,.45),(M.D-.45,1),(M.D,1)])
solemne(tMy+.12,tI7-.06,.24,g=.34); M.silencio(tPi-.01,fPi-.02); cen(tI8+.28,(76,79,84,88),.06,.34,CE)
# el otro lado, con la cinta un poco floja
for a,b in((tSo,tA3),(tB2,tPn),(tB3,tB4),(tB5,tQu),(tOt,tE3-.1),(tE5,tRe),(tE6,tAr),(tE7,tRm),(tG3,tG4),(df+.3,tH1)): M.floja(a,b)
# cuanto tiene que sonar cada tramo (dB): lo de dar miedo, bajito; la accion y las fiestas, arriba
M.niveles([(0,-1.5),(tDe,-4),(tA2,0),(tSo,-4.5),(tA3,-1),(tAl,.5),(tLu,-2.5),(tAb,0),(tBe,1.5),(tA4,-3),(tB1,-2.5),(tB2,-4),(tPn,-2),(tB3,-4),(tB4,-1.5),(tB5,-3),(tQu,0),(tC1,1.5),(tC2,.5),(tC3,1),(tCa,0),(tD2,2),(tD3,-6),(tYo,-4.5),
 (tD4,-2),(tE1,-3.5),(tNa,-7),(tOl,-2.5),(tE3,2),(tE4,-3),(tSi,1),(tE5,-2.5),(tAq,0),(tRe,-.5),(tE6,-2.5),(tAr,.5),(tE7,-2.5),(tNs,-.5),(tF1,-1),(tRm,0),(tEr,-2.5),(tF2,0),(tDo,1),(tF3,0),(tCo,-3),(tF4,-.5),(tQp,1),(tMi,-3),(tVo,1.5),(tF8,1),(tNd,2.5),
 (tG1,3),(tG2,1),(tUn,-5.5),(tG3,-4.5),(tG4,-1),(tSe,-4.5),(tPr,-3.5),(tH1,-1.5),(tH2,-2),(tWi,0),(tH3,1),(tH4,0),(tAp,3),(tH5,-2.5),(tHa,-5.5),(tFn,3),
 (tI1,-.5),(tVs,-5),(tI2,-2.5),(tI3,-2.5),(tAu,.5),(tI4,-1),(tI5,.5),(tBu,2),(tI6,1.5),(tMy,.5),(tI7,.5),(tVl,1.5),(tI8,1),(tDs,3)])
M.termina()
