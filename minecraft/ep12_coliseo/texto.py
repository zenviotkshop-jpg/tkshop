"""El guion y la direccion de la voz, en un solo sitio: de aqui salen guion.js y las FRASES de direccion.py (python3 ep12_coliseo/texto.py).
^ y ^^ destacan una palabra; !! ademas la sube de tono. Cada linea: (id, hueco final, [(texto, como se dice)])."""
import os,re
def d(**k): return k
M=d(v=1.02,t=.8,g=-.3,e=-.1,m=1.5)      # misterio
N=d(v=1.06,t=1.1,g=.2,e=.2,m=1.6)       # contando
C=d(v=1.05,t=1.4,g=.5,e=.35,m=1.7)      # chiste
G=d(v=1.0,t=1.2,g=.8,e=.2,m=1.65)       # golpe
def x(b,gap,**k): r=dict(b); r.update(k); r['d']=gap; return r
MU=dict(voz='M',v=.94,t=.6,g=-.2,e=0,m=1.35); PA=dict(voz='P',v=1.0,t=1.0,g=.5,e=.3,m=1.5); AB=dict(voz='A',v=1.0,t=1.3,g=.8,e=.4,m=1.55)
T=[
 ('a1',.36,[('!!¡En !!este !!pueblo!',d(fin=1,v=1.0,t=2.4,g=3.0,e=.9,m=1.9,d=.16)),('¡Cuando te ^^mueres...',d(fin=1,v=1.04,t=1.2,g=.8,e=.3,m=1.6,d=.22)),('apareces en un !!coliseo!',d(v=1.0,t=1.9,g=2.0,e=.6,m=1.75,d=.32))]),
 ('a2',.40,[('Y tienes que echarle una ^^carrera...',x(M,.24,fin=1)),('a la !!Muerte.',x(G,.38,v=.96))]),
 ('a3',.42,[('Si ganas, vuelves a ^^casa.',x(N,.24)),('Si ^^pierdes...',x(M,.22,fin=1)),('te sientas en la grada para !!siempre.',x(G,.38))]),
 ('a4',.48,[('Solo ha ganado ^^uno.',x(N,.28)),('Y nadie lo ha vuelto a !!ver.',x(M,.46))]),
 ('b1',.42,[('Yo soy ^^Tuga, el más lento del pueblo.',x(N,.26,r=(0,-28),t=.8)),('Y hoy me ha tocado !!correr.',x(C,.40))]),
 ('b2',.40,[('Esta mañana iba al ^^cole con mi hermano Turbo.',x(N,.28,r=(0,-28))),('Antes nos llevaba mi ^^padre.',x(M,.36))]),
 ('b3',.50,[('Era el más ^^rápido del mundo.',x(N,.24)),('Pero conmigo iba de la mano, a mi !!paso.',x(N,.30,e=.3)),('Un, ^^dos. Un, ^^dos.',x(M,.44,v=.98))]),
 ('b4',.55,[('Un invierno se ^^murió.',x(M,.34,v=.98)),('Me quedó esta ^^bufanda. Él se llevó una !!igual.',x(M,.52))]),
 ('c1',.36,[('Mi abuela estrenaba ^^lavadora.',x(N,.24,r=(0,-28))),('La subían con una ^^cuerda. Y la cuerda...',x(N,.22,fin=1)),('se !!rompió.',x(G,.34))]),
 ('c2',.36,[('Le iba a caer a ^^Turbo.',x(G,.26,t=1.4)),('Yo llego tarde a ^^todo. Pero esta vez...',x(N,.24,fin=1)),('llegué a !!tiempo.',x(G,.34,g=1.2))]),
 ('c3',.50,[('Turbo, ni un ^^rasguño. Yo... un !!poco.',x(C,.30)),('Y todo se puso ^^blanco.',x(M,.48))]),
 ('d1',.42,[('Aparecí en la línea de ^^salida.',x(M,.26,r=(0,-28))),('El coliseo es más grande que el ^^pueblo. Y la grada llega hasta las !!nubes.',x(G,.40))]),
 ('d2',.42,[('Hay un ^^gladiador. Un ^^pirata.',x(N,.24)),('Y un señor que solo había bajado a por el !!pan.',x(C,.40))]),
 ('d3',.48,[('Solo quedaba un sitio ^^libre.',x(M,.28)),('Ponía mi !!nombre.',x(G,.46))]),
 ('d4',.50,[('En la arena estaban las ^^huellas de todos los que han corrido.',x(M,.26,r=(0,-28))),('Todas se paran antes de la ^^meta. Menos !!unas.',x(G,.28)),('Eran como las ^^mías.',x(M,.48))]),
 ('e1',.42,[('Entonces ^^tembló todo.',x(G,.26,r=(0,-28))),('La Muerte es más alta que el ^^coliseo.',x(M,.26)),('Y dentro de la capucha no hay !!nadie. Solo cae ^^arena.',x(M,.40))]),
 ('e2',.60,[('Se agachó hasta ^^mí. Hacía tanto frío que vi mi propio ^^aliento.',x(M,.28,r=(0,-28))),('Y me dijo al ^^oído:',x(M,.30,fin=1)),('«No !!ganes.»',dict(MU,d=.60))]),
 ('e3',.40,[('Así que ^^corrí.',x(G,.28,t=1.4,g=1.0)),('Bueno... lo que yo llamo !!correr.',x(C,.38))]),
 ('f1',.36,[('Allí, lo que te mató viene a por ^^ti.',x(M,.26,r=(0,-28))),('Y empezaron a llover !!lavadoras.',x(G,.34,t=1.6,g=1.2))]),
 ('f2',.40,[('Me metí en el ^^caparazón.',x(N,.26)),('Y cuando me iba a caer la más ^^grande... la Muerte le dio una !!patada.',x(G,.30)),('Creí que había ^^fallado.',x(C,.38,g=.2))]),
 ('g1',.40,[('Luego se acabó el ^^suelo. Solo había pompas de !!jabón.',x(N,.26,r=(0,-28))),('Cada una sonaba al ^^pisarla... y luego hacía !!plop.',x(C,.38))]),
 ('g2',.55,[('Y se apagó el !!sol.',x(G,.32)),('A oscuras oí sus pasos ^^detrás.',x(M,.30)),('Uno ^^mío. Uno !!suyo. Uno ^^mío. Uno !!suyo.',x(M,.52,v=.98))]),
 ('g3',.52,[('Podía pillarme cuando ^^quisiera.',x(M,.26)),('¿Por qué iba a mi !!paso?',x(M,.50))]),
 ('h1',.50,[('Volvió la luz. Y vi la !!meta.',x(G,.26,t=1.5,g=1.0)),('Al otro lado estaba mi ^^calle.',x(N,.26)),('Y mi abuela, abrazada a mi caparazón, ^^llorando.',x(M,.48))]),
 ('h2',.42,[('Me quedaban tres ^^metros.',x(N,.26)),('Y la Muerte hizo algo que no hace ^^nunca.',x(M,.26,fin=1)),('!!Correr.',x(G,.40,t=1.4,g=1.0))]),
 ('h3',.62,[('Se puso delante de la ^^puerta.',x(M,.32)),('Y me dijo:',x(M,.28,fin=1)),('^^«Siéntate... por !!favor.»',dict(MU,d=.62))]),
 ('i1',.50,[('Pero yo ya tenía un pie en la ^^raya.',x(N,.28,r=(0,-28))),('Y se me estaba poniendo !!negro.',x(G,.46))]),
 ('i2',.50,[('Entonces lo ^^entendí.',x(M,.28)),('El que le gana a la Muerte... se queda su !!sitio.',x(G,.48))]),
 ('i3',.60,[('Miré ^^arriba.',x(M,.28)),('Por debajo de la capucha asomaba una ^^bufanda. !!Igual que la mía.',x(M,.58,v=.98))]),
 ('i4',.75,[('No me estaba ^^persiguiendo. Iba a mi !!paso.',x(M,.40,e=.2)),('^^«¿Papá?»',x(N,.75,t=.9,g=0,e=.2))]),
 ('j1',.50,[('Si yo ^^ganaba, me quedaba allí. Si ^^perdía, también.',x(M,.28,r=(0,-28))),('Pero la norma no dice nada... de !!empatar.',x(G,.48))]),
 ('j2',.55,[('Le di la ^^mano.',x(N,.30,e=.3)),('Nadie se la había dado !!nunca. Y se fue haciendo ^^pequeño.',x(N,.52,e=.3))]),
 ('j3',.60,[('Un, ^^dos. Un, ^^dos.',x(N,.34,v=.98,e=.35)),('Y pisamos la raya... a la !!vez.',x(G,.58,e=.35))]),
 ('k1',.45,[('No ganó ^^nadie. Así que no perdió ^^nadie.',x(N,.28,r=(0,-28),t=1.4)),('Y en la grada... se !!levantaron todos.',x(G,.42,t=1.6,g=1.2))]),
 ('k2',.60,[('Mi abuela miró a mi ^^padre. Le abrazó un buen ^^rato.',x(N,.30,r=(0,-28),e=.35)),('Y le dijo:',x(N,.24,fin=1)),('«¿Has !!comido?»',dict(AB,d=.55))]),
 ('k3',.42,[('El señor del pan también volvió a ^^casa.',x(N,.26)),('El pan, un poco !!duro.',x(C,.40))]),
 ('l1',.45,[('Y la túnica, mi abuela la metió en la ^^lavadora.',x(N,.26,r=(0,-28))),('A noventa ^^grados. Y !!encogió.',x(C,.42))]),
 ('l2',.42,[('Ahora solo le vale a una !!gallina.',x(C,.30)),('Y desde entonces, la carrera es contra ^^ella. Gana todo el ^^mundo.',x(N,.36))]),
 ('l3',.95,[('Menos ^^yo.',x(M,.36)),('Yo... !!empaté.',x(C,.90))]),
]
if __name__=='__main__':
    H=os.path.dirname(os.path.abspath(__file__)); g=lambda s: re.sub(r'\^+','*',s.replace('!!','*!'))
    L=["// \"El coliseo\" - generado por texto.py. Parte de la idea de un video que paso el canal (al morir hay que ganarle una carrera a la Muerte, que es tu padre). Personajes, reglas, chistes y final son de Tuga.","import {CIERRE_FAROL} from '../motor/cierre_guion.js';","export const LINEAS=["]
    for i,h,fr in T: L.append(f" ['{i}','{' '.join(g(t) for t,_ in fr)}',{h}],")
    L+=[" ...CIERRE_FAROL,","];"]; open(H+'/guion.js','w').write('\n'.join(L)+'\n'); tx=' '.join(t for _,_,f in T for t,_ in f); print(len(tx.split()),'palabras')
