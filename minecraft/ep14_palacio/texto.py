"""El guion y la direccion de la voz, en un solo sitio: de aqui salen guion.js y las FRASES de direccion.py (python3 ep14_palacio/texto.py).
^ y ^^ destacan una palabra; !! ademas la sube de tono. Cada linea: (id, hueco final, [(texto, como se dice)])."""
import os,re
def d(**k): return k
M=d(v=1.02,t=.8,g=-.3,e=-.1,m=1.5)      # misterio
N=d(v=1.06,t=1.1,g=.2,e=.2,m=1.6)       # contando
C=d(v=1.05,t=1.4,g=.5,e=.35,m=1.7)      # chiste
G=d(v=1.0,t=1.2,g=.8,e=.2,m=1.65)       # golpe
def x(b,gap,**k): r=dict(b); r.update(k); r['d']=gap; return r
AB=dict(voz='A',v=1.0,t=1.2,g=.6,e=.3,m=1.5); MA=dict(voz='M',v=1.0,t=1.1,g=.5,e=.3,m=1.5); SE=dict(voz='S',v=1.0,t=1.2,g=.6,e=.3,m=1.5); PA=dict(voz='R',v=1.0,t=1.0,g=.4,e=0,m=1.2); AI=(0,-28)
T=[
 ('a1',.36,[('!!¡En !!este !!pueblo!',d(fin=1,v=1.0,t=2.4,g=3.0,e=.9,m=1.9,d=.16)),('¡Cuantas más ^^monedas tienes...',d(fin=1,v=1.05,t=1.3,g=.8,e=.3,m=1.6,d=.22)),('más ^^alta está tu !!casa!',d(v=1.0,t=1.9,g=2.0,e=.6,m=1.75,d=.32))]),
 ('a2',.42,[('Porque cada moneda que ^^guardas... se te pone !!debajo.',x(M,.36))]),
 ('a3',.46,[('Con ^^diez, ves los tejados. Con ^^mil, las nubes.',x(N,.26,r=AI)),('Y con un ^^millón... te bañas al lado de la !!Luna.',x(G,.42))]),
 ('b1',.42,[('Yo soy ^^Tuga. Y tengo... !!cero.',x(C,.28,r=AI)),('Así que vivo en el ^^suelo. Al lado de la !!basura.',x(C,.40))]),
 ('b2',.42,[('Mi mejor amigo, ^^Nico, vive en el piso ^^doscientos. Tiene ^^piscina, y tiene !!dinosaurio.',x(N,.40,r=AI))]),
 ('b3',.42,[('Un día subí a ^^verle. El portero me miró los ^^pies... y me tiró por el !!tobogán.',x(C,.26)),('«¡Los de ^^abajo no pasáis de las !!nubes!»',x(C,.40,t=1.6,g=.9))]),
 ('b4',.44,[('En mi casa solo hay una ^^mesa pequeña... y las ^^lentejas de mi abuela.',x(N,.42,r=AI,e=.3))]),
 ('c1',.40,[('Pero la casa más alta de ^^todas... es el palacio de !!oro.',x(M,.28)),('Nadie ha visto ^^nunca a su dueño.',x(M,.38))]),
 ('c2',.50,[('Solo se ve una ^^luz. Cada ^^noche. Y siempre apunta... a mi !!ventana.',x(M,.48,r=AI))]),
 ('d1',.44,[('Hasta que una noche... !!tembló el suelo.',x(G,.26)),('Miré ^^arriba. ¡Y el palacio se !!caía!',x(G,.28,t=1.7,g=1.4,e=.4)),('Cayó justo al ^^lado de mi casa.',x(M,.40))]),
 ('d2',.44,[('Vino el pueblo ^^entero. Nadie se atrevía a ^^entrar.',x(N,.26,r=AI)),('Y en mi ^^puerta... había una !!llave.',x(M,.40))]),
 ('d3',.46,[('La ^^cogí. Y las puertas se abrieron !!solas.',x(M,.42))]),
 ('d4',.46,[('Dentro había una mesa para ^^cuarenta personas. Y un solo !!plato.',x(M,.42,r=AI))]),
 ('d5',.42,[('Se encendió una ^^pantalla.',x(M,.26)),('«Nuevo dueño: ^^Tuga.»',dict(PA,d=.30)),('Y mi ^^cara salió en todo el !!pueblo.',x(C,.40))]),
 ('d6',.52,[('^^«Aviso. El dueño anterior no se ^^cayó. Lo !!empujaron.»',dict(PA,d=.50))]),
 ('d7',.44,[('Y entonces, los ascensores de todos los ^^ricos... empezaron a !!bajar.',x(G,.28)),('A la ^^vez. A por !!mí.',x(G,.40))]),
 ('e1',.50,[('Corrí a ^^casa. Cerré la ^^puerta. Y al darme la ^^vuelta...',x(G,.30,r=AI)),('había un !!hombre. Comiéndose mis !!lentejas.',x(C,.46))]),
 ('e2',.46,[('«¿Queda ^^pan?»',dict(MA,d=.44))]),
 ('e3',.44,[('Era ^^él. El dueño del ^^palacio. Se llamaba... !!Manolo.',x(C,.30)),('Le pregunté quién lo había ^^empujado.',x(M,.34,fin=1)),('!!«Yo.»',dict(MA,d=.44))]),
 ('e4',.46,[('«Cuarenta ^^años ahí arriba. Cuarenta ^^sillas. Y nunca vino ^^nadie a cenar.',dict(MA,d=.34)),('Con el telescopio solo veía una ^^mesa donde se reían. La !!vuestra.»',dict(MA,d=.44))]),
 ('e5',.42,[('La luz era su ^^telescopio. ¿Y la ^^llave?',x(M,.28,r=AI)),('«Es para pagar las ^^lentejas.»',dict(MA,d=.40))]),
 ('f1',.44,[('Pero si la llave era ^^mía... las monedas ^^también.',x(M,.26)),('¿Y dónde se ponen tus ^^monedas? !!Debajo.',x(G,.40))]),
 ('f2',.42,[('¡Mi casa salió ^^disparada! ¡Los tejados! ¡Las ^^nubes! ¡La !!Luna!',x(G,.24,t=1.7,g=1.4,e=.4)),('«¡Otra vez !!no!»',dict(MA,d=.40))]),
 ('f3',.56,[('Y ahí arriba... no se oía ^^nada. Ni un ^^perro. Ni un ^^vecino.',x(M,.32,e=.1)),('Solo mi abuela, moviendo la !!cuchara.',x(M,.54,e=.1))]),
 ('g1',.44,[('Y entonces... llamaron a la !!puerta.',x(M,.30)),('Era don ^^Segundo. El segundo más rico. Toda la vida... el !!segundo.',x(C,.40))]),
 ('g2',.44,[('«¡Dame esa !!llave! ¡Quiero ser el más !!alto!»',dict(SE,d=.42))]),
 ('g3',.42,[('Miré a mi ^^abuela. Miré a ^^Manolo. Y se la !!di.',x(M,.40,r=AI))]),
 ('g4',.44,[('Un millón de monedas salieron de debajo de mi casa... y se metieron debajo de la !!suya.',x(G,.42))]),
 ('g5',.44,[('Nosotros ^^bajamos. Y él ^^subió. Pasó la ^^Luna. Pasó las ^^estrellas. Y sigue !!subiendo.',x(C,.42,r=AI))]),
 ('g6',.56,[('Para bajar, solo tiene que ^^regalar una moneda.',x(N,.40)),('No !!quiere.',x(C,.54))]),
 ('h1',.42,[('Esa noche sacamos a la calle la mesa de ^^Manolo. La de ^^cuarenta.',x(N,.26,r=AI,e=.35)),('Y faltaron !!sillas.',x(C,.40))]),
 ('h2',.42,[('Vino ^^Nico. Vino el ^^portero. Y el dinosaurio repitió !!tres veces.',x(C,.40))]),
 ('h3',.60,[('Manolo no decía ^^nada. Lloraba encima del ^^plato.',x(M,.30,r=AI,e=.1)),('«¿Es que están ^^sosas?»',dict(AB,d=.40)),('^^«Ya no.»',dict(MA,d=.58))]),
 ('h4',.60,[('Mi casa sigue siendo la más ^^baja del pueblo.',x(N,.30,r=AI,e=.3)),('Pero es la que tiene más !!sillas.',x(N,.58,e=.35))]),
 ('h5',.60,[('¿Y ^^tú? ¿A quién sentarías a tu !!mesa?',x(M,.58,e=.3))]),
]
if __name__=='__main__':
    H=os.path.dirname(os.path.abspath(__file__)); g=lambda s: re.sub(r'\^+','*',s.replace('!!','*!'))
    L=["// \"El palacio que se cayó del cielo\" - generado por texto.py. Parte de la idea de un video que paso el canal (cuanto mas rico, mas alta la casa; una mansion se cae al lado de la tuya). Las monedas que se ponen debajo, Manolo, don Segundo, las lentejas y el final son de Tuga.","import {CIERRE_FAROL} from '../motor/cierre_guion.js';","export const LINEAS=["]
    for i,h,fr in T: L.append(f" ['{i}','{' '.join(g(t) for t,_ in fr)}',{h}],")
    L+=[" ...CIERRE_FAROL,","];"]; open(H+'/guion.js','w').write('\n'.join(L)+'\n'); tx=' '.join(t for _,_,f in T for t,_ in f); print(len(tx.split()),'palabras')
