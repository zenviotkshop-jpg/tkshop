"""El guion y la direccion de la voz, en un solo sitio: de aqui salen guion.js y las FRASES de direccion.py (python3 ep11_ojos/texto.py).
^ y ^^ destacan una palabra; !! ademas la sube de tono. Cada linea: (id, hueco final, [(texto, como se dice)])."""
import os,re
def d(**k): return k
M=d(v=1.02,t=.8,g=-.3,e=-.1,m=1.5)      # misterio
N=d(v=1.06,t=1.1,g=.2,e=.2,m=1.6)       # contando
C=d(v=1.05,t=1.4,g=.5,e=.35,m=1.7)      # chiste
G=d(v=1.0,t=1.2,g=.8,e=.2,m=1.65)       # golpe
def x(b,gap,**k): r=dict(b); r.update(k); r['d']=gap; return r
O=dict(voz='O',v=1.0,t=1.0,g=.6,e=.2,m=1.5); AL=dict(voz='L',v=1.0,t=1.2,g=1.2,e=.4,m=1.5); PA=dict(voz='P',v=1.06,t=1.8,g=2.2,e=.6,m=1.7)
T=[
 ('a1',.40,[('!!¡En !!este !!pueblo!',d(fin=1,v=1.0,t=2.4,g=3.0,e=.9,m=1.9,d=.16)),('¡Cuando cierras los ^^ojos...',d(fin=1,v=1.04,t=1.2,g=.8,e=.3,m=1.6,d=.24)),('ves lo que ve el !!monstruo!',d(v=1.0,t=1.9,g=2.0,e=.6,m=1.75,d=.36))]),
 ('a2',.45,[('Anoche los cerré ^^yo.',x(M,.30,r=(0,-28))),('Y el monstruo estaba mirando una ^^ventana.',x(M,.32)),('La !!mía.',x(G,.44,v=.96))]),
 ('a3',.50,[('Me vi a mí mismo, tumbado en mi ^^cama.',x(M,.32,r=(0,-28))),('Y entonces levantó una ^^mano...',x(M,.28,fin=1,t=1.0)),('con !!garras.',x(G,.46))]),
 ('b1',.40,[('Si te mira por la ^^ventana...',x(N,.26,fin=1,r=(0,-28))),('te despiertas siendo una !!oveja.',x(C,.38))]),
 ('b2',.40,[('Le pasó al ^^jardinero.',x(N,.22)),('Y a la ^^pescadera.',x(N,.26)),('Cada día hay más ovejas en el ^^prado.',x(M,.28)),('Todas con un !!cencerro.',x(G,.40,g=.4))]),
 ('c1',.40,[('Yo soy ^Tuga.',x(N,.22,r=(1,-27),t=.8)),('Salí de casa ^^corriendo.',x(N,.26)),('Tardé media hora en llegar a la !!puerta.',x(C,.40))]),
 ('c2',.40,[('Y allí estaba ^^Nube, mi mejor amiga.',x(N,.28,r=(0,-28))),('Es oveja, pero de !!nacimiento.',x(C,.34)),('Había visto mi ventana y venía a ^salvarme.',x(N,.38))]),
 ('c3',.40,[('Al otro lado de la calle estaba el ^^panadero.',x(M,.28)),('No hacía pan. Solo nos !!miraba.',x(G,.42,g=.3,e=0))]),
 ('c4',.35,[('Nube me dio la ^^mano y subimos al ^^molino.',x(N,.34,r=(0,-28))),('«Cierra los ^^ojos.',x(O,.24)),('Una... dos... !!tres.»',x(O,.36,v=.94,g=.6))]),
 ('c5',.45,[('Todo ^^negro.',x(M,.32)),('«¿Ves? Se ha ^^dormido.',x(O,.22)),('Abre tú !!primero.»',x(O,.44))]),
 ('d1',.40,[('Por la mañana, nadie se me ^^acercaba.',x(N,.26,r=(0,-28))),('Sabían que yo era el !!siguiente.',x(G,.40,e=0))]),
 ('d2',.40,[('El alcalde tocó la ^^campana y todo el pueblo cerró los ^^ojos.',x(N,.26,r=(0,-28))),('Yo aún iba por la ^^cuesta.',x(C,.30,t=1.2)),('Todo ^^negro.',x(M,.24)),('El monstruo estaba !!durmiendo.',x(G,.40))]),
 ('d3',.40,[('Y solo quedaba uno en la ^^cama:',x(N,.24,fin=1)),('el !!panadero.',x(G,.40))]),
 ('d4',.45,[('Lo encerraron en el ^^gallinero.',x(N,.26,r=(1,-28))),('!!«¡Yo vi quién !!era!»,',dict(PA,d=.24)),('gritaba.',x(N,.28,t=.6,g=-.4)),('Pero con las gallinas no se le !!entendía.',x(C,.44))]),
 ('e1',.40,[('Yo estaba tan contento que me fui al ^^mercado.',x(C,.30,r=(0,-28))),('Y una señora cerró los ojos para ^^estornudar...',x(N,.26,fin=1)),('y !!gritó.',x(G,.40,t=1.6,g=1.2))]),
 ('e2',.40,[('Me ^^señalaba a mí.',x(N,.26,r=(0,-28))),('Así que los cerré. Y vi un ^^caparazón.',x(M,.30)),('El !!mío. Por ^^detrás.',x(G,.42))]),
 ('e3',.40,[('Me di la ^^vuelta.',x(N,.24)),('Tardé un poco.',x(C,.28,t=1.0)),('Y detrás... estaba el mercado !!entero.',x(G,.42))]),
 ('e4',.45,[('Salieron todos ^^corriendo. Menos ^^Nube.',x(N,.30,r=(0,-28))),('Me apretó la mano tan fuerte que me hizo !!daño.',x(M,.44))]),
 ('f1',.40,[('Nos escondimos en los ^^tejados.',x(N,.28,r=(0,-28))),('«Una, dos, ^^tres.',x(O,.24)),('¿Ves? ^^Negro. Estás a !!salvo.»',x(O,.44))]),
 ('f2',.55,[('Y me preguntó:',x(M,.24,fin=1,r=(0,-28))),('«¿Y si el monstruo es alguien ^^bueno?»',x(O,.38,v=.94,t=.9,g=.2)),('«Me daría ^^igual», le dije.',x(N,.36,t=.8,g=-.2)),('Y Nube no dijo nada !!más.',x(M,.54))]),
 ('f3',.45,[('Entonces lo ^^pillé.',x(G,.28,r=(0,-28))),('Nadie se duerme tan ^^rápido.',x(N,.28)),('El monstruo no dormía. Cerraba los ojos con !!nosotros.',x(G,.44))]),
 ('g1',.35,[('Toqué la ^^campana. Vino el pueblo ^^entero.',x(N,.28,r=(0,-28),t=1.4,g=.6)),('«¡Una, dos, ^^tres!',dict(AL,d=.40)),('!!¡Abrid!»',dict(AL,g=2.0,d=.36))]),
 ('g2',.45,[('Y todos abrieron. Menos !!yo.',x(G,.30,r=(0,-28))),('Porque si el monstruo los cierra con todos, los abre con ^^todos.',x(N,.30)),('Solo había que abrirlos el ^^último.',x(N,.26)),('Y para eso he !!nacido.',x(C,.44))]),
 ('g3',.45,[('Vi la ^^plaza.',x(M,.26)),('Me vi a ^^mí, con los ojos cerrados.',x(M,.28)),('Muy !!cerca.',x(M,.30)),('Y el monstruo miró hacia ^^abajo.',x(M,.44))]),
 ('g4',.70,[('Había dos manos ^^cogidas.',x(M,.32,v=.98)),('Una era la ^^mía.',x(M,.36,v=.98)),('La otra... era de !!lana.',x(G,.70,v=.94))]),
 ('h1',.45,[('Nube no había venido a ^^salvarme.',x(M,.28,r=(0,-28))),('Ya estaba en mi !!ventana.',x(G,.44))]),
 ('h2',.40,[('Echó a ^^correr hacia el molino. Y yo ^^detrás.',x(N,.28,r=(0,-28),t=1.4,g=.5)),('Me tuvo que !!esperar.',x(C,.40))]),
 ('h3',.45,[('«¿Por ^^qué?», le grité.',x(N,.32,t=1.4,g=.8)),('«Porque con un ^^lobo no juega ^^nadie. Con una oveja, !!sí.»',x(O,.44,v=.96,t=1.0,g=.3))]),
 ('h4',.45,[('«A ti nunca te hice ^^oveja.',x(O,.28,v=.96,g=.2)),('Tú ya eras mi !!amigo.»',x(O,.46,v=.94,g=.3))]),
 ('h5',.45,[('Y la barandilla se !!rompió.',x(G,.32,t=1.6,g=1.2)),('La agarré del ^^cencerro. Pero el cencerro se !!soltó.',x(G,.42))]),
 ('h6',.45,[('Se le fue la ^^lana volando. Y debajo había un !!lobo.',x(G,.44,g=.6))]),
 ('h7',.60,[('En la plaza seguían con los ojos ^^cerrados. Así que cayeron todos con !!ella.',x(N,.32,r=(0,-28),t=1.4)),('Los ^^tejados... la ^^paja...',x(N,.26,fin=1,t=1.5,g=.6)),('y !!negro.',x(M,.60))]),
 ('i1',.45,[('En la paja no había ^^nadie.',x(M,.32,r=(0,-28))),('Les quitamos los ^^cencerros a las ovejas y volvieron a ser vecinos.',x(N,.28)),('Más o !!menos.',x(C,.44))]),
 ('i2',.45,[('Todos estaban ^^contentos. Menos !!yo.',x(M,.44))]),
 ('j1',.55,[('Esa noche cerré los ^^ojos.',x(M,.32,r=(0,-28))),('Y vi mi !!ventana.',x(G,.54,v=.96))]),
 ('j2',.55,[('La mano se ^^levantó. Y por fin lo ^^entendí.',x(M,.30,r=(0,-28))),('La primera noche tampoco venía a por mí.',x(M,.30)),('Me estaba !!saludando.',x(G,.54,v=.96,e=.3))]),
 ('j3',.60,[('Así que, sin abrir los ojos... la saludé !!yo.',x(N,.60,v=1.0,e=.35,m=1.6))]),
 ('j4',.90,[('Ahora viene todas las ^^noches.',x(N,.28,r=(1,-28),e=.3)),('Y cuando el pueblo cierra los ojos, ya solo ve ^^una cosa.',x(N,.30)),('A mí... !!roncando.',x(C,.85))]),
]
if __name__=='__main__':
    H=os.path.dirname(os.path.abspath(__file__)); g=lambda s: re.sub(r'\^+','*',s.replace('!!','*!'))
    L=["// \"Los ojos del monstruo\" - generado por texto.py. Parte de la idea de un video que paso el canal (al cerrar los ojos ves lo que ve el malo, y el malo es quien te da la mano). Personajes, reglas, chistes y final son de Tuga.","import {CIERRE_FAROL} from '../motor/cierre_guion.js';","export const LINEAS=["]
    for i,h,fr in T: L.append(f" ['{i}','{' '.join(g(t) for t,_ in fr)}',{h}],")
    L+=[" ...CIERRE_FAROL,","];"]; open(H+'/guion.js','w').write('\n'.join(L)+'\n'); tx=' '.join(t for _,_,f in T for t,_ in f); print(len(tx.split()),'palabras')
