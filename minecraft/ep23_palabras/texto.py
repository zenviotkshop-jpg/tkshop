"""El guion y la direccion de la voz, en un solo sitio: de aqui salen guion.js y las FRASES de direccion.py (python3 ep23_palabras/texto.py).
^ y ^^ destacan una palabra; !! ademas la sube de tono. Cada linea: (id, hueco final, [(texto, como se dice)])."""
import os,re
def d(**k): return k
M=d(v=1.02,t=.8,g=-.3,e=-.1,m=1.5)      # misterio
N=d(v=1.07,t=1.1,g=.2,e=.2,m=1.6)       # contando
C=d(v=1.06,t=1.4,g=.5,e=.35,m=1.7)      # chiste
G=d(v=1.0,t=1.2,g=.8,e=.2,m=1.65)       # golpe
def x(b,gap,**k): r=dict(b); r.update(k); r['d']=gap; return r
O=dict(voz='O',v=.98,t=1.2,g=.4,e=0,m=1.5); AB=dict(voz='A',v=1.04,t=1.4,g=.9,e=.5,m=1.55); S=dict(voz='S',v=1.0,t=1.1,g=.5,e=.3,m=1.5); PA=dict(voz='P',v=.96,t=1.0,g=.2,e=.5,m=1.45); L_=dict(voz='L',v=.96,t=1.1,g=.2,e=-.1,m=1.5); TR=d(v=.98,t=.9,g=0,e=-.45,m=1.5)      # triste
GR=d(v=1.02,t=1.9,g=1.7,e=.7,m=1.75)
T=[
 ('a1',.34,[('!!¡En !!este !!pueblo!',d(fin=1,v=1.0,t=2.4,g=3.0,e=.9,m=1.9,d=.16)),('Todos nacemos... con las palabras !!contadas.',d(v=1.05,t=1.6,g=1.3,e=.5,m=1.7,d=.34))]),
 ('a2',.44,[('Las llevas en la !!muñeca. Hablas... y baja el !!número.',x(N,.34)),('Y cuando llega a ^^cero... te duermes. Para !!siempre.',x(M,.44))]),
 ('a3',.34,[('Así que aquí nadie las !!malgasta. En las ^^bodas, los novios dicen que sí... con la !!cabeza.',x(C,.34))]),
 ('a4',.36,[('El ^^alcalde da los discursos por !!señas. No le entiende !!nadie. Como !!siempre.',x(C,.36))]),
 ('a5',.42,[('Y la ^^florista habla con sus !!plantas. Ya le hemos comprado la !!cama.',x(C,.42))]),
 ('b1',.40,[('Mi hermano ^^Turbo tenía cuatro !!millones. Yo... ^^doce. El que más del ^^pueblo. Y nadie sabía por !!qué.',x(N,.40))]),
 ('b2',.50,[('¿Y mi ^^padre? Mi padre tenía !!tres.',x(M,.50)),('Tres !!palabras.',x(G,.50))]),
 ('b3',.40,[('Todo el mundo se !!reía de él.',x(N,.22)),('«¿En qué las habrá !!gastado?»',dict(L_,d=.40,t=1.5,e=.3))]),
 ('b4',.50,[('A mí no me habló !!nunca. Ni una !!vez.',x(TR,.50,e=-.2))]),
 ('c1',.40,[('En mi ^^cumpleaños... levantó un !!cartel. Cuando marqué mi primer ^^gol... solo !!aplaudió.',x(N,.40,e=0))]),
 ('c2',.50,[('Si tenía una ^^pesadilla, se sentaba en mi !!cama. Y no decía !!nada. Así que dejé de !!llamarle.',x(TR,.50,e=-.2))]),
 ('c3',.60,[('En la fiesta del ^^cole le dieron el !!micrófono. Todos ^^callados. Me !!miró. Abrió la !!boca...',x(M,.60)),('Y se volvió a !!sentar.',x(TR,.56))]),
 ('c4',.54,[('Esa noche !!exploté.',x(N,.26)),('«¡Ni una !!palabra! ¡No me has dado ni !!una! ¡No quiero verte !!más!»',x(GR,.46,g=1.3)),('Él solo... dijo que sí con la !!cabeza.',x(TR,.54))]),
 ('d1',.46,[('Al día siguiente hice la !!maleta. El tren ya se !!iba... cuando le vi ^^correr por el !!andén.',x(M,.46,g=.2))]),
 ('d2',.70,[('Me cogió la !!mano. Me !!miró. Y por primera vez... oí su !!voz.',x(M,.50,e=.1)),('«Te ^^quiero... !!hijo.»',dict(PA,d=.70,v=.92))]),
 ('d3',.70,[('Y en su muñeca... ponía !!cero.',x(M,.50,e=-.2)),('Se me ^^durmió... en los !!brazos.',x(TR,.70))]),
 ('e1',.50,[('Lo subimos a la ^^colina de los !!dormidos. Cien camas. Cien ^^farolillos. Y nunca se ha despertado !!nadie.',x(M,.50))]),
 ('e2',.46,[('Y yo seguía !!enfadado. Toda la ^^vida... para tres !!palabras.',x(TR,.46,e=-.2,g=.3))]),
 ('e3',.50,[('Entonces mi abuela me cogió la !!mano.',x(M,.30)),('«No te ^^acuerdas... !!¿verdad?»',dict(AB,d=.50,v=.98,g=.4,e=.1))]),
 ('f1',.46,[('«Tu padre era el ^^cuentacuentos. El que más !!hablaba del pueblo. Y ^^tú... !!igual.»',dict(AB,d=.34)),('«A los ^^tres años... gastaste !!todas tus palabras.»',dict(AB,d=.50,v=1.0,g=.5,e=.2))]),
 ('f2',.50,[('Me quedé !!dormido. Y él se sentó en mi !!cama... y me leyó un !!cuento. Y !!otro. Todas las ^^noches. Un año !!entero.',x(M,.50,e=.2))]),
 ('f3',.50,[('«Le pedimos que !!parara.»',dict(AB,d=.40,v=.98,g=.3,e=-.1)),('Y la mañana que abrí los !!ojos... le quedaban !!tres.',x(M,.60,e=.1))]),
 ('f4',.60,[('El ^^cartel. El ^^gol. Las ^^pesadillas. No es que no ^^quisiera hablarme... es que me las había dado !!todas.',x(TR,.60,e=0,t=1.1))]),
 ('g1',.56,[('Entonces me miré la !!muñeca. Y tenía tres palabras de !!más.',x(M,.40,g=.2)),('Las del !!tren.',x(G,.56,v=.98))]),
 ('g2',.50,[('Las palabras no se !!gastan. Se las queda... quien las !!escucha.',x(M,.50,e=.4,g=.4))]),
 ('g3',.40,[('Por eso yo tenía doce !!millones. Por eso las ^^plantas de la florista...',x(N,.24,e=.4)),('«¡Hola, !!guapa!»',dict(O,d=.40,g=1.4,t=1.8))]),
 ('g4',.50,[('Así que subí a la ^^colina, me senté en su !!cama... y le leí un !!cuento. Y !!otro. Todo el !!invierno.',x(N,.50,e=.4))]),
 ('g5',.44,[('Y el pueblo empezó a !!subir. El panadero le leyó una !!receta. Mi ^^abuela, el periódico. Y el ^^alcalde, un discurso... y casi se nos duerme más !!fuerte.',x(C,.44))]),
 ('h1',.60,[('Hasta que una ^^mañana... abrió los !!ojos.',x(M,.50,e=.5)),('«¿Por dónde... !!íbamos?»',dict(PA,d=.60,v=.98,g=.6))]),
 ('h2',.46,[('Él, seis !!millones. Yo, seis !!millones. ^^Mitad... y !!mitad.',x(N,.46,e=.7))]),
 ('h3',.50,[('Y fuimos cama por !!cama. Hasta que en la colina no quedó ni un !!dormido.',x(N,.50,e=.7,g=.7))]),
 ('h4',.60,[('Ahora mi padre no se !!calla. Ni a las cuatro de la !!mañana.',x(C,.40)),('Y yo... no le interrumpo !!nunca.',x(N,.60,e=.7,v=1.0))]),
 ('k1',.60,[('¿Y ^^tú? Si te quedaran tres !!palabras... ¿a quién se las !!dirías?',x(M,.58,e=.3))]),
]
if __name__=='__main__':
    H=os.path.dirname(os.path.abspath(__file__)); g=lambda s: re.sub(r'\^+','*',s.replace('!!','*!'))
    L=["// \"Las palabras contadas\" - generado por texto.py. Adaptacion al mundo de Tuga de un video que paso el canal (todos nacen con un numero de palabras y el padre solo tiene tres). Que las palabras pasen a quien las escucha, la colina de los dormidos y el desenlace son de aqui.","import {CIERRE_FAROL} from '../motor/cierre_guion.js';","export const LINEAS=["]
    for i,h,fr in T: L.append(f" ['{i}','{' '.join(g(t) for t,_ in fr)}',{h}],")
    L+=[" ...CIERRE_FAROL,","];"]; open(H+'/guion.js','w').write('\n'.join(L)+'\n'); tx=' '.join(t for _,_,f in T for t,_ in f); print(len(tx.split()),'palabras')
