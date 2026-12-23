"""Direccion de la voz: el guion partido en grupos de respiracion, cada uno con su intencion.
Marcas en las palabras: ^sube el tono  _baja el tono  !con fuerza  -de pasada  larga~ (se pueden juntar y repetir: !^saco~~)
v velocidad (1 = la de la grabacion; (a,b) = de a a b, para ir frenando) | t semitonos | m melodia (1 = la suya; mas, exagera) | g volumen en dB | e esfuerzo: -1 susurro casi, 1 grito | s aire en la voz | d pausa despues (aire las acorta todas menos las largas)
cuerpo: garganta mas chica (+) o mas grande (-) | r=(respiracion, dB) antes de hablar | crece=(dB, dB, semitonos, semitonos) de principio a fin | voz de personaje | cueva: eco | nota y dura: cantado"""
GENERAL=dict(base=131.9,m=1.30,gesto=1.7,contraste=.3,volumen=1.6,cresta=7,corte=1800,sala=.09,aire=.78,prisa=1.05,entrada=.12,nivel=1.0)
EQ=[(300,-1.5,1),(3000,2,.8),(9000,8)]
VOCES=dict(
 N=dict(cinta=1.10,tono=3.4,techo=340,eq=EQ,eses=-12,compresion=1.,g=0),                                         # Tuga, que es quien lo cuenta
 O=dict(cinta=.93,tono=-3.2,techo=190,eq=[(110,3,.8),(420,-2.5,1),(2600,5,.8),(8000,7)],eses=-11,compresion=1.5,g=-.3,cueva=.07), # el Ojeras: enorme y buenazo
 T=dict(cinta=1.21,tono=6.0,techo=360,eq=EQ,eses=-12,compresion=1.3,g=-.5,cueva=.10))                             # Turbo, recien despertado
RESPIRA=[(11.33,11.61),(14.66,14.97),(29.04,29.24),(31.33,31.61),(68.10,68.27)] # respiraciones de verdad que hay en la grabacion
FRASES=dict(
 # la norma: intriga, y el primer grito
 a1=[('En este ^pueblo~, en Nochebuena,',dict(v=.94,t=.6,g=.8,e=.25,d=.14)),('si no estás dormido antes de las ^doce~...',dict(v=.96,t=-.2,d=.30))],
 a2=[('viene a por ti~',dict(v=.80,t=-1.4,g=-1.6,e=-.5,s=.25,d=.26)),('el !^Ojeras~~.',dict(v=(.86,.72),t=-1.4,g=.6,e=.3,d=.40))],
 a3=[('Es !más !^alto~ que la iglesia.',dict(v=.98,t=.6,g=1,e=.25,cuerpo=.01,d=.26)),('Y no ha dormido _nunca~~.',dict(v=(.90,.68),t=-1.2,g=-.7,e=-.25,s=.15,d=.40))],
 a4=[('Si te ve despierto, mete la mano por la ventana...',dict(v=1.06,t=0,g=1,r=(0,-26),crece=(-2.5,2,-1,2),d=.08))],
 a5=[('¡y al !!^saco~~!',dict(v=.98,t=1.8,g=3.8,e=.95,cuerpo=.02,d=.46))],
 a6=[('Se ha llevado a !cuarenta y !tres vecinos.',dict(v=.92,t=-.3,r=(1,-26),d=.36)),('No ha vuelto _ninguno~~.',dict(v=(.86,.64),t=-1.3,g=-1.3,e=-.45,s=.2,d=.50))],
 # los vecinos: ligero y de broma
 b1=[('Por eso aquí cada uno se duerme ^como puede.',dict(v=1.04,t=1,g=.5,e=.3,cuerpo=.01,r=(3,-25),d=.22))],
 b2=[('El pastor cuenta ovejas.',dict(v=1.06,t=.4,g=.2,e=.1,d=.32)),('^Ovejas~ de !^verdad~.',dict(v=.86,t=.8,g=.4,e=.3,d=.24))],
 b3=[('El panadero ^usa~ una !barra de ^pan.',dict(v=1.06,t=.6,g=.2,e=.1,d=.40))],
 # Tuga se presenta: tranquilo, con guasa
 c1=[('Yo soy !^Tuga~,',dict(v=.90,t=.2,g=.3,r=(2,-26),d=.16)),('y todo me llega',dict(v=.84,t=-.2,d=.24)),('_tarde~~~.',dict(v=.76,t=-.6,d=.30))],
 c2=[('Me cuentan un ^chiste el jueves...',dict(v=1.1,t=.8,g=.3,e=.25,d=.40)),('y me río el !^domingo~~.',dict(v=(.98,.78),t=.3,g=.3,e=.2,d=.44))],
 # Turbo: orgullo a toda velocidad... y el hermano que espera
 d1=[('Mi hermano !Turbo es el ^más !^^rápido~ del ^pueblo.',dict(v=1.15,t=1.4,g=1.3,e=.55,cuerpo=.02,r=(4,-27),d=.24))],
 d2=[('Pero a mí~...',dict(v=.76,t=-2.4,g=-1.2,e=-.45,s=.2,m=1,cuerpo=-.02,d=.34)),('siempre me ^espera~~.',dict(v=(.78,.60),t=-1.4,g=-1.5,e=-.55,s=.3,m=1.05,cuerpo=-.03,d=.46))],
 d3=[('El año pasado llegué tarde a cenar.',dict(v=.96,t=-.8,g=-.6,e=-.25,r=(1,-27),d=.32)),('Y se quedó ^despierto...',dict(v=.78,t=-1.8,g=-.8,e=-.3,s=.15,m=1.05,d=.42)),('esperándome~~.',dict(v=.66,t=-1.6,g=-2.1,e=-.75,s=.4,m=1.05,cuerpo=-.03,d=.70))],
 d4=[('Cuando llegué,',dict(v=.74,t=-2,g=-1.6,e=-.55,s=.25,m=1,cuerpo=-.03,r=(0,-27),d=.34)),('solo estaba su _bufanda~~.',dict(v=(.78,.60),t=-2,g=-2.1,e=-.75,s=.38,m=1.02,cuerpo=-.03,d=.80))],
 # se decide
 e1=[('Así que este ^año...',dict(v=.84,t=-1,g=-.4,e=-.1,r=(3,-24),d=.34)),('!no~ me !dormí~.',dict(v=.84,t=-1,g=1.9,e=.6,m=1.3,d=.34))],
 e2=[('A las doce,',dict(v=.84,t=-2.4,g=-.9,e=-.4,s=.2,d=.36)),('un ojo !^gigante~~ se asomó a mi ventana.',dict(v=1.0,t=.2,g=.5,e=.2,r=(4,-17),d=.32))],
 e3=[('Y le dije:',dict(v=.94,t=-.2,g=-.4,d=.28)),('!^«Llévame~ con mi !^hermano~».',dict(v=.84,t=0,g=2.4,e=.65,d=.60))],
 e4=[('¡Al !!^saco~~!',dict(v=.98,t=2.0,g=4.2,e=1,cuerpo=.02,r=(4,-18),d=.44))],
 # el viaje: corriendo; la cueva: en voz baja
 f1=[('!Cruzó el ^bosque,',dict(v=1.12,t=1.2,g=1.1,e=.5,cuerpo=.02,d=.08)),('^subió la !montaña...',dict(v=1.08,t=1.8,g=1.4,e=.6,cuerpo=.02,d=.24)),('y me sacó en su _cueva~~.',dict(v=(.98,.68),t=-1.2,g=-.7,e=-.2,cueva=.12,d=.38))],
 f2=[('Allí estaban todos.',dict(v=(.90,.74),t=-.8,g=-1.1,e=-.4,s=.2,r=(1,-26),d=.42)),('Dormidos~~.',dict(v=.74,t=-1.6,g=-2.1,e=-.75,s=.45,cuerpo=-.02,d=.34)),('Cada uno en su ^camita~.',dict(v=(.90,.72),t=.2,g=-1.4,e=-.45,s=.25,d=.36))],
 f3=[('Entonces me cantó una ^nana',dict(v=1.0,t=.3,g=.2,r=(2,-27),d=.13)),('que duerme a !^cualquiera en un !segundo.',dict(v=1.0,t=.6,g=.4,e=.2,d=.38))],
 f4=[('Pero a ^mí...',dict(v=.86,t=.3,g=.2,d=.40)),('todo me llega',dict(v=.84,t=-.2,d=.36)),('_tarde~~~.',dict(v=.72,t=-.8,d=.46))],
 # el Ojeras habla: enorme, lento y buenazo
 g1=[('«Los traigo porque no podían ^dormir»,',dict(voz='O',v=.90,d=.270)),('me dijo.',dict(v=1,t=-.8,g=-1.6,e=-.3,d=.28)),('«Pero los ^duermo~...',dict(voz='O',v=.86,t=-.4,d=.350)),('y se quedan ^así~».',dict(voz='O',v=.84,t=.2,g=-.4,d=.371))],
 g3=[('«¿Y no los !^despiertas~?»',dict(v=1.0,t=.6,g=2.0,e=.5,cuerpo=.01,cueva=.05,d=.42))],
 g4=[('«¿Des...',dict(voz='O',v=.86,d=.370)),('^qué~?»',dict(voz='O',v=.76,t=.8,g=.6,d=.562))],
 g5=[('!^Claro~~.',dict(v=.92,t=1.6,g=2.2,e=.7,cuerpo=.02,d=.30)),('Como él !^nunca había dormido,',dict(v=1.06,t=.4,g=.2,e=.1,d=.14)),('no sabía que luego hay que !^despertarse~~.',dict(v=1.02,t=.4,g=.4,e=.25,d=.42))],
 # los hermanos: casi al oido
 h1=[('Me acerqué a mi hermano.',dict(v=(.82,.66),t=-1.2,g=-1.7,e=-.55,s=.3,m=1.05,cuerpo=-.03,r=(3,-25),d=.44)),('«Turbo~~...',dict(v=.74,t=-.8,g=-2,e=-.7,s=.45,m=1.05,cuerpo=-.03,cueva=.05,d=.36)),('ya he ^llegado~».',dict(v=.70,t=-.8,g=-2.1,e=-.75,s=.45,m=1.05,cuerpo=-.03,cueva=.05,d=.60))],
 h2=[('Abrió un ojo...',dict(v=.76,t=-1,g=-1.7,e=-.55,s=.25,d=.50)),('«Has ^tardado~~».',dict(voz='T',v=.84,g=-.6,e=-.2,s=.25,d=1.25))],
 h3=[('!^Despertamos~~ a todos.',dict(v=1.02,t=1.6,g=1.9,e=.6,cuerpo=.02,d=.30)),('Uno llevaba allí',dict(v=1.04,t=.6,g=.2,e=.2,r=(4,-27),d=.16)),('!^treinta ^años~~.',dict(v=.92,t=.6,g=.4,e=.3,d=.34)),('Preguntó qué había de !^cenar~.',dict(v=1.06,t=.6,g=.2,e=.1,d=.44))],
 # la cama sin estrenar: pena
 i1=[('Y entonces vi la cama del Ojeras.',dict(v=.84,t=-.6,g=-.7,e=-.3,s=.1,r=(0,-26),d=.42)),('Sin estrenar~~.',dict(v=.70,t=-1.5,g=-1.9,e=-.65,s=.35,m=1.05,cuerpo=-.02,d=.46))],
 i2=[('Y es que una nana...',dict(v=.78,t=-1.4,g=-1.1,e=-.4,s=.25,m=1.05,r=(1,-27),d=.36)),('no te la puedes cantar',dict(v=(.82,.68),t=-1.2,g=-1.7,e=-.55,s=.3,m=1.05,cuerpo=-.02,d=.18)),('tú _solo~~.',dict(v=.66,t=-1.4,g=-2,e=-.7,s=.4,m=1.05,cuerpo=-.03,d=.56))],
 i3=[('Así que lo arropamos entre ^todos.',dict(v=1.02,t=.6,g=.3,e=.15,r=(3,-26),d=.28)),('Se taparon los !^oídos...',dict(v=1.04,t=1,g=.4,e=.3,d=.26)),('y se la canté !!^yo~~.',dict(v=.92,t=.6,g=1,e=.5,d=.32)),('A mi ^velocidad~~.',dict(v=(.84,.58),t=-.2,g=.2,d=.42))],
 i5=[('«Duér...',dict(nota=55,dura=1.25,g=.2,s=.12,d=.40)),('me...»',dict(nota=52,dura=1.10,g=0,s=.18,d=.44))],
 i6=[('Y antes de llegar al ^«te»,',dict(v=1.02,t=.8,g=.4,e=.15,d=.24)),('ya estaba !roncando~~.',dict(v=.88,t=.2,g=.8,e=.3,d=.66))],
 # vuelta a casa: alegria
 j1=[('Por la ^mañana lo despertamos.',dict(v=1.06,t=1.2,g=.9,e=.4,cuerpo=.01,r=(4,-27),d=.28)),('Y nos llevó a casa a ^todos...',dict(v=1.04,t=1,g=.6,e=.3,d=.42)),('en el !_saco~~.',dict(v=.82,t=-.2,g=.2,d=.40))],
 j2=[('Ese día hubo !^cuarenta y tres platos !más en la mesa.',dict(v=1.08,t=1.1,g=.9,e=.4,cuerpo=.01,r=(2,-27),d=.32)),('Y uno',dict(v=.90,t=.2,d=.30)),('!^gigante~~~.',dict(v=.80,t=.2,g=1.1,e=.4,d=.44))],
 j3=[('Ahora solo hay una !regla:',dict(v=.95,t=-.4,g=.1,r=(3,-26),d=.32))],
 j4=[('si no puedes dormir...',dict(v=.76,t=-1.4,g=-1.4,e=-.45,s=.25,m=1.05,cuerpo=-.02,d=.36)),('deja la ventana ^abierta~~.',dict(v=(.80,.62),t=-1.2,g=-1.6,e=-.55,s=.35,m=1.05,cuerpo=-.03,d=.62))],
 j5=[('¿Y a !^mí?',dict(v=.94,t=1.2,g=.7,e=.3,d=.38)),('La nana me hizo efecto el !^domingo~~.',dict(v=1.0,t=.8,g=.4,e=.2,d=.46))],
 j6=[('Y Turbo~...',dict(v=.76,t=-3,g=-1.2,e=-.4,s=.2,m=.95,cuerpo=-.03,r=(1,-27),d=.40)),('me esperó~~.',dict(v=.62,t=-1.4,g=-2,e=-.7,s=.4,m=1.05,cuerpo=-.04,d=.5))])
# la musica se calla de golpe al acabar una palabra y vuelve al empezar otra (linea, palabra): deja sola a la voz justo antes del remate
PARADAS=[(('a4',9),('a5',2)),(('c1',6),('c1',7)),(('e1',3),('e1',4)),(('e3',6),('e4',1)),(('j2',12),('j2',13))]
