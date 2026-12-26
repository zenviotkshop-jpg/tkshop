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
M.EV=[e for e in todos if e[1] not in TOC and not any(-.5<e[0]-t<.35 and PESO.get(e[1],0)<9 for t in toques)]; M.efectos(FX,PESO,sep=1.1,centro=('dong','ruge','susto','estallido','lametazo','golpe','tose','apaga',*cierre.CENTRO)); M.EV=todos
primero=lambda ef,a,b,si:(cuando(ef,a,b) or [si])[0]
cen=lambda t,ms,n=.13,g=.26,ins=celesta: [pon(t+k*n,ins(m,1.3),g,-.2+.1*(k%5)) for k,m in enumerate(ms)] # notas sueltas
baja=lambda t,ms,n=.17,ins=PI_,g=.42: [pon(t+k*n,ins(m),g,-.1) for k,m in enumerate(ms)]
I=lambda l,n=0,q=.08: ini(l,n)-q
def golpazo(t,m=31,g=.62): pon(t,platillo(),.30,.2); pon(t,tuba(m,1.2),g); [pon(t,trompeta(q,.55),.24,p) for q,p in((55,-.3),(58,0),(61,.3))]
def cristal(a,b,desde=66,g=.34): # se endurece: una escala que sube medio tono a medio tono y se para en seco
    n=max(5,int((b-a)/.13)); [pon(a+(b-a)*k/n,celesta(desde+k,.8),g*(.7+.5*k/n),-.3+.6*(k%2)) for k in range(n)]; cama(a,b,(43,49,55,58),.030)
# ---- 1. La norma y el apagon ----
tCd3=I('a1',5); tSi=I('a1',10); tCu=I('a1',14); tKr=I('a1',15); tA2=I('a2'); tCa2=I('a2',4); tTo2=I('a2',7); tDe=I('a2',11); tB1=I('b1')
turrones(.05,tSi,.205,ins=CL,g=.50,ins2=CE,g2=.24); turrones(tSi,tKr-.10,.205,ins=PZ,g=.46,desde=4); M.freno(tCu-.25,tKr-.10,10)      # el cuarto dulce: la musica se atraganta
golpazo(tKr); krampus(tKr,tA2-.04,.165,ins=TR,g=.44,tr=-12,baj=.5,cam=.040); krampus(tKr,tA2-.04,.165,ins=CL,g=.28,tr=12,baj=0)
krampus(tA2,tCa2-.10,.25,ins=CE,g=.42,tr=12,baj=.30,cam=.030); krampus(tA2,tCa2-.10,.25,g=.34,baj=0); M.silencio(tCa2-.14,tCa2+.06)    # con la ultima luz se apaga la musica
cama(tCa2,tTo2+.10,(31,37,43,49),.046); [pon(t,tuba(31,.5),.40) for t in np.arange(tCa2+.12,tTo2,.56)]; M.silencio(tTo2+.10,tB1-.05); cama(tDe,tB1-.03,(30,36,42),.030) # «suena dentro de el»: solo los golpes
# ---- 2. La abuela, el polvoron y lo que le paso al abuelo ----
tAb=I('b1',4); tSe=I('b1',9); tDi=I('b1',11); tVi=I('b1',18); tFe=I('b1',24); tC4=I('b1',27); tB2=I('b2'); tTe=I('b2',2); tLa=I('b2',5); t3s=I('b2',9); tCa=I('b2',13); t30=I('b2',16); tPl=I('b2',21); tD1=I('d1')
cancan(tB1,tAb-.05,.42,ins=TU,g=.80,tr=-12,baj=0,ac=.28); noche(tAb,tDi-.04,.17,ins=CL,g=.44,gc=0,baj=.42,ac=.20); cancan(tDi,tVi-.05,.42,ins=TU,g=.72,tr=-12,baj=0,ac=.26); [pon(tDi+k*.30,pizz(m,.4),.30,.2) for k,m in enumerate((72,71,69,67,65)) if tDi+k*.30<tVi-.1]
noche(tVi,tC4-.03,.20,g=.44,gc=.036,desde=8); pon(tC4,tuba(31,.9),.52); [pon(tC4+k*.12,caja(m,1.2),.34) for k,m in enumerate((70,69,70,67))]; M.silencio(tC4+.62,tTe+.04)
golpazo(tTe+.05); krampus(tTe+.05,tLa-.04,.150,ins=TR,g=.46,baj=.5,cam=.044); krampus(tTe+.05,tLa-.04,.150,ins=CL,g=.30,tr=12,baj=0); M.silencio(tLa-.02,t3s-.04)
cristal(t3s,tCa-.02); pon(tCa,platillo(),.26,.2); krampus(tCa,t30-.05,.26,ins=CJ,g=.44,tr=12,baj=.24,cam=.040)
cama(t30,tPl,(45,52,57,60),.036); cen(t30+.1,(72,71,67),.40,.34,CE); noche(tPl,tD1-.05,.30,g=.42,gc=.042,desde=6)
# ---- 3. Turbo pierde la cuenta ----
tCo=I('d1',6); tPe=I('d1',10); tD2=I('d1',14); tT1=I('d1',19); tYl=I('d1',20); tVo=I('d1',24,.05); tE1=I('e1')
cancan(tD1,tCo-.04,.17,ins=CL,g=.48,tam=.10); cancan(tCo,tPe-.08,.115,ins=CL,g=.50,tam=.12); cancan(tCo,tPe-.08,.115,ins=TR,g=.30,tr=0,baj=0,ac=0); TQ=[tPe+(tD2-.30-tPe)*k/3 for k in range(4)]
for k,a in enumerate(TQ[:3]): pon(a,tuba((48,50,51)[k],.30),.50); pon(a+.02,celesta((72,74,75)[k],.9),.34)
pon(TQ[3],tuba(31,1.0),.60); cama(TQ[3],tD2+.05,(37,43,49,54),.050)
krampus(tD2,tT1-.06,(.26,.19),g=.46,baj=.40); M.silencio(tT1-.06,tT1+.62); pon(max(tYl,tT1+.62),redoble(max(.3,tVo-max(tYl,tT1+.62))),.30)
golpazo(tVo); krampus(tVo,tE1-.04,.150,ins=TR,g=.46,baj=.5,cas=.12,cam=.040); krampus(tVo,tE1-.04,.150,ins=CL,g=.30,tr=12,baj=0)
# ---- 4. La persecucion ----
tKp=I('e1',7); tLm=fin('e1')+.08; tHe=I('e2'); tAs=I('e2',4); tSo=I('e2',8); tAg=I('e2',11,.0); tF1=I('f1')
cancan(tE1,tKp-.04,.110,ins=CL,g=.52,tam=.14); cancan(tE1,tKp-.04,.110,ins=TR,g=.34,tr=0,baj=0,ac=0)
krampus(tKp,tLm-.02,(.140,.112),ins=TR,g=.48,baj=.55,cas=.14,cam=.044); krampus(tKp,tLm-.02,(.140,.112),ins=CL,g=.32,tr=12,baj=0); M.silencio(tLm-.02,tHe-.05)
cristal(tHe,tAs-.10); cancan(tAs,tSo-.05,.40,ins=CJ,g=.42,tr=12,baj=0,ac=0,cam=.040); cama(tSo,tAg,(43,49,55,58),.034)
krampus(tAg,tF1-.04,.130,ins=TR,g=.46,tr=0,baj=.5,cas=.14,cam=.040); krampus(tAg,tF1-.04,.130,ins=PZ,g=.36,baj=0,arp=.18)
# ---- 5. La gigacueva ----
tEst=I('f1',2); tHu=I('f1',3,.02); tF2=I('f2'); tAr=I('f2',4); tBa=I('f2',9); tAc=I('f2',11); tVe=I('f2',14); tGi=fin('f2')+.50; tG1=I('g1')
krampus(tF1,tEst-.03,.140,ins=TR,g=.42,tr=-12,baj=.5,yun=.14); cama(tEst,tHu,(38,45,50),.034); pon(tEst,redoble(max(.3,tHu-tEst)),.26)
def asombro(a,b): # la cueva: acordes anchos que suben y arpegios de celesta
    AC=[(43,55,62,67,71),(48,55,64,67,72),(45,57,60,64,69),(50,57,62,66,74)]; t=a; k=0
    while t<b-.1:
        q=AC[k%4]; d=min(1.45,b-t); pon(t,colchon(q,d+.35),.066); pon(t,tuba(q[0]-12,min(1.0,d)),.42); [pon(t+i*.121,celesta(q[1+i%4]+12*(1+(i//4)%2),1.2),.26,-.4+.1*(i%9)) for i in range(int(d/.121))]; t+=1.45; k+=1
golpazo(tHu,43,.5); asombro(tHu,tAr-.05); turrones(tAr,tBa-.05,.24,ins=CE,g=.46,baj=.32,ac=.10,tam=0,ins2=CJ,g2=.24); cama(tAr,tBa,(48,55,64,67),.036); [pon(tBa+k*.09,caja(m,1.0),.34) for k,m in enumerate((91,88,84,79,76,72,67)) if tBa+k*.09<tAc-.05]
krampus(tAc,tVe-.06,.24,ins=CJ,g=.40,tr=12,baj=.26,cam=.034); M.silencio(tVe-.05,tVe+.16); pon(tVe+.16,tuba(30,1.0),.6); cama(tVe+.16,tGi-.05,(36,42,48,54,59),.054); M.silencio(tGi-.06,tGi+.20); pon(tGi+.20,tuba(29,.9),.6); cama(tGi+.20,tG1,(35,41,47,53),.050)
# ---- 6. Quieto ----
tOl=I('g1',4); tCg=I('g1',9); tH1=I('h1')
cancan(tG1,tOl-.05,.36,ins=TU,g=.66,tr=-12,baj=0,ac=.20); krampus(tOl,tCg-.06,.24,ins=PZ,g=.40,baj=.20,desde=2,cam=.036); [pon(tCg+k*.085,pizz(m,.4),.42) for k,m in enumerate((55,59,62,67,71,74,79,83)) if tCg+k*.085<tH1-.1]
# ---- 7. Tres ----
tU3=I('h1',4); tHm=I('h1',7); tCn=I('h1',8); tNu=I('h1',12); tTm=fin('h1')+.30; tH2=I('h2'); tTq=I('h2',5); tMu=I('h2',8); tCd=I('h2',12); tLg=I('h2',16); tI1=I('i1')
krampus(tH1,tU3-.04,.17,ins=TR,g=.46,tr=-12,baj=.5,cam=.038,arp=.14); cama(tU3,tHm+.2,(38,44,50,56),.044); M.silencio(primero('gulp',tHm-.1,tCn,tHm+.3)-.04,tCn-.03)
[pon(tCn+k*(tNu-tCn)/3,pizz(m,.6),.46) for k,m in enumerate((55,58,62))]; pon(tNu,tuba(43,.7),.46); cama(tNu,tTm,(43,49,55),.030)
noche(tTm+.45,tTq-.10,.30,ins=TU,g=.62,tr=-12,gc=.030); M.silencio(tTq-.40,tMu-.05)                                                    # se duerme con «Noche de paz» en tuba
cancan(tMu,tCd-.04,.112,ins=CL,g=.50,tam=.12); cancan(tMu,tCd-.04,.112,ins=TR,g=.30,tr=0,baj=0,ac=0); asombro(tCd,tLg-.05); turrones(tLg,tI1-.05,.17,ins=TR,g=.42,tr=0,tam=.12)
# ---- 8. La idea y el polvoron ----
tId=primero('ding',tI1,I('i1',3),I('i1',2)); tPq=I('i1',3); tPn=I('i1',7); tTa=I('i1',12); tI2=I('i2'); tYp=I('i2',8); tLo=I('i2',14); tI3=I('i3'); tAp=I('i3',1); tIn=I('i3',4); tPs=I('i3',5); tRe=I('i3',14); t3=I('i3',17); tKc=I('i3',21); tJ1=I('j1')
cen(tId,(72,76,79,84),.07,.36,pizz); cama(tI1,tPq+.05,(48,55,64,67),.033); krampus(tPq,tPn-.04,.22,ins=PZ,g=.46,baj=.40,arp=.14); cama(tPn,tTa,(43,50,55,59),.034); krampus(tPn,tTa-.04,.30,ins=CJ,g=.34,tr=12,baj=.2); krampus(tTa,tI2-.05,(.20,.15),g=.48,baj=.46,cam=.034)
gruta(tI2,tYp-.04,.27,.24,g=.50,caj=.10); cancan(tYp,tLo-.05,.36,ins=TU,g=.72,tr=-12,baj=0,ac=.26); M.silencio(tLo-.03,tAp-.03); pon(tI3+.02,tuba(31,.8),.5)
krampus(tAp,tIn-.04,.17,g=.46,baj=.44); cama(tIn,tPs,(44,50,56,59),.036); pon(tIn,redoble(max(.4,tPs-tIn)),.26); [pon(tIn+k*.105,pizz(m,.3),.36) for k,m in enumerate((67,68)*9) if tIn+k*.105<tPs-.1]
noche(tPs,tRe-.05,.165,ins=CL,g=.44,gc=0,baj=.42,ac=.20,desde=4); M.freno(tRe-.50,tRe-.03,10); M.silencio(tRe-.03,t3-.03)
cama(t3,tKc,(36,43,49,54),.040); cristal(t3,tKc-.05,62,.42); golpazo(tKc,43,.5); krampus(tKc,tJ1-.05,.200,ins=CE,g=.50,tr=12,baj=.46,cam=.050,cas=.10); krampus(tKc,tJ1-.05,.200,ins=CJ,g=.30,tr=12,baj=0)
# ---- 9. Salen todos ----
tJa=I('j1',2); tPu=I('j1',6); tAt=I('j1',12); tEs2=I('j1',19); tPu2=I('j1',21); tEe=fin('j1'); tZ=ini('z3')-.08
polca(tJ1+.05,tJa-.04,.175); noche(tJa,tPu-.05,.27,g=.46,gc=.046); noche(tPu,tAt-.05,.26,g=.46,gc=.046,baj=.30,desde=8); [pon(tAt+k*.21,pizz(m,.4),.42,-.2) for k,m in enumerate((55,59,62,65,64,62,63,64,65,66)) if tAt+k*.21<tEs2-.10]; M.silencio(tEs2-.04,tEe+.02)
cen(tEe+.03,(79,83,86,91),.06,.34,CE); cancan(tEe+.03,tZ-.04,.15,ins=CL,g=.46,tam=.10)
NIV=cierre.musica()                                                                                             # ---- 10. El final comun, corto ----
for a,b in((tVi,tC4),(t30,tD1)): M.floja(a,b)                                                                    # los recuerdos, con la cinta un poco floja
# cuanto tiene que sonar cada tramo (dB): el miedo, bajito o callado; la accion y las fiestas, arriba
M.niveles([(0,1.5),(tSi,0),(tKr,3.5),(tA2,-1),(tCa2,-4.5),(tDe,-6),(tB1,0),(tAb,1),(tDi,0),(tVi,-1.5),(tC4,-1),(tTe,3.5),(t3s,0),(tCa,1.5),(t30,-3.5),(tPl,-3),
 (tD1,1),(tCo,2),(TQ[0],.5),(TQ[3],-1),(tD2,-1),(tVo,3.5),(tE1,2.5),(tKp,3.5),(tHe,0),(tAs,-2.5),(tSo,-2),(tAg,3),(tF1,2.5),(tEst,-.5),(tHu,3),(tAr,1),(tBa,0),(tAc,-2),(tVe+.16,0),(tGi+.2,-1),(tG1,-1.5),(tOl,-2),(tCg,0),
 (tH1,1.5),(tU3,-2),(tCn,-1),(tNu,-2),(tTm+.4,-3),(tMu,2.5),(tCd,1),(tLg,2),(tI1,0),(tPq,0),(tPn,-1.5),(tTa,1.5),(tI2,0),(tYp,-1),(tI3,0),(tAp,.5),(tIn,-1),(tPs,0),(t3,0),(tKc,3),(tJ1,3),(tJa,-2),(tPu,-1),(tAt,-1.5),(tEe,1.5)]+NIV)
M.termina(G_FX=db(-1.5))
