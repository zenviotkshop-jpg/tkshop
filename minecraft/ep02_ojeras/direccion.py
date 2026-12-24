"""Direccion de la voz. Cada linea es un tramo que Enzo dice de una vez: solo se puede partir donde el calla de verdad (si no, suena a corte; interpreta.py avisa).
v velocidad (1 = la de la grabacion) | t semitonos: agudiza o agrava la cinta | g volumen en dB | e energia de -1 (susurro) a 1 (grito): color de la voz y volumen de la musica | d pausa despues (aire las acorta todas menos las largas) | r=(respiracion, dB) antes
Trucos de cinta, la firma de Tuga: frena=(palabra, semitonos, cuanto alarga) se le acaban las pilas | corre=(palabra, semitonos) avance rapido | hondo=(palabra, semitonos) se hace enorme | coro: el pueblo entero lo grita | tiembla=(palabra, semitonos, veces por segundo) la cinta patina desde ahi | nota y dura: cantado
Y sin truco: alarga=(palabra, cuanto) se recrea en ella | m cuanto se exagera la melodia de Enzo (1.22 si no se dice) | crece=(dB, dB) volumen al empezar y al acabar
En las palabras: ^sube el tono (^^ el doble)  _lo baja  !con fuerza (!! el doble)
Para que la voz no se vaya a grave (el personaje se convertia en un adulto al final de las frases): piso, los Hz por debajo de los que la voz baja solo una parte (blando) de lo que bajaria | grave, que parte se cumple de las ordenes de bajar el tono (t negativo y _)"""
GENERAL=dict(v=1.03,m=1.22,grave=.2,blando=.42,volumen=1.5,cresta=8.5,aire=.8,entrada=.12,baile=.16)
EQ=[(230,2.2,.9),(900,-1.2,1.),(3300,1.5,.8),(9500,-2)]
VOCES=dict(
 N=dict(f=1.30,piso=165,eq=EQ,eses=-13,compresion=1.4),                                                      # Tuga, que es quien lo cuenta: pequeno y vivo, voz de dibujo animado
 O=dict(f=.90,v=.90,eq=[(420,-2.5,1),(2600,5,.8),(7000,5)],eses=-11,compresion=1.4,cueva=.04),       # el Ojeras: enorme y buenazo
 T=dict(f=1.45,v=1.04,piso=184,eq=EQ,eses=-12,compresion=1.4,g=-.5,cueva=.05))                               # Turbo, recien despertado
CORO=[(.80,-7,.012,.99),(.90,-6,.005,1.01),(1.13,-6,.009,1.0),(1.26,-8,.020,.985)] # (tamano respecto a Tuga, dB, retraso, velocidad)
RESPIRA=[(11.33,11.61),(14.66,14.97),(29.04,29.24),(31.33,31.61),(68.10,68.27)] # respiraciones de verdad que hay en la grabacion
FRASES=dict(
 # la norma: intriga, y el primer grito
 a1=[('En este ^pueblo, en Nochebuena, si no estás dormido antes de las doce...',dict(v=1.0,g=.6,e=.2,d=.22))],
 a2=[('viene a por ti el _Ojeras.',dict(v=.90,t=-1.2,e=-.2,d=.34))],
 a3=[('Es más ^alto que la iglesia.',dict(v=1.04,t=.5,g=.4,e=.2,d=.20)),('Y no ha dormido _nunca.',dict(v=.92,t=-1.1,g=-.4,e=-.2,d=.36))],
 a4=[('Si te ve despierto, mete la mano por la ventana...',dict(v=1.08,t=.6,g=.6,e=.3,crece=(-1.5,2),d=.14))],
 a5=[('¡y al !saco!',dict(v=.92,t=1.6,g=3.4,e=1,coro=CORO,d=.40))],
 a6=[('Se ha llevado a !cuarenta y !tres vecinos.',dict(v=.98,r=(0,-28),d=.28)),('No ha vuelto _ninguno.',dict(v=.88,t=-1.5,g=-1,e=-.4,d=.44))],
 # los vecinos: ligero y de broma
 b1=[('Por eso aquí cada uno se duerme como ^puede.',dict(v=1.06,t=.8,g=.3,e=.2,r=(3,-28),d=.22))],
 b2=[('El pastor cuenta ovejas.',dict(v=1.04,t=.3,d=.32)),('Ovejas de ^verdad.',dict(v=.94,t=.6,g=.4,e=.2,d=.24))],
 b3=[('El panadero usa una barra de ^pan.',dict(v=1.05,t=.5,d=.38))],
 # Tuga se presenta: y la cinta se frena con el
 c1=[('Yo soy ^Tuga,',dict(v=.98,g=.4,r=(2,-28),d=.18)),('y todo me llega tarde.',dict(v=1.0,frena=(4,12,1.9),d=.34))],
 c2=[('Me cuentan un ^chiste el jueves...',dict(v=1.08,t=.8,g=.3,e=.2,d=.42)),('y me río el ^domingo.',dict(v=1.0,t=.4,g=.3,e=.2,d=.42))],
 # Turbo a toda velocidad... y el hermano que espera
 d1=[('Mi hermano Turbo es el más rápido del pueblo.',dict(v=1.04,t=.4,g=.8,e=.5,corre=(3,5.5),d=.30))],
 d2=[('Pero a mí...',dict(v=.92,t=-1.3,g=-1,e=-.4,d=.30)),('siempre me _espera.',dict(v=.86,t=-1.2,g=-1.2,e=-.5,d=.44))],
 d3=[('El año pasado llegué tarde a cenar.',dict(v=.98,t=-.5,g=-.5,e=-.2,r=(1,-29),d=.28)),('Y se quedó despierto...',dict(v=.92,t=-1,g=-.8,e=-.3,d=.36)),('esperándome.',dict(v=.84,t=-1.6,g=-1.8,e=-.6,d=.62))],
 d4=[('Cuando llegué, solo estaba su _bufanda.',dict(v=.86,t=-1.8,g=-1.8,e=-.6,d=.78))],
 # se decide
 e1=[('Así que este año...',dict(v=.94,t=-.5,r=(3,-27),d=.34)),('!no me !dormí.',dict(v=.92,t=.2,g=1.2,e=.5,d=.36))],
 e2=[('A las doce, un ojo !gigante se asomó a mi ventana.',dict(v=.98,t=-.4,g=.2,e=.1,hondo=(5,3.5),crece=(-2,1),d=.32))],
 e3=[('Y le dije:',dict(v=1,d=.24)),('«Llévame con mi ^!hermano».',dict(v=.92,t=.6,g=1.8,e=.6,d=.60))],
 e4=[('¡Al !saco!',dict(v=.90,t=1.8,g=3.8,e=1,coro=CORO,d=.36))],
 # el viaje: corriendo; la cueva: en voz baja
 f1=[('Cruzó el bosque,',dict(v=1.14,t=.8,g=.8,e=.4,d=.10)),('subió la ^montaña...',dict(v=1.12,t=1.5,g=1.1,e=.5,d=.22)),('y me sacó en su _cueva.',dict(v=.95,t=-.7,g=-.3,e=-.1,cueva=.10,d=.36))],
 f2=[('Allí estaban todos.',dict(v=.92,t=-.7,g=-.8,e=-.3,r=(1,-28),d=.38)),('_Dormidos.',dict(v=.86,t=-1.2,g=-1.8,e=-.6,d=.30)),('Cada uno en su ^camita.',dict(v=.92,t=.3,g=-1.1,e=-.4,d=.34))],
 f3=[('Entonces me cantó una nana que duerme a !cualquiera en un segundo.',dict(v=1.03,t=.3,g=.1,e=.1,r=(2,-28),d=.36))],
 f4=[('Pero a ^mí...',dict(v=.96,t=.2,g=.2,d=.36)),('todo me llega tarde.',dict(v=.98,frena=(3,12,1.8),d=.46))],
 # hablan los dos
 g1=[('«Los traigo porque no podían dormir»,',dict(voz='O',d=.20)),('me dijo.',dict(v=1.06,t=-.4,g=-1.4,e=-.2,d=.28)),('«Pero los duermo...',dict(voz='O',v=.98,d=.32)),('y se quedan así».',dict(voz='O',d=.36))],
 g3=[('«¿Y no los ^despiertas?»',dict(v=1.04,t=1.2,g=1,e=.4,d=.42))],
 g4=[('«¿Des...',dict(voz='O',d=.36)),('qué?»',dict(voz='O',t=1.2,g=.6,d=.52))],
 g5=[('Claro.',dict(v=.98,t=.3,g=.3,d=.30)),('Como él nunca había dormido,',dict(v=1.05,t=.2,r=(0,-28),d=.16)),('no sabía que luego hay que ^despertarse.',dict(v=1.05,t=.3,d=.44))],
 # el reencuentro
 h1=[('Me acerqué a mi hermano.',dict(v=.88,t=-1.3,g=-1.6,e=-.5,r=(3,-27),d=.42)),('«Turbo...',dict(v=.84,t=-1,g=-1.8,e=-.6,d=.34)),('ya he llegado».',dict(v=.84,t=-1,g=-1.8,e=-.6,d=.58))],
 h2=[('Abrió un ojo...',dict(v=.88,t=-.8,g=-1.2,e=-.4,d=.50)),('«Has ^tardado».',dict(voz='T',v=.92,e=-.1,d=1.25))],
 h3=[('Despertamos a ^todos.',dict(v=1.04,t=.9,g=1,e=.5,r=(1,-26),d=.28)),('Uno llevaba allí treinta años.',dict(v=1.03,t=.3,d=.36)),('Preguntó qué había de ^cenar.',dict(v=1.02,t=.6,g=.3,e=.2,d=.44))],
 # la cama sin estrenar
 i1=[('Y entonces vi la cama del Ojeras.',dict(v=.96,t=-.6,g=-.4,e=-.2,r=(2,-28),d=.34)),('Sin _estrenar.',dict(v=.86,t=-1.3,g=-1.4,e=-.5,d=.52))],
 i2=[('Y es que una nana...',dict(v=.92,t=-.8,g=-.8,e=-.3,d=.30)),('no te la puedes cantar tú _solo.',dict(v=.90,t=-1,g=-1,e=-.4,d=.46))],
 i3=[('Así que lo arropamos entre ^todos.',dict(v=1.0,t=.4,g=.3,e=.2,r=(3,-28),d=.28)),('Se taparon los oídos...',dict(v=1.03,t=.6,g=.2,e=.1,d=.24)),('y se la canté ^yo.',dict(v=.98,t=.4,g=.3,e=.1,d=.30)),('A mi velocidad.',dict(v=.96,frena=(2,8,1.5),d=.42))],
 i5=[('«Duér...',dict(nota=55,dura=1.15,g=-.6,e=-.3,d=.16)),('me...»',dict(nota=52,dura=1.05,g=-.8,e=-.3,d=.42))],
 i6=[('Y antes de llegar al «te»,',dict(v=1.05,t=.4,r=(0,-28),d=.14)),('ya estaba ^roncando.',dict(v=.98,t=.3,g=.4,e=.2,d=.48))],
 # a casa
 j1=[('Por la mañana lo despertamos.',dict(v=1.03,t=.6,g=.3,e=.2,d=.26)),('Y nos llevó a casa a ^todos...',dict(v=1.02,t=.7,g=.5,e=.3,d=.34)),('en el saco.',dict(v=.94,t=.4,d=.44))],
 j2=[('Ese día hubo !cuarenta y !tres platos más en la mesa.',dict(v=1.04,t=.8,g=.6,e=.3,r=(1,-28),d=.38)),('Y uno gigante.',dict(v=.96,g=1.2,e=.4,hondo=(2,6),d=.46))],
 j3=[('Ahora solo hay una ^regla:',dict(v=1.0,g=.2,d=.36))],
 j4=[('si no puedes dormir...',dict(v=.92,t=-.7,g=-.7,e=-.3,d=.28)),('deja la ventana _abierta.',dict(v=.88,t=-.8,g=-.9,e=-.4,d=.56))],
 j5=[('¿Y a mí?',dict(v=.90,t=1.2,g=.7,e=.3,d=.32)),('La nana me hizo efecto el domingo.',dict(v=1.02,t=.4,g=.2,frena=(6,13,2.0),d=.60))],
 j6=[('Y Turbo...',dict(v=.90,t=-.7,g=-.8,e=-.3,r=(3,-28),d=.22)),('me _esperó.',dict(v=.82,t=-1.3,g=-1.4,e=-.5,d=.60))])
# la musica calla justo antes de estas palabras: entre el final de la primera y el principio de la segunda
PARADAS=[(('a4',9),('a5',2)),(('e1',3),('e1',4)),(('e3',6),('e4',1))]
# y se frena con la voz: la cinta entera se queda sin pilas
FRENOS=['c1','f4','j5']
