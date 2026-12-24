"""Direccion de la voz de «Los desaparecidos». Como se escribe: ver ep02_ojeras/direccion.py. La voz de Tuga es la misma (la que aprobo el usuario).
Los tramos estan partidos donde el narrador calla de verdad."""
GENERAL=dict(v=1.03,m=1.36,techo=3.4,garganta=.5,grave=.2,blando=.42,volumen=1.5,cresta=8.5,aire=.8,entrada=.12,baile=.16) # m y techo: mas melodia que en «El Ojeras», siempre hacia arriba (correccion del canal: «le falta vida, en algunas frases suena soso»). garganta: la mitad de esa melodia no encoge la garganta; si no, las vocales se deforman y se entiende peor
EQ=[(230,2.2,.9),(900,-1.2,1.),(3300,1.5,.8),(9500,-2)]
VOCES=dict(
 N=dict(f=1.30,piso=165,eq=EQ,eses=-13,compresion=1.4),                                              # Tuga
 P=dict(f=1.04,v=1.02,eq=[(260,-1.5,1),(2600,2.5,.8),(7000,1.5)],eses=-12,compresion=1.4,cueva=.05), # el panadero: senor grande, dentro de su obrador
 B=dict(f=1.52,v=1.0,piso=195,eq=[(300,-1.5,1),(2600,2,.8),(9500,-2)],eses=-12,compresion=1.4))      # la abuela, imitada por Tuga
CORO=[(.80,-7,.012,.99),(.90,-6,.005,1.01),(1.13,-6,.009,1.0),(1.26,-8,.020,.985)]
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../motor')); from cierre import FRASES_CIERRE
RESPIRA=[(6.61,6.78),(16.87,17.09),(30.89,31.14),(59.94,60.20),(67.58,67.79)] # respiraciones de verdad que hay en la grabacion
FRENOS=('c2','f4') # ahi la musica se queda sin pilas con la voz
FRASES=dict(
 # la norma: intriga; y la voz tambien desaparece
 a1=[('En este ^pueblo, si no te comes las doce uvas...',dict(v=1.02,t=.9,g=.8,e=.3,m=1.45,d=.34)),('!desapareces.',dict(v=.86,t=.4,g=1.4,e=.2,crece=(2,-6),cueva=.22,alarga=(0,1.35),d=.42))],
 a2=[('Suena la última campanada',dict(v=1.04,t=.6,g=.2,e=.2,crece=(-2,1.5),d=.26)),('y...',dict(v=.92,t=1.4,g=.4,e=.2,alarga=(0,1.5),d=.34)),('^¡puf!',dict(v=1.0,t=1.4,g=2.4,e=.7,cueva=.12,corre=(0,7),d=.46)),('Solo queda tu ^plato.',dict(v=.92,t=0.6,g=-1.0,e=-.3,d=.36,m=1.7)),('Con una ^^uva.',dict(v=.86,t=.6,g=-1.4,e=-.4,alarga=(2,1.4),d=.50))],
 a3=[('Nadie sabe a !dónde ^van.',dict(r=(0,-28),v=.96,t=1.0,g=-.2,m=1.7,d=.40)),('El ^alcalde dice que a la Luna.',dict(v=1.10,t=1.2,g=.7,e=.4,corre=(5,6),d=.32)),('Mi abuela,',dict(v=1.06,t=1.0,g=.3,e=.2,d=.22)),('que a ^Benidorm.',dict(voz='B',v=1.0,t=.6,g=.6,e=.3,tiembla=(0,.6,6),d=.48))],
 a4=[('Pero ya van ^diecisiete...',dict(r=(1,-28),v=.98,t=.4,g=.2,d=.44)),('y no ha vuelto !ninguno.',dict(v=.86,g=-1.6,e=-.5,alarga=(4,1.35),cueva=.08,d=.64))],
 # cosas raras: en voz baja, contando un secreto... y se le escapa el susto
 b1=[('Y desde entonces pasan cosas ^^raras.',dict(r=(4,-28),v=.96,t=.6,g=-.2,tiembla=(5,.9,6.5),d=.44))],
 b2=[('La panadería lleva ^diez años cerrada...',dict(v=1.02,t=1.2,m=1.7,d=.42)),('y ^huele a ^^pan.',dict(v=.90,t=1.0,g=-.8,e=-.3,alarga=(3,1.45),d=.50))],
 b3=[('El columpio se mueve ^solo.',dict(v=.88,t=.2,g=-1.6,e=-.5,cueva=.10,alarga=(4,1.45),d=.54))],
 b4=[('El Reloj mira a sitios donde no hay !nadie.',dict(v=.94,t=0.7,g=-1.0,e=-.4,m=1.6,crece=(1,-2),d=.52))],
 b5=[('Y una mañana apareció una ^^nota.',dict(r=(3,-28),v=1.06,t=1.6,g=.4,e=.3,m=1.5,crece=(-1,1.5),d=.36)),('El alcalde la !!quemó sin leerla.',dict(v=1.12,t=1.3,g=1.8,e=.7,m=1.5,d=.36)),('Por si ^acaso.',dict(v=.90,t=1.7,g=-.8,e=-.1,d=.50,m=1.6))],
 # los hermanos: uno corre y el otro se queda sin pilas
 c1=[('Mi hermano ^Turbo se come las doce en dos segundos.',dict(r=(2,-27),v=1.10,t=.8,g=1.4,e=.7,corre=(2,7),d=.42))],
 c2=[('Yo soy ^Tuga.',dict(v=.94,t=.4,g=.5,alarga=(2,1.3),d=.34)),('Y en doce campanadas...',dict(v=1.04,t=.8,g=.2,e=.1,d=.36)),('me da tiempo a tres.',dict(v=.98,t=.4,frena=(4,12,1.9),d=.48))],
 c3=[('Así que Turbo me mueve la ^boca con las manos.',dict(r=(1,-28),v=1.06,t=2.0,g=.7,e=.4,tiembla=(6,1.6,5.5),d=.48))],
 d1=[('Hasta que un año se me ^^cayó una uva.',dict(r=(0,-28),v=1.02,t=1.0,g=.6,e=.4,m=1.5,crece=(-1,1),d=.40))],
 d2=[('^Turbo !salió a por ella. Y volvió...',dict(v=1.12,t=2.2,g=1.5,e=.8,d=.46,m=1.5)),('un segundo tarde.',dict(v=.94,g=-.4,frena=(2,12,2.0),d=.72))],
 d3=[('Cerré los ojos.',dict(v=.84,g=-2.2,e=-.6,d=.62)),('Los ^abrí.',dict(v=.92,t=.6,g=-1.0,e=-.3,d=.46)),('Y yo seguía ^^allí.',dict(v=.92,t=1.0,g=-.2,d=.56))],
 d4=[('Los que habían desaparecido...',dict(r=(4,-27),v=.92,t=.3,g=-.6,e=-.2,d=.52)),('eran !todos !los !demás.',dict(v=.84,t=.8,g=1.8,e=.5,cueva=.14,alarga=(3,1.3),d=.95))],
 # el otro lado: cada vez mas bajito, y de repente el olor
 e1=[('La misma plaza.',dict(v=.92,t=.3,g=-.8,e=-.3,cueva=.08,d=.36)),('Las mismas mesas.',dict(v=.90,g=-1.2,e=-.4,cueva=.10,d=.42)),('Y ^nadie.',dict(v=.80,g=-2.2,e=-.6,cueva=.16,alarga=(1,1.35),d=.70))],
 e2=[('Entonces...',dict(v=.96,t=.6,g=-.4,e=-.1,d=.46)),('^^olí a ^^pan.',dict(v=1.04,t=1.5,g=.9,e=.4,d=.52))],
 e3=[('«¡Ha vuelto ^!otro!»,',dict(voz='P',v=1.0,t=.8,g=2.6,e=.9,m=1.45,d=.20)),('gritó el panadero.',dict(v=1.12,t=1.6,g=.2,e=.2,d=.26,m=1.8)),('«¡Hace ^diez años que desapareció el pueblo !entero!»',dict(voz='P',v=1.06,t=.5,g=1.6,e=.7,m=1.5,d=.40))],
 e4=[('«No...',dict(v=.88,t=.6,g=-.5,e=-.1,d=.42)),('desapareciste ^^tú.»',dict(v=.96,t=.9,g=.2,e=.1,m=1.5,d=.46)),('^«¿Yo?',dict(voz='P',v=.94,t=1.4,g=1.2,e=.5,alarga=(0,1.4),d=.34)),('¡Si yo no me he movido de ^aquí!»',dict(voz='P',v=1.08,t=.8,g=1.8,e=.7,m=1.5,d=.60))],
 e5=[('Y era ^verdad.',dict(v=.90,t=0.9,g=-.6,e=-.1,d=.42,m=1.6)),('No se iban a !ningún sitio.',dict(r=(4,-28),v=1.0,t=.5,d=.38)),('Estaban !!aquí, a nuestro ^lado.',dict(v=.88,t=.4,g=-.4,e=-.2,cueva=.10,d=.48)),('Y ^solo los veía el Reloj.',dict(v=.92,t=0.5,g=-.8,e=-.2,cueva=.16,alarga=(5,1.35),d=.56,m=1.7))],
 e6=[('La nota era de ^^ellos.',dict(v=1.04,t=1.1,g=.4,e=.3,d=.34)),('Ponía:',dict(v=1.0,t=.5,d=.26)),('«¿Dónde ^^estáis?».',dict(v=.84,t=1.0,g=-1.6,e=-.6,cueva=.30,alarga=(1,1.3),d=.46)),('Y ardió ^^sola.',dict(v=1.02,t=2.0,g=.4,e=.3,d=.48,m=1.9))],
 e7=[('Pensaban que los fantasmas...',dict(v=.94,t=.6,g=-.6,e=-.2,tiembla=(3,.9,6.5),d=.54)),('éramos !nosotros.',dict(v=.84,t=.7,g=.9,e=.3,cueva=.14,alarga=(1,1.3),d=.85))],
 # un ano alli: el remolino corre como Turbo
 f1=[('Pasé un ^año con ellos.',dict(r=(2,-27),v=1.04,t=.8,g=.2,e=.2,d=.36)),('Y cada noche, un ^remolino recorría la plaza.',dict(v=1.04,t=.6,g=.5,e=.3,corre=(4,5.5),d=.44)),('Era ^Turbo...',dict(v=.88,t=.4,g=-.8,e=-.3,d=.50)),('buscándome.',dict(v=.82,g=-2.0,e=-.7,alarga=(0,1.25),d=.80))],
 f2=[('Le escribí ^^doce notas.',dict(v=1.06,t=1.1,g=.5,e=.3,d=.34)),('El alcalde quemó las !!doce.',dict(v=1.12,t=1.2,g=1.8,e=.7,m=1.5,d=.50))],
 f3=[('Llegó ^otra Nochevieja.',dict(r=(1,-28),v=1.02,t=.7,g=.2,e=.1,d=.38)),('Sacaron las uvas, temblando.',dict(v=.98,t=.6,g=-.2,tiembla=(3,1.5,7.5),d=.42)),('«Come.',dict(voz='P',v=.94,t=.3,g=-.6,e=-.3,d=.32)),('Que si no, ^desapareces.»',dict(voz='P',v=.92,g=-.9,e=-.4,tiembla=(3,.8,7),d=.50))],
 f4=[('Pero sin ^Turbo...',dict(v=.88,t=0.4,g=-1.0,e=-.4,d=.46,m=1.7)),('yo no paso de tres.',dict(v=.96,g=-.3,frena=(4,10,1.7),d=.50))],
 # la idea: se va animando
 f5=[('Y ahí me llegó una ^^idea.',dict(v=1.08,t=2.5,g=1.0,e=.5,m=1.6,crece=(-1.5,1.5),d=.38)),('La tuve en ^marzo.',dict(v=.92,t=1.1,g=-.4,d=.56,m=1.9))],
 f6=[('Si ya has desaparecido...',dict(v=1.0,t=.6,g=.1,e=.1,d=.46)),('¿qué pasa si desapareces ^^otra vez?',dict(v=1.04,t=1.8,g=1.0,e=.5,m=2.0,d=.64))],
 f7=[('Llevaban ^diez años comiéndose las uvas.',dict(r=(3,-28),v=1.06,t=.8,g=.4,e=.3,d=.40)),('Por !!miedo.',dict(v=.84,t=.2,g=-.8,e=-.3,alarga=(1,1.35),d=.50)),('Y por ^eso no ^volvían.',dict(v=1.02,t=1.1,g=1.0,e=.5,d=.52))],
 f8=[('Sonaron las !doce.',dict(v=.95,t=.9,g=.5,cueva=.14,alarga=(2,1.3),d=.50)),('Y !!nadie se comió la última ^uva.',dict(v=.90,t=.8,g=.3,e=.2,crece=(-1,2),d=1.20))],
 # de vuelta: grita el pueblo entero... menos uno
 g1=[('¡Feliz ^año!',dict(v=1.04,t=1.4,g=2.8,e=1,coro=CORO,d=.26)),('^¡Volvimos!',dict(v=.98,t=1.4,g=2.8,e=1,coro=CORO,d=.38)),('Mi abuela nos preguntó qué tal en ^^Benidorm.',dict(r=(0,-28),v=1.10,t=2.3,g=.6,e=.4,m=1.5,d=.48))],
 g2=[('Por fin estábamos ^^todos.',dict(v=1.02,t=1.0,g=.7,e=.4,d=.44)),('Todos...',dict(v=.86,t=.2,g=-.8,e=-.3,d=.54)),('menos !uno.',dict(v=.82,g=-2.0,e=-.6,d=.95))],
 g3=[('En el sitio de ^Turbo solo había un plato.',dict(v=.88,g=-1.6,e=-.5,d=.48)),('Con una ^uva.',dict(v=.82,g=-1.8,e=-.6,d=.85))],
 g4=[('El que se come doce en ^dos segundos...',dict(r=(3,-27),v=1.12,t=2.1,g=.6,e=.3,m=1.7,d=.50)),('se había dejado ^^una.',dict(v=.84,t=.5,g=-1.0,e=-.4,alarga=(3,1.3),d=.50)),('Para ir a ^buscarme.',dict(v=.82,t=.3,g=-2.0,e=-.6,d=1.25))],
 # la espera, y el abrazo
 h1=[('Le dejé una ^nota.',dict(v=1.0,t=1.6,g=.1,d=.38,m=2.0)),('Esta vez no la quemó ^^nadie.',dict(v=1.06,t=1.1,g=.6,e=.3,m=1.5,d=.50))],
 h2=[('Y le esperé un año ^^entero, en el columpio.',dict(r=(2,-28),v=.92,t=.5,g=-.3,m=1.5,d=.48)),('El de al ^lado...',dict(v=.90,t=.3,g=-1.2,e=-.4,d=.50)),('se movía ^^solo.',dict(v=.82,t=.5,g=-1.8,e=-.6,alarga=(2,1.4),cueva=.08,d=1.10))],
 h3=[('Esa Nochevieja,',dict(r=(4,-28),v=1.04,t=1.0,g=.3,e=.2,d=.26)),('la boca me la movió mi ^abuela.',dict(v=1.04,t=2.0,g=.7,e=.4,tiembla=(1,1.4,4.5),d=.50,m=1.5))],
 h4=[('Y a las doce y un ^segundo...',dict(v=.98,t=.8,crece=(-2,1.5),d=.60)),('^^apareció.',dict(v=.96,t=1.9,g=2.4,e=.8,d=.90))],
 h5=[('Y por una vez, se lo dije ^^yo:',dict(v=.96,t=.6,g=-.3,d=.48)),('«Has ^tardado.»',dict(v=.84,t=.3,g=-1.4,e=-.5,d=1.55))],
 **FRASES_CIERRE)
