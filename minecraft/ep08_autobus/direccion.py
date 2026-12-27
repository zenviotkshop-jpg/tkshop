"""Direccion de la voz de «El autobús de las 3:33». Como se escribe: ver ep02_ojeras/direccion.py. En voz baja y con misterio hasta que baja el autobus; las bromas son de la abuela y de los gatos."""
GENERAL=dict(actua=0.,v=1.0,m=1.3,techo=9,garganta=0,grave=1,blando=1,volumen=1.,cresta=9.,aire=.54,entrada=.12,baile=0)
NUEVA=dict(voz='tuga',voces={'R':'comediante','A':'abuela'})
VOCES=dict(
 N=dict(f=1.0,eq=[(200,-2.2,1.0),(400,-0.6,1.0),(800,2.2,1.0),(1600,0.9,1.0),(3200,2.0,1.0),(6400,-4.5,1.0),(10000,-2.1)],eses=-13,compresion=1.25),   # Tuga 
 R=dict(f=.80,eq=[(140,3,1),(2600,1.5,1)],eses=-12,compresion=1.5),   # el Rey Rata
 A=dict(f=1.0,eq=[(300,-1.5,1)],eses=-12,compresion=1.3))   # la abuela
CORO=[(.80,-7,.012,.99),(.90,-6,.005,1.01),(1.13,-6,.009,1.0),(1.26,-8,.020,.985)]
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../motor')); from cierre import FRASES_FAROL
RESPIRA='soplo' # el aire se hace en interpreta.py
FRENOS=()
FRASES=dict(
 a1=[('!!¡En !!este !!pueblo!',dict(fin=1,v=1.0,t=2.2,g=3.0,e=.9,m=1.9,d=.16)),('¡A las ^^tres ^^y ^^treinta ^^y ^^tres de la noche...',dict(fin=1,v=1.06,t=1.0,g=.4,e=.1,m=1.5,d=.26)),('pasa un !!autobús!',dict(v=1.0,t=1.8,g=2.0,e=.7,m=1.75,alarga=(2,1.15),d=.32))],
 a2=[('Te lleva al ^^mejor día de tu vida.',dict(v=1.06,t=1.3,g=.6,e=.3,m=1.6,d=.32)),('Y nadie se ha !!bajado.',dict(v=.98,t=.8,g=-.2,e=-.1,m=1.5,alarga=(4,1.2),d=.44))],
 b1=[('Se subió el ^^alcalde.',dict(r=(0,-28),v=1.10,t=1.1,g=.2,e=.1,m=1.5,d=.20)),('Se subió la ^^pescadera.',dict(v=1.10,t=1.2,g=.4,e=.2,m=1.5,d=.26)),('Y hace un año...',dict(fin=1,v=.98,t=.6,g=-.8,e=-.3,d=.32)),('mi !!abuela.',dict(v=.94,t=.8,g=-.2,e=-.2,m=1.55,alarga=(1,1.2),d=.44))],
 b2=[('Todos mandan la misma ^postal:',dict(fin=1,r=(0,-28),v=1.08,t=1.0,g=.2,e=.1,m=1.5,d=.22)),('«Estoy genial.',dict(v=1.08,t=1.4,g=.6,e=.3,m=1.6,d=.20)),('No ^^vengáis».',dict(v=1.02,t=1.0,g=.2,e=.1,m=1.6,d=.28)),('Con la misma ^letra.',dict(v=1.04,t=.8,g=-.4,e=-.1,m=1.5,d=.26)),('Y una esquina !!mordida.',dict(v=1.0,t=1.0,g=.4,e=.1,m=1.6,d=.38))],
 b3=[('Y cada noche,',dict(fin=1,v=1.04,t=.7,g=-.6,e=-.2,d=.14)),('los ^^gatos arañan el !!suelo.',dict(v=1.0,t=.9,g=.2,e=.0,m=1.55,d=.46))],
 c1=[('Yo soy ^Tuga,',dict(fin=-1,r=(1,-27),v=1.0,t=.6,g=.6,alarga=(2,1.2),d=.16)),('y llevaba un año intentando ^^cogerlo.',dict(v=1.08,t=1.1,g=.2,e=.1,m=1.55,d=.28)),('Pero siempre llegaba a las tres y treinta y !!cuatro.',dict(v=1.10,t=1.3,g=.6,e=.3,m=1.65,d=.38))],
 c2=[('Así que esta vez salí de casa...',dict(fin=1,v=1.04,t=1.0,g=.0,e=.1,m=1.5,d=.36)),('el día !!anterior.',dict(v=1.0,t=1.4,g=.6,e=.3,m=1.7,d=.48))],
 d1=[('Por la ventana vi la ^^playa.',dict(r=(0,-28),v=1.02,t=1.2,g=.2,e=.2,m=1.6,d=.32)),('Y a mi abuela, ^^saludando.',dict(v=.98,t=1.0,g=.0,e=.1,m=1.6,d=.38))],
 d2=[('La toqué.',dict(v=.98,t=.6,g=-.8,e=-.3,d=.40)),('Era de !!cartón.',dict(v=.96,t=1.0,g=.8,e=.2,m=1.55,d=.46))],
 d3=[('Y entonces, el autobús empezó a !!bajar.',dict(v=1.02,t=1.1,g=.8,e=.3,m=1.55,alarga=(6,1.2),d=.56))],
 d4=[('Bajó,',dict(fin=1,v=1.0,t=.9,g=.2,e=.0,d=.16)),('y ^^bajó.',dict(v=.98,t=.8,g=-.4,e=-.2,m=1.5,d=.40)),('Hasta la boca de una rata !!gigante.',dict(v=1.0,t=1.4,g=1.0,e=.3,m=1.6,alarga=(6,1.15),d=.46))],
 d5=[('En la puerta había dos ^^guardaespaldas.',dict(r=(0,-28),v=1.06,t=1.0,g=.2,e=.1,m=1.55,d=.30)),('Con más ^músculos que !!cuello.',dict(v=1.04,t=1.3,g=.4,e=.2,m=1.65,d=.40))],
 d6=[('Uno llevaba tatuado ^^«Amor ^^de ^^madre».',dict(v=1.06,t=1.1,g=.2,e=.2,m=1.6,d=.34)),('El otro, un !!quesito.',dict(v=1.02,t=1.5,g=.6,e=.3,m=1.7,d=.46))],
 d7=[('Me quitaron la ^^maleta.',dict(r=(0,-28),v=1.08,t=.9,g=.0,e=.0,m=1.5,d=.22)),('Me pusieron una ^^cadena.',dict(v=1.08,t=.9,g=.0,e=.0,m=1.5,d=.24)),('Y me dieron un !!pico.',dict(v=1.02,t=1.0,g=.2,e=.0,m=1.55,d=.95))],
 e1=[('Dentro había una montaña de ^^queso.',dict(v=1.04,t=1.3,g=.4,e=.2,m=1.65,cueva=.10,d=.32)),('Y allí estaban ^^todos, encadenados,',dict(fin=1,v=1.04,t=.8,g=-.2,e=-.1,m=1.5,cueva=.10,d=.20)),('picando para el ^Rey !!Rata.',dict(v=1.0,t=1.2,g=1.0,e=.3,m=1.55,cueva=.10,d=.34))],
 e2=[('!!«¡Más !!queso!»',dict(voz='R',v=.95,t=1.6,g=3.0,e=.9,m=1.4,cueva=.26,d=.40))],
 e3=[('Mi abuela me vio y se echó a ^^llorar.',dict(r=(0,-28),v=1.02,t=.8,g=-.4,e=-.2,m=1.5,cueva=.06,d=.36)),('^«Ay, ^Tuga...',dict(fin=1,voz='A',v=.94,t=.6,g=.4,e=-.2,cueva=.06,d=.34)),('^Para ^una ^vez ^que ^llegas ^a ^tiempo.»',dict(voz='A',v=1.0,t=.9,g=.6,e=.0,m=1.5,cueva=.06,d=.54))],
 f1=[('Todos picaban ^^rápido, y cambiaban de pared.',dict(r=(0,-28),v=1.12,t=1.1,g=.4,e=.2,m=1.55,d=.30)),('Yo soy tan ^^lento...',dict(fin=1,v=1.0,t=1.2,g=.2,e=.1,m=1.6,d=.26)),('que en un mes seguía en el mismo !!agujero.',dict(v=1.06,t=1.3,g=.4,e=.2,m=1.65,d=.42))],
 f2=[('Y mi agujero...',dict(fin=1,v=.98,t=.6,g=-.6,e=-.2,d=.40)),('llegó !!arriba.',dict(v=1.0,t=1.6,g=1.4,e=.6,m=1.6,d=.46))],
 f3=[('Por ahí salió el ^^olor a queso.',dict(v=1.04,t=1.1,g=.2,e=.1,m=1.6,d=.30)),('Y por ahí entraron...',dict(fin=1,v=1.0,t=.8,g=-.2,e=-.1,m=1.5,d=.42)),('los !!gatos.',dict(v=1.0,t=1.8,g=2.0,e=.8,m=1.7,d=.90))],
 f4=[('Los guardaespaldas se pusieron a !!llorar.',dict(r=(0,-28),v=1.06,t=1.3,g=.4,e=.3,m=1.65,d=.32)),('Uno llamó a su !!madre.',dict(v=1.02,t=1.4,g=.6,e=.3,m=1.7,d=.52))],
 g1=[('El Rey Rata pidió ^^perdón.',dict(v=1.04,t=1.0,g=.2,e=.1,m=1.6,d=.34)),('Pero los gatos no hablan !!rata.',dict(v=1.04,t=1.4,g=.6,e=.3,m=1.7,d=.62))],
 h1=[('Volvimos ^^todos.',dict(r=(1,-28),v=1.02,t=1.2,g=.4,e=.3,m=1.6,d=.32)),('Ahora el autobús lo conduce mi ^^abuela.',dict(v=1.08,t=1.3,g=.4,e=.3,m=1.65,d=.30)),('Y va a la playa de ^verdad.',dict(v=1.04,t=1.2,g=.2,e=.2,m=1.6,d=.42))],
 h4=[('Los guardaespaldas llevan las !!maletas.',dict(v=1.06,t=1.4,g=.4,e=.3,m=1.7,d=.46))],
 h2=[('Sigue pasando a las tres y treinta y ^^tres.',dict(r=(0,-28),v=1.10,t=1.0,g=.0,e=.1,m=1.55,d=.30)),('Y yo sigo llegando a las tres y treinta y !!cuatro.',dict(v=1.10,t=1.2,g=.2,e=.2,m=1.65,d=.46))],
 h3=[('Pero ahora...',dict(fin=1,v=.94,t=.6,g=-.6,e=-.2,d=.42)),('me !!espera.',dict(v=.92,t=1.0,g=.2,e=.2,m=1.6,alarga=(1,1.2),d=.90))],
 **FRASES_FAROL)
