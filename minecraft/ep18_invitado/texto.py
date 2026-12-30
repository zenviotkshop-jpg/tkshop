"""El guion y la direccion de la voz, en un solo sitio: de aqui salen guion.js y las FRASES de direccion.py (python3 ep18_invitado/texto.py).
^ y ^^ destacan una palabra; !! ademas la sube de tono. Cada linea: (id, hueco final, [(texto, como se dice)])."""
import os,re
def d(**k): return k
M=d(v=1.02,t=.8,g=-.3,e=-.1,m=1.5)      # misterio
N=d(v=1.07,t=1.1,g=.2,e=.2,m=1.6)       # contando
C=d(v=1.06,t=1.4,g=.5,e=.35,m=1.7)      # chiste
G=d(v=1.0,t=1.2,g=.8,e=.2,m=1.65)       # golpe
def x(b,gap,**k): r=dict(b); r.update(k); r['d']=gap; return r
I=dict(voz='I',v=.96,t=.9,g=.3,e=.1,m=1.45); O=dict(voz='O',v=1.02,t=1.2,g=.6,e=.3,m=1.5); AB=dict(voz='A',v=1.02,t=1.3,g=.8,e=.4,m=1.55); S=dict(voz='S',v=1.04,t=1.3,g=.8,e=.4,m=1.55); GR=d(v=1.02,t=1.9,g=1.7,e=.7,m=1.75); AI=(0,-28) # GR: Tuga gritando una palabra
T=[
 ('a1',.30,[('!!¡En !!este !!pueblo!',d(fin=1,v=1.0,t=2.4,g=3.0,e=.9,m=1.9,d=.16)),('¡Puedes convertirte en lo que ^^quieras... para vencer al !!monstruo!',d(v=1.05,t=1.8,g=1.8,e=.6,m=1.75,d=.28))]),
 ('a2',.34,[('Pero él siempre termina tu !!frase.',x(M,.32,g=.3))]),
 ('a3',.36,[('Un año, un chico gritó:',x(N,.14)),('!!«¡León!»',x(GR,.30)),('«...Marino.»',dict(I,d=.36))]),
 ('a4',.38,[('Y se lo comió de un !!bocado.',x(G,.40))]),
 ('a5',.40,[('Y le salió un ^^botón nuevo en el chaleco. Tiene un botón por cada ^^vecino que se ha !!comido.',x(M,.40,g=.3))]),
 ('b1',.40,[('Se llama el ^^Invitado. Duerme debajo de la !!plaza.',x(M,.24)),('Y la última noche del año... se !!despierta.',x(M,.38,g=.4))]),
 ('b2',.36,[('Nunca hace ^^trampas. No le hacen !!falta.',x(C,.36))]),
 ('b3',.40,[('El año pasado bajó mi hermano, ^^Turbo. El más ^^rápido.',x(N,.18)),('!!«¡Relámpago!»',dict(S,d=.32,t=1.8,g=1.4)),('«...De crema.»',dict(I,d=.38))]),
 ('b4',.42,[('Un relámpago de crema... es un !!pastel.',x(M,.40,e=-.3))]),
 ('b5',.42,[('Desde entonces, si pegas la oreja al ^^suelo de la plaza... se oyen !!golpes.',x(M,.40))]),
 ('b6',.42,[('Dicen que si te ^^escupe, vuelves a ser tú. Pero nunca ha escupido !!nada.',x(M,.40))]),
 ('c1',.38,[('Mi ^^abuela dejó de comer. Así que le hice !!sopa.',x(N,.22,e=.3)),('Me salió ^^verde. Y se !!movía.',x(C,.36))]),
 ('c2',.40,[('Probó una cucharada... y me la devolvió encima de los !!zapatos.',x(C,.34))]),
 ('c3',.42,[('«¡La ^^peor cena de mi !!vida!»',dict(AB,d=.26)),('Y se ^^rió. Por primera vez en !!meses.',x(N,.40,e=.6))]),
 ('c4',.38,[('Así que se la hice todas las !!noches.',x(C,.36,e=.4))]),
 ('d1',.42,[('Ayer salió la ^^tarjeta con el nombre de su cena. Mi mejor amiga: !!Nube.',x(M,.40))]),
 ('d2',.42,[('Y ella no tenía ni que ^^hablar.',x(M,.20)),('«Nube... de !!azúcar.»',dict(I,d=.40))]),
 ('d3',.44,[('Pero solo se come a ^^uno. Al primero que !!baje. Y yo no iba a escuchar también !!sus golpes.',x(N,.42,e=-.1))]),
 ('e1',.34,[('Solo me faltaba la ^^palabra. El más fuerte del pueblo dijo: «Volcán».',x(N,.24)),('«De chocolate.»',dict(I,d=.32))]),
 ('e2',.36,[('Una señora se quedó !!callada.',x(N,.44)),('«Croqueta.»',dict(I,d=.34))]),
 ('e3',.38,[('Y la más lista quiso saber ^^mal: «¡Cebolla!»',x(N,.26)),('«...Caramelizada.»',dict(I,d=.26)),('Y se chupó los !!dedos.',x(C,.36))]),
 ('e4',.36,[('Toda la noche le grité por la ^^rendija.',x(N,.20)),('«¡Hielo!»',x(GR,.12)),('«Picado.»',dict(I,d=.16,v=1.04)),('«¡Muro!»',x(GR,.12)),('«De turrón.»',dict(I,d=.16,v=1.04)),('«¡Bomba!»',x(GR,.12)),('«De crema.»',dict(I,d=.30,v=1.04))]),
 ('e5',.42,[('Tenía un final para !!todo.',x(M,.40))]),
 ('f1',.40,[('Esta noche cenamos los tres en el ^^tejado. Mi !!sopa.',x(N,.20,e=.3)),('«Sigue siendo la ^^peor, Tuga.»',dict(O,d=.34,v=.98))]),
 ('f2',.46,[('Y me abrazó muy ^^fuerte. Creía que la que se iba era !!ella.',x(M,.44))]),
 ('f3',.44,[('Y entonces dieron las !!doce.',x(M,.42,g=.4))]),
 ('f4',.40,[('Salió de la plaza con el ^^tenedor en la mano. Pinchó la ^^pastelería. Y se comió el tejado del !!colegio.',x(G,.38,v=1.06))]),
 ('f5',.40,[('!!«¡Nube!»',dict(I,d=.30,t=1.6,g=1.6,e=.6)),('«¡Voy yo !!primero!»',x(GR,.30)),('El tenedor se paró a un dedo de su !!nariz.',x(M,.38))]),
 ('g1',.40,[('Me bajó a su ^^comedor. Y me puso en el !!plato.',x(M,.38))]),
 ('g2',.44,[('Todo el pueblo miraba desde !!arriba.',x(M,.24)),('«¿Qué... quieres... !!ser?»',dict(I,d=.44,v=.92))]),
 ('g3',.44,[('Me temblaba hasta el ^^caparazón. Y la boca aún me sabía a !!sopa.',x(N,.42,e=-.1))]),
 ('g4',.80,[('«Quiero ser... tu !!peor...»',x(M,.60,g=.6,t=1.3))]),
 ('g5',.46,[('Y me ^^callé. Todos esperaban el final. Y él !!también.',x(M,.44))]),
 ('g6',.44,[('«¿Enemigo?»',dict(I,d=.24,v=.94,g=-.2)),('No. Entonces yo sería su peor !!enemigo.',x(N,.26)),('«¿Pesadilla?»',dict(I,d=.24,v=.94,g=-.2)),('Tampoco le !!convenía.',x(C,.40))]),
 ('g7',.40,[('Por primera vez, tenía que !!pensar.',x(M,.26)),('Así que le ^^ayudé. Me puse la servilleta. Y me eché !!sal.',x(C,.42))]),
 ('g8',.62,[('Se le cayó la ^^baba. Y dejó de !!pensar.',x(M,.36)),('!!«...Cena.»',dict(I,d=.60,v=.90,g=.8))]),
 ('h1',.44,[('Todo se puso ^^negro. Yo era ^^verde. Olía fatal. Era mi propia !!sopa.',x(N,.42))]),
 ('h2',.50,[('Y un pastelito vino corriendo a !!abrazarme.',x(N,.24,e=.6)),('«Hola, !!Turbo.»',x(M,.46,e=.7))]),
 ('h3',.46,[('Entonces todo empezó a ^^temblar. Porque yo era su peor !!cena.',x(M,.24,g=.4)),('Y con mi peor cena se hace lo que me enseñó mi !!abuela.',x(C,.44))]),
 ('i1',.40,[('¡Nos echó a !!todos! El volcán, la croqueta, la cebolla, el león marino...',x(G,.18,v=1.08,g=1.2)),('y a mi !!hermano.',x(N,.38,e=.8))]),
 ('i2',.44,[('Y por cada uno que salía, saltaba un !!botón. Hasta que se quedó del tamaño de mi !!zapato.',x(C,.42))]),
 ('j1',.44,[('Mi abuela ha cenado por ^^tres. Pero mi sopa, !!no.',x(C,.42,e=.5))]),
 ('j2',.62,[('El Invitado se quedó mirando mi última ^^uva.',x(N,.30)),('«Uva...», le dije.',x(M,.46)),('!!«...Pasa.»',dict(I,d=.56,g=.4))]),
 ('k1',.60,[('¿Y ^^tú? ¿Qué !!palabra dirías? Piénsala bien... porque él la !!termina.',x(M,.58,e=.3))]),
]
if __name__=='__main__':
    H=os.path.dirname(os.path.abspath(__file__)); g=lambda s: re.sub(r'\^+','*',s.replace('!!','*!'))
    L=["// \"El Invitado\" - generado por texto.py. Adaptacion al mundo de Tuga de un video que paso el canal (un monstruo que anade una palabra a lo que quieres ser). El desenlace y todos los juegos de palabras es de aqui.","import {CIERRE_FAROL} from '../motor/cierre_guion.js';","export const LINEAS=["]
    for i,h,fr in T: L.append(f" ['{i}','{' '.join(g(t) for t,_ in fr)}',{h}],")
    L+=[" ...CIERRE_FAROL,","];"]; open(H+'/guion.js','w').write('\n'.join(L)+'\n'); tx=' '.join(t for _,_,f in T for t,_ in f); print(len(tx.split()),'palabras')
