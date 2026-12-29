"""El guion y la direccion de la voz, en un solo sitio: de aqui salen guion.js y las FRASES de direccion.py (python3 ep17_circulo/texto.py).
^ y ^^ destacan una palabra; !! ademas la sube de tono. Cada linea: (id, hueco final, [(texto, como se dice)])."""
import os,re
def d(**k): return k
M=d(v=1.02,t=.8,g=-.3,e=-.1,m=1.5)      # misterio
N=d(v=1.07,t=1.1,g=.2,e=.2,m=1.6)       # contando
C=d(v=1.06,t=1.4,g=.5,e=.35,m=1.7)      # chiste
G=d(v=1.0,t=1.2,g=.8,e=.2,m=1.65)       # golpe
def x(b,gap,**k): r=dict(b); r.update(k); r['d']=gap; return r
O=dict(voz='O',v=1.02,t=1.2,g=.6,e=.3,m=1.5); S=dict(voz='S',v=1.04,t=1.3,g=.8,e=.4,m=1.55); MA=dict(voz='M',v=1.05,t=1.3,g=1.0,e=.5,m=1.5); AI=(0,-28)
T=[
 ('a1',.30,[('!!¡En !!este !!pueblo!',d(fin=1,v=1.0,t=2.4,g=3.0,e=.9,m=1.9,d=.16)),('¡Si le das una ^^vuelta a algo... es !!tuyo!',d(v=1.05,t=1.8,g=1.8,e=.6,m=1.75,d=.28))]),
 ('a2',.34,[('Una ^^fuente. Una ^^pastelería. O una !!persona.',x(M,.32,g=.3))]),
 ('a3',.38,[('Esta mañana, el más ^^rápido del pueblo empezó a darle la vuelta... al pueblo !!entero.',x(N,.22)),('Y ya casi ha !!acabado.',x(G,.36))]),
 ('b1',.44,[('Es ^^Turbo. Mi !!hermano.',x(G,.26)),('Yo soy el más ^^lento. Pero solo yo sé dónde !!empezó. Y por qué.',x(M,.42,g=.2))]),
 ('c1',.36,[('«¡Que !!viene!»',dict(MA,d=.18)),('Turbo pasó por la ^^panadería con los talones ardiendo. Y detrás, una línea !!naranja.',x(N,.34))]),
 ('c2',.36,[('Todos se tiraron a por él. Porque si la línea ^^toca a alguien... se !!borra.',x(N,.34))]),
 ('c3',.38,[('Pero los esquivó a !!todos.',x(C,.36))]),
 ('d1',.38,[('En el parque, al ^^alcalde le faltaba un paso para quedárselo.',x(N,.20)),('Turbo le dio una vuelta... sin !!frenar.',x(C,.36))]),
 ('d2',.38,[('Y el alcalde se volvió ^^naranja. Y luego, su !!línea.',x(G,.24)),('Porque si alguien es tuyo... lo suyo !!también.',x(M,.36,g=.3))]),
 ('d3',.38,[('«¡Quieto!»',dict(S,d=.20,g=1.0)),('Y se quedó con un pie en el ^^aire. Si eres de alguien... le !!obedeces.',x(M,.36,g=.3))]),
 ('d4',.42,[('Turbo dio el paso ^^por él. Y el parque entero cambió de !!color.',x(G,.40))]),
 ('e1',.36,[('^^Nube me escondió detrás de los !!melones.',x(C,.20)),('«¡Le quedan tres ^^calles!»',dict(O,d=.34,g=.9))]),
 ('e2',.38,[('Yo miré la ^^montaña. El verano pasado le di una vuelta, por probar. Tardé un !!mes.',x(C,.36))]),
 ('e3',.38,[('Al pisar donde había empezado... se volvió !!verde. Con cabra y !!todo.',x(C,.36))]),
 ('e4',.42,[('Nube se rió hasta ^^llorar. Y me hizo borrar la línea con el !!pie.',x(N,.24)),('Porque un círculo solo lo rompe su !!dueño.',x(M,.40,g=.3))]),
 ('f1',.36,[('«Tiene que acabar justo donde ^^empezó. Si hay alguien ahí... ¡no !!puede! ¿Pero dónde es?»',dict(O,d=.34))]),
 ('f2',.40,[('Esperé cuatro segundos !!enteros.',x(C,.40)),('«En el columpio !!viejo.»',x(M,.38))]),
 ('f3',.44,[('«¿Y tú cómo lo !!sabes?»',dict(O,d=.30)),('Porque lo elegí !!yo. Turbo me prometió medio !!pueblo.',x(M,.42,g=.4))]),
 ('f4',.40,[('Nube me miró como si yo ya fuera ^^naranja. Y echó a !!correr.',x(N,.38,e=.4))]),
 ('g1',.38,[('Cuando llegué, estaba de pie en la !!marca. Con todo el pueblo ^^detrás.',x(N,.36))]),
 ('g2',.42,[('Turbo la vio... y frenó a dos !!pasos.',x(G,.24)),('Si la tocaba, se borraba su ^^línea. Si ella se movía... nos quedábamos sin !!pueblo.',x(M,.40))]),
 ('g3',.44,[('«Quítala, ^^Tuga. Y la mitad es !!tuya.»',dict(S,d=.42,v=.98))]),
 ('g4',.44,[('Todos me !!miraron.',x(M,.26)),('Yo nunca he tenido ^^nada. Ni un !!melón.',x(N,.42,e=.4))]),
 ('h1',.40,[('«Dejadme ^^pensar.» Y me puse a dar una !!vuelta.',x(N,.22)),('Por detrás del ^^columpio. Por detrás de ^^Turbo. Ni se giró. Al lento no lo vigila !!nadie.',x(M,.38,g=.3))]),
 ('h2',.42,[('Pero Nube miró al ^^suelo. Yo iba arrastrando el !!pie.',x(G,.40))]),
 ('h3',.42,[('Si rodeaba a Turbo, su línea era ^^mía. Y el pueblo, a !!salvo.',x(N,.22)),('Pero Nube estaba demasiado !!cerca.',x(M,.40,g=.3))]),
 ('h4',.50,[('«A mí no, !!Tuga.»',dict(O,d=.24,v=.96)),('«Es la única ^^manera.»',x(M,.26)),('«Entonces eres igual que él. Pero más !!lento.»',dict(O,d=.48,v=.96))]),
 ('i1',.44,[('Nube me ^^miró. Miró la ^^marca. Y se !!apartó.',x(M,.42,r=AI))]),
 ('i2',.40,[('Turbo saltó a por su ^^marca. Yo, a por la !!mía.',x(G,.24,v=1.08)),('Y por una vez en mi vida... llegué !!primero.',x(C,.38,g=.9))]),
 ('i3',.40,[('El verde les subió por las !!piernas.',x(G,.22)),('!!«¡Quieto!»',x(G,.20,t=1.9,g=1.4)),('Y Turbo se quedó a un dedo de la !!marca.',x(N,.38))]),
 ('i4',.42,[('Y el verde se metió en su ^^línea. Calle por calle. Hasta darle la vuelta al !!pueblo.',x(N,.40,g=.6))]),
 ('j1',.42,[('Todos gritaban mi !!nombre.',x(C,.24)),('Pero el círculo de Turbo seguía ^^ahí. Y ahora era !!mío. A un solo !!paso.',x(M,.40,g=.3))]),
 ('j2',.42,[('«Has ^^ganado. Ahora bórralo... y !!suéltame.»',dict(O,d=.40,v=.98))]),
 ('j3',.62,[('Miré a ^^Nube. Miré la !!marca.',x(M,.40,r=AI)),('Y di el !!paso.',x(M,.60,g=.4))]),
 ('j4',.50,[('Los gritos se callaron de !!golpe.',x(M,.24)),('Cada ^^tejado. Cada ^^calle. Cada ^^cara. !!Verde.',x(M,.48))]),
 ('k1',.46,[('«Di que me ^^perdonas», le dije.',x(M,.20)),('«Te perdono.»',dict(O,d=.20,v=1.0,t=.4,g=-.2,e=-.2,m=1.1)),('Contestó al !!instante.',x(M,.44))]),
 ('k2',.54,[('Se lo hice decir todos los ^^días. Y nunca sonaba !!bien.',x(N,.52,e=.4))]),
 ('l1',.44,[('Así que el ^^domingo... borré la !!línea.',x(N,.26,g=.5)),('Y volvieron todos los !!colores.',x(N,.42,e=.5,g=.6))]),
 ('l2',.50,[('«¿Me !!perdonas?»',x(N,.34,t=1.5)),('«No.»',dict(O,d=.30,g=.8)),('Es lo más ^^bonito que me han dicho !!nunca.',x(C,.48,e=.6))]),
 ('l3',.48,[('Esta mañana ha llamado a mi ^^puerta. Con un !!melón.',x(N,.24,e=.5)),('«La !!mitad.»',dict(O,d=.46))]),
 ('l4',.60,[('¿Y ^^tú? ¿A qué le darías una !!vuelta?',x(M,.58,e=.3))]),
]
if __name__=='__main__':
    H=os.path.dirname(os.path.abspath(__file__)); g=lambda s: re.sub(r'\^+','*',s.replace('!!','*!'))
    L=["// \"El circulo\" - generado por texto.py. Adaptacion al mundo de Tuga de un video que paso el canal (un mundo donde lo que rodeas corriendo es tuyo). El desenlace (borrar la linea, el «No» y el melon a medias) es de aqui.","import {CIERRE_FAROL} from '../motor/cierre_guion.js';","export const LINEAS=["]
    for i,h,fr in T: L.append(f" ['{i}','{' '.join(g(t) for t,_ in fr)}',{h}],")
    L+=[" ...CIERRE_FAROL,","];"]; open(H+'/guion.js','w').write('\n'.join(L)+'\n'); tx=' '.join(t for _,_,f in T for t,_ in f); print(len(tx.split()),'palabras')
