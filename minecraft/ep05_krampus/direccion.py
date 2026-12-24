"""Direccion de la voz de «Krampus». Como se escribe: ver ep02_ojeras/direccion.py. La voz de Tuga es la misma de los otros videos.
El miedo, cerca del oido y despacio; la persecucion, sin aliento; y siempre un chiste justo despues del susto.
Escrita antes de tener la grabacion: al llegar, repasar los cortes (solo donde el narrador calla de verdad) y las respiraciones."""
GENERAL=dict(v=1.03,m=1.36,techo=3.4,garganta=.5,grave=.2,blando=.42,volumen=1.5,cresta=8.5,aire=.8,entrada=.12,baile=.16) # como en «Las doce uvas»
EQ=[(230,2.2,.9),(900,-1.2,1.),(3300,1.5,.8),(9500,-2)]
VOCES=dict(
 N=dict(f=1.30,piso=165,eq=EQ,eses=-13,compresion=1.4),                                              # Tuga
 A=dict(f=1.10,v=.98,eq=[(260,-1.5,1),(2600,3,.8),(7000,1.5)],eses=-12,compresion=1.4))              # el abuelo, a la mesa
CORO=[(.80,-7,.012,.99),(.90,-6,.005,1.01),(1.13,-6,.009,1.0),(1.26,-8,.020,.985)]
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../motor')); from cierre import FRASES_CIERRE
RESPIRA=[] # respiraciones de verdad de la grabacion (segundos): se buscan al llegar
FRENOS=() # ahi la musica se queda sin pilas con la voz (aqui, la musica ya se frena sola en mix.py)
TOC=dict(v=.92,t=.2,g=-1.0,e=-.5,cueva=.16,d=.34) # los golpes de dentro: casi un susurro, con eco
FRASES=dict(
 # la norma: alegre, hasta el cuarto; y luego, a oscuras
 a1=[('En este ^pueblo, en Navidad,',dict(v=1.02,t=1.0,g=.8,e=.3,m=1.45,d=.24)),('solo puedes comer !tres ^^dulces al día.',dict(v=1.06,t=1.2,g=.9,e=.4,m=1.5,d=.30))],
 a2=[('Si te comes el ^cuarto...',dict(v=1.0,t=.8,g=.2,e=.2,crece=(-1,1.5),d=.50)),('viene !!Krampus.',dict(v=.86,t=.4,g=1.8,e=.5,hondo=(1,4),cueva=.16,alarga=(1,1.3),d=.44))],
 a3=[('Primero se apagan las ^luces.',dict(v=.98,t=.7,g=-.6,e=-.2,m=1.5,d=.36)),('^Todas.',dict(v=.90,t=.5,g=-1.2,e=-.4,d=.46)),('Luego oyes las ^cadenas.',dict(v=.92,t=.6,g=-1.2,e=-.5,cueva=.08,d=.42)),('Y luego...',dict(v=.88,t=.4,g=-1.6,e=-.6,d=.50)),('^toc,',TOC),('^toc.',dict(TOC,g=-.4,d=.50))],
 a4=[('Pero no llama a la ^puerta.',dict(r=(1,-28),v=.96,t=.7,g=-1.0,e=-.3,m=1.5,d=.42)),('Suena ^dentro de !él.',dict(v=.84,t=.3,g=-1.8,e=-.7,cueva=.14,alarga=(3,1.3),tiembla=(3,.8,6.5),d=.60))],
 # el panadero: cada vez mas deprisa
 b1=[('El panadero se comió ^^cuatro.',dict(r=(1,-27),v=1.06,t=1.4,g=.8,e=.4,m=1.6,d=.26)),('Cerró la ^puerta.',dict(v=1.10,t=1.0,g=.6,e=.3,d=.20)),('Cerró las ^ventanas.',dict(v=1.14,t=1.4,g=1.0,e=.5,d=.28)),('Y Krampus le arrancó el !!tejado.',dict(v=1.0,t=1.4,g=2.4,e=.8,m=1.5,crece=(-1.5,2),alarga=(5,1.25),d=.44))],
 b2=[('Lo enganchó con la ^cadena.',dict(v=1.12,t=1.2,g=1.4,e=.7,d=.20)),('Le dio un !lametón.',dict(v=1.0,t=1.4,g=1.4,e=.5,m=1.7,d=.34)),('Y en tres segundos...',dict(v=.94,t=.6,g=.0,crece=(-1,1.5),d=.46)),('era de ^^caramelo.',dict(v=.96,t=1.4,g=.6,e=.3,m=1.6,alarga=(2,1.25),d=.44)),('Todavía estaba !gritando.',dict(v=.86,t=.4,g=-1.4,e=-.5,cueva=.10,tiembla=(2,.9,6.5),d=.56))],
 b3=[('Desde entonces, cuando se va la ^luz...',dict(v=.98,t=.6,g=-.6,e=-.2,m=1.5,d=.44)),('aquí no ^respira nadie.',dict(v=.86,t=.3,g=-2.0,e=-.8,alarga=(3,1.3),d=.60))],
 # Tuga, el polvoron y la abuela: el respiro
 c1=[('Yo soy ^Tuga.',dict(r=(2,-27),v=.96,t=.6,g=.6,alarga=(2,1.3),d=.32)),('Llevo tres días con el mismo ^polvorón.',dict(v=1.02,t=1.0,g=.3,e=.1,m=1.5,frena=(6,12,1.6),d=.40)),('Los hace mi ^^abuela.',dict(v=1.06,t=1.4,g=.5,e=.3,d=.30)),('Están tan !!secos que te pasas una hora ^relamiéndote.',dict(v=1.08,t=1.4,g=1.2,e=.5,m=1.6,d=.44))],
 c2=[('Mi abuelo se comió !!cuatro.',dict(r=(1,-28),v=.96,t=.6,g=.4,e=.1,crece=(-1,1.5),alarga=(4,1.25),d=.48)),('Por no hacerle un ^feo.',dict(v=.90,t=1.0,g=-1.0,e=-.3,m=1.6,d=.52)),('De eso hace ^treinta años.',dict(v=.90,g=-1.2,e=-.4,d=.40)),('Y ella todavía le pone el ^plato.',dict(v=.84,t=.3,g=-2.0,e=-.7,alarga=(6,1.3),d=.80))],
 # Turbo a toda velocidad... y el cuarto
 d1=[('Y este año...',dict(r=(0,-28),v=1.0,t=.7,g=.0,crece=(-1,1),d=.38)),('^^Turbo.',dict(v=1.04,t=1.6,g=1.0,e=.4,d=.30)),('Come tan rápido que no le da tiempo a ^contar.',dict(v=1.18,t=1.4,g=1.0,e=.5,m=1.5,corre=(4,4),d=.30)),('^Uno, ^dos, ^tres...',dict(v=1.0,t=1.4,g=.6,e=.3,m=1.6,d=.50)),('!!cuatro.',dict(v=.88,t=.2,g=.2,e=.0,alarga=(0,1.35),d=.50))],
 d2=[('Se apagaron las ^luces.',dict(v=.96,t=.5,g=-1.0,e=-.4,m=1.5,d=.36)),('Nos metimos debajo de la ^cama.',dict(v=1.02,t=.8,g=-1.2,e=-.4,m=1.5,d=.46)),('^Toc.',TOC),('^Toc.',dict(TOC,d=.50)),('Silencio.',dict(v=.84,t=.3,g=-2.4,e=-.9,d=.60)),('Y la cama...',dict(v=.94,t=.6,g=-1.0,e=-.2,crece=(-1,1.5),d=.44)),('salió !!volando.',dict(v=1.04,t=1.8,g=3.0,e=1,alarga=(1,1.2),d=.46))],
 # la persecucion: sin aliento
 e1=[('Turbo echó a ^^correr.',dict(r=(0,-27),v=1.16,t=1.6,g=1.6,e=.7,m=1.5,d=.20)),('Es el más ^rápido del pueblo.',dict(v=1.16,t=1.4,g=1.2,e=.6,m=1.5,corre=(3,4),d=.32)),('Krampus...',dict(v=.92,t=.3,g=.4,e=.1,d=.42)),('es !!más rápido.',dict(v=1.02,t=1.0,g=2.0,e=.8,cueva=.08,d=.42))],
 e2=[('Un !!lametón.',dict(v=.98,t=1.4,g=1.4,e=.5,d=.44)),('Y mi hermano era de ^caramelo.',dict(v=.86,t=.4,g=-1.4,e=-.6,m=1.5,alarga=(5,1.25),d=.56)),('Yo llegué ^tarde.',dict(v=.94,t=.4,g=-.8,e=-.3,frena=(2,12,1.7),d=.40)),('Como ^siempre.',dict(v=.86,t=.3,g=-1.8,e=-.7,d=.52)),('Solo pude agarrarme a la !cadena.',dict(v=1.08,t=1.2,g=1.4,e=.6,crece=(-1.5,1.5),d=.46))],
 # la gigacueva: asombro
 f1=[('Subió la ^montaña.',dict(r=(0,-28),v=1.02,t=.8,g=.4,e=.2,d=.36)),('Y la montaña...',dict(v=.94,t=.6,g=-.6,crece=(-1,1.5),d=.50)),('estaba ^^hueca.',dict(v=.88,t=1.6,g=1.2,e=.4,m=1.6,cueva=.20,alarga=(1,1.4),d=1.30))],
 f2=[('Había cascadas de ^^chocolate.',dict(v=1.0,t=1.6,g=1.0,e=.5,m=1.6,cueva=.08,d=.36)),('Y del techo colgaba un árbol de ^Navidad.',dict(v=1.04,t=1.2,g=.8,e=.4,m=1.5,d=.32)),('Boca ^^abajo.',dict(v=.96,t=1.6,g=.4,e=.2,m=1.8,d=.46)),('Me acerqué a mirar los ^adornos...',dict(v=.94,t=.6,g=-1.0,e=-.4,d=.56)),('Eran !!vecinos.',dict(v=.84,t=.2,g=.2,e=-.1,cueva=.16,tiembla=(1,.9,6.5),alarga=(1,1.25),d=.60))],
 # quieto
 g1=[('Entonces se !!giró.',dict(v=1.02,t=1.2,g=1.4,e=.6,d=.46)),('Así que me quedé ^quieto.',dict(v=.92,t=.5,g=-1.6,e=-.6,m=1.4,d=.40)),('Es lo que mejor se me ^^da.',dict(v=1.0,t=1.6,g=.0,e=.1,m=1.7,d=.46)),('Me ^miró.',dict(v=.92,t=.4,g=-1.6,e=-.6,d=.40)),('Me ^olió.',dict(v=.90,t=.6,g=-2.0,e=-.7,d=.44)),('Creyó que era un ^^adorno.',dict(v=1.04,t=1.6,g=.4,e=.3,m=1.6,d=.36)),('Y me ^colgó.',dict(v=1.0,t=1.4,g=.4,e=.2,m=1.8,d=.50))],
 # tres
 h1=[('Cada Navidad se come ^tres.',dict(r=(0,-28),v=.96,t=.6,g=-.4,e=-.1,d=.34)),('!!Enteros.',dict(v=.94,t=.8,g=1.0,e=.3,alarga=(0,1.25),d=.40)),('Se comió ^uno.',dict(v=1.0,t=.8,g=.2,e=.2,d=.32)),('Se comió ^^otro.',dict(v=1.0,t=1.4,g=.6,e=.3,d=.36)),('Y el tercero...',dict(v=.92,t=.5,g=-.4,crece=(-.5,1),d=.52)),('era mi ^hermano.',dict(v=.82,t=.3,g=-1.8,e=-.8,alarga=(2,1.3),tiembla=(2,.8,6),d=.80))],
 h2=[('Contó con los ^dedos.',dict(v=1.0,t=1.2,g=.0,e=.1,m=1.6,d=.40)),('Y ^paró.',dict(v=.94,t=.8,g=-.4,d=.44)),('Nunca se come !!cuatro.',dict(v=.96,t=.8,g=.8,e=.3,d=.44)),('Se tumbó a ^dormir.',dict(v=.98,t=.8,g=-.4,e=-.1,m=1.5,d=.34)),('Con la boca ^^abierta.',dict(v=.98,t=1.8,g=.6,e=.3,m=1.7,d=.46))],
 h3=[('Y sonó su ^barriga.',dict(v=.92,t=.6,g=-1.2,e=-.4,d=.44)),('^Toc, ^toc, ^toc, ^toc, ^toc.',dict(v=1.12,t=1.0,g=-.4,e=-.1,m=1.5,cueva=.10,d=.40)),('Muy ^rápido.',dict(v=1.10,t=1.4,g=.4,e=.3,d=.38)),('Era !!Turbo.',dict(v=1.04,t=2.0,g=2.4,e=.9,alarga=(1,1.2),d=.44)),('El caramelo se ^deshace.',dict(v=1.02,t=1.2,g=.6,e=.3,d=.30)),('La gente, ^^no.',dict(v=.98,t=1.8,g=.8,e=.4,m=1.7,d=.50))],
 # la idea
 i1=[('Y ahí me llegó una ^^idea.',dict(r=(1,-28),v=1.06,t=2.3,g=1.0,e=.5,crece=(-1.5,1.5),d=.38)),('¿Por qué nunca se come ^^cuatro?',dict(v=1.02,t=1.4,g=.4,e=.3,m=1.7,d=.44)),('Porque la norma...',dict(v=.94,t=.6,g=-.2,crece=(-1,1),d=.46)),('también es para !!él.',dict(v=.96,t=1.0,g=1.6,e=.6,alarga=(3,1.35),d=.50))],
 i2=[('Yo estaba colgado ^justo encima de su ^^boca.',dict(v=1.04,t=1.4,g=.6,e=.3,m=1.6,d=.38)),('Y llevaba tres días con el mismo ^polvorón.',dict(v=1.02,t=1.2,g=.4,e=.2,m=1.5,d=.46)),('Lo ^solté.',dict(v=.88,t=.6,g=-1.0,e=-.3,alarga=(1,1.3),d=.90))],
 i3=[('!!Cuatro.',dict(v=.86,t=.3,g=1.0,e=.2,hondo=(0,3),cueva=.12,d=.50)),('Abrió los ^ojos.',dict(v=.92,t=.5,g=-1.0,e=-.4,d=.42)),('^Tosió.',dict(v=1.0,t=1.2,g=.4,e=.2,d=.40)),('Intentó no ^hacerlo.',dict(v=1.02,t=1.2,g=.3,e=.2,m=1.6,d=.40)),('Pero es que están muy !!secos.',dict(v=1.08,t=1.8,g=1.4,e=.6,m=1.7,alarga=(5,1.25),d=.44)),('Y se !relamió.',dict(v=.88,t=.6,g=.2,e=.0,alarga=(2,1.3),d=.56))],
 i4=[('Primero se apagaron sus ^ojos.',dict(v=.94,t=.5,g=-.8,e=-.3,m=1.5,d=.36)),('Luego callaron las ^cadenas.',dict(v=.92,t=.6,g=-.6,e=-.2,m=1.5,d=.42)),('Y en tres segundos...',dict(v=.94,t=.8,g=.2,crece=(-1,1.5),d=.48)),('Krampus era de ^^caramelo.',dict(v=1.0,t=1.8,g=2.0,e=.8,m=1.6,d=.52))],
 # salen todos
 j1=[('^Toc, ^toc.',dict(v=1.0,t=.8,g=-.6,e=-.2,cueva=.10,d=.40)),('!!¡Crac!',dict(v=1.0,t=1.8,g=3.0,e=1,d=.32)),('Salieron ^^todos.',dict(v=1.06,t=1.8,g=1.8,e=.8,m=1.5,d=.34)),('A los del árbol los mojamos en ^chocolate.',dict(v=1.08,t=1.2,g=.6,e=.3,m=1.5,d=.32)),('Como ^^churros.',dict(v=1.0,t=1.8,g=.8,e=.4,m=1.7,d=.46))],
 j2=[('El último en salir fue mi ^abuelo.',dict(r=(1,-28),v=.90,t=.5,g=-1.0,e=-.4,m=1.5,d=.52)),('Mi abuela no dijo ^nada.',dict(v=.86,t=.3,g=-1.8,e=-.6,d=.48)),('Le puso el ^plato.',dict(v=.88,t=.5,g=-1.4,e=-.5,alarga=(3,1.25),d=.50)),('Se comió ^^tres.',dict(v=1.04,t=1.6,g=.6,e=.3,m=1.6,d=.40)),('Y por fin se atrevió a ^decírselo:',dict(v=1.0,t=1.0,g=.0,crece=(-1,1),d=.50)),('«Están ^^secos.»',dict(voz='A',v=.94,t=1.2,g=.8,e=.2,m=1.5,d=.66))],
 # en el parque
 k1=[('Ahora Krampus está en el ^parque.',dict(r=(0,-27),v=1.04,t=1.2,g=.8,e=.4,m=1.5,d=.32)),('De ^caramelo.',dict(v=1.0,t=1.2,g=.4,e=.2,m=1.6,d=.38)),('Y hay una norma ^nueva:',dict(v=1.02,t=1.0,g=.4,e=.2,d=.34)),('prohibido !!chuparlo.',dict(v=.98,t=1.4,g=1.6,e=.6,m=1.6,d=.48)),('Porque el caramelo se ^deshace...',dict(v=.90,t=.4,g=-1.2,e=-.5,m=1.5,d=.56)),('Y el alcalde ya lleva !!tres.',dict(v=.98,t=1.6,g=1.0,e=.4,m=1.7,alarga=(5,1.35),d=.90))],
 **FRASES_CIERRE)
