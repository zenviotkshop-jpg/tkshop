"""El guion y la direccion de la voz, en un solo sitio: de aqui salen guion.js y las FRASES de direccion.py (python3 ep20_escondite_muerte/texto.py).
^ y ^^ destacan una palabra; !! ademas la sube de tono. Cada linea: (id, hueco final, [(texto, como se dice)])."""
import os,re
def d(**k): return k
M=d(v=1.02,t=.8,g=-.3,e=-.1,m=1.5)      # misterio
N=d(v=1.07,t=1.1,g=.2,e=.2,m=1.6)       # contando
C=d(v=1.06,t=1.4,g=.5,e=.35,m=1.7)      # chiste
G=d(v=1.0,t=1.2,g=.8,e=.2,m=1.65)       # golpe
def x(b,gap,**k): r=dict(b); r.update(k); r['d']=gap; return r
I=dict(voz='I',v=.94,t=1.0,g=.3,e=.1,m=1.45); AB=dict(voz='A',v=1.04,t=1.4,g=.9,e=.5,m=1.55); S=dict(voz='S',v=1.0,t=1.1,g=.5,e=.3,m=1.5); GR=d(v=1.02,t=1.9,g=1.7,e=.7,m=1.75)
T=[
 ('a1',.30,[('!!¡En !!este !!pueblo!',d(fin=1,v=1.0,t=2.4,g=3.0,e=.9,m=1.9,d=.16)),('Cuando la ^^Muerte viene a por ti... eliges un !!juego.',d(v=1.05,t=1.7,g=1.5,e=.5,m=1.75,d=.34))]),
 ('a2',.36,[('Si le ganas, ^^vives. Yo elegí el !!escondite.',x(N,.34,g=.5))]),
 ('a3',.38,[('Es más alta que una ^^casa. Y nunca le ha ganado !!nadie.',x(M,.36,g=.2))]),
 ('a4',.34,[('Sardina, la más ^^fuerte, eligió un pulso. La Muerte usó un !!dedo.',x(C,.32)),('Mechas, el más ^^rápido, una carrera. La Muerte ya estaba en la !!meta.',x(C,.34))]),
 ('a5',.36,[('Y don ^^Paco eligió no !!pestañear. Contra una ^^calavera... que no tiene !!párpados.',x(C,.38))]),
 ('a6',.42,[('Aguantó ^^dos días. Y en esos dos días no se murió !!nadie.',x(N,.26)),('Porque esa es la ^^norma: hasta que acabe tu partida, la Muerte no puede llevarse a nadie !!más.',x(M,.30,g=.4)),('Y entonces don Paco... !!pestañeó.',x(C,.40,v=1.0))]),
 ('a7',.46,[('Si pierdes, la sigues ^^colina arriba. Ella va delante. Y nunca mira !!atrás.',x(M,.44))]),
 ('b1',.38,[('¿Y yo? En mí no se fija !!nadie. En clase nos cuentan cada mañana... y siempre falta !!uno. El panadero una vez se me sentó !!encima.',x(C,.36))]),
 ('b2',.40,[('Solo mi hermano ^^Turbo me ve siempre. Y Turbo no sabe guardar un !!secreto. Le contó a la abuela su fiesta ^^sorpresa. !!Dos veces.',x(C,.40,e=.5))]),
 ('b3',.46,[('Ese invierno, la abuela tenía ^^noventa y nueve años... y ya no se levantaba de la !!cama.',x(M,.28,e=-.3)),('Y entonces llamaron a la !!puerta.',x(M,.42,g=.3))]),
 ('c1',.36,[('Turbo me dio la ^^mano. Y !!abrí.',x(M,.30)),('«Tú... !!mañana»,',dict(I,d=.16,v=.90)),('le dijo a la abuela. Y me señaló a !!mí.',x(M,.22,g=.4)),('«Esta noche, !!tú. Elige un ^^juego.»',dict(I,d=.40))]),
 ('c2',.42,[('No soy ^^fuerte. No soy ^^rápido. Pero pensé en don Paco... y en sus dos !!días.',x(N,.24)),('¿Y si elegía un juego que no se acabara !!nunca?',x(M,.32,g=.7,e=.3)),('!!«El escondite.»',x(G,.42))]),
 ('c3',.40,[('La Muerte se rio tan ^^fuerte... que se cayó la nieve de los !!tejados.',x(C,.38))]),
 ('c4',.44,[('Se tapó los ^^ojos y contó hasta !!cien.',x(N,.22)),('Yo solo necesité cinco !!segundos.',x(M,.42,g=.5))]),
 ('d1',.36,[('«¡Allá !!voy!»',dict(I,d=.24,g=.9,t=1.5)),('Levantó nuestro !!tejado.',x(N,.16,g=.5)),('«¡Cierra, que entra !!frío!»',dict(AB,d=.34))]),
 ('d2',.38,[('Miró en las chimeneas y debajo de las ^^camas. Levantó el castillo ^^entero... con el alcalde dentro, en !!pijama.',x(C,.38))]),
 ('d3',.42,[('La abuela se sentó en la cama y pidió !!sopa. El panadero se cayó del tejado, de ^^cabeza... y preguntó qué día !!era.',x(C,.26)),('Nadie podía morirse... hasta que me !!encontrara.',x(M,.40,g=.4))]),
 ('d4',.42,[('Agarró el ^^mar por la orilla... y lo apartó como una !!manta. Ballenas. Tiburones. Mil barcos ^^perdidos. Y ni rastro de !!mí.',x(M,.40,g=.5))]),
 ('e1',.42,[('Pero a la tercera noche... se acordó de algo. ^^Alguien me había dado la !!mano.',x(M,.40))]),
 ('e2',.44,[('Se sentó en la nieve al lado de ^^Turbo. El que no sabe guardar un !!secreto.',x(M,.28)),('«Pequeño... ¿dónde está !!Tuga?»',dict(I,d=.42,v=.92))]),
 ('e3',.50,[('Turbo la ^^miró. Y luego, por encima de su hombro... me miró a !!mí.',x(M,.50,g=.4))]),
 ('f1',.40,[('Yo estaba justo !!detrás. Siempre estuve ^^detrás.',x(G,.26)),('La Muerte nunca mira ^^atrás, ¿os acordáis? Mientras contaba, di cinco pasos... y me agarré a su !!capa.',x(N,.36,g=.5))]),
 ('f2',.44,[('Cuando levantó el castillo, yo estaba ^^detrás. Cuando apartó el mar, ^^también... con un cangrejo en el !!pie.',x(C,.42))]),
 ('f3',.50,[('Turbo tenía la boca !!abierta. Una palabra... y se acababa ^^todo.',x(M,.36,g=.3)),('«No lo he !!visto.»',dict(S,d=.36)),('Fue el primer secreto que guardó en su !!vida.',x(N,.46,e=.7))]),
 ('g1',.44,[('«Me !!rindo»,',dict(I,d=.16)),('dijo la Muerte. Y yo, desde su espalda: ^^«¡Gracias!» Pegó tal salto... que se le cayó la !!cabeza.',x(C,.42,e=.6))]),
 ('g2',.46,[('Había ganado. Pero ya era ^^mañana. Y le tocaba a la !!abuela.',x(M,.26,g=.2)),('«Elige un !!juego.»',dict(I,d=.30)),('«El !!parchís. A un millón de ^^partidas.»',dict(AB,d=.44))]),
 ('g3',.46,[('Por cada partida que gana la abuela, vuelve un !!vecino. Ya han vuelto ^^todos. Es que hace !!trampas.',x(C,.44,e=.6))]),
 ('g4',.50,[('Hoy cumple !!cien. Y la Muerte sigue viniendo cada noche. Ya no viene a ^^llevársela. Es que nadie le había pedido ^^nunca... !!otra partida.',x(N,.50,e=.7,g=.3))]),
 ('k1',.60,[('¿Y ^^tú? ¿Qué !!juego elegirías... que no se acabara !!nunca?',x(M,.58,e=.3))]),
]
if __name__=='__main__':
    H=os.path.dirname(os.path.abspath(__file__)); g=lambda s: re.sub(r'\^+','*',s.replace('!!','*!'))
    L=["// \"El escondite\" - generado por texto.py. Adaptacion al mundo de Tuga de un video que paso el canal (la Muerte te deja elegir juego; el se esconde detras de ella). El desenlace, desde que se rinde, es de aqui.","import {CIERRE_FAROL} from '../motor/cierre_guion.js';","export const LINEAS=["]
    for i,h,fr in T: L.append(f" ['{i}','{' '.join(g(t) for t,_ in fr)}',{h}],")
    L+=[" ...CIERRE_FAROL,","];"]; open(H+'/guion.js','w').write('\n'.join(L)+'\n'); tx=' '.join(t for _,_,f in T for t,_ in f); print(len(tx.split()),'palabras')
