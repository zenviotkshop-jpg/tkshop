# Banda sonora de "Krampus". Uso: mix.py info.json salida.wav salida_sin_musica.wav [voz.wav]
# Cada cosa tiene su tema (motor/temas.py). Krampus, «Shchedryk»: cuatro notas que no paran; cuando se queda de caramelo, el mismo tema en caja de musica.
# Los abuelos, «Noche de paz» (y tambien la nana de Krampus, en tuba). El pueblo comiendo, «Deck the Halls». Los hermanos, el cancan: Turbo a toda velocidad, Tuga a paso de tortuga.
# El miedo se hace callando: cada «toc», cada «cuatro» y cada lameton suenan sin musica.
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../motor')); from mezcla import *; from temas import *; import cierre
M=Mezcla(__file__); usa(M); pon,toca,ini,fin,cuando=M.pon,M.toca,M.ini,M.fin,M.cuando
# ---- efectos: (sonido, tope en dB respecto a la musica) ----
FX=dict(dong=(lambda:campana(116.5,4),-6),grune=(grune,-6),gulp=(gulp,-6),ding=(timbre,-11),ruge=(ruge,-3),susto=(susto,-4),clac=(clac,-9),dron=(aparece,-7),arrastra=(arrastra,-7),zancada=(zancada,-6),toctoc=(tripa_toc,-3),crujido=(lambda:crujido(1.0),-8),
 metralla=(metralla,-9),portazo=(portazo,-6),estallido=(estallido,-4),latigo=(latigo,-5),cadenas=(cadenas,-8),lametazo=(lametazo,-5),cristaliza=(cristaliza,-7),cadenalejos=(cadena_lejos,-10),mascalento=(mascalento,-9),tictac1=(lambda:tic(.9),-10),poff=(poff,-7),relame=(relame,-7),
 recuerdo=(proyector,-12),toc=(toc,-11),remolinito=(lambda:remolino(1.0),-10),desliza=(desliza,-9),pasitos=(pasitos,-9),silbido_v=(lambda:soplo(.5,900,6000),-10),galope=(galope,-5),maravilla=(maravilla,-6),cascada=(cascada,-10),cascabeles=(brillo,-12),soplido=(lambda:soplo(.4,300,4000),-9),
 pop=(lambda:pop(520),-10),grillo=(grillo,-12),olfatea=(olfatea,-7),crac=(crac,-6),puerta_no=(puerta_no,-8),golpe=(golpe,-5),ronquido=(ronca,-6),toctoc1=(tripa_toc,-3),metralla_t=(toctoc_r,-5),gotea=(gotea,-9),murmullo=(murmullo,-12),silbido=(caida,-9),tose=(tose,-5),
 apaga=(apaga,-6),cencerro=(cencerro,-6),tic3=(tictic3,-9),vitores=(vitores,-8),chapuzon=(chapuzon,-8),aplauso=(aplauso,-12),risas=(lambda:risa((330,392)),-10),madera=(toc,-11),tiembla=(tiembla,-9),latido=(corazon,-6),brillo=(brillo,-12),boing=(boing,-9))
# lo que pesa cada efecto: con 0 o sin poner no suena. Mezcla intermedia: solo los que cuentan la historia y sin pisarse
PESO=dict(dong=4,grune=4,gulp=8,ding=1,ruge=9,susto=9,clac=3,dron=3,arrastra=8,zancada=4,toctoc=10,crujido=5,metralla=3,portazo=6,estallido=9,latigo=8,cadenas=6,lametazo=9,cristaliza=6,mascalento=4,poff=4,relame=6,recuerdo=2,remolinito=3,desliza=3,galope=8,maravilla=7,cascada=4,
 grillo=6,olfatea=7,crac=5,golpe=8,ronquido=7,toctoc1=10,metralla_t=8,gotea=4,silbido=7,tose=9,apaga=8,cencerro=6,vitores=6,chapuzon=6,risas=6,puerta_no=3,latido=6,boing=6)
cierre.prepara(M,FX,PESO)
# los golpes en la puerta y en la barriga van en grupos: con separacion corta para no perder ninguno
_ef=M.efectos; todos=M.EV; TOC=('toctoc','toctoc1','gulp'); M.EV=[e for e in todos if e[1] in TOC]; M.efectos(FX,PESO,sep=.12,centro=TOC); toques=[e[0] for e in M.ok]
M.EV=[e for e in todos if e[1] not in TOC and not any(-.5<e[0]-t<.35 and PESO.get(e[1],0)<9 for t in toques)]; M.efectos(FX,PESO,sep=1.25,centro=('dong','ruge','susto','estallido','lametazo','golpe','tose','apaga',*cierre.CENTRO)); M.EV=todos
primero=lambda ef,a,b,si:(cuando(ef,a,b) or [si])[0]
cen=lambda t,ms,n=.13,g=.26,ins=celesta: [pon(t+k*n,ins(m,1.3),g,-.2+.1*(k%5)) for k,m in enumerate(ms)] # notas sueltas
baja=lambda t,ms,n=.17,ins=PI_,g=.42: [pon(t+k*n,ins(m),g,-.1) for k,m in enumerate(ms)]
I=lambda l,n=0,q=.08: ini(l,n)-q
def golpazo(t,m=31,g=.62): pon(t,platillo(),.30,.2); pon(t,tuba(m,1.2),g); [pon(t,trompeta(q,.55),.24,p) for q,p in((55,-.3),(58,0),(61,.3))]
def cristal(a,b,desde=66,g=.34): # se endurece: una escala que sube medio tono a medio tono y se para en seco
    n=max(5,int((b-a)/.13)); [pon(a+(b-a)*k/n,celesta(desde+k,.8),g*(.7+.5*k/n),-.3+.6*(k%2)) for k in range(n)]; cama(a,b,(43,49,55,58),.030)
# ---- 1. La norma y el apagon ----
tDi=I('a1',10); tA2=I('a2'); tCu=I('a2',4); tKr=I('a2',5); tA3=I('a3'); tTd=I('a3',5); tLu=I('a3',6); tToc=I('a3',12); tA4=I('a4'); tDe=I('a4',7); tB1=I('b1')
turrones(.05,tA2,.205,ins=CL,g=.50,ins2=CE,g2=.24); turrones(tA2,tKr-.10,.205,ins=PZ,g=.46,desde=4); M.freno(tCu,tKr-.10,10)         # el cuarto dulce: la musica se atraganta
golpazo(tKr); krampus(tKr,tA3-.04,.165,ins=TR,g=.44,tr=-12,baj=.5,cam=.040); krampus(tKr,tA3-.04,.165,ins=CL,g=.28,tr=12,baj=0)
krampus(tA3,tTd-.04,.25,ins=CE,g=.42,tr=12,baj=.30,cam=.030); krampus(tA3,tTd-.04,.25,g=.34,baj=0); M.silencio(tTd-.03,tTd+.42)    # se apagan las luces, y con la ultima, la musica
cama(tTd+.42,tToc-.05,(31,37,43,49),.046); [pon(t,tuba(31,.5),.40) for t in np.arange(tLu+.1,tToc-.2,.62)]; M.silencio(tToc-.06,tA4-.02)
krampus(tA4,tDe-.05,.36,ins=TU,g=.60,tr=-24,baj=0,cam=.036); M.silencio(tDe-.05,tB1-.05); cama(tDe,tB1-.03,(30,36,42),.030)            # «suena dentro de el»: solo los golpes
# ---- 2. El panadero ----
tCi=I('b1',5); tKb=I('b1',11); tTe=I('b1',15); tB2=I('b2'); tLa=I('b2',5); t3s=I('b2',9); tCa=I('b2',13); tTo=I('b2',16); tB3=I('b3'); tAq=I('b3',7); tNa=I('b3',10); tC1=I('c1')
turrones(tB1,tCi-.04,.150,ins=PZ,g=.50,tam=.14); krampus(tCi,tKb-.04,(.22,.15),g=.48,baj=.44,arp=.16); krampus(tKb,tTe-.12,.15,ins=TR,g=.36,tr=-12,baj=.5,cam=.034); M.silencio(tTe-.14,tTe+.05)
golpazo(tTe+.05); krampus(tTe+.05,tB2-.04,.155,ins=TR,g=.46,baj=.5,cam=.044); krampus(tTe+.05,tB2-.04,.155,ins=CL,g=.30,tr=12,baj=0)
krampus(tB2,tLa-.04,.150,ins=TR,g=.42,tr=-12,baj=.5,cas=.12); krampus(tB2,tLa-.04,.150,ins=PZ,g=.40,baj=0,arp=.18); M.silencio(tLa-.02,t3s-.04)
cristal(t3s,tCa-.02); pon(tCa,platillo(),.26,.2); krampus(tCa,tTo-.05,.30,ins=CJ,g=.44,tr=12,baj=.24,cam=.040); cama(tTo,tB3-.05,(38,44,51,57,63),.044); cen(tTo+.2,(79,78,79,75),.42,.30,CE)
turrones(tB3,tAq-.05,.225,ins=PZ,g=.40,baj=.30,tam=0); M.freno(tAq-.7,tAq-.02,9); cama(tAq,tNa,(36,43,48),.024); M.silencio(tNa-.03,tC1-.02)
# ---- 3. Tuga, el polvoron y el abuelo ----
tDc=I('c1',10); tSc=I('c1',14); tC2=I('c2'); tC4=I('c2',4); tFe=I('c2',5); t30=I('c2',10); tPl=I('c2',15); tD1=I('d1')
cancan(tC1,tDc-.05,.46,ins=TU,g=.80,tr=-12,baj=0,ac=.28); noche(tDc,tSc-.04,.20,ins=CL,g=.42,gc=0,baj=.42,ac=.20); noche(tSc,tC2-.05,.20,ins=CL,g=.42,gc=0,baj=.42,ac=.20,desde=4); M.freno(tC2-.75,tC2-.05,9)
noche(tC2,tC4-.03,.27,g=.42,gc=.036); pon(tC4,tuba(31,.9),.52); [pon(tC4+k*.12,caja(m,1.2),.34) for k,m in enumerate((70,69,70,67))]
noche(tFe,t30-.05,.30,g=.40,gc=.040,desde=8); cama(t30,tPl,(45,52,57,60),.036); cen(t30+.1,(72,71,67),.50,.34,CE); noche(tPl,tD1-.05,.36,g=.42,gc=.042,desde=6)
# ---- 4. Turbo se come cuatro ----
tCo=I('d1',4); tN=[I('d1',k) for k in(14,15,16,17)]; tD2=I('d2'); tMe=I('d2',4); tT1=I('d2',10); tYl=I('d2',13); tVo=I('d2',16,.05); tE1=I('e1')
cancan(tD1,tCo-.04,.17,ins=CL,g=.48,tam=.10); cancan(tCo,tN[0]-.04,.115,ins=CL,g=.50,tam=.12); cancan(tCo,tN[0]-.04,.115,ins=TR,g=.30,tr=0,baj=0,ac=0)
for k,a in enumerate(tN[:3]): pon(a,tuba((48,50,51)[k],.35),.50); pon(a+.02,celesta((72,74,75)[k],.9),.34); pon(a+.14,celesta((72,74,75)[k]+7,.7),.22)
pon(tN[3],tuba(31,1.2),.60); cama(tN[3],tD2+.05,(37,43,49,54),.050)
krampus(tD2,tMe-.04,.30,ins=TU,g=.60,tr=-24,baj=0,cam=.036); krampus(tMe,tT1-.06,(.26,.19),g=.46,baj=.40); M.silencio(tT1-.06,tYl); cama(tYl,tVo-.02,(43,49,55,58),.034); pon(tYl,redoble(max(.3,tVo-tYl)),.30)
golpazo(tVo); krampus(tVo,tE1-.04,.150,ins=TR,g=.46,baj=.5,cas=.12,cam=.040); krampus(tVo,tE1-.04,.150,ins=CL,g=.30,tr=12,baj=0)
# ---- 5. La persecucion ----
tEl=I('e1',4); tKp=I('e1',10); tE2=I('e2'); tHe=I('e2',2); tYo=I('e2',8); tSo=I('e2',13); tAg=I('e2',15,.0); tF1=I('f1')
cancan(tE1,tKp-.04,.110,ins=CL,g=.52,tam=.14); cancan(tE1,tKp-.04,.110,ins=TR,g=.34,tr=0,baj=0,ac=0)
krampus(tKp,tE2-.04,(.140,.112),ins=TR,g=.48,baj=.55,cas=.14,cam=.044); krampus(tKp,tE2-.04,(.140,.112),ins=CL,g=.32,tr=12,baj=0); M.silencio(tE2-.02,tHe-.05)
cristal(tHe,tYo-.10); cancan(tYo,tSo-.05,.50,ins=CJ,g=.42,tr=12,baj=0,ac=0,cam=.040); cama(tSo,tAg,(43,49,55,58),.034)
krampus(tAg,tF1-.04,.130,ins=TR,g=.46,tr=0,baj=.5,cas=.14,cam=.040); krampus(tAg,tF1-.04,.130,ins=PZ,g=.36,baj=0,arp=.18)
# ---- 6. La gigacueva ----
tY=I('f1',3); tHu=I('f1',6,.02); tF2=I('f2'); tAr=I('f2',4); tBa=I('f2',12); tAc=I('f2',14); tVe=I('f2',20); tG1=I('g1')
krampus(tF1,tY-.03,.140,ins=TR,g=.42,tr=-12,baj=.5,yun=.14); cama(tY,tHu,(38,45,50),.034); pon(tY,redoble(max(.3,tHu-tY)),.26)
def asombro(a,b): # la cueva: acordes anchos que suben y arpegios de celesta
    AC=[(43,55,62,67,71),(48,55,64,67,72),(45,57,60,64,69),(50,57,62,66,74)]; t=a; k=0
    while t<b-.1:
        q=AC[k%4]; d=min(1.45,b-t); pon(t,colchon(q,d+.35),.066); pon(t,tuba(q[0]-12,min(1.0,d)),.42); [pon(t+i*.121,celesta(q[1+i%4]+12*(1+(i//4)%2),1.2),.26,-.4+.1*(i%9)) for i in range(int(d/.121))]; t+=1.45; k+=1
golpazo(tHu,43,.5); asombro(tHu,tAr-.05); turrones(tAr,tBa-.05,.26,ins=CE,g=.46,baj=.32,ac=.10,tam=0,ins2=CJ,g2=.24); cama(tAr,tBa,(48,55,64,67),.036); [pon(tBa+k*.10,caja(m,1.0),.34) for k,m in enumerate((91,88,84,79,76,72,67)) if tBa+k*.10<tAc-.05]
krampus(tAc,tVe-.06,.27,ins=CJ,g=.40,tr=12,baj=.26,cam=.034); M.silencio(tVe-.05,tVe+.18); pon(tVe+.18,tuba(30,1.2),.6); cama(tVe+.18,tG1,(36,42,48,54,59),.054)
# ---- 7. Quieto ----
tGi=I('g1',2,.02); tAs=I('g1',3); tEs=I('g1',8); tMi=I('g1',15); tCr=I('g1',19); tCg=I('g1',24); tH1=I('h1')
krampus(tG1,tGi-.03,.30,ins=TU,g=.60,tr=-24,baj=0,cam=.034); M.silencio(tGi-.02,tEs); cancan(tEs,tMi-.05,.40,ins=TU,g=.60,tr=-12,baj=0,ac=.18)
cama(tMi,tCr-.05,(37,43,50,56),.044); krampus(tMi+.05,tCr-.06,.34,ins=PZ,g=.34,baj=0,desde=2); turrones(tCr,tCg-.05,.235,ins=CE,g=.42,baj=.30,tam=0); [pon(tCg+k*.085,pizz(m,.4),.42) for k,m in enumerate((55,59,62,67,71,74,79,83)) if tCg+k*.085<tH1-.1]
# ---- 8. Tres ----
tU1=I('h1',6); tU2=I('h1',9); tU3=I('h1',12); tHm=I('h1',15); tH2=I('h2'); tPa=I('h2',4); tNu=I('h2',6); tTm=I('h2',10); tBc=I('h2',14); tH3=I('h3'); tTq=I('h3',4); tMu=I('h3',9); tCd=I('h3',13); tLg=I('h3',17); tI1=I('i1')
krampus(tH1,tU1-.04,.24,ins=TR,g=.40,tr=-12,baj=.5,cam=.038); krampus(tU1,tU2-.04,.24,g=.46,baj=.44); krampus(tU2,tU3-.04,.20,g=.48,baj=.46,arp=.14); cama(tU3,tHm,(38,44,50,56),.044); M.silencio(primero('gulp',tHm,tH2,tHm+.4)-.04,tH2-.03); cancan(tHm,tH2-.05,.44,ins=CJ,g=.40,tr=12,baj=0,ac=0,cam=.040)
[pon(tH2+k*(tPa-tH2)/3,pizz(m,.6),.46) for k,m in enumerate((55,58,62))]; pon(tPa,tuba(43,.7),.46); krampus(tNu,tTm-.05,(.24,.20),g=.44,baj=.36)
noche(tTm,tH3-.05,.34,ins=TU,g=.62,tr=-12,gc=.030); M.silencio(tTq-.55,tMu-.05)                                                    # se duerme con «Noche de paz» en tuba
cancan(tMu,tCd-.04,.112,ins=CL,g=.50,tam=.12); cancan(tMu,tCd-.04,.112,ins=TR,g=.30,tr=0,baj=0,ac=0); asombro(tCd,tLg-.05); turrones(tLg,tI1-.05,.19,ins=TR,g=.42,tr=0,tam=.12)
# ---- 9. La idea y el polvoron ----
tId=primero('ding',tI1,I('i1',6),I('i1',5)); tPq=I('i1',6); tPn=I('i1',12); tTa=I('i1',15); tI2=I('i2'); tYl=I('i2',8); tLo=I('i2',16); tI3=I('i3'); tAb=I('i3',1); tOj=I('i3',3); tTs=I('i3',4); tIn=I('i3',5); tPe=I('i3',8); tRe=I('i3',14); tI4=I('i4')
cancan(tI1,tId-.05,.42,ins=TU,g=.74,tr=-12,baj=0,ac=.30); cen(tId,(72,76,79,84),.07,.36,pizz); cama(tId,tPq+.05,(48,55,64,67),.033)
krampus(tPq,tPn-.04,.25,ins=PZ,g=.46,baj=.40,arp=.14); cama(tPn,tTa,(43,50,55,59),.034); krampus(tTa,tI2-.05,(.22,.15),g=.48,baj=.46,cam=.034)
gruta(tI2,tYl-.04,.30,.24,g=.50,caj=.10); cancan(tYl,tLo-.05,.40,ins=TU,g=.72,tr=-12,baj=0,ac=.26); M.silencio(tLo-.03,tTs-.03); pon(tOj-.02,tuba(31,.8),.5)
krampus(tTs,tIn-.04,.19,g=.46,baj=.44); cama(tIn,tPe,(44,50,56,59),.036); pon(tIn,redoble(max(.4,tPe-tIn)),.26); [pon(tIn+k*.105,pizz(m,.3),.36) for k,m in enumerate((67,68)*9) if tIn+k*.105<tPe-.1]
noche(tPe,tRe-.05,.185,ins=CL,g=.44,gc=0,baj=.42,ac=.20,desde=4); M.freno(tRe-.55,tRe-.03,10); M.silencio(tRe-.03,tI4-.03)
tAp=primero('apaga',tI4,I('i4',5),I('i4',2)); tCl=I('i4',5); t3=I('i4',9); tKc=I('i4',13); tJ1=I('j1')
cama(tI4,tAp,(36,43,49,54),.044); baja(tAp,(67,66,65,64,63,62,61,60),max(.09,(tCl-tAp)/8.5)); krampus(tCl,t3-.05,(.20,.40),ins=CJ,g=.40,tr=12,baj=.20); cristal(t3,tKc-.05,62,.38)
golpazo(tKc,43,.5); krampus(tKc,tJ1-.05,.215,ins=CE,g=.50,tr=12,baj=.46,cam=.050,cas=.10); krampus(tKc,tJ1-.05,.215,ins=CJ,g=.30,tr=12,baj=0)
# ---- 10. Salen todos ----
tCk=I('j1',2,.02); tMj=I('j1',5); tCh=I('j1',13); tJ2=I('j2'); tAn=I('j2',7); tPu=I('j2',12); tS3=I('j2',16); tAt=I('j2',19); tEs2=I('j2',26); tEe=fin('j2',27); tK1=I('k1')
M.silencio(tJ1-.03,tCk-.02); polca(tCk+.05,tMj-.04,.185); turrones(tMj,tCh-.04,.185,ins=CL,g=.48,ins2=CE,g2=.24); turrones(tCh,tJ2-.05,.185,ins=TR,g=.42,tr=0,tam=.14,desde=4)
noche(tJ2,tAn-.05,.33,g=.44,gc=.044); cama(tAn,tPu,(48,55,64,67),.036); noche(tAn+.05,tPu-.05,.33,g=.42,gc=.030,desde=8); noche(tPu,tS3-.05,.27,g=.46,gc=.046,baj=.30,desde=14)
noche(tS3,tAt-.05,.175,ins=CL,g=.46,gc=0,baj=.44,ac=.22,desde=16); [pon(tAt+k*.24,pizz(m,.4),.42,-.2) for k,m in enumerate((55,59,62,65,64,62,63,64,65,66)) if tAt+k*.24<tEs2-.10]; M.silencio(tEs2-.04,tEe+.30)
cen(tEe+.32,(79,83,86,91),.07,.34,CE); cancan(tEe+.32,tK1-.04,.15,ins=CL,g=.46,tam=.10)
# ---- 11. En el parque ----
tNo=I('k1',8); tPo=I('k1',15); tAl=I('k1',20); tT3=I('k1',25); tZ=ini('z1')-.10
krampus(tK1,tNo-.04,.215,ins=CE,g=.46,tr=12,baj=.42,cam=.044,cas=.10); turrones(tK1,tNo-.04,.215,ins=CL,g=.24,baj=0,ac=0,tam=0); solemne(tNo,tPo-.04,.24)
krampus(tPo,tAl-.04,.33,ins=CJ,g=.42,tr=12,baj=.20,cam=.036); turrones(tAl,tT3-.04,.205,ins=TU,g=.72,tr=-12,baj=0,ac=.24,tam=0); krampus(tT3,tZ-.02,.165,ins=TR,g=.40,tr=-12,baj=.55,cam=.044); M.freno(tZ-.42,tZ+.0,7)
NIV=cierre.musica()                                                                                             # ---- 12. El final comun ----
for a,b in((tC2,tD1),(tAn,tPu)): M.floja(a,b)                                                                    # los recuerdos, con la cinta un poco floja
# cuanto tiene que sonar cada tramo (dB): el miedo, bajito o callado; la accion y las fiestas, arriba
M.niveles([(0,1.5),(tA2,0),(tKr,3.5),(tA3,-1.5),(tTd+.42,-4.5),(tA4,-2.5),(tDe,-6),(tB1,1),(tCi,.5),(tTe,3.5),(tB2,2.5),(t3s,0),(tCa,1.5),(tTo,-2.5),(tB3,-1),(tAq,-6),(tC1,0),(tDc,.5),(tC2,-2.5),(tC4,-1),(tFe,-2.5),(t30,-4),(tPl,-3.5),
 (tD1,1),(tCo,2),(tN[0],.5),(tN[3],-1),(tD2,-3),(tMe,-1),(tYl if tYl<tVo else tVo-.3,-2),(tVo,3.5),(tE1,2.5),(tKp,3.5),(tHe,0),(tYo,-2.5),(tSo,-2),(tAg,3),(tF1,2.5),(tY,-.5),(tHu,3),(tF2,2),(tAr,1),(tBa,0),(tAc,-2),(tVe+.18,0),(tG1,-3),(tEs,-3),(tMi,-3.5),(tCr,-1),(tCg,0),
 (tH1,1),(tU1,1.5),(tU2,2),(tU3,-2),(tHm,-2),(tH2,-1),(tPa,-2),(tNu,0),(tTm,-3),(tMu,2.5),(tCd,1),(tLg,2),(tI1,-.5),(tId,1),(tPq,0),(tPn,-2.5),(tTa,1),(tI2,0),(ini('i2',8)-.08,-1),(tTs,0),(tIn,-1),(tPe,0),(tI4,-2.5),(tAp,-1),(tCl,-2.5),(t3,1),(tKc,3),
 (tCk,3),(tMj,1.5),(tCh,2),(tJ2,-2),(tAn,-4),(tPu,-2),(tS3,1),(tAt,-1.5),(tEe+.3,1),(tK1,2),(tNo,0),(tPo,-2),(tAl,0),(tT3,2),]+NIV)
M.termina(G_FX=db(-1.5))
