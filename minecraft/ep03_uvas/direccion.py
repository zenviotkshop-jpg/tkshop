"""Direccion de la voz de «Las doce uvas». Como se escribe: ver ep02_ojeras/direccion.py. La voz de Tuga es la misma (la que aprobo el usuario).
Pendiente de la grabacion: los tramos estan partidos donde lo logico es que el narrador calle; si en alguno no calla, interpreta.py avisa y se junta. RESPIRA se rellena con sus respiraciones."""
GENERAL=dict(v=1.03,m=1.22,grave=.2,blando=.42,volumen=1.5,cresta=8.5,aire=.8,entrada=.12,baile=.16)
EQ=[(230,2.2,.9),(900,-1.2,1.),(3300,1.5,.8),(9500,-2)]
VOCES=dict(N=dict(f=1.30,piso=165,eq=EQ,eses=-13,compresion=1.4))
CORO=[(.80,-7,.012,.99),(.90,-6,.005,1.01),(1.13,-6,.009,1.0),(1.26,-8,.020,.985)]
RESPIRA=[]
FRASES=dict(
 # la norma, limpia y sin trucos
 a1=[('En este ^pueblo, si en Nochevieja te dejas una uva...',dict(v=1.0,g=.6,e=.2,d=.24)),('te quedas de !piedra.',dict(v=.94,t=.4,g=1.5,e=.6,d=.34))],
 a2=[('Un mes entero.',dict(v=.94,g=-.1,d=.28)),('Porque cada uva es un ^mes.',dict(v=1.04,t=.5,g=.3,e=.2,d=.36))],
 # los vecinos: de broma
 a3=[('Al alcalde se le cayó la de ^abril.',dict(v=1.04,t=.4,d=.30)),('Y en abril...',dict(v=1.0,t=.2,d=.32)),('lo usamos de ^!perchero.',dict(v=1.0,t=.8,g=.9,e=.4,d=.42))],
 a4=[('Mi abuela se deja la de ^marzo a propósito.',dict(v=1.04,t=.5,g=.2,d=.30)),('Es su cumpleaños.',dict(v=1.0,t=.3,d=.34)),('Lleva diez años teniendo setenta y ^nueve.',dict(v=1.0,t=.6,g=.5,e=.2,d=.44))],
 a5=[('¿Y los ^niños?',dict(v=1.02,t=1,g=.5,e=.3,d=.26)),('Se dejan la de ^septiembre.',dict(v=1.04,t=.5,d=.26)),('^!Todos.',dict(v=.98,t=.9,g=1.6,e=.7,d=.50))],
 # el Reloj
 b1=[('Las uvas que sobran se las come el Reloj.',dict(v=.98,e=-.1,d=.36))],
 b2=[('Por eso toca tan ^!rápido:',dict(v=1.10,t=.6,g=.7,e=.4,d=.22)),('con prisas...',dict(v=1.08,t=.4,d=.30)),('siempre se cae ^alguna.',dict(v=.98,t=.3,d=.46))],
 # los hermanos
 c1=[('Mi hermano Turbo se come las doce en dos segundos.',dict(v=1.04,t=.4,g=.8,e=.5,corre=(3,5.5),d=.38))],
 c2=[('Yo soy ^Tuga.',dict(v=.98,g=.4,d=.30)),('Y mastico despacio.',dict(v=.86,g=.1,d=.36)),('En doce campanadas...',dict(v=1.02,t=.2,d=.32)),('me da tiempo a ^tres.',dict(v=.98,t=.3,g=.3,d=.34))],
 c3=[('Enero, febrero y marzo.',dict(v=1.02,t=.5,d=.34)),('Y el uno de abril...',dict(v=1.0,t=.2,d=.34)),('me quedo de piedra.',dict(v=.98,frena=(3,13,2.0),d=.95))],
 c4=[('Nueve meses.',dict(v=.96,d=.30)),('Sin moverme.',dict(v=.94,g=-.4,e=-.2,d=.28)),('Sin parpadear.',dict(v=.92,g=-.7,e=-.3,d=.36))],
 c5=[('Nunca he visto el verano.',dict(v=.88,t=-.4,g=-1.2,e=-.5,d=.70))],
 d1=[('Pero cada Nochevieja me despierto con ^arena en los pies.',dict(v=1.0,t=.2,g=.1,d=.50))],
 d2=[('Es ^Turbo.',dict(v=.94,t=.2,g=-.2,e=-.1,d=.42)),('Todos los agostos me lleva a la ^playa...',dict(v=.96,t=.1,g=-.2,e=-.1,d=.40)),('por si me despierto.',dict(v=.86,t=-.4,g=-1.4,e=-.5,d=1.0))],
 # este ano
 e1=[('Así que este año solo quería una cosa:',dict(v=.98,t=.1,d=.30)),('llegar a la octava uva.',dict(v=1.0,t=.5,g=.3,e=.2,d=.34)),('^Agosto.',dict(v=.92,t=.4,g=.2,e=.1,d=.50))],
 e2=[('Primera campanada:',dict(v=1.06,t=.4,g=.3,e=.2,d=.20)),('me desperté.',dict(v=1.0,d=.32)),('Segunda:',dict(v=1.06,t=.4,g=.3,e=.2,d=.20)),('bostecé.',dict(v=.98,d=.32)),('Tercera:',dict(v=1.08,t=.6,g=.5,e=.3,d=.20)),('terminé de bostezar.',dict(v=.94,d=.32))],
 e3=[('Y el Reloj ya se estaba ^relamiendo.',dict(v=.98,g=.2,e=.1,d=.40))],
 f1=[('Entonces me llegó una ^idea.',dict(v=1.0,t=.6,g=.3,e=.2,d=.36)),('La tuve hace seis años.',dict(v=.98,t=.1,d=.42))],
 f2=[('¿Sabes cuando en clase miras el reloj...',dict(v=1.04,t=.3,d=.34)),('y el tiempo no ^pasa?',dict(v=.96,t=.4,d=.40)),('Es que el reloj te está mirando a !ti.',dict(v=.92,g=.3,e=.1,d=.42))],
 # el duelo
 f3=[('Lo miré fijamente.',dict(v=.90,g=-.2,d=.42)),('Me miró.',dict(v=.92,d=.44)),('Y se !paró.',dict(v=.90,t=.2,g=.8,e=.2,d=.80))],
 f4=[('El primero que ^parpadea, pierde.',dict(v=1.0,t=.3,g=.4,e=.2,d=.36)),('Nadie había aguantado ni un ^minuto.',dict(v=1.04,t=.4,d=.36))],
 f5=[('Yo...',dict(v=.92,d=.36)),('llevo años ^!entrenando.',dict(v=.96,t=.5,g=.9,e=.5,d=.55))],
 g1=[('Me ^!sopló.',dict(v=1.06,t=.6,g=.9,e=.5,d=.22)),('Me sacó la ^lengua.',dict(v=1.08,t=.8,g=.9,e=.5,d=.20)),('Se puso ^!bizco.',dict(v=1.06,t=1.1,g=1.2,e=.6,d=.34)),('Y yo...',dict(v=.94,g=-.4,e=-.2,d=.40)),('nada.',dict(v=.90,g=-.6,e=-.3,d=.50))],
 # Turbo espera
 g2=[('Pero no podía mirar las uvas.',dict(v=1.0,t=.1,d=.36)),('Me las fue dando ^Turbo.',dict(v=.94,g=-.5,e=-.2,d=.36)),('Una a una.',dict(v=.86,t=-.3,g=-1,e=-.4,d=.40))],
 g3=[('El más rápido del pueblo...',dict(v=.98,t=.1,g=-.3,e=-.1,d=.38)),('esperando a que yo masticara.',dict(v=.86,t=-.4,g=-1.2,e=-.5,d=.66))],
 g4=[('Abril.',dict(v=1.0,t=.2,g=.2,e=.1,d=.30)),('^Mayo.',dict(v=1.02,t=.7,g=.5,e=.3,d=.28)),('^Junio.',dict(v=1.04,t=1.2,g=.9,e=.5,d=.32)),('Nunca había llegado tan ^!lejos.',dict(v=.98,t=1,g=1.2,e=.6,d=.44))],
 g5=[('Con tanto esperar,',dict(v=1.04,t=.2,d=.22)),('los niños se comieron hasta la de ^septiembre.',dict(v=1.04,t=.6,g=.4,e=.3,d=.46))],
 g6=[('Y con la última en la boca...',dict(v=1.0,t=.2,g=.1,d=.50)),('parpadeé.',dict(v=.88,g=-.6,e=-.3,d=.72))],
 # la fiesta
 h1=[('¡Feliz !año!',dict(v=.96,t=1.6,g=3.2,e=1,coro=CORO,d=.50))],
 h2=[('Ese año empezó a la una y ^media.',dict(v=1.04,t=.6,g=.6,e=.4,d=.34)),('Y no sobró ni ^una uva.',dict(v=1.0,t=.5,g=.5,e=.3,d=.44))],
 h3=[('El Reloj se quedó sin cenar.',dict(v=.96,g=-.3,e=-.2,d=.40)),('Así que le dimos ^turrón.',dict(v=1.02,t=.6,g=.4,e=.2,d=.32)),('Del !duro.',dict(v=.94,t=.2,g=.6,e=.2,d=.40))],
 h4=[('Todavía está ^masticando.',dict(v=.98,t=.3,d=.60))],
 # marzo, agosto y octubre
 i1=[('En marzo, mi abuela cumplió ^!ochenta.',dict(v=.99,t=.6,g=.7,e=.4,d=1.0))],
 i2=[('Y en ^agosto...',dict(v=.92,t=.2,g=-.4,e=-.2,d=.50)),('vi el mar.',dict(v=.82,t=-.2,g=-1.2,e=-.5,d=1.5))],
 i3=[('Turbo me preguntó si me ^gustaba.',dict(v=.96,t=.2,g=-.3,e=-.1,d=.80))],
 i4=[('Le contesté en octubre.',dict(v=.98,t=.2,frena=(3,12,1.9),d=1.4))])
# silencio de la musica entre el final de una palabra y el principio de otra: (linea, numero de palabra)
PARADAS=[(('f3',-1),('f4',0)),(('g1',10),('g1',11)),(('g6',6),('h1',0))]
FRENOS=['c3','i4'] # la musica se frena con la voz, como una cinta sin pilas
