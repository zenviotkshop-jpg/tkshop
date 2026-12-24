"""Direccion de la voz de «Krampus». Como se escribe: ver ep02_ojeras/direccion.py. La voz de Tuga es la misma de los otros videos.
Escrita antes de tener la grabacion: al llegar, repasar los cortes (solo donde el narrador calla de verdad) y las respiraciones."""
GENERAL=dict(v=1.03,m=1.36,techo=3.4,garganta=.5,grave=.2,blando=.42,volumen=1.5,cresta=8.5,aire=.8,entrada=.12,baile=.16) # como en «Las doce uvas»
EQ=[(230,2.2,.9),(900,-1.2,1.),(3300,1.5,.8),(9500,-2)]
VOCES=dict(
 N=dict(f=1.30,piso=165,eq=EQ,eses=-13,compresion=1.4),                                              # Tuga
 K=dict(f=.88,v=.94,eq=[(420,-2.5,1),(2600,5,.8),(7000,4)],eses=-11,compresion=1.4,cueva=.05),       # Krampus: enorme; que se entienda antes que impresionar
 A=dict(f=1.10,v=.98,eq=[(260,-1.5,1),(2600,3,.8),(7000,1.5)],eses=-12,compresion=1.4,cueva=.05))    # el abuelo, al fondo de la mina
CORO=[(.80,-7,.012,.99),(.90,-6,.005,1.01),(1.13,-6,.009,1.0),(1.26,-8,.020,.985)]
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../motor')); from cierre import FRASES_CIERRE
RESPIRA=[] # respiraciones de verdad de la grabacion (segundos): se buscan al llegar
FRENOS=('c1',) # ahi la musica se queda sin pilas con la voz
FRASES=dict(
 # la norma: alegre, hasta el cuarto
 a1=[('En este ^pueblo, en Navidad,',dict(v=1.02,t=1.0,g=.8,e=.3,m=1.45,d=.24)),('solo puedes comer !tres ^^dulces.',dict(v=1.06,t=1.2,g=.9,e=.4,m=1.5,d=.34))],
 a2=[('Si te comes el ^cuarto...',dict(v=1.0,t=.8,g=.2,e=.2,crece=(-1,1.5),d=.50)),('viene !!Krampus.',dict(v=.86,t=.4,g=1.8,e=.5,hondo=(1,4),cueva=.16,alarga=(1,1.3),d=.46))],
 a3=[('Da igual dónde te !^escondas.',dict(v=1.02,t=1.1,g=-.8,e=0,m=1.4,d=.36)),('Pero te huele la ^^barriga.',dict(v=1.0,t=1.4,g=.2,e=.2,m=1.6,alarga=(4,1.25),d=.44))],
 a4=[('¿Cuatro ^^dulces?',dict(v=.94,t=1.6,g=-.4,e=.1,d=.36)),('¡A la !!cesta!',dict(v=1.0,t=1.6,g=3.4,e=1,coro=CORO,d=.46))],
 a5=[('No ha vuelto !nadie.',dict(r=(0,-28),v=.88,g=-1.4,e=-.5,cueva=.08,alarga=(3,1.35),d=.44)),('En la almohada solo queda un trozo de ^carbón.',dict(v=.94,t=.5,g=-1.0,e=-.3,m=1.6,d=.60))],
 # el pueblo: chismorreo... y el secreto
 b1=[('El alcalde ^^chupa los turrones',dict(r=(1,-28),v=1.10,t=1.6,g=1.2,e=.5,m=1.5,d=.20)),('y los vuelve a dejar en su ^sitio.',dict(v=1.08,t=1.2,g=.4,e=.3,m=1.6,d=.48))],
 b2=[('Y por las noches se oyen !golpes...',dict(v=.94,t=.4,g=-1.0,e=-.4,d=.50)),('debajo del ^suelo.',dict(v=.86,t=.4,g=-1.8,e=-.6,cueva=.14,tiembla=(2,.9,6.5),d=.62))],
 # Tuga, el polvoron y la abuela
 c1=[('Yo soy ^Tuga.',dict(r=(2,-27),v=.96,t=.6,g=.6,alarga=(2,1.3),d=.34)),('Y llevo tres días con el mismo polvorón.',dict(v=1.04,t=.8,g=.2,e=.1,frena=(7,12,1.7),d=.48))],
 c2=[('Los hace mi ^^abuela.',dict(v=1.06,t=1.4,g=.5,e=.3,d=.34)),('No hay quien se los !!trague.',dict(v=1.10,t=1.4,g=1.6,e=.6,m=1.5,d=.48))],
 c3=[('Solo mi ^abuelo se los terminaba.',dict(r=(4,-28),v=.96,t=.7,g=-.4,e=-.2,d=.36)),('Una Navidad se comió !!cuatro.',dict(v=.94,t=.6,g=.6,e=.2,crece=(-1,1.5),alarga=(4,1.3),d=.50)),('Por no hacerle un ^feo.',dict(v=.90,t=1.0,g=-1.0,e=-.3,m=1.6,d=.60))],
 c4=[('De eso hace ^treinta años.',dict(v=.90,g=-1.2,e=-.4,d=.44)),('Y ella todavía le pone el ^plato.',dict(v=.84,t=.3,g=-2.0,e=-.7,alarga=(6,1.3),d=.90))],
 # la pista
 d1=[('El año pasado, los ^Reyes me trajeron ^^carbón.',dict(r=(3,-28),v=1.08,t=1.2,g=.9,e=.4,m=1.5,d=.30)),('Del ^dulce.',dict(v=1.0,t=1.4,g=.0,e=.1,d=.36)),('Lo partí...',dict(v=.98,t=.6,g=-.2,crece=(-1,1),d=.46)),('y dentro había un ^^botón.',dict(v=.92,t=1.4,g=-.2,e=.1,m=1.6,d=.50))],
 d2=[('Era del ^abuelo.',dict(v=.82,t=.4,g=-1.8,e=-.6,alarga=(2,1.3),d=.90))],
 # el plan: Turbo a toda velocidad
 e1=[('Así que esta vez, Turbo se comió !!cuatro.',dict(r=(1,-27),v=1.12,t=1.4,g=1.6,e=.7,m=1.5,corre=(4,5),d=.34)),('A ^^propósito.',dict(v=.96,t=1.6,g=.4,e=.2,m=1.8,d=.50))],
 e2=[('A las doce sonó un ^cencerro.',dict(v=.94,t=.5,g=-.8,e=-.3,cueva=.08,d=.46)),('«Cuatro.»',dict(voz='K',v=.94,g=1.6,e=.3,d=.40)),('¡A la !!cesta!',dict(v=1.0,t=1.6,g=3.4,e=1,coro=CORO,d=.42))],
 e3=[('Luego me olió a ^mí.',dict(v=.98,t=1.0,g=-.4,m=1.6,d=.40)),('^^Nada.',dict(v=.94,t=1.8,g=.6,e=.3,d=.42)),('Yo seguía con el ^primero en la boca.',dict(v=1.02,t=1.0,g=.2,m=1.5,d=.34)),('Y masticar...',dict(v=.92,t=.8,g=.0,d=.36)),('no es ^^comer.',dict(v=.98,t=1.8,g=.8,e=.4,m=1.6,d=.44)),('Así que me subí yo ^solo.',dict(v=.94,t=1.0,g=.3,e=.1,m=1.7,alarga=(5,1.3),d=.56))],
 # la mina: asombro
 f1=[('Nos llevó debajo de la ^montaña.',dict(r=(0,-28),v=1.02,t=.6,g=.0,cueva=.08,d=.40)),('Y los golpes...',dict(v=.92,t=.5,g=-1.0,e=-.3,cueva=.12,d=.46)),('eran !!picos.',dict(v=.94,t=1.2,g=2.0,e=.6,cueva=.16,alarga=(1,1.25),d=.50))],
 f2=[('¿Nunca te has preguntado quién hace el ^^carbón de los Reyes?',dict(v=1.08,t=1.4,g=.6,e=.3,m=1.6,d=.42)),('Pues !ellos.',dict(v=.92,t=.8,g=1.4,e=.4,cueva=.12,d=.48))],
 f3=[('Krampus se lleva a los ^golosos',dict(v=1.02,t=.5,g=.6,e=.3,d=.20)),('porque necesita gente que no pueda parar de ^^picar.',dict(v=1.10,t=1.4,g=1.2,e=.5,m=1.6,corre=(6,4),d=.60))],
 # el abuelo: muy cerca del oido
 g1=[('Al fondo había un señor sin ^botones.',dict(r=(4,-27),v=.88,t=.5,g=-1.6,e=-.5,m=1.5,d=.56)),('Los fue escondiendo en el carbón, uno a ^uno.',dict(v=.92,t=.4,g=-1.2,e=-.4,d=.40)),('Por si alguno llegaba a ^casa.',dict(v=.84,t=.5,g=-2.0,e=-.7,alarga=(5,1.3),d=.80))],
 g2=[('Le di un ^polvorón.',dict(v=1.0,t=1.0,g=-.2,d=.36)),('Lo mordió...',dict(v=.94,t=.8,g=-.4,d=.44)),('y se echó a ^llorar.',dict(v=.84,t=.3,g=-1.8,e=-.6,d=.56)),('«Siguen igual de ^^secos.»',dict(voz='A',v=.98,t=1.4,g=1.2,e=.4,m=1.5,tiembla=(3,.8,6),d=.66))],
 # la puerta
 h1=[('La puerta también ^^huele.',dict(r=(2,-28),v=.98,t=1.0,g=.0,e=.1,m=1.6,d=.36)),('Solo te deja salir si llevas un día !!entero sin dulces.',dict(v=1.02,t=.8,g=.8,e=.4,d=.42)),('Y allí abajo solo hay carbón ^dulce.',dict(v=.96,t=1.0,g=.2,m=1.6,d=.50))],
 h2=[('«Mañana lo ^dejo»,',dict(v=1.06,t=1.6,g=2.2,e=.8,coro=CORO,d=.22)),('decían todos.',dict(v=1.06,t=.8,g=.0,d=.36)),('Llevaban !!años diciéndolo.',dict(v=.96,t=1.0,g=.4,e=.2,m=1.6,alarga=(1,1.4),d=.50))],
 h3=[('A mí se me abrió ^^sola.',dict(v=.96,t=1.4,g=.4,e=.2,m=1.5,d=.44)),('Podía ^irme.',dict(v=.84,t=.3,g=-1.8,e=-.6,d=.90))],
 # la idea y el dia mas largo
 i1=[('Pero me llegó una ^^idea.',dict(r=(1,-28),v=1.08,t=2.3,g=1.0,e=.5,crece=(-1.5,1.5),d=.36)),('Mi abuela me llena el caparazón de ^polvorones.',dict(v=1.10,t=1.4,g=1.0,e=.5,m=1.5,d=.36)),('Uno para ^^cada uno.',dict(v=1.0,t=1.4,g=.6,e=.3,d=.48))],
 i2=[('Con eso en la boca no te cabe nada ^más.',dict(v=1.08,t=1.2,g=.8,e=.4,m=1.5,d=.36)),('Pasaron un día entero ^callados.',dict(v=.88,t=.4,g=-1.6,e=-.6,d=.60)),('El que más sufrió fue mi ^abuelo.',dict(v=1.02,t=1.2,g=.4,e=.2,m=1.6,d=.40)),('A él sí le !!gustan.',dict(v=.94,t=1.4,g=.8,e=.3,alarga=(4,1.35),d=.56))],
 i3=[('Y la puerta...',dict(v=.96,t=.6,g=-.4,crece=(-1,1.5),d=.50)),('se ^^abrió.',dict(v=.98,t=1.8,g=2.2,e=.8,d=.50))],
 # las normas
 j1=[('Fuera esperaba !!Krampus.',dict(v=.92,t=.3,g=1.0,e=.3,hondo=(2,3),d=.46)),('Nos olió uno a ^uno.',dict(v=.92,t=.6,g=-1.2,e=-.4,d=.38)),('^Nada.',dict(v=1.0,t=1.0,g=.0,e=.1,d=.24)),('^Nada.',dict(v=1.0,t=1.6,g=.5,e=.3,d=.24)),('^^Nada.',dict(v=.98,t=2.2,g=1.2,e=.5,d=.42)),('Y las normas...',dict(v=.94,t=.5,g=.2,d=.38)),('son las ^normas.',dict(v=.92,t=.8,g=.8,e=.2,m=1.6,d=.56))],
 j2=[('Me dio ^pena.',dict(r=(3,-28),v=.88,t=.4,g=-1.4,e=-.5,d=.50)),('Toda la vida oliendo ^dulces...',dict(v=.92,t=.5,g=-1.0,e=-.4,d=.44)),('y nadie le había dado ^uno.',dict(v=.84,t=.3,g=-1.8,e=-.7,alarga=(5,1.3),d=.62)),('Le di un ^polvorón.',dict(v=1.0,t=1.2,g=.2,e=.1,d=.36)),('Y ^otro.',dict(v=1.02,t=1.4,g=.5,e=.3,d=.26)),('Y ^otro.',dict(v=1.04,t=2.0,g=.9,e=.4,d=.26)),('Y !!otro.',dict(v=.98,t=2.4,g=1.6,e=.6,d=.60))],
 j3=[('Se olió la ^barriga.',dict(v=.94,t=.8,g=-.6,e=-.2,m=1.6,d=.52)),('«Cuatro.»',dict(voz='K',v=.88,t=-.4,g=.2,e=-.3,d=.56)),('Y se metió él solo en la ^^cesta.',dict(v=1.0,t=1.4,g=.8,e=.4,m=1.6,d=.80))],
 # en casa
 k1=[('Mi abuela no dijo ^nada.',dict(r=(0,-28),v=.86,t=.3,g=-1.8,e=-.6,d=.56)),('Le cosió el ^botón.',dict(v=.90,t=.6,g=-1.2,e=-.4,d=.42)),('Y le llenó el ^^plato.',dict(v=.92,t=1.2,g=-.2,e=.1,m=1.6,d=.60))],
 k2=[('Mi abuelo se comió ^tres.',dict(v=1.04,t=1.2,g=.5,e=.3,d=.38)),('El cuarto se lo guardó en el ^bolsillo.',dict(v=1.04,t=1.1,g=-.2,e=-.1,m=1.6,d=.36)),('Por si ^^acaso.',dict(v=.92,t=1.8,g=-.6,e=-.1,m=1.6,d=.70))],
 # y tu
 l1=[('Ahora el carbón lo hace ^Krampus.',dict(r=(1,-27),v=1.04,t=1.0,g=.8,e=.4,m=1.5,d=.44)),('Así que si este año ^te toca...',dict(v=1.04,t=1.0,g=.3,e=.2,d=.40)),('míralo ^bien.',dict(v=.92,t=.5,g=-1.0,e=-.4,d=.46)),('Viene !!mordido.',dict(v=.96,t=1.4,g=1.6,e=.6,m=1.6,alarga=(1,1.25),d=.50))],
 l2=[('«Mañana lo dejo»,',dict(voz='K',v=.98,g=1.0,e=.2,d=.26)),('^dice.',dict(v=1.04,t=1.4,g=.2,e=.2,d=.52))],
 l3=[('¿Y ^yo?',dict(v=1.02,t=1.6,g=.6,e=.3,d=.38)),('Ya me he tragado el ^^primero.',dict(v=.98,t=1.6,g=.9,e=.4,m=1.5,d=.44)),('Me quedan ^dos.',dict(v=.88,t=1.0,g=-.2,m=1.8,alarga=(2,1.35),d=.90))],
 **FRASES_CIERRE)
