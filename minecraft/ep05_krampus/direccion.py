"""Direccion de la voz de «Krampus». Como se escribe: ver ep02_ojeras/direccion.py. La voz de Tuga es la misma de los otros videos.
El miedo, cerca del oido y despacio; la persecucion, sin aliento; y siempre un chiste justo despues del susto.
Escrita antes de tener la grabacion: al llegar, repasar los cortes (solo donde el narrador calla de verdad) y las respiraciones."""
GENERAL=dict(v=1.08,m=1.36,alto=5,cola=1.0,techo=3.4,garganta=.5,grave=.2,blando=.42,volumen=1.5,cresta=8.5,aire=.72,entrada=.12,baile=.16,pegada=1.65) # como en «Las doce uvas», un pelo mas viva: el video tiene que caber en minuto y medio
EQ=[(230,2.2,.9),(900,-1.2,1.),(3300,1.5,.8),(9500,-2)]
# La voz es la libre (scripts/voz_libre.py): Tuga es una mezcla de tres voces de serie que habla como en «El Ojeras», y el abuelo y la abuela tienen cada uno la suya
LIBRE=dict(mezcla={'M1':4,'M4':1,'F3':1},vel=1.27,dice={'Suscríbete...':'¡Suscríbete!'},voces={'A':{'M5':1},'B':{'F3':1}})
LIB=[(170,.5,.9),(1000,-.9,1.),(4500,-1.2,1.2),(10500,2.1,1.1)] # lo poco que le falta a esa mezcla para tener el color de la Tuga de siempre
VOCES=dict(
 N=dict(f=1.30,piso=165,eq=EQ+LIB,eses=-15.5,compresion=1.4,vocal=[(760,-1.5,1.2),(3500,-1.0,1.6),(5300,-9,3.2),(10400,4.0,1.6)],tope={'ch':-13}),                                              # Tuga
 A=dict(f=1.06,v=.98,eq=[(260,-1.5,1),(2600,3,.8),(7000,1.5)],eses=-12,compresion=1.4),              # el abuelo, a la mesa
 B=dict(f=1.16,v=1.0,piso=195,eq=[(300,-1.5,1),(2600,2,.8),(9500,-2)],eses=-12,compresion=1.4))      # la abuela, como en «Las doce uvas»
CORO=[(.80,-7,.012,.99),(.90,-6,.005,1.01),(1.13,-6,.009,1.0),(1.26,-8,.020,.985)]
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../motor')); from cierre import FRASES_CORTO
RESPIRA='soplo' # la voz libre no respira: el aire se hace en interpreta.py, tan bajito como en «El Ojeras»
FRENOS=() # ahi la musica se queda sin pilas con la voz (aqui, la musica ya se frena sola en mix.py)
TOC=dict(v=.92,t=.2,g=-1.0,e=-.5,cueva=.16,d=.34) # los golpes de dentro: casi un susurro, con eco
FRASES=dict(
 # la norma: alegre, hasta el cuarto; y luego, a oscuras
 a1=[('En este ^pueblo, en Navidad,',dict(fin=1,v=1.02,t=1.0,g=.8,e=.3,m=1.45,d=.20)),('solo puedes comer !tres ^^dulces.',dict(v=1.06,t=1.2,g=.9,e=.4,m=1.5,d=.30)),('Si te comes el ^cuarto...',dict(fin=1,v=1.0,t=.8,g=.2,e=.2,crece=(-1,1.5),d=.44)),('viene !!Krampus.',dict(v=.86,t=.4,g=1.8,e=.5,hondo=(1,4),cueva=.16,alarga=(1,1.3),d=.48))],
 a2=[('Se va la ^luz.',dict(v=.98,t=.7,g=-.6,e=-.2,m=1.5,d=.34)),('Oyes las ^cadenas.',dict(v=.94,t=.6,g=-1.2,e=-.5,cueva=.08,d=.78)),('Y un ^toc, ^toc...',dict(fin=-1,v=.92,t=.4,g=-1.2,e=-.5,cueva=.14,d=.44)),('que suena ^dentro de !él.',dict(v=.88,t=.3,g=-1.6,e=-.7,cueva=.14,alarga=(4,1.3),tiembla=(4,.8,6.5),d=.52))],
 # Tuga, la abuela y el abuelo: el respiro
 b1=[('Yo soy ^Tuga,',dict(fin=-1,r=(2,-27),v=.98,t=.6,g=.6,alarga=(2,1.25),d=.20)),('y mi ^abuela hace unos polvorones tan !!secos que llevo tres días con el ^mismo.',dict(v=1.06,t=1.4,g=.8,e=.4,m=1.6,frena=(14,12,1.8),d=.40)),('Mi abuelo, por no hacerle un ^feo,',dict(fin=1,v=1.0,t=.8,g=-.2,e=.0,m=1.5,d=.22)),('se comió !!cuatro.',dict(v=.94,t=.6,g=.6,e=.2,crece=(-1,1.5),alarga=(2,1.25),d=.42))],
 b2=[('Krampus le arrancó el !!tejado,',dict(fin=1,v=1.08,t=1.4,g=2.2,e=.8,m=1.5,crece=(-1.5,2),alarga=(4,1.2),d=.18)),('le pegó un ^lametón...',dict(fin=-1,v=1.06,t=1.9,g=1.4,e=.6,m=1.4,d=.34)),('y en tres segundos era de ^^caramelo.',dict(v=1.0,t=1.2,g=.4,e=.2,m=1.6,alarga=(6,1.2),d=.44)),('Hace ^treinta años,',dict(fin=-1,v=.94,t=.6,g=-1.0,e=-.4,d=.24)),('y ella aún le pone el ^plato.',dict(v=.86,t=.3,g=-1.8,e=-.7,alarga=(6,1.3),d=.62))],
 # Turbo a toda velocidad... y el cuarto
 d1=[('Este año fue mi hermano ^^Turbo,',dict(fin=1,r=(0,-28),v=1.06,t=1.4,g=.8,e=.4,d=.14)),('que come tan rápido que perdió la ^^cuenta.',dict(v=1.18,t=1.4,g=1.0,e=.5,m=1.5,corre=(3,4),d=.36)),('Nos metimos debajo de la ^cama...',dict(fin=-1,v=1.0,t=.7,g=-1.4,e=-.5,m=1.5,d=.60)),('y la cama salió !!volando.',dict(v=1.04,t=1.8,g=2.8,e=1,alarga=(4,1.2),crece=(-2,1.5),d=.44))],
 # la persecucion: sin aliento
 e1=[('Turbo es el más ^^rápido del pueblo.',dict(r=(0,-27),v=1.18,t=1.5,g=1.3,e=.6,m=1.5,corre=(4,4),d=.26)),('Krampus, a !cuatro patas,',dict(fin=1,v=1.02,t=.8,g=1.2,e=.5,cueva=.08,d=.26)),('!!más.',dict(v=.94,t=.8,g=1.8,e=.6,cueva=.10,alarga=(0,1.25),d=.90))],
 e2=[('Cuando ^llegué, mi hermano ya era de ^caramelo,',dict(fin=-1,r=(1,-28),v=.92,t=.5,g=-1.2,e=-.5,m=1.5,alarga=(7,1.2),d=.34)),('así que me agarré a la !cadena.',dict(v=1.10,t=1.3,g=1.4,e=.6,crece=(-1.5,1.5),d=.44))],
 # la gigacueva: asombro
 f1=[('La montaña estaba ^^hueca.',dict(r=(0,-28),v=.94,t=1.4,g=.8,e=.3,m=1.6,cueva=.20,alarga=(3,1.4),d=.95))],
 f2=[('Había cascadas de ^^chocolate y un árbol de Navidad boca ^^abajo.',dict(v=1.03,t=1.6,g=.9,e=.5,m=1.65,cueva=.06,d=.42)),('Y los ^adornos...',dict(fin=1,v=.92,t=.6,g=-1.0,e=-.4,d=.50)),('eran !!vecinos.',dict(v=.86,t=.2,g=.2,e=-.1,cueva=.16,tiembla=(1,.9,6.5),alarga=(1,1.25),d=.95))],
 g1=[('Como soy tan ^lento,',dict(fin=1,r=(3,-28),v=.94,t=.6,g=-1.2,e=-.4,m=1.5,frena=(3,12,1.8),d=.22)),('me tomó por ^^uno y me ^colgó.',dict(v=1.04,t=1.6,g=.5,e=.3,m=1.7,d=.48))],
 # tres
 h1=[('Se cenó a ^^tres.',dict(r=(0,-28),v=.98,t=.8,g=.6,e=.2,m=1.5,d=.34)),('El último, mi ^hermano.',dict(v=.86,t=.3,g=-1.6,e=-.7,alarga=(3,1.3),tiembla=(3,.8,6),d=.52)),('Contó con los ^dedos...',dict(fin=-1,v=1.0,t=1.2,g=.0,e=.1,m=1.6,d=.36)),('y ^^paró.',dict(v=.96,t=1.0,g=.2,d=1.10))],
 h2=[('Y en su ^barriga sonó:',dict(v=.92,t=1.2,g=-.3,e=-.4,d=.30)),('^toc, ^toc, ^toc.',dict(v=1.0,t=1.2,g=.2,e=-.1,m=1.5,cueva=.10,d=.32)),('Muy ^^rápido.',dict(v=1.10,t=1.6,g=.8,e=.4,d=.34)),('El caramelo se ^deshace.',dict(v=1.02,t=1.2,g=.6,e=.3,d=.28)),('Turbo, ^^no.',dict(v=1.0,t=1.9,g=1.4,e=.6,m=1.7,alarga=(1,1.2),d=.46))],
 # la idea
 i1=[('¿Y por qué nunca se come ^^cuatro?',dict(r=(1,-28),v=1.04,t=1.6,g=.5,e=.3,m=1.7,crece=(-1,1),d=.42)),('Porque la norma ^también es para !!él.',dict(v=.98,t=1.0,g=1.4,e=.6,alarga=(6,1.35),d=.46))],
 i2=[('Y yo colgaba ^justo encima de su ^^boca,',dict(fin=1,r=(2,-28),v=1.06,t=1.4,g=.6,e=.3,m=1.6,d=.20)),('con mi polvorón de tres ^días.',dict(v=1.02,t=1.2,g=.4,e=.2,m=1.5,d=.44)),('Lo ^solté.',dict(v=.88,t=.6,g=-1.0,e=-.3,alarga=(1,1.3),d=.80))],
 i3=[('!!Cuatro.',dict(v=.86,t=.3,g=1.0,e=.2,hondo=(0,3),cueva=.12,d=.42)),('Apretó los ^labios.',dict(v=1.0,t=1.0,g=.2,e=.1,m=1.5,d=.36)),('^Aguantó.',dict(v=.94,t=1.0,g=-.4,m=1.6,alarga=(0,1.2),d=.38)),('Pero están tan !!secos...',dict(fin=1,r=(4,-28),v=1.08,t=1.8,g=1.4,e=.6,m=1.7,alarga=(3,1.25),d=.44)),('que se !relamió.',dict(v=.90,t=.6,g=.2,e=.0,alarga=(2,1.3),d=.50)),('Y en tres ^segundos,',dict(fin=1,v=.96,t=.8,g=.2,crece=(-1,1.5),d=.28)),('el de caramelo era ^^él.',dict(v=1.02,t=1.8,g=2.0,e=.8,m=1.6,alarga=(4,1.2),d=.50))],
 # salen todos
 j1=[('Salieron ^^todos.',dict(v=1.08,t=1.8,g=1.8,e=.8,m=1.5,d=.36)),('El último, mi ^abuelo.',dict(r=(1,-28),v=.90,t=.5,g=-1.0,e=-.4,m=1.5,d=.46)),('Mi abuela le puso el ^plato,',dict(fin=1,v=.94,t=.5,g=-1.0,e=-.4,d=.24)),('y él por fin se lo ^dijo:',dict(v=1.0,t=1.0,g=.0,crece=(-1,1),d=.44)),('«Están ^^secos.»',dict(voz='A',v=.94,t=1.2,g=.8,e=.2,m=1.5,d=.46)),('«Pues por ^secos estás !!aquí.»',dict(voz='B',v=1.06,t=1.4,g=1.6,e=.6,m=1.6,d=.80))],
 **FRASES_CORTO)
