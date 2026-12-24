"""Direccion de la voz de «Los desaparecidos». Como se escribe: ver ep02_ojeras/direccion.py. La voz de Tuga es la misma (la que aprobo el usuario).
Pendiente de la grabacion: los tramos estan partidos donde lo logico es que el narrador calle; si en alguno no calla, interpreta.py avisa y se junta. RESPIRA se rellena con sus respiraciones."""
GENERAL=dict(v=1.03,m=1.22,grave=.2,blando=.42,volumen=1.5,cresta=8.5,aire=.8,entrada=.12,baile=.16)
EQ=[(230,2.2,.9),(900,-1.2,1.),(3300,1.5,.8),(9500,-2)]
VOCES=dict(
 N=dict(f=1.30,piso=165,eq=EQ,eses=-13,compresion=1.4),                                              # Tuga
 P=dict(f=1.04,v=1.02,eq=[(260,-1.5,1),(2600,2.5,.8),(7000,1.5)],eses=-12,compresion=1.4,cueva=.05)) # el panadero: senor grande, dentro de su obrador
CORO=[(.80,-7,.012,.99),(.90,-6,.005,1.01),(1.13,-6,.009,1.0),(1.26,-8,.020,.985)]
RESPIRA=[]
FRENOS=('c2','f4') # ahi la musica se queda sin pilas con la voz
FRASES=dict(
 # la norma: la voz tambien desaparece
 a1=[('En este ^pueblo, si no te comes las doce uvas...',dict(v=1.0,g=.6,e=.2,d=.30)),('!desapareces.',dict(v=.92,t=.2,g=1.0,e=.1,crece=(1.5,-5),cueva=.16,d=.40))],
 a2=[('Suena la última campanada y...',dict(v=1.02,t=.2,e=.1,crece=(-1,1.5),d=.30)),('^¡puf!',dict(v=1.0,t=1.0,g=1.5,e=.4,cueva=.10,d=.36)),('Solo queda tu plato.',dict(v=.96,t=-.1,g=-.6,e=-.2,d=.34)),('Con una ^uva.',dict(v=.92,g=-.5,e=-.2,d=.44))],
 a3=[('Nadie sabe a dónde ^van.',dict(v=1.0,t=.2,d=.32)),('El alcalde dice que a la ^Luna.',dict(v=1.06,t=.6,g=.3,e=.2,d=.28)),('Mi abuela, que a ^Benidorm.',dict(v=1.04,t=.6,g=.4,e=.2,d=.44))],
 a4=[('Pero ya van diecisiete...',dict(v=.98,d=.36)),('y no ha vuelto !ninguno.',dict(v=.92,t=-.3,g=-.8,e=-.3,d=.50))],
 # cosas raras: en voz baja, contando un secreto
 b1=[('Y desde entonces pasan cosas ^raras.',dict(v=.98,t=.1,e=-.1,d=.40))],
 b2=[('La panadería lleva diez años cerrada...',dict(v=.98,t=.1,e=-.1,d=.38)),('y huele a ^pan.',dict(v=.94,t=.2,g=-.4,e=-.2,d=.42))],
 b3=[('El columpio se mueve ^solo.',dict(v=.94,g=-.6,e=-.3,d=.46))],
 b4=[('El Reloj mira a sitios donde no hay !nadie.',dict(v=.96,g=-.6,e=-.3,d=.46))],
 b5=[('Y una mañana apareció una ^nota.',dict(v=1.0,t=.2,d=.36)),('El alcalde la !quemó sin leerla.',dict(v=1.06,t=.5,g=.8,e=.4,d=.30)),('Por si acaso.',dict(v=.98,t=.3,d=.46))],
 # los hermanos
 c1=[('Mi hermano Turbo se come las doce en dos segundos.',dict(v=1.04,t=.4,g=.8,e=.5,corre=(2,5.5),d=.38))],
 c2=[('Yo soy ^Tuga.',dict(v=.98,g=.4,d=.30)),('Y en doce campanadas...',dict(v=1.02,t=.2,d=.32)),('me da tiempo a tres.',dict(v=.98,t=.2,frena=(4,9,1.6),d=.42))],
 c3=[('Así que Turbo me mueve la ^boca con las manos.',dict(v=1.05,t=.6,g=.3,e=.2,d=.46))],
 d1=[('Hasta que un año se me ^cayó una uva.',dict(v=1.0,t=.3,g=.2,e=.2,d=.36))],
 d2=[('^Turbo salió a por ella.',dict(v=1.12,t=.7,g=.8,e=.5,d=.26)),('Y volvió...',dict(v=.98,t=.1,d=.38)),('un segundo tarde.',dict(v=.96,frena=(2,12,1.9),d=.60))],
 d3=[('Cerré los ojos.',dict(v=.90,t=-.3,g=-1.4,e=-.5,d=.55)),('Los abrí.',dict(v=.92,g=-1.0,e=-.4,d=.42)),('Y yo seguía ^allí.',dict(v=.94,t=.2,g=-.5,e=-.2,d=.50))],
 d4=[('Los que habían desaparecido...',dict(v=.94,g=-.5,e=-.2,d=.42)),('eran !todos !los !demás.',dict(v=.90,t=.2,g=.9,e=.3,cueva=.08,d=.85))],
 # el otro lado
 e1=[('La misma plaza.',dict(v=.94,g=-.6,e=-.3,d=.32)),('Las mismas mesas.',dict(v=.94,g=-.7,e=-.3,d=.36)),('Y ^nadie.',dict(v=.88,g=-1.4,e=-.5,cueva=.10,d=.60))],
 e2=[('Entonces...',dict(v=.94,g=-.6,e=-.2,d=.42)),('olí a ^pan.',dict(v=.98,t=.5,g=.1,d=.50))],
 e3=[('«¡Ha vuelto ^!otro!»,',dict(voz='P',v=1.0,t=.6,g=2.0,e=.8,d=.18)),('gritó el panadero.',dict(v=1.08,g=-.3,d=.24)),('«¡Hace diez años que desapareció el pueblo !entero!»',dict(voz='P',v=1.02,g=1.0,e=.5,d=.36))],
 e4=[('«No...',dict(v=.94,g=-.3,e=-.1,d=.36)),('desapareciste ^tú.»',dict(v=.98,t=.3,d=.40)),('^«¿Yo?',dict(voz='P',v=1.0,t=.8,g=.6,e=.3,d=.30)),('¡Si yo no me he movido de ^aquí!»',dict(voz='P',v=1.04,g=1.0,e=.5,d=.55))],
 e5=[('Y era ^verdad.',dict(v=.94,g=-.4,e=-.1,d=.36)),('No se iban a ningún sitio.',dict(v=.98,d=.34)),('Estaban !aquí, a nuestro lado.',dict(v=.92,t=.1,g=-.2,e=-.2,cueva=.07,d=.42)),('Y solo los veía el ^Reloj.',dict(v=.96,g=-.3,e=-.1,d=.48))],
 e6=[('La nota era de ^ellos.',dict(v=.98,t=.2,d=.30)),('Ponía:',dict(v=1.0,d=.24)),('«¿Dónde ^estáis?».',dict(v=.90,t=.4,g=-1.0,e=-.5,cueva=.22,d=.40)),('Y ardió ^sola.',dict(v=1.0,t=.4,g=.3,e=.2,d=.44))],
 e7=[('Pensaban que los fantasmas...',dict(v=.94,g=-.7,e=-.3,d=.46)),('éramos !nosotros.',dict(v=.90,t=.3,g=.3,e=.1,cueva=.10,d=.75))],
 # un ano alli
 f1=[('Pasé un año con ellos.',dict(v=1.0,t=.2,d=.34)),('Y cada noche, un ^remolino recorría la plaza.',dict(v=1.0,t=.2,g=.2,e=.1,d=.36)),('Era ^Turbo...',dict(v=.92,g=-.7,e=-.3,d=.44)),('buscándome.',dict(v=.86,t=-.2,g=-1.5,e=-.6,d=.70))],
 f2=[('Le escribí ^doce notas.',dict(v=1.0,t=.3,d=.32)),('El alcalde quemó las !doce.',dict(v=1.02,t=.5,g=.7,e=.4,d=.46))],
 f3=[('Llegó otra Nochevieja.',dict(v=1.0,d=.34)),('Sacaron las uvas, ^temblando.',dict(v=.96,g=-.3,e=-.1,d=.38)),('«Come.',dict(voz='P',v=.96,g=-.6,e=-.3,d=.28)),('Que si no, ^desapareces.»',dict(voz='P',v=.96,g=-.7,e=-.3,d=.44))],
 f4=[('Pero sin Turbo...',dict(v=.92,g=-.7,e=-.3,d=.40)),('yo no paso de tres.',dict(v=.96,g=-.3,frena=(4,8,1.5),d=.48))],
 # la idea
 f5=[('Y ahí me llegó una ^idea.',dict(v=1.02,t=.5,g=.3,e=.2,d=.36)),('La tuve en ^marzo.',dict(v=1.0,t=.4,d=.50))],
 f6=[('Si ya has desaparecido...',dict(v=1.0,t=.2,d=.40)),('¿qué pasa si desapareces ^otra vez?',dict(v=1.02,t=.6,g=.6,e=.3,d=.56))],
 f7=[('Llevaban diez años comiéndose las uvas.',dict(v=1.04,t=.4,g=.3,e=.2,d=.34)),('Por !miedo.',dict(v=.90,g=-.6,e=-.2,d=.44)),('Y por eso no ^volvían.',dict(v=.98,t=.5,g=.6,e=.3,d=.46))],
 f8=[('Sonaron las doce.',dict(v=.98,g=.1,d=.40)),('Y !nadie se comió la última ^uva.',dict(v=.94,t=.2,g=.2,e=.1,crece=(0,1.5),d=1.15))],
 # de vuelta... menos uno
 g1=[('¡Feliz ^año!',dict(v=1.04,t=1.2,g=2.6,e=.9,coro=CORO,d=.26)),('^¡Volvimos!',dict(v=1.0,t=1.2,g=2.4,e=.9,d=.36)),('Mi abuela nos preguntó qué tal en ^Benidorm.',dict(v=1.04,t=.6,g=.3,e=.2,d=.44))],
 g2=[('Por fin estábamos ^todos.',dict(v=1.0,t=.4,g=.3,e=.2,d=.42)),('Todos...',dict(v=.92,g=-.5,e=-.2,d=.44)),('menos !uno.',dict(v=.88,t=-.2,g=-1.3,e=-.5,d=.85))],
 g3=[('En el sitio de Turbo solo había un plato.',dict(v=.92,t=-.1,g=-1.0,e=-.4,d=.42)),('Con una ^uva.',dict(v=.88,g=-1.1,e=-.5,d=.78))],
 g4=[('El que se come doce en dos segundos...',dict(v=1.06,t=.2,g=.2,e=.1,d=.42)),('se había dejado ^una.',dict(v=.90,g=-.7,e=-.3,d=.42)),('Para ir a ^buscarme.',dict(v=.86,g=-1.3,e=-.5,d=1.20))],
 # la espera
 h1=[('Le dejé una ^nota.',dict(v=.98,t=.2,g=-.1,d=.36)),('Esta vez no la quemó ^nadie.',dict(v=.98,t=.3,d=.48))],
 h2=[('Y le esperé un año ^entero, en el columpio.',dict(v=.94,g=-.3,e=-.1,d=.44)),('El de al lado...',dict(v=.90,g=-.8,e=-.3,d=.42)),('se movía ^solo.',dict(v=.88,g=-1.0,e=-.4,d=1.05))],
 h3=[('Esa Nochevieja, la boca me la movió mi ^abuela.',dict(v=1.05,t=.6,g=.4,e=.2,d=.46))],
 h4=[('Y a las doce y un ^segundo...',dict(v=.98,t=.2,crece=(-1,1),d=.46)),('apareció.',dict(v=.94,t=.8,g=1.4,e=.5,d=.85))],
 h5=[('Y por una vez, se lo dije ^yo:',dict(v=.96,g=-.4,e=-.1,d=.40)),('«Has ^tardado.»',dict(v=.90,g=-.8,e=-.4,d=1.50))],
 # la meta: vuelve el misterio, ahora con el que mira; y el secreto que se le escapa
 i1=[('¿Y el ^número de la torre?',dict(v=1.02,t=.5,g=.2,e=.1,d=.36)),('Sois ^vosotros.',dict(v=.92,g=-.5,e=-.2,cueva=.10,d=.44))],
 i2=[('El Reloj también os !ve.',dict(v=.90,g=-.8,e=-.3,cueva=.10,d=.52))],
 i3=[('Tenemos ^cuatro suscriptores.',dict(v=.94,t=.1,g=-.4,e=-.2,d=.40)),('Una es mi ^abuela.',dict(v=1.05,t=.7,g=.4,e=.2,d=.42))],
 i4=[('Y hace falta llegar a ^mil.',dict(v=1.0,t=.4,g=.5,e=.3,crece=(-1,1.5),d=.34))],
 i5=[('Cuando ^lleguemos...',dict(v=.98,t=.3,g=.1,e=.1,crece=(-1,1),d=.36)),('el pueblo !entero va a ^cambiar.',dict(v=1.0,t=.4,g=1.0,e=.5,d=.46))],
 i6=[('Ya está ^hecho.',dict(v=1.0,t=.3,g=-.5,e=-.2,d=.30)),('Pero el alcalde no me deja ^enseñarlo.',dict(v=1.06,t=.5,g=.5,e=.3,d=.40))],
 i7=[('Solo digo que hay una noria gigante...',dict(v=1.0,t=.3,g=-.5,e=-.2,d=.30)),('y que ^vuela.',dict(v=.96,t=.6,g=.4,e=.3,d=.48))],
 i8=[('^Suscríbete...',dict(v=1.0,t=.6,g=.7,e=.4,d=.34)),('y lo ^destapamos.',dict(v=1.0,t=.6,g=1.1,e=.6,crece=(0,2),d=1.1))])
