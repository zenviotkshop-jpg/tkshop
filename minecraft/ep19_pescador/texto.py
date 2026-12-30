"""El guion y la direccion de la voz, en un solo sitio: de aqui salen guion.js y las FRASES de direccion.py (python3 ep19_pescador/texto.py).
^ y ^^ destacan una palabra; !! ademas la sube de tono. Cada linea: (id, hueco final, [(texto, como se dice)])."""
import os,re
def d(**k): return k
M=d(v=1.02,t=.8,g=-.3,e=-.1,m=1.5)      # misterio
N=d(v=1.07,t=1.1,g=.2,e=.2,m=1.6)       # contando
C=d(v=1.06,t=1.4,g=.5,e=.35,m=1.7)      # chiste
G=d(v=1.0,t=1.2,g=.8,e=.2,m=1.65)       # golpe
def x(b,gap,**k): r=dict(b); r.update(k); r['d']=gap; return r
I=dict(voz='I',v=.94,t=.9,g=.3,e=.1,m=1.45); O=dict(voz='O',v=1.02,t=1.2,g=.6,e=.3,m=1.5); AB=dict(voz='A',v=1.0,t=1.1,g=.4,e=.2,m=1.5); S=dict(voz='S',v=1.04,t=1.3,g=.8,e=.4,m=1.55); GR=d(v=1.02,t=1.9,g=1.7,e=.7,m=1.75)
T=[
 ('a1',.30,[('!!¡En !!este !!pueblo!',d(fin=1,v=1.0,t=2.4,g=3.0,e=.9,m=1.9,d=.16)),('¡Nunca toques nada que cuelgue de un !!hilo!',d(v=1.05,t=1.8,g=1.8,e=.6,m=1.75,d=.30))]),
 ('a2',.42,[('Porque encima de las ^^nubes hay algo ^^pescando. Y los peces... somos !!nosotros.',x(M,.40,g=.3))]),
 ('a3',.34,[('Cada mañana bajan los ^^hilos. Una moneda de oro. Un patinete nuevo. Un helado de tres !!bolas.',x(N,.32))]),
 ('a4',.40,[('Si lo tocas... tardas dos segundos en ^^desaparecer.',x(M,.30,g=.4)),('^^Uno. !!Dos.',x(G,.40,v=.92))]),
 ('a5',.38,[('Así que aquí nadie se agacha por una ^^moneda. Los ^^globos están prohibidos. Y si juegas al ^^yoyó... la gente !!grita.',x(C,.36))]),
 ('a6',.40,[('Perdimos a un alcalde por un ^^jamón. El nuevo es !!vegetariano.',x(C,.38))]),
 ('b1',.38,[('Pero los cebos cada vez son más !!listos.',x(M,.36))]),
 ('b2',.40,[('La semana pasada bajó un ^^anillo. Era el de la mujer del ^^panadero. Lo llevaba puesto el día que se la !!llevaron.',x(M,.38))]),
 ('b3',.44,[('Él sabía ^^perfectamente lo que era. Y lo cogió !!igual.',x(M,.42,e=-.3))]),
 ('c1',.40,[('Mi hermano ^^Turbo y yo teníamos una !!promesa.',x(N,.20)),('«Si un día voy a tocar uno... agárrame de los !!pies.»',dict(S,d=.22,g=.4)),('!!«Siempre.»',x(N,.36,e=.4))]),
 ('c2',.40,[('El viernes bajó un hilo delante de nuestra ^^casa. Y en la punta estaba !!Nube. Nuestra mejor amiga. Llevaba un año !!desaparecida.',x(M,.38,g=.2))]),
 ('c3',.40,[('!!«¡Turbo, no!»',x(GR,.18)),('«¡Es !!Nube!»',dict(S,d=.28,t=1.7,g=1.4)),('La abrazó. Y el hilo se puso !!tenso.',x(M,.36,g=.4))]),
 ('c4',.38,[('Le agarré de los ^^pies. ¡Y subimos los !!tres!',x(G,.36,v=1.06,g=1.1))]),
 ('d1',.42,[('Nuestra casa se hizo de ^^juguete. Atravesamos las ^^nubes. Y al otro lado había un !!barco.',x(M,.26,g=.3)),('Más grande que el ^^pueblo entero. Flotando en las nubes como si fueran !!agua.',x(M,.38,g=.4))]),
 ('d2',.40,[('Una mano ^^gigante nos subió a bordo. Un ojo enorme miró a !!Turbo. Y lo dejó caer en un !!cubo.',x(M,.38,g=.3))]),
 ('d3',.42,[('Dentro había ^^cientos de vecinos. Vi al panadero... cogido de la mano de su !!mujer.',x(N,.40,e=.5))]),
 ('e1',.40,[('Y entonces me tocó a !!mí. Me tumbó al lado de una ^^regla. Tenía una raya ^^roja. Si llegabas a la raya... al !!cubo.',x(M,.38,g=.2))]),
 ('e2',.40,[('«¡Tuga, !!agárrame!»',dict(S,d=.24,t=1.7,g=1.4)),('Y yo llegaba a la raya por un !!pelo.',x(M,.38,e=-.1))]),
 ('e3',.42,[('Así que hice lo ^^único que sé hacer. Metí la cabeza en el !!caparazón.',x(C,.40,e=.4))]),
 ('e4',.44,[('Me midió otra vez. Y !!otra.',x(M,.26)),('«Demasiado... !!pequeño.»',dict(I,d=.42,v=.90))]),
 ('e5',.44,[('Y antes de que me tirara, lo !!vi. Encima de él... también colgaba un !!hilo. Y él ni lo !!miraba.',x(M,.42,g=.4))]),
 ('f1',.42,[('Caí al ^^lago con una chapa en el pie. ^^«Devuelto. Volver a pescar dentro de un !!año.»',x(N,.40))]),
 ('f2',.44,[('Todos me decían que no ^^creciera. Que dejara de !!desayunar. Pero yo no quería ser más ^^pequeño. Quería un hilo más !!largo.',x(N,.42,g=.4,e=.2))]),
 ('f3',.42,[('Lo hicimos entre ^^todos. Con los jerséis de mi ^^abuela, las cortinas del ^^cole... y los calcetines del !!alcalde.',x(C,.40,e=.5))]),
 ('g1',.44,[('Y esta mañana, justo un año después, bajó un hilo en mi !!ventana. No había dinero. Ni helado. Solo estaba !!Turbo.',x(M,.42))]),
 ('g2',.44,[('«Agárrame, Tuga. Lo !!prometiste.»',dict(S,d=.42,v=.96,g=.2,t=1.0))]),
 ('g3',.44,[('Yo sabía ^^perfectamente lo que era. Y lo agarré !!igual.',x(M,.42,g=.3))]),
 ('g4',.44,[('Pero esta vez, atado a mi pie, subía !!otro hilo. Y en la otra punta... todo el !!pueblo.',x(G,.42,v=1.04))]),
 ('h1',.36,[('Lo até al ^^barco. !!¡Tirad!',x(GR,.26,g=1.4)),('El barco se torció. El cubo volcó. ¡Y empezaron a ^^llover !!vecinos!',x(G,.36,v=1.08,g=1.2))]),
 ('h2',.40,[('El Pescador se levantó ^^furioso. Estiró la mano para !!cogerme... y su sombrero tocó !!su hilo.',x(M,.40,g=.6))]),
 ('h3',.50,[('^^Uno. !!Dos.',x(G,.48,v=.90,g=.5))]),
 ('i1',.42,[('Aquella tarde sacamos del lago a !!todos. Y Turbo no me ha ^^soltado en todo el día.',x(N,.40,e=.8))]),
 ('i2',.44,[('Pero por la noche cayó alguien !!más. Traía una chapa en el ^^pie. ^^Devuelto... por demasiado !!pequeño.',x(C,.44))]),
 ('i3',.46,[('Ahora vive en nuestro !!lago. Nos pide perdón cada mañana. Y si ve una moneda en el suelo... !!llora.',x(C,.44,e=.5))]),
 ('k1',.60,[('¿Y ^^tú? ¿Qué tendría que colgar del !!hilo... para que lo ^^tocaras !!igual?',x(M,.58,e=.3))]),
]
if __name__=='__main__':
    H=os.path.dirname(os.path.abspath(__file__)); g=lambda s: re.sub(r'\^+','*',s.replace('!!','*!'))
    L=["// \"El Pescador\" - generado por texto.py. Adaptacion al mundo de Tuga de un video que paso el canal (algo pesca a los vecinos desde encima de las nubes). El truco del caparazon, el segundo hilo y el desenlace son de aqui.","import {CIERRE_FAROL} from '../motor/cierre_guion.js';","export const LINEAS=["]
    for i,h,fr in T: L.append(f" ['{i}','{' '.join(g(t) for t,_ in fr)}',{h}],")
    L+=[" ...CIERRE_FAROL,","];"]; open(H+'/guion.js','w').write('\n'.join(L)+'\n'); tx=' '.join(t for _,_,f in T for t,_ in f); print(len(tx.split()),'palabras')
