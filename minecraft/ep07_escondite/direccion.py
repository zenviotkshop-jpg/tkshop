"""Direccion de la voz de «Por mí y por todos». Como se escribe: ver ep02_ojeras/direccion.py.
En voz baja y con prisa mientras alguien cuenta; un chiste por vecino convertido; se para en el nombre de la abuela, en los setenta años y en «era un bebé». El grito de «por todos» es lo mas alto del video.
La voz (scripts/voz_nueva.py) ya actua sola: con actua=0 no se le toca la melodia ni la velocidad. De aqui salen las palabras que tienen que destacar (^ ^^ ! !!), las pausas, el volumen y el eco del bosque (cueva)."""
GENERAL=dict(actua=0.,v=1.0,m=1.3,techo=9,garganta=0,grave=1,blando=1,volumen=1.,cresta=9.,aire=.54,entrada=.12,baile=0)
NUEVA=dict(voz='tuga',voces={'B':'bruno','A':'abuela'})
VOCES=dict(
 N=dict(f=1.0,eq=[(200,-2.2,1.0),(400,-0.6,1.0),(800,2.2,1.0),(1600,0.9,1.0),(3200,2.0,1.0),(6400,-4.5,1.0),(10000,-2.1)],eses=-13,compresion=1.25),   # Tuga
 B=dict(f=1.0,eq=[(140,2.5,1)],eses=-12,compresion=1.4),    # Bruno: un crio con garganta de gigante
 A=dict(f=1.0,eq=[(300,-1.5,1)],eses=-12,compresion=1.3))   # la abuela
CORO=[(.80,-7,.012,.99),(.90,-6,.005,1.01),(1.13,-6,.009,1.0),(1.26,-8,.020,.985)]
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../motor')); from cierre import FRASES_CORTO
RESPIRA='soplo' # el aire se hace en interpreta.py
FRENOS=()
BRU=dict(voz='B',v=.96,t=1.2,g=2.4,e=.8,m=1.4,cueva=.30)
FRASES=dict(
 a1=[('!!¡Uno!',dict(BRU,d=.30))],
 a2=[('En este ^pueblo,',dict(fin=1,v=1.04,t=1.0,g=.8,e=.3,m=1.45,d=.16)),('si oyes ^^contar en el ^bosque...',dict(fin=1,v=1.0,t=1.0,g=.4,e=.1,m=1.5,d=.36)),('!!corre.',dict(v=1.0,t=1.4,g=2.0,e=.8,m=1.4,alarga=(0,1.15),d=.30))],
 a3=[('Porque si llega a ^^cien y sigues en la ^calle...',dict(fin=1,v=1.10,t=1.2,g=.8,e=.4,m=1.5,d=.24))],
 a4=[('!!¡Cien!',dict(BRU,g=3.0,d=.30))],
 a5=[('te conviertes en lo que tengas al !!lado.',dict(v=1.0,t=.9,g=1.2,e=.4,m=1.5,alarga=(7,1.15),d=.46))],
 # los que se quedaron en la calle: un chiste cada uno
 b1=[('El ^alcalde se apoyó en un ^^banco.',dict(r=(1,-27),v=1.08,t=1.3,g=.6,e=.3,m=1.6,d=.32)),('Ahora se le sientan !!encima.',dict(v=1.02,t=1.3,g=.6,e=.2,m=1.6,d=.36))],
 b2=[('Y ^Nube, mi oveja,',dict(fin=1,v=1.04,t=1.0,g=.2,e=.1,m=1.5,d=.16)),('es el único ^^buzón con ^lana.',dict(v=1.04,t=1.4,g=.6,e=.3,m=1.65,d=.36))],
 b3=[('Nadie sabe quién ^cuenta:',dict(r=(0,-28),v=1.0,t=.7,g=-.6,e=-.2,m=1.5,d=.30)),('los que lo han visto son !!farolas.',dict(v=1.0,t=1.0,g=.8,e=.2,m=1.6,alarga=(6,1.15),d=.40))],
 b4=[('Solo sabemos una ^cosa.',dict(v=.98,t=.6,g=-.8,e=-.3,m=1.5,d=.34)),('Siempre se salta el !!treinta !!y !!siete.',dict(v=1.0,t=1.0,g=.8,e=.3,m=1.6,d=.26))],
 b5=[('!!¡Treinta !!y !!seis!',dict(BRU,d=.34)),('!!¡Treinta !!y !!ocho!',dict(BRU,g=2.8,d=.40))],
 c1=[('Mi ^^abuela es la única que no corre.',dict(v=1.02,t=1.0,g=.0,e=.0,m=1.55,d=.36)),('Dice que esa voz le ^^suena.',dict(v=.94,t=.7,g=-.8,e=-.3,m=1.55,alarga=(5,1.2),d=.44))],
 # anoche
 d1=[('Yo soy ^Tuga,',dict(fin=-1,r=(1,-27),v=.98,t=.6,g=.6,alarga=(2,1.25),d=.18)),('el más ^^lento del pueblo,',dict(fin=1,v=1.0,t=1.2,g=.4,e=.2,m=1.6,frena=(2,6,1.4),d=.22)),('y anoche no me daba tiempo a llegar a ^casa.',dict(v=1.08,t=1.0,g=.2,e=.1,m=1.5,d=.34))],
 d2=[('Así que me escondí donde ^nunca iba a mirar:',dict(fin=1,v=1.02,t=.8,g=-.4,e=-.1,m=1.5,d=.36)),('detrás de su propio !!árbol.',dict(v=.94,t=.8,g=.8,e=.2,m=1.55,cueva=.10,alarga=(4,1.2),d=.44))],
 d3=[('!!¡Noventa !!y !!nueve!',dict(BRU,d=.50)),('!!¡Cien!',dict(BRU,g=3.2,d=.42))],
 d4=[('Algo ^^enorme me pasó por encima',dict(fin=1,v=1.04,t=1.0,g=.8,e=.3,m=1.5,cueva=.08,d=.20)),('y corrió hacia el ^pueblo.',dict(v=1.0,t=.8,g=-.2,e=.0,m=1.5,d=.60))],
 # el arbol
 e1=[('Y en el árbol, escrito a ^navaja, ponía:',dict(fin=1,r=(0,-28),v=.98,t=.7,g=-.8,e=-.2,m=1.5,cueva=.10,d=.36)),('«Cuenta tú, ^^Bruno.',dict(v=.94,t=1.0,g=.0,e=.1,m=1.55,cueva=.10,d=.30)),('Nosotros nos ^escondemos».',dict(v=.94,t=.9,g=-.4,e=-.1,m=1.55,cueva=.10,d=.46))],
 e2=[('Había seis ^nombres.',dict(v=.98,t=.6,g=-.6,e=-.2,m=1.5,cueva=.08,d=.40)),('El último...',dict(fin=1,v=.92,t=.5,g=-.8,e=-.3,cueva=.08,d=.52)),('era el de mi !!abuela.',dict(v=.96,t=1.1,g=.8,e=.3,m=1.6,cueva=.08,alarga=(4,1.2),d=.50))],
 e3=[('No estaba ^cazando.',dict(r=(0,-28),v=.98,t=.8,g=-.6,e=-.2,m=1.55,d=.36)),('Estaba jugando al ^^escondite.',dict(v=1.0,t=1.4,g=.4,e=.3,m=1.7,d=.46)),('Y llevaba !!setenta !!años buscándolos.',dict(v=.90,t=.6,g=-1.0,e=-.5,m=1.5,alarga=(3,1.2),d=.60))],
 # por fin se le ve
 f1=[('Entonces !!volvió.',dict(v=.96,t=.8,g=.6,e=.2,m=1.5,cueva=.10,d=.56)),('Y por fin lo ^vi.',dict(fin=1,v=.94,t=.6,g=-.6,e=-.2,m=1.5,cueva=.10,d=.60)),('Era...',dict(fin=1,v=.92,t=.4,g=-1.0,e=-.4,cueva=.10,d=.72)),('un !!bebé.',dict(v=1.0,t=1.8,g=1.6,e=.6,m=1.8,alarga=(1,1.15),d=1.0))],
 f2=[('Los gigantes crecen muy ^^despacio.',dict(v=1.04,t=1.3,g=.2,e=.1,m=1.65,d=.46))],
 f3=[('Fue a !!tocarme.',dict(v=1.02,t=1.2,g=1.2,e=.5,m=1.5,d=.44)),('Pero en el ^escondite, el ^^último puede salvar a todos.',dict(r=(0,-28),v=1.04,t=1.3,g=.6,e=.3,m=1.65,d=.40)),('Y a ser el ^último...',dict(fin=1,v=1.0,t=1.0,g=.0,e=.1,m=1.55,d=.34)),('no me gana ^^nadie.',dict(v=.98,t=1.4,g=.6,e=.3,m=1.7,alarga=(3,1.15),d=.44))],
 f4=[('Toqué el ^árbol.',dict(v=.96,t=.9,g=-.2,e=.0,m=1.5,d=.44)),('!!«¡Por mí y por !!todos mis compañeros!»',dict(v=1.0,t=2.2,g=3.2,e=1,m=1.5,crece=(-.5,2),cueva=.16,d=.80))],
 # vuelven
 g1=[('!!¡Pop!',dict(v=1.02,t=1.6,g=1.8,e=.7,d=.30)),('El banco era el ^^alcalde.',dict(v=1.08,t=1.4,g=.8,e=.4,m=1.6,d=.34)),('!!¡Pop!',dict(v=1.02,t=1.6,g=1.8,e=.7,d=.30)),('El buzón dijo ^«bee».',dict(v=1.02,t=1.5,g=.8,e=.4,m=1.6,alarga=(3,1.4),d=.46))],
 g2=[('Y mi ^abuela salió en zapatillas.',dict(r=(1,-28),v=.98,t=.8,g=-.4,e=-.1,m=1.5,d=.46)),('^«Perdona, ^Bruno.',dict(voz='A',v=.92,t=.6,g=.6,e=-.2,m=1.5,d=.40)),('^Me ^llamaron ^a ^cenar.»',dict(voz='A',v=.94,t=.7,g=.6,e=-.1,m=1.5,d=.60))],
 g3=[('!!«¿Y !!qué !!había?»',dict(voz='B',v=.96,t=1.4,g=1.6,e=.4,m=1.6,cueva=.10,d=1.0))],
 h1=[('Ahora le toca esconderse a ^^él.',dict(r=(1,-28),v=1.06,t=1.4,g=.6,e=.3,m=1.65,d=.34)),('Lleva tres días detrás de una ^farola.',dict(v=1.02,t=1.2,g=.2,e=.1,m=1.65,d=.44))],
 h2=[('Lo ve el pueblo ^entero,',dict(fin=1,v=1.02,t=1.0,g=.0,e=.1,m=1.6,d=.26)),('pero nadie dice ^^nada.',dict(v=.96,t=.9,g=-.6,e=-.2,m=1.6,alarga=(3,1.2),d=.44))],
 h3=[('Y cuando ^contamos...',dict(fin=1,v=.98,t=.8,g=-.2,e=.0,m=1.55,d=.36)),('nos saltamos el ^^treinta ^^y ^^siete.',dict(v=.96,t=1.2,g=.2,e=.1,m=1.65,d=.80))],
 **FRASES_CORTO)
