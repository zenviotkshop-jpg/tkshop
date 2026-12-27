"""Direccion de la voz de «El faro»: misterio que sube hasta los anzuelos; de la escalera en adelante, las bromas de Tuga."""
GENERAL=dict(actua=0.,v=1.0,m=1.3,techo=9,garganta=0,grave=1,blando=1,volumen=1.,cresta=9.,aire=.54,entrada=.12,baile=0)
NUEVA=dict(voz='tuga',voces={'E':'comediante','V':'abuelo','A':'abuela'})
VOCES=dict(
 N=dict(f=1.0,eq=[(200,-2.2,1.0),(400,-0.6,1.0),(800,2.2,1.0),(1600,0.9,1.0),(3200,2.0,1.0),(6400,-4.5,1.0),(10000,-2.1)],eses=-13,compresion=1.25),   # Tuga 
 E=dict(f=.74,eq=[(110,4,1),(2600,1.5,1)],eses=-12,compresion=1.6),   # el faro
 V=dict(f=1.06,eq=[(200,-1.5,1)],eses=-12,compresion=1.3),   # el nino viejisimo
 A=dict(f=1.0,eq=[(300,-1.5,1)],eses=-12,compresion=1.3))   # la abuela
CORO=[(.80,-7,.012,.99),(.90,-6,.005,1.01),(1.13,-6,.009,1.0),(1.26,-8,.020,.985)]
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../motor')); from cierre import FRASES_FAROL
RESPIRA='soplo' # el aire se hace en interpreta.py
FRENOS=()
FRASES=dict(
 a1=[('!!¡En !!este !!pueblo!',dict(fin=1,v=1.0,t=2.4,g=3.0,e=.9,m=1.9,d=.16)),('¡Cuando cumples ^^doce años...',dict(fin=1,v=1.06,t=1.1,g=.6,e=.3,m=1.6,d=.24)),('el ^^faro se pone de !!pie!',dict(v=1.0,t=1.9,g=2.0,e=.7,m=1.75,d=.32))],
 a2=[('Te pone delante dos ^^conchas.',dict(v=1.06,t=1.1,g=.2,e=.1,m=1.6,d=.26)),('La ^^dorada te da lo que pidas.',dict(v=1.06,t=1.3,g=.4,e=.3,m=1.65,d=.28)),('De la !!negra...',dict(fin=1,v=.98,t=.8,g=-.4,e=-.2,m=1.5,d=.26)),('no ha vuelto ^nadie.',dict(v=.98,t=.7,g=-.4,e=-.2,m=1.5,d=.34))],
 a3=[('Así que todos eligen la ^^dorada.',dict(r=(0,-28),v=1.08,t=1.1,g=.2,e=.2,m=1.6,d=.24)),('Y vuelven con su ^^deseo...',dict(fin=1,v=1.04,t=1.2,g=.2,e=.2,m=1.6,d=.26)),('y una !!pulsera.',dict(v=1.0,t=1.0,g=.2,e=.0,m=1.6,d=.38))],
 b1=[('Mi abuela pidió unos ^^dientes nuevos.',dict(r=(0,-28),v=1.08,t=1.3,g=.4,e=.3,m=1.65,d=.28)),('El alcalde, un sombrero más !!alto.',dict(v=1.04,t=1.5,g=.6,e=.3,m=1.7,d=.40))],
 c1=[('Yo soy ^Tuga.',dict(r=(1,-27),v=1.02,t=.8,g=.4,e=.1,d=.22)),('Turbo y yo somos ^^gemelos.',dict(v=1.06,t=1.1,g=.2,e=.2,m=1.6,d=.26)),('Pero yo salí del huevo un día !!tarde.',dict(v=1.04,t=1.4,g=.6,e=.3,m=1.7,d=.40))],
 c2=[('Así que a él le tocó ^^primero.',dict(r=(0,-28),v=1.08,t=1.0,g=.2,e=.1,m=1.55,d=.24)),('Pidió zapatillas con ^^luces.',dict(v=1.08,t=1.4,g=.4,e=.3,m=1.65,d=.26)),('Y volvió...',dict(fin=1,v=.98,t=.7,g=-.4,e=-.2,d=.28)),('sonriendo !!demasiado.',dict(v=.98,t=.9,g=.0,e=-.1,m=1.55,d=.44))],
 d1=[('Esa noche se levantó sin ^^despertarse.',dict(r=(0,-28),v=1.02,t=.8,g=-.4,e=-.2,m=1.5,d=.34)),('Y no era el !!único.',dict(v=1.0,t=.8,g=.0,e=-.1,m=1.5,d=.40))],
 d2=[('Entonces salió la ^^luna.',dict(v=1.02,t=.8,g=-.4,e=-.2,m=1.5,d=.28)),('Y vi los !!hilos.',dict(v=.98,t=1.0,g=.2,e=.1,m=1.6,d=.32)),('De cada ^^pulsera...',dict(fin=1,v=1.0,t=.8,g=-.2,e=-.1,m=1.5,d=.26)),('a los dedos del !!faro.',dict(v=.98,t=1.2,g=.8,e=.2,m=1.6,d=.44))],
 e1=[('Tiró de uno.',dict(fin=1,v=1.02,t=.8,g=.0,e=.0,d=.28)),('Y pescó...',dict(fin=1,v=1.0,t=1.0,g=.0,e=.1,d=.26)),('a la !!pescadera.',dict(v=1.04,t=1.8,g=1.6,e=.6,m=1.75,d=.40))],
 e2=[('La concha dorada se ^^abrió.',dict(v=1.04,t=1.0,g=.2,e=.1,m=1.55,d=.32)),('Y tenía !!dientes.',dict(v=.98,t=1.4,g=1.2,e=.4,m=1.65,d=.80))],
 e3=[('No eran ^^pulseras.',dict(v=1.0,t=.8,g=-.2,e=-.1,m=1.5,d=.32)),('Eran !!anzuelos.',dict(v=.96,t=1.0,g=.6,e=.1,m=1.6,d=.54))],
 f1=[('Al día siguiente cumplía ^^yo.',dict(r=(0,-28),v=1.04,t=1.0,g=.2,e=.1,m=1.6,d=.34)),('!!«¡Elige!»,',dict(voz='E',v=.92,t=1.4,g=3.0,e=.8,m=1.4,cueva=.26,d=.24)),('dijo el faro.',dict(v=1.08,t=.5,g=-.6,e=-.2,d=.30)),('Y elegí la !!negra.',dict(v=.98,t=1.4,g=1.0,e=.3,m=1.65,d=.44))],
 g1=[('Dentro había una ^^escalera.',dict(r=(0,-28),v=1.04,t=.9,g=-.2,e=-.1,m=1.5,cueva=.08,d=.26)),('Subía, y subía, y ^^subía.',dict(v=1.02,t=1.1,g=.2,e=.1,m=1.6,cueva=.08,d=.30)),('Tardé tres !!horas.',dict(v=1.02,t=1.3,g=.4,e=.2,m=1.7,cueva=.08,d=.38))],
 g2=[('Arriba había dos ventanas ^^redondas.',dict(v=1.04,t=.9,g=-.2,e=-.1,m=1.5,d=.32)),('Eran los !!ojos del faro.',dict(v=.98,t=1.2,g=.8,e=.2,m=1.6,d=.44))],
 g3=[('Y en una silla, un niño ^^viejísimo,',dict(fin=1,v=1.04,t=.9,g=-.2,e=-.1,m=1.55,d=.18)),('atado a mil ^^hilos.',dict(v=1.0,t=.9,g=.0,e=.0,m=1.55,d=.36)),('^«Por fin.',dict(voz='V',v=.94,t=.8,g=.6,e=.0,m=1.4,d=.26)),('Te toca a !!ti.»',dict(voz='V',v=.94,t=1.0,g=1.0,e=.1,m=1.5,d=.50))],
 h1=[('De la negra no vuelve nadie...',dict(fin=1,r=(0,-28),v=1.04,t=.8,g=-.4,e=-.2,m=1.5,d=.24)),('porque el faro pasas a ser !!tú.',dict(v=.98,t=1.4,g=1.0,e=.3,m=1.65,d=.42)),('Y el faro tiene !!hambre.',dict(v=.96,t=1.0,g=.8,e=.1,m=1.55,d=.46))],
 h2=[('Pero a mí todo me llega ^^tarde.',dict(r=(1,-28),v=1.04,t=1.2,g=.2,e=.2,m=1.65,d=.28)),('El hambre me llegaría el !!jueves.',dict(v=1.04,t=1.5,g=.6,e=.4,m=1.7,d=.40))],
 h3=[('Así que los solté a ^^todos.',dict(v=1.06,t=1.4,g=.8,e=.4,m=1.65,d=.24)),('Uno a uno.',dict(v=1.02,t=1.0,g=.2,e=.1,m=1.6,d=.28)),('Y la concha escupió a la !!pescadera.',dict(v=1.06,t=1.5,g=.8,e=.4,m=1.7,d=.44))],
 i1=[('Ahora el faro soy !!yo.',dict(r=(1,-28),v=1.0,t=1.5,g=.8,e=.4,m=1.7,d=.32)),('Los niños lo usan de ^^tobogán.',dict(v=1.06,t=1.4,g=.4,e=.4,m=1.65,d=.40))],
 i2=[('Solo hay un ^^problema.',dict(v=1.02,t=.9,g=.0,e=.0,m=1.55,d=.32)),('Que hoy...',dict(fin=1,v=.96,t=.7,g=-.2,e=-.1,d=.42)),('es !!jueves.',dict(v=.96,t=1.4,g=1.0,e=.3,m=1.7,d=.95))],
 b2=[('El panadero pidió no madrugar ^^nunca más.',dict(r=(0,-28),v=1.06,t=1.2,g=.2,e=.2,m=1.6,d=.28)),('Lleva seis años en la !!cama.',dict(v=1.02,t=1.4,g=.6,e=.3,m=1.7,d=.40))],
 b3=[('Y la pulsera no se la quita ^^nadie.',dict(r=(0,-28),v=1.04,t=1.0,g=.0,e=.0,m=1.55,d=.32)),('No es que no quieran.',dict(v=1.04,t=.8,g=-.2,e=-.1,d=.30)),('Es que no !!sale.',dict(v=.98,t=1.0,g=.2,e=.0,m=1.6,d=.42))],
 b4=[('De la ^^negra solo se sabe una cosa.',dict(r=(0,-28),v=1.02,t=.8,g=-.4,e=-.2,m=1.5,d=.34)),('Un niño llamado ^^Nico la abrió hace !!trescientos años.',dict(v=1.02,t=1.0,g=.0,e=-.1,m=1.6,d=.34)),('Su cartel sigue en la ^calle.',dict(v=1.0,t=.8,g=-.4,e=-.2,m=1.5,d=.44))],
 c3=[('Dejó de ^^correr.',dict(r=(0,-28),v=1.0,t=.8,g=-.4,e=-.2,m=1.5,d=.32)),('Dejó de ^^hablar.',dict(v=1.0,t=.8,g=-.4,e=-.2,m=1.5,d=.34)),('Se quedaba horas mirando al ^^faro.',dict(v=1.02,t=.8,g=-.4,e=-.2,m=1.5,d=.32)),('Y el faro...',dict(fin=1,v=.98,t=.7,g=-.4,e=-.2,d=.30)),('lo miraba a !!él.',dict(v=.96,t=1.1,g=.6,e=.0,m=1.6,d=.44))],
 c4=[('Le conté mi mejor ^^chiste.',dict(r=(1,-28),v=1.06,t=1.2,g=.2,e=.3,m=1.65,d=.32)),('Siguió sonriendo.',dict(v=1.0,t=.8,g=-.2,e=-.1,d=.30)),('Igual que !!antes del chiste.',dict(v=1.0,t=1.1,g=.2,e=.0,m=1.6,d=.44))],
 d3=[('Cogí las ^^tijeras de mi abuela.',dict(r=(0,-28),v=1.06,t=1.0,g=.0,e=.1,m=1.55,d=.28)),('Y en vez de cortarse el ^^hilo...',dict(fin=1,v=1.04,t=1.0,g=.0,e=.1,m=1.55,d=.24)),('se rompieron las !!tijeras.',dict(v=1.0,t=1.5,g=.8,e=.4,m=1.7,d=.40))],
 d4=[('Y todas las cabezas...',dict(fin=1,v=.98,t=.8,g=-.4,e=-.2,m=1.5,d=.32)),('se giraron hacia !!mí.',dict(v=.96,t=1.2,g=.8,e=.1,m=1.65,d=.50))],
 e4=[('Entonces el hilo de ^^Turbo se puso tenso.',dict(r=(0,-28),v=1.04,t=1.1,g=.2,e=.1,m=1.6,d=.32)),('Y el faro habló:',dict(fin=1,v=1.0,t=.8,g=-.2,e=-.1,d=.30)),('^«Mañana.»',dict(voz='E',v=.88,t=1.0,g=2.6,e=.4,m=1.3,cueva=.30,d=.56))],
 f0=[('Esa noche no ^^dormí.',dict(r=(0,-28),v=1.0,t=.8,g=-.4,e=-.2,m=1.5,d=.34)),('Si abría la dorada, acababa como ^^ellos.',dict(v=1.06,t=1.0,g=.0,e=.0,m=1.55,d=.28)),('Y si abría la negra, como !!Nico.',dict(v=1.04,t=1.0,g=.0,e=-.1,m=1.6,d=.40))],
 f2=[('Pero ^^Turbo siempre me ha esperado a ^mí.',dict(r=(0,-28),v=1.0,t=.8,g=-.2,e=.0,m=1.5,d=.32)),('En todas las carreras.',dict(v=1.0,t=.7,g=-.4,e=-.1,d=.36)),('Por una vez, me tocaba ir a mí a por !!él.',dict(v=1.0,t=1.2,g=.6,e=.3,m=1.65,d=.50))],
 g4=[('En el escalón ^^quinientos me adelantó un !!caracol.',dict(v=1.02,t=1.3,g=.4,e=.3,m=1.7,cueva=.08,d=.40))],
 g5=[('Era ^^Nico.',dict(r=(0,-28),v=.98,t=.9,g=.0,e=-.1,m=1.55,d=.36)),('Cumplía doce años...',dict(fin=1,v=1.0,t=.7,g=-.4,e=-.2,d=.30)),('desde hacía !!trescientos.',dict(v=.98,t=1.1,g=.4,e=.0,m=1.6,d=.50))],
 h4=[('Los hilos se me ataron a las ^^manos.',dict(r=(0,-28),v=1.06,t=1.1,g=.2,e=.1,m=1.6,d=.32)),('Levanté un dedo...',dict(fin=1,v=1.0,t=.8,g=-.2,e=.0,d=.28)),('y se levantó un ^^vecino.',dict(v=1.04,t=1.3,g=.4,e=.3,m=1.65,d=.36)),('Luego estornudé.',dict(v=1.02,t=.8,g=-.2,e=.0,d=.32)),('Volaron !!tres.',dict(v=1.0,t=1.4,g=.6,e=.3,m=1.7,d=.44))],
 h5=[('El último fue ^^Turbo.',dict(r=(0,-28),v=1.0,t=.8,g=-.2,e=.0,m=1.5,d=.32)),('Dejó de sonreír.',dict(v=.98,t=.6,g=-.6,e=-.2,d=.34)),('Miró hacia arriba, me vio...',dict(fin=1,v=1.0,t=.8,g=-.4,e=.0,d=.32)),('y sonrió de !!verdad.',dict(v=.98,t=1.4,g=.6,e=.4,m=1.65,d=.55))],
 j1=[('La barriga ^^rugió.',dict(r=(0,-28),v=1.04,t=1.1,g=.6,e=.1,m=1.6,d=.32)),('La mano se movió ^^sola...',dict(fin=1,v=1.04,t=1.1,g=.4,e=.1,m=1.6,d=.26)),('y agarró a mi !!hermano.',dict(v=1.04,t=1.8,g=1.4,e=.5,m=1.75,d=.44))],
 j2=[('Y entonces salió mi ^^abuela, con una bandeja.',dict(r=(0,-28),v=1.04,t=1.0,g=.0,e=.1,m=1.6,d=.34)),('«¿Pero a este niño le habéis dado de !!cenar?»',dict(voz='A',v=1.0,t=1.4,g=1.6,e=.4,m=1.6,d=.50))],
 j3=[('Nadie.',dict(r=(0,-28),v=.96,t=.7,g=-.4,e=-.2,d=.36)),('En trescientos años pescando ^^vecinos...',dict(fin=1,v=1.02,t=.8,g=-.2,e=-.1,m=1.5,d=.28)),('nadie se lo había !!preguntado.',dict(v=.98,t=1.0,g=.0,e=-.1,m=1.6,d=.46))],
 j4=[('Se comió doce ^^polvorones de mi abuela.',dict(r=(1,-28),v=1.06,t=1.3,g=.4,e=.3,m=1.65,d=.28)),('Y pidió !!más.',dict(v=1.0,t=1.5,g=.6,e=.4,m=1.7,d=.34)),('Es la primera vez que ^pasa.',dict(v=1.04,t=.8,g=-.2,e=.0,d=.44))],
 j5=[('Y con la barriga ^^llena...',dict(fin=1,r=(0,-28),v=1.02,t=.9,g=-.2,e=.1,m=1.55,d=.28)),('los hilos se soltaron !!solos.',dict(v=1.0,t=1.3,g=.4,e=.4,m=1.65,d=.50))],
 k1=[('Nico sopló por fin sus ^^velas.',dict(r=(0,-28),v=1.02,t=1.1,g=.0,e=.3,m=1.6,d=.30)),('Las !!trescientas doce.',dict(v=1.02,t=1.4,g=.4,e=.4,m=1.65,d=.32)),('Le ayudó el ^faro.',dict(v=1.02,t=.9,g=.0,e=.2,m=1.5,d=.44))],
 k2=[('Y ahora el faro cena todos los ^^jueves.',dict(r=(1,-28),v=1.04,t=1.1,g=.2,e=.3,m=1.6,d=.30)),('La cena se la subo ^^yo.',dict(v=1.04,t=1.0,g=.0,e=.2,m=1.6,d=.32)),('Para llegar a tiempo...',dict(fin=1,v=1.0,t=.7,g=-.2,e=.0,d=.30)),('salgo el !!lunes.',dict(v=1.0,t=1.5,g=.8,e=.4,m=1.75,d=.85))],
 **FRASES_FAROL)
