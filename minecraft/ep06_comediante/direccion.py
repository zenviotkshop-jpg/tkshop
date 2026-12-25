"""Direccion de la voz de «El Comediante». Como se escribe: ver ep02_ojeras/direccion.py. La voz de Tuga es la misma de los otros videos.
Va a chiste por frase: rapido y con ganas hasta el «clac», que siempre corta en seco. Solo se para tres veces: en «nunca se ha reído», al ver que lloraba de risa y al llegar arriba del hilo.
Escrita antes de tener la grabacion: al llegar, repasar los cortes (solo donde el narrador calla de verdad) y las respiraciones."""
GENERAL=dict(v=1.10,m=1.36,alto=5,cola=1.0,techo=3.4,garganta=.5,grave=.2,blando=.42,volumen=1.5,cresta=8.5,aire=.64,entrada=.12,baile=.16,pegada=1.65) # como «Krampus»
EQ=[(230,2.2,.9),(900,-1.2,1.),(3300,1.5,.8),(9500,-2)]
# La voz es la libre (scripts/voz_libre.py), igual que en «Krampus»: Tuga es una mezcla de tres voces de serie, y el Comediante tiene la suya
LIBRE=dict(mezcla={'M1':4,'M4':1,'F3':1},vel=1.27,dice={'Suscríbete...':'¡Suscríbete!','«¡Temblad!»,':'«¡Temblad!»'},voces={'P':{'M3':1}})
LIB=[(170,.5,.9),(1000,-.9,1.),(4500,-1.2,1.2),(10500,2.1,1.1)]
VOCES=dict(
 N=dict(f=1.30,piso=165,eq=EQ+LIB,eses=-15.5,compresion=1.4,vocal=[(760,-1.5,1.2),(3500,-1.0,1.6),(5300,-9,3.2),(10400,4.0,1.6)],tope={'ch':-13}),                                              # Tuga
 P=dict(f=1.78,v=1.06,piso=240,eq=[(320,-3,1),(2600,3,.8),(9500,-2)],eses=-12,compresion=1.4))       # el Comediante de verdad: un pito
CORO=[(.80,-7,.012,.99),(.90,-6,.005,1.01),(1.13,-6,.009,1.0),(1.26,-8,.020,.985)]
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../motor')); from cierre import FRASES_CORTO
RESPIRA='soplo' # la voz libre no respira: el aire se hace en interpreta.py
FRENOS=() # ahi la musica se queda sin pilas con la voz
CLAC=dict(v=1.04,t=1.0,g=2.6,e=.9,m=1.4,d=.34) # seco
FRASES=dict(
 # la norma: de fiesta, hasta que pasa la sombra
 a1=[('En este ^pueblo,',dict(fin=1,v=1.02,t=1.0,g=.8,e=.3,m=1.45,d=.16)),('una vez cada diez ^años,',dict(fin=1,v=1.02,t=.7,g=-.2,e=-.1,m=1.5,d=.24)),('viene el !!Comediante.',dict(v=.88,t=.4,g=1.6,e=.4,hondo=(2,3),cueva=.14,alarga=(2,1.2),d=.36))],
 a2=[('Te !!señala,',dict(fin=1,v=.96,t=.8,g=1.6,e=.5,alarga=(1,1.2),d=.28)),('y tienes que hacerle ^^reír.',dict(v=1.08,t=1.4,g=.6,e=.3,m=1.6,d=.34))],
 a3=[('Si se ríe, te ^salvas.',dict(v=1.08,t=1.3,g=.4,e=.2,m=1.6,d=.30)),('Si no...',dict(fin=1,v=.94,t=.4,g=-.8,e=-.3,d=.44)),('!!¡clac!',CLAC),('Te vuelves de !!madera.',dict(v=.94,t=.5,g=.6,e=.1,alarga=(3,1.2),d=.44))],
 a4=[('Y nunca se ha !!reído.',dict(r=(0,-28),v=.90,t=.3,g=-1.0,e=-.4,cueva=.12,alarga=(4,1.25),d=.56))],
 # los que se quedaron a medias
 b1=[('Al ^peluquero lo pilló a mitad de un ^corte.',dict(r=(2,-27),v=1.10,t=1.4,g=.6,e=.3,m=1.6,d=.34)),('El cliente lleva diez años ^^esperando.',dict(v=1.0,t=1.1,g=.2,e=.0,m=1.6,alarga=(5,1.3),d=.42))],
 b2=[('Por eso todos miramos al ^^suelo:',dict(v=1.10,t=1.2,g=.4,e=.2,m=1.5,d=.28)),('al que levanta la ^vista,',dict(fin=1,v=1.0,t=.6,g=-1.0,e=-.4,d=.26)),('lo !!señala.',dict(v=.94,t=.7,g=1.8,e=.6,cueva=.10,alarga=(1,1.2),d=.44))],
 b3=[('Solo le conocemos los ^zapatos.',dict(v=1.06,t=1.0,g=.0,e=.0,m=1.5,d=.32)),('Y sabemos que !!gotea.',dict(v=.92,t=.4,g=-.8,e=-.4,alarga=(3,1.25),tiembla=(3,.7,6.5),d=.50))],
 # tres intentos, cada uno mas rapido
 c1=[('En el ^parque,',dict(fin=1,r=(0,-28),v=1.06,t=1.1,g=.4,e=.2,d=.18)),('el ^jardinero le contó por qué no se habla con un ^^cactus.',dict(v=1.14,t=1.5,g=.8,e=.4,m=1.65,crece=(-.5,1),d=.44)),('!!¡Clac!',CLAC)],
 c2=[('En el ^mercadillo,',dict(fin=-1,v=1.08,t=1.1,g=.4,e=.2,d=.16)),('la ^pescadera se lo contó a !!gritos.',dict(v=1.12,t=2.0,g=2.4,e=1,m=1.5,crece=(-1,2),alarga=(6,1.15),d=.40)),('!!¡Clac!',CLAC)],
 c3=[('En la ^fuente,',dict(fin=1,v=1.10,t=1.1,g=.4,e=.2,d=.14)),('mi hermano ^^Turbo soltó cien chistes en un ^minuto.',dict(v=1.26,t=1.8,g=1.0,e=.6,m=1.4,corre=(3,5),d=.36)),('!!¡Clac!',{**CLAC,'g':1.6,'d':.52})],
 # le toca a el
 d1=[('Y en la playa me cayó una ^gota.',dict(v=1.04,t=.9,g=-.2,e=.0,m=1.5,d=.36)),('Miré ^arriba...',dict(fin=-1,v=.94,t=.7,g=-.6,e=-.2,alarga=(1,1.25),d=.44)),('y me !!señaló.',dict(v=.94,t=.8,g=1.2,e=.3,alarga=(2,1.2),d=.46))],
 d2=[('Yo soy ^Tuga,',dict(fin=-1,r=(1,-27),v=.98,t=.6,g=.6,alarga=(2,1.25),d=.20)),('y solo me sé ^^un chiste.',dict(v=1.04,t=1.4,g=.6,e=.2,m=1.6,d=.36)),('Iba por «van ^dos»...',dict(fin=1,v=.92,t=.6,g=.0,frena=(3,11,1.7),d=.44)),('!!¡Clac!',CLAC)],
 d3=[('La madera sube en un ^segundo.',dict(v=1.18,t=1.3,g=.8,e=.4,d=.34)),('Pero a mí todo me llega ^tarde:',dict(v=.92,t=.6,g=.0,frena=(6,12,1.9),d=.30)),('solo iba por los !!pies.',dict(v=1.04,t=1.3,g=1.0,e=.4,m=1.55,d=.36))],
 d4=[('Me ^caí.',dict(v=.92,t=.4,g=-.6,e=-.2,alarga=(1,1.35),d=.44)),('Y una tortuga siempre se cae boca ^^arriba.',dict(v=1.04,t=1.4,g=.6,e=.3,m=1.65,d=.44))],
 # lo que nadie habia visto
 e1=[('Así que fui el ^primero en verle la ^cara.',dict(r=(0,-28),v=.98,t=.8,g=-.6,e=-.2,m=1.5,d=.44)),('Estaba !!llorando...',dict(fin=-1,v=.88,t=.3,g=-1.6,e=-.7,alarga=(1,1.3),d=.62)),('de ^^risa.',dict(v=1.0,t=1.8,g=1.2,e=.5,m=1.7,alarga=(1,1.2),d=.46))],
 e2=[('Se reía con ^^todos.',dict(v=1.08,t=1.5,g=.8,e=.4,m=1.65,d=.36)),('Pero un !!hilo le cerraba la ^boca.',dict(v=.94,t=.6,g=-.4,e=-.2,m=1.5,alarga=(2,1.25),d=.40)),('!!¡Clac!',CLAC)],
 e3=[('Era una ^^marioneta.',dict(v=.98,t=.9,g=.4,e=.2,m=1.6,cueva=.08,alarga=(2,1.15),d=.42)),('Seguí el ^hilo.',dict(v=1.0,t=.7,g=-.6,e=-.2,d=.30)),('^Arriba.',dict(v=.96,t=1.1,g=-.2,m=1.5,d=.30)),('Más ^^arriba.',dict(v=.94,t=1.9,g=.4,e=.2,m=1.6,cueva=.08,alarga=(1,1.25),d=.42)),('Y al final, tirando de ^él...',dict(fin=1,v=.92,t=.6,g=-.8,e=-.3,cueva=.10,crece=(-1,1),d=.62)),('un señor de un ^^palmo.',dict(v=1.08,t=1.8,g=1.0,e=.4,m=1.7,d=.46))],
 f1=[('Como nadie se reía con ^él,',dict(fin=-1,r=(0,-28),v=.92,t=.4,g=-1.4,e=-.6,alarga=(5,1.25),d=.32)),('no dejaba reír a la !!marioneta.',dict(v=1.0,t=1.0,g=1.4,e=.5,alarga=(5,1.15),d=.48))],
 # la patada
 g1=[('Mordí el ^hilo,',dict(fin=1,v=1.0,t=.9,g=.2,e=.1,d=.24)),('^tiré...',dict(fin=1,v=.94,t=1.3,g=1.2,e=.6,alarga=(0,1.3),d=.40)),('y !!cayó.',dict(v=1.0,t=1.6,g=1.4,e=.5,m=1.6,d=.44))],
 g2=[('!!«¡Temblad!»,',dict(voz='P',v=.98,t=1.6,g=2.4,e=1,m=1.5,alarga=(0,1.25),d=.36)),('dijo.',dict(v=1.0,t=.3,g=-1.0,e=-.4,d=.40))],
 g3=[('Le di una ^patada.',dict(r=(0,-28),v=.90,t=.5,g=-.2,frena=(3,9,1.6),d=.36)),('La vio ^venir.',dict(v=1.0,t=1.0,g=.0,m=1.6,d=.34)),('Pero mi pie era de !!madera.',dict(v=1.0,t=1.1,g=1.8,e=.6,crece=(-1,2),alarga=(5,1.2),d=1.00))],
 # la risa de trescientos años
 h1=[('Sin hilos, la marioneta se ^desplomó.',dict(v=.98,t=.6,g=-.8,e=-.3,m=1.5,d=.46)),('Y se le escapó la ^^risa.',dict(v=.98,t=1.6,g=.4,e=.3,m=1.7,crece=(-1,1.5),alarga=(5,1.25),d=.44))],
 h2=[('Trescientos años de ^chistes, !!de !!golpe.',dict(v=1.12,t=1.8,g=2.0,e=.9,m=1.5,crece=(-1,1.5),d=.42)),('Y ya ^sabes:',dict(v=1.02,t=1.0,g=.0,e=.1,m=1.5,d=.28)),('si se ^ríe...',dict(fin=1,v=1.02,t=1.3,g=.4,e=.2,m=1.6,d=.36)),('te ^^salvas.',dict(v=1.0,t=1.7,g=1.0,e=.5,m=1.7,alarga=(1,1.2),d=.92))],
 i1=[('El ^Comediante sigue en el ^mar:',dict(r=(1,-28),v=1.06,t=1.2,g=.2,e=.1,m=1.6,d=.34)),('la socorrista no sabe !!nadar.',dict(v=1.02,t=1.4,g=1.0,e=.3,m=1.6,alarga=(4,1.15),d=.50))],
 # la fiesta: empieza bajito y en «bailo» entra el ritmo
 i2=[('Y esa noche, sin ^hilos,',dict(fin=1,r=(2,-28),v=.94,t=.4,g=-1.2,e=-.5,m=1.5,d=.34)),('la marioneta ^^bailó.',dict(v=1.02,t=1.9,g=1.4,e=.7,m=1.7,crece=(-1,1.5),alarga=(2,1.3),d=1.75))],
 i3=[('Se le soltó un !!brazo...',dict(fin=-1,v=1.08,t=1.6,g=1.2,e=.5,m=1.6,alarga=(4,1.2),d=.44)),('y el brazo siguió ^^bailando.',dict(v=1.10,t=2.0,g=1.0,e=.5,m=1.7,d=.42))],
 i4=[('Yo me ^caí boca ^arriba.',dict(r=(0,-28),v=.92,t=.4,g=-.8,e=-.3,m=1.5,alarga=(4,1.2),d=.54)),('Y ^creyeron que era un ^^paso.',dict(v=1.02,t=1.6,g=.6,e=.3,m=1.7,alarga=(5,1.2),d=.62))],
 **FRASES_CORTO)
