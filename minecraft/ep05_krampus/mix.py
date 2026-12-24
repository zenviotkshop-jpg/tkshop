# Banda sonora de "Krampus". Uso: mix.py info.json salida.wav salida_sin_musica.wav [voz.wav]
# Cada cosa tiene su tema (motor/temas.py). Krampus, «Shchedryk»: cuatro notas que no paran, como el que no puede dejar de picar; en la mina, los picos llevan el compas.
# Los abuelos, «Noche de paz»: suena como recuerdo cada vez que aparece una pista de el, y entera cuando vuelve a casa. El pueblo comiendo, «Deck the Halls». Los hermanos, el cancan: Turbo a toda velocidad, Tuga a paso de tortuga
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../motor')); from mezcla import *; from temas import *; import cierre
M=Mezcla(__file__); usa(M); pon,toca,ini,fin,cuando=M.pon,M.toca,M.ini,M.fin,M.cuando
# ---- efectos: (sonido, tope en dB respecto a la musica) ----
FX=dict(dong=(lambda:campana(116.5,4),-6),olfatea=(olfatea,-8),olfateag=(olfatea_g,-6),gulp=(gulp,-7),ding=(timbre,-11),tiembla=(tiembla,-9),ruge=(ruge,-4),golpe=(golpe,-7),chirria=(chirr,-11),grune=(grune,-7),soplido=(lambda:soplo(.4,300,4000),-9),cesta=(cesta,-5),viento=(ventisca,-11),toc=(toc,-12),lame=(lametazo,-7),plop=(lambda:pop(250),-10),picolejos=(picada_lejos,-6),mascalento=(mascalento,-8),tictac1=(lambda:tic(.9),-10),poff=(poff,-8),tose=(tose,-8),
 recuerdo=(proyector,-12),cruje=(crac,-6),brillo=(brillo,-12),pop=(lambda:pop(520),-10),cencerro=(cencerro,-5),pico=(picada,-7),giran=(giran,-8),masca=(masca,-9),vagon=(vagon,-9),puertano=(puerta_no,-6),rayas=(rayas,-9),puertasi=(puerta_si,-5),bombilla=(bombilla,-7),polvorones=(llueven,-8),suspiro=(suspiro,-7),crunch=(mordisco,-4),latido=(corazon,-6),boing=(boing,-9))
# lo que pesa cada efecto: con 0 o sin poner no suena. Mezcla intermedia: solo los que cuentan la historia y sin pisarse
PESO=dict(dong=4,olfatea=6,olfateag=8,gulp=5,ding=2,tiembla=5,ruge=9,golpe=3,chirria=3,grune=6,soplido=3,cesta=9,viento=4,toc=2,lame=7,plop=1,picolejos=8,mascalento=5,poff=5,tose=6,cruje=8,brillo=3,cencerro=8,pico=5,giran=6,masca=3,vagon=5,puertano=9,rayas=5,puertasi=9,bombilla=7,polvorones=7,suspiro=6,crunch=9,latido=6,boing=6)
cierre.prepara(M,FX,PESO)
M.efectos(FX,PESO,sep=1.5,centro=('dong','ruge','puertano','puertasi','crunch','cencerro','latido',*cierre.CENTRO))
primero=lambda ef,a,b,si:(cuando(ef,a,b) or [si])[0]
cen=lambda t,ms,n=.13,g=.26,ins=celesta: [pon(t+k*n,ins(m,1.3),g,-.2+.1*(k%5)) for k,m in enumerate(ms)] # notas sueltas
baja=lambda t,ms,n=.17,ins=PI_,g=.42: [pon(t+k*n,ins(m),g,-.1) for k,m in enumerate(ms)]
I=lambda l,n=0,q=.08: ini(l,n)-q
# ---- 1. La norma ----
tA2=I('a2'); tCu=I('a2',5); tKr=I('a2',6); tA3=I('a3'); tHu=I('a3',2); tA4=I('a4'); tCe=I('a4',2); tA5=I('a5'); tAl=I('a5',4); tB1=I('b1')
turrones(.05,tA2,.205,ins=CL,g=.50,ins2=CE,g2=.24); turrones(tA2,tKr-.10,.205,ins=PZ,g=.46,desde=4); M.freno(tCu,tKr-.10,10)         # el cuarto dulce: la musica se atraganta
pon(tKr,platillo(),.26,.2); pon(tKr,tuba(31,1.2),.6); krampus(tKr,tA3-.04,.20,ins=TR,g=.42,tr=-12,baj=.5,cam=.040); krampus(tKr,tA3-.04,.20,ins=CE,g=.30,tr=12,baj=0)
krampus(tA3,tHu-.03,.27,g=.46,baj=.30); krampus(tHu,tA4-.05,(.27,.22),g=.46,baj=.40,arp=.16,desde=2)
cama(tA4,tCe-.02,(38,45,50,54,60),.040); pon(tA4,tuba(38,.9),.5); pon(I('a4',1),pizz(66,.6),.40)
pon(tCe,platillo(),.28,.2); krampus(tCe,tA5-.05,.165,ins=TR,g=.44,baj=.5,cas=.12); krampus(tCe,tA5-.05,.165,ins=CL,g=.28,tr=12,baj=0)
krampus(tA5,tAl-.04,.40,ins=CJ,g=.40,tr=12,baj=0,cam=.034); noche(tAl,tB1-.05,.36,g=.36,gc=.032)                               # queda un trozo de carbon: primera vez que suena el abuelo
# ---- 2. El pueblo ----
tVu=I('b1',5); tB2=I('b2'); tGo=I('b2',6); tC1=I('c1')
solemne(tB1,tVu-.04,.25); turrones(tVu,tB2-.05,.215,ins=TU,g=.72,tr=-12,baj=0,ac=.24,tam=0)
krampus(tB2,tC1-.05,.36,ins=TU,g=.62,tr=-24,baj=0,cam=.040)                                                                       # la mina, tapada por el suelo
# ---- 3. Tuga, el polvoron y el abuelo ----
tDi=I('c1',3); tC2=I('c2'); tNo=I('c2',4); tTr=I('c2',9); tC3=I('c3'); tNa=I('c3',5); t4=I('c3',10); tFe=I('c3',11); tC4=I('c4'); tEl=I('c4',6); tD1=I('d1')
cancan(tC1,tC2-.06,.46,ins=TU,g=.80,tr=-12,baj=0,ac=.28)
noche(tC2,tNo-.05,.20,ins=CL,g=.42,gc=0,baj=.42,ac=.20); noche(tNo,tTr,.20,ins=CL,g=.42,gc=0,baj=.42,ac=.20,desde=4); M.freno(tTr-.25,tC3-.05,9)
noche(tC3,tNa-.02,.27,g=.42,gc=.036); noche(tNa,t4-.03,.23,g=.42,gc=.030,ac=.12,desde=2); pon(t4,tuba(31,.9),.52); [pon(t4+k*.12,caja(m,1.2),.34) for k,m in enumerate((70,69,70,67))]; noche(tFe,tC4-.05,.30,g=.40,gc=.040,desde=8)
cama(tC4,tEl,(45,52,57,60),.036); cen(tC4+.1,(72,71,67),.55,.34,CE); noche(tEl,tD1-.05,.40,g=.42,gc=.042,desde=6)
# ---- 4. El carbon y el boton ----
tDu=I('d1',8); tPa=I('d1',10); tBo=I('d1',14); tD2=I('d2'); tE1=I('e1')
turrones(tD1,tDu-.04,.225,ins=PZ,g=.46,tam=.12); turrones(tDu,tPa-.04,.225,ins=CE,g=.34,baj=.30,tam=0,desde=4)
pon(tPa,redoble(max(.4,tBo-.05-tPa)),.24); cama(tPa,tBo,(43,50,57,60),.034); cen(tBo,(79,84,88,91),.08,.34,CE); cama(tBo,tD2+.1,(48,55,64,67),.036)
noche(tD2,tE1-.04,.32,g=.46,gc=.044)
# ---- 5. El plan ----
tTu=I('e1',4); tAp=I('e1',8); tE2=I('e2'); tCn=I('e2',5); tC=I('e2',6); tAc=I('e2',7); tE3=I('e3'); tNd=I('e3',5); tYo=I('e3',6); tMa=I('e3',14); tSu=I('e3',19); tF1=I('f1')
gruta(tE1,tTu-.04,.26,.22,g=.50,caj=.10); cancan(tTu,tAp-.04,.140,ins=CL,g=.50,tam=.10); cancan(tTu,tAp-.04,.140,ins=TR,g=.28,tr=0,baj=0,ac=0); [pon(tAp+q,pizz(m,.7),.44) for q,m in((0,55),(.30,59),(.60,62))]; cama(tAp,tE2,(43,50,55,59),.032)
krampus(tE2,tC-.05,(.34,.21),ins=TU,g=.62,tr=-24,baj=0,cam=.040); krampus(tE2+.02,tC-.05,(.34,.21),ins=CJ,g=.24,tr=12,baj=0); M.silencio(tC-.03,tAc-.02)
pon(tAc,platillo(),.28,.2); krampus(tAc,tE3-.05,.165,ins=TR,g=.44,baj=.5,cas=.12); krampus(tAc,tE3-.05,.165,ins=CL,g=.28,tr=12,baj=0)
krampus(tE3,tNd-.04,.24,g=.46,baj=.30); M.silencio(tNd-.02,tNd+.55); cancan(tNd+.60,tMa-.05,.46,ins=TU,g=.80,tr=-12,baj=0,ac=.26)
baja(tMa,(67,66,65,64,63,62,61,60),max(.12,(tSu-tMa)/8.5)); cama(tMa,tSu,(43,49,55,58),.030); cancan(tSu,tF1-.05,.42,ins=TU,g=.80,tr=-12,baj=0,ac=.30,cam=.030)
# ---- 6. La mina ----
tY=I('f1',6); tPi=I('f1',10); tF2=I('f2'); tPu=I('f2',11); tF3=I('f3'); tPq=I('f3',6); tPc=I('f3',14); tG1=I('g1')
krampus(tF1,tY-.03,.25,ins=TU,g=.62,tr=-24,baj=0,arp=.18,cam=.034); krampus(tY,tF2-.05,.25,ins=TR,g=.40,tr=-12,baj=.5,cam=.042,yun=.20)
krampus(tF2,tPu-.06,.29,g=.46,baj=.36,yun=.13,cam=.030); pon(tPu,platillo(),.24,.2); [pon(tPu+q,trompeta(m,.5),.26,p) for q,m,p in((.02,55,-.3),(.02,58,0),(.02,62,.3))]; pon(tPu,tuba(31,.9),.55); cama(tPu,tF3,(43,50,55,58),.036)
krampus(tF3,tPq-.03,.23,ins=TR,g=.40,tr=-12,baj=.5,yun=.16); krampus(tPq,tPc,(.21,.15),ins=PZ,g=.48,baj=.42,arp=.20,yun=.18,desde=4); krampus(tPq,tPc,(.21,.15),ins=CL,g=.26,tr=12,baj=0)
[pon(tPc+k*.11,pizz(m,.3),.40) for k,m in enumerate((70,69,70,67,70,69,70,67)) if tPc+k*.11<tG1-.12]
# ---- 7. El abuelo ----
tCd=I('g1',7); tPs=I('g1',16); tG2=I('g2'); tLo=I('g2',4); tLl=I('g2',6); tSi=I('g2',11); tH1=I('h1')
cama(tG1,I('g1',4),(43,50,58,62),.036); noche(I('g1',3),tCd-.04,.40,g=.40,gc=.034); noche(tCd,tPs-.04,.30,g=.42,gc=.036,desde=2); noche(tPs,tG2-.05,.36,g=.42,gc=.044,desde=8)
cancan(tG2,tLo-.05,.40,ins=TU,g=.74,tr=-12,baj=0,ac=.22); [pon(tLo+q,pizz(m,.6),.42) for q,m in((0,55),(.24,50))]; M.silencio(tLl-.35,tLl-.02)
noche(tLl,tSi-.04,.36,g=.44,gc=.048,desde=8); noche(tLl,tSi-.04,.36,ins=CL,g=.18,tr=0,gc=0,desde=8,pan=-.3); noche(tSi,tH1-.05,.30,g=.44,gc=.044,baj=.30,ac=.14,desde=14)
# ---- 8. La puerta que huele ----
tSo=I('h1',4); tEn=I('h1',12); tAb=I('h1',15); tH2=I('h2'); tLv=I('h2',5); tH3=I('h3'); tSl=I('h3',5); tPo=I('h3',6); tI1=I('i1')
krampus(tH1,tSo-.03,.33,ins=TU,g=.62,tr=-24,baj=0,cam=.036); krampus(tSo,tEn-.05,(.27,.21),g=.46,baj=.36); M.silencio(tEn-.03,tEn+.02); cama(tEn+.05,tAb,(37,43,49,52),.040)
turrones(tAb,tH2-.05,.23,ins=PZ,g=.46,tr=9,baj=.36,tam=0)
turrones(tH2,tLv-.04,.20,ins=TR,g=.42,tr=0,tam=.12); turrones(tLv,tH3-.05,.30,ins=CJ,g=.34,tr=12,baj=.24,ac=0,tam=0,desde=4); M.freno(tLv+.1,tH3-.05,8)
krampus(tH3,tSl-.10,.29,g=.40,baj=.26); cen(tSl,(67,71,74,79,83,86),.09,.34,CE); cama(tSl,tPo+.1,(43,55,59,62,67),.048); cama(tPo,tI1-.02,(45,52,57,60),.040); cen(tPo+.15,(72,69),.45,.34,CE)
# ---- 9. Uno para cada uno ----
tId=primero('bombilla',tI1,I('i1',6),I('i1',4)); tCp=I('i1',5); tUn=I('i1',13); tI2=I('i2'); tNm=I('i2',8); tDe=I('i2',10); tSf=I('i2',15); tGu=I('i2',22); tI3=I('i3'); tJ1=I('j1')
cancan(tI1,tId-.05,.42,ins=TU,g=.74,tr=-12,baj=0,ac=.30); cen(tId,(72,76,79,84),.07,.36,pizz); cama(tId,tCp+.05,(48,55,64,67),.033)
noche(tCp,tUn-.04,.165,ins=PZ,g=.46,gc=0,baj=.42,ac=.18); noche(tCp,tUn-.04,.165,ins=CL,g=.28,tr=0,gc=0); noche(tUn,tI2-.05,.165,ins=CL,g=.46,gc=0,baj=.42,ac=.20,desde=4)
krampus(tI2,tDe-.05,.20,g=.48,baj=.40); [pon(tNm+q,tuba(m,.16),.5) for q,m in((0,43),(.2,42),(.4,41))]
t,k=tDe,0
while t<tSf-.06: pon(t,pizz((84,79)[k%2],.2),.34,.3-.6*(k%2)); (k%4==0) and pon(t,pizz(48+(k//4)%3,.4),.34); t+=.215; k+=1                 # un dia entero callados: solo un reloj
cama(tDe,tSf,(48,55,60),.026); noche(tSf,tGu-.05,.30,ins=TR,g=.40,tr=0,gc=0,baj=.42,ac=.20); noche(tGu,tI3-.05,.40,g=.42,gc=.046,desde=14)
tOp=primero('puertasi',tI3,tJ1,I('i3',4)); cama(tI3,tOp,(43,50,54,60),.036); pon(tI3,redoble(max(.3,tOp-tI3)),.24); pon(tOp,platillo(),.26,.2); noche(tOp,tJ1-.05,.17,ins=TR,g=.46,tr=0,gc=.040,baj=.46,ac=.22); noche(tOp,tJ1-.05,.17,ins=CE,g=.28,gc=0)
# ---- 10. Las normas son las normas ----
tNs=I('j1',3); tN=[I('j1',k,.05) for k in(8,9,10)]; tY2=I('j1',11); tJ2=I('j2'); tTo=I('j2',3); tYn=I('j2',8); tLe=I('j2',14); tO=[I('j2',k,.05) for k in(18,20,22)]; tJ3=I('j3'); tCt=I('j3',4); tSm=I('j3',5); tK1=I('k1')
pon(tJ1,tuba(31,1.0),.6); krampus(tJ1,tNs-.03,.21,ins=TR,g=.40,tr=-12,baj=.5,cam=.040); krampus(tNs,tN[0]-.04,(.25,.20),g=.46,baj=.30)
for k,(a,c) in enumerate(zip(tN,((60,64),(62,65),(64,67)))): pon(a,tuba((48,50,52)[k],.35),.46); [pon(a+.02*j,celesta(m+12,.9),.30) for j,m in enumerate(c)]
krampus(tY2,tJ2-.05,.36,ins=TU,g=.62,tr=-12,baj=0,cam=.046)
krampus(tJ2,tTo-.03,.40,ins=CJ,g=.40,tr=12,baj=0,cam=.040); krampus(tTo,tYn-.03,.42,ins=CJ,g=.40,tr=12,baj=0,cam=.046,desde=2); noche(tYn,tLe-.05,.42,g=.42,gc=.048,desde=6)            # a el tambien le toca «Noche de paz»
cancan(tLe,tO[0]-.05,.42,ins=TU,g=.74,tr=-12,baj=0,ac=.24,cam=.028)
for k,(a,b) in enumerate(zip(tO,tO[1:]+[tJ3])): turrones(a,b-.03,(.20,.17,.145)[k],ins=(PZ,CL,TR)[k],g=.46,tr=(12,12,0)[k],baj=.40,desde=(0,4,0)[k])
krampus(tJ3,tCt-.05,.27,g=.46,baj=.30); M.silencio(tCt-.03,tSm-.04)
krampus(tSm,tK1-.06,.30,ins=TR,g=.42,tr=-12,baj=.55,cam=.040); M.freno(tSm+(tK1-tSm)*.45,tK1-.08,8)
# ---- 11. En casa ----
tCo=I('k1',5); tLn=I('k1',9); tK2=I('k2'); tQ=I('k2',5); tPr=I('k2',13); tL1=I('l1')
cama(tK1,tCo,(48,55,64,67),.036); cen(tK1+.25,(79,81,79,76),.34,.34,CE); noche(tCo,tLn-.04,.30,g=.46,gc=.046); noche(tLn,tK2-.05,.27,g=.44,gc=.044,baj=.32,ac=.16,desde=4); noche(tLn,tK2-.05,.27,ins=CL,g=.24,tr=0,gc=0,desde=4,pan=-.3)
noche(tK2,tQ-.05,.185,ins=CL,g=.46,gc=0,baj=.44,ac=.22,desde=16); noche(tK2,tQ-.05,.185,ins=CE,g=.24,gc=0,desde=16); [pon(tQ+k*.21,pizz(m,.4),.42,-.2) for k,m in enumerate((55,59,62,65,64,62,59,57)) if tQ+k*.21<tPr-.08]
noche(tPr,tL1-.05,.28,g=.46,gc=.046,desde=20)
# ---- 12. El carbon de este ano ----
tAs=I('l1',6); tMi=I('l1',13); tVi=I('l1',15); tL2=I('l2'); tL3=I('l3'); tYa=I('l3',2); tQd=I('l3',8); tZ=ini('z1')-.10; tCr=primero('crunch',tVi-.1,tL2,I('l1',16))
krampus(tL1,tAs-.04,.25,ins=TR,g=.40,tr=-12,baj=.5,yun=.20,cam=.036); turrones(tAs,tMi-.04,.225,ins=CE,g=.36,baj=.32,tam=.10); turrones(tAs,tMi-.04,.225,ins=PZ,g=.36,baj=0,ac=0,tam=0)
cama(tMi,tCr-.02,(38,45,51,54),.040); krampus(tMi,tCr-.03,.30,ins=CJ,g=.34,tr=12,baj=0); M.silencio(tCr-.02,tCr+.45); krampus(tCr+.47,tL2-.03,.21,g=.44,baj=.40)
krampus(tL2,tL3-.05,.20,ins=CL,g=.44,tr=0,baj=.46,arp=.16,cas=.10,desde=2)
cancan(tL3,tYa-.03,.44,ins=TU,g=.78,tr=-12,baj=0,ac=.26); tG=primero('gulp',tYa,tQd,I('l3',5)); cama(tYa,tG,(43,50,54,60),.034); pon(tYa,redoble(max(.3,tG-tYa)),.20); cen(tG+.12,(72,76,79,84),.07,.36,CE)
n=.21; [pon(tQd+k*n,tuba(b,.35),.50) for k,b in enumerate((48,43,45,40))]; [pon(tQd+k*n/1,clarinete(m,n*.8),.34) for k,m in enumerate((79,77,76,74))]; tf=tQd+4*n; pon(tf,platillo(),.22,.2); pon(tf,tuba(36,.9),.55); pon(tf,colchon((48,55,64,72),max(.5,tZ-tf+.10)),.044); cen(tf,(84,88,91,96),.07,.34,CE)
NIV=cierre.musica()                                                                                             # ---- 13. El final comun ----
for a,b in((tAl,tB1),(tC3,tC4),(tG1,tG2)): M.floja(a,b)                                                        # los recuerdos, con la cinta un poco floja
# cuanto tiene que sonar cada tramo (dB): el miedo, bajito; la accion y las fiestas, arriba
M.niveles([(0,1.5),(tA2,0),(tKr,2.5),(tA3,-2),(tHu,-.5),(tA4,-3.5),(tCe,3),(tA5,-3.5),(tAl,-4),(tB1,.5),(tB2,-3.5),(tC1,0),(tC2,.5),(tC3,-2.5),(t4,-1),(tFe,-2.5),(tC4,-4),(tEl,-3.5),(tD1,.5),(tPa,-1.5),(tBo,0),(tD2,-3),
 (tE1,-.5),(tTu,2),(tAp,-1.5),(tE2,-2),(tAc,3),(tE3,-2),(tNd+.6,-.5),(tMa,-1),(tSu,.5),(tF1,.5),(tY,2.5),(tF2,-1),(tPu,1.5),(tF3,1.5),(tPq,2),(tG1,-4),(tCd,-3),(tPs,-3.5),(tG2,-2),(tLo,-3),(tLl,-2.5),(tSi,-1),
 (tH1,-2.5),(tSo,-1),(tEn,-3),(tAb,.5),(tH2,1),(tLv,-2),(tH3,-3),(tSl,.5),(tPo,-3),(tI1,-.5),(tId,1),(tCp,1.5),(tI2,.5),(tDe,-5),(tSf,0),(tGu,-2),(tI3,-1),(tOp,3),(tJ1,2),(tNs,-1.5),(tN[0],0),(tY2,-1),
 (tJ2,-3.5),(tYn,-4),(tLe,-1.5),(tO[0],.5),(tO[1],1.5),(tO[2],2.5),(tJ3,-1.5),(tSm,1),(tK1,-3.5),(tCo,-2),(tLn,-.5),(tK2,1),(tQ,-1.5),(tPr,-1.5),(tL1,2),(tAs,0),(tMi,-2),(tCr+.45,0),(tL2,1),(tL3,-.5),(tG,.5),(tQd,2),]+NIV)
M.termina(G_FX=db(-.5)) # 3 dB mas que de costumbre: aqui hay menos golpes grandes y si no, se quedaban por debajo de los otros videos
