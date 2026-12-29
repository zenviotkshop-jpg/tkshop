"""El guion y la direccion de la voz, en un solo sitio: de aqui salen guion.js y las FRASES de direccion.py (python3 ep16_huellas/texto.py).
^ y ^^ destacan una palabra; !! ademas la sube de tono. Cada linea: (id, hueco final, [(texto, como se dice)])."""
import os,re
def d(**k): return k
M=d(v=1.02,t=.8,g=-.3,e=-.1,m=1.5)      # misterio
N=d(v=1.07,t=1.1,g=.2,e=.2,m=1.6)       # contando
C=d(v=1.06,t=1.4,g=.5,e=.35,m=1.7)      # chiste
G=d(v=1.0,t=1.2,g=.8,e=.2,m=1.65)       # golpe
def x(b,gap,**k): r=dict(b); r.update(k); r['d']=gap; return r
AB=dict(voz='A',v=1.0,t=1.2,g=.6,e=.3,m=1.5); PA=dict(voz='P',v=1.0,t=1.1,g=.5,e=.3,m=1.5); AI=(0,-28)
T=[
 ('a1',.30,[('!!¡En !!este !!pueblo!',d(fin=1,v=1.0,t=2.4,g=3.0,e=.9,m=1.9,d=.16)),('¡Las ^^huellas brillan por la !!noche!',d(v=1.05,t=1.8,g=1.8,e=.6,m=1.75,d=.28))]),
 ('a2',.36,[('Y el ^^color dice lo que !!eres.',x(M,.34,g=.2))]),
 ('a3',.36,[('Las de las personas, ^^azules. Las de los animales, !!verdes.',x(N,.24)),('^^Nube es una oveja. Dice que las suyas son azul !!clarito.',x(C,.34))]),
 ('b1',.40,[('Y a veces salen unas ^^blancas. Solas. De la !!nada.',x(M,.26)),('Son de los que ya no ^^están.',x(N,.38,e=.4))]),
 ('b2',.48,[('Al lado de ^^Manolo siempre van unas. Más !!pequeñas.',x(N,.24,e=.3)),('Él anda ^^despacio... para que no se queden !!atrás.',x(N,.46,e=.5))]),
 ('c1',.44,[('Pero hay un color que aquí no nombra ^^nadie.',x(M,.26)),('El !!rojo.',x(M,.42,g=.5))]),
 ('c2',.40,[('Nadie sabe quién las ^^deja. Solo que salen del ^^bosque... y que !!queman.',x(M,.38,r=AI))]),
 ('c3',.46,[('Una mañana había dos debajo de mi ^^ventana.',x(M,.22)),('Quietas. Mirando hacia !!dentro.',x(M,.44,g=.4))]),
 ('c4',.44,[('Por eso, aquí, la norma se aprende antes que a ^^leer.',x(N,.22)),('«Si ves huellas rojas... !!corre.»',dict(PA,d=.22)),('«Y nunca, ^^nunca las !!sigas.»',dict(AB,d=.42))]),
 ('d1',.40,[('La cumplí toda la ^^vida. Pero en mi casa pasaba algo !!raro.',x(N,.38))]),
 ('d2',.40,[('Todas las noches, a las ^^doce en punto, mi padre y mi abuela se iban a !!trabajar.',x(M,.38))]),
 ('d3',.44,[('«¿Y en qué ^^trabajáis?»',x(N,.26,t=1.5)),('«Eh... ¿quieres !!tortitas?»',dict(PA,d=.26)),('He comido ^^cuatro mil tortitas. Y sigo sin !!saberlo.',x(C,.42))]),
 ('e1',.42,[('Anoche me despertó la ^^puerta.',x(M,.22)),('Cogí la ^^linterna... y !!bajé.',x(M,.40))]),
 ('e2',.48,[('Y al ^^abrir... se me paró el !!corazón.',x(G,.28)),('Dos filas de huellas !!rojas.',x(M,.28,g=.4)),('Y no venían hacia mi ^^casa. !!Salían.',x(M,.46,g=.5))]),
 ('f1',.40,[('La norma era ^^correr. Y corrí. Pero ^^detrás de !!ellas.',x(G,.38,v=1.06))]),
 ('f2',.40,[('Crucé las calles ^^vacías... la feria ^^abandonada... y entré en el !!bosque.',x(M,.38))]),
 ('f3',.46,[('Y allí pasaba algo ^^peor. A cada paso, las huellas eran más !!grandes.',x(M,.26,g=.2)),('Primero, como mi ^^pie. Luego, como mi ^^cama.',x(M,.22)),('Y al final cabía yo entero... !!dentro.',x(M,.44,g=.5))]),
 ('g1',.42,[('Entonces oí dos ^^voces. Y las !!conocía.',x(M,.26)),('«No queda ^^tiempo. Ya !!empieza.»',dict(AB,d=.40))]),
 ('g2',.40,[('Les crecieron los ^^brazos... hasta el suelo.',x(M,.22,r=AI)),('Luego, las ^^piernas. Más altas que los !!árboles.',x(M,.38,g=.3))]),
 ('g3',.46,[('Mi padre y mi abuela eran dos ^^monstruos de cuatro patas.',x(G,.24)),('Uno, con ^^bigote. Y la otra... con !!moño.',x(C,.44))]),
 ('h1',.44,[('Di un paso ^^atrás. Y pisé una !!rama.',x(M,.42,g=.3))]),
 ('h2',.50,[('Las dos cosas se ^^pararon.',x(M,.22)),('Apagué la ^^linterna. Me tapé la !!boca.',x(M,.48,r=AI))]),
 ('h3',.56,[('Silencio.',x(M,.40,r=AI)),('Y algo ^^respiró... justo !!detrás.',x(M,.54,g=.4))]),
 ('h4',.60,[('«Cariño... tú no tenías que ver !!esto.»',dict(AB,d=.58))]),
 ('i1',.50,[('Cerré los ^^ojos. Esperé el !!mordisco.',x(G,.30)),('Y noté... una !!bufanda.',x(C,.28)),('«Hace frío. ¿Has salido sin !!abrigo?»',dict(AB,d=.46))]),
 ('j1',.44,[('Me subieron a la ^^espalda. Y salimos por encima de las !!nubes.',x(N,.42,e=.4,g=.6))]),
 ('j2',.46,[('Y allí vi su ^^trabajo.',x(M,.24)),('Cada noche, alguien tiene que colgar las !!estrellas.',x(N,.44,e=.5,g=.6))]),
 ('j3',.42,[('^^Una por una. Y !!queman. Por eso las huellas son !!rojas.',x(N,.40))]),
 ('j4',.46,[('Las ^^fugaces son las que se le caen a mi !!padre.',x(C,.22)),('«¡Perdón!»',dict(PA,d=.40,g=1.0))]),
 ('k1',.48,[('Y las huellas de mi ^^ventana también eran !!suyas.',x(N,.24,e=.3)),('Venía a ver si estaba !!tapado.',x(N,.46,e=.5))]),
 ('k2',.44,[('Me dejaron colgar ^^una. La puse encima de la casa de !!Manolo.',x(N,.42,e=.5))]),
 ('k3',.60,[('Y abajo, las huellas ^^blancas se pararon... a !!mirarla.',x(N,.58,e=.5))]),
 ('l1',.46,[('Al volver, miré al ^^suelo. Mis huellas ya no eran !!azules.',x(M,.44,g=.4))]),
 ('l2',.46,[('Así que esta noche, a las ^^doce, me voy a !!trabajar.',x(N,.24)),('Turbo me ha preguntado en ^^qué.',x(C,.24)),('«Eh... ¿quieres !!tortitas?»',x(C,.44,t=1.6))]),
 ('l3',.60,[('¿Y ^^tú? ¿De qué color serían las !!tuyas?',x(M,.58,e=.3))]),
]
if __name__=='__main__':
    H=os.path.dirname(os.path.abspath(__file__)); g=lambda s: re.sub(r'\^+','*',s.replace('!!','*!'))
    L=["// \"Las huellas\" - generado por texto.py. Adaptacion al mundo de Tuga de un video que paso el canal (un pueblo donde las huellas brillan de noche y las rojas son de los padres). El original acaba a medias; las estrellas, Manolo, la ventana y el final son de aqui.","import {CIERRE_FAROL} from '../motor/cierre_guion.js';","export const LINEAS=["]
    for i,h,fr in T: L.append(f" ['{i}','{' '.join(g(t) for t,_ in fr)}',{h}],")
    L+=[" ...CIERRE_FAROL,","];"]; open(H+'/guion.js','w').write('\n'.join(L)+'\n'); tx=' '.join(t for _,_,f in T for t,_ in f); print(len(tx.split()),'palabras')
