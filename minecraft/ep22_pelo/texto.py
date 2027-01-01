"""El guion y la direccion de la voz, en un solo sitio: de aqui salen guion.js y las FRASES de direccion.py (python3 ep22_pelo/texto.py).
^ y ^^ destacan una palabra; !! ademas la sube de tono. Cada linea: (id, hueco final, [(texto, como se dice)])."""
import os,re
def d(**k): return k
M=d(v=1.02,t=.8,g=-.3,e=-.1,m=1.5)      # misterio
N=d(v=1.07,t=1.1,g=.2,e=.2,m=1.6)       # contando
C=d(v=1.06,t=1.4,g=.5,e=.35,m=1.7)      # chiste
G=d(v=1.0,t=1.2,g=.8,e=.2,m=1.65)       # golpe
def x(b,gap,**k): r=dict(b); r.update(k); r['d']=gap; return r
O=dict(voz='O',v=.98,t=1.2,g=.4,e=0,m=1.5); AB=dict(voz='A',v=1.04,t=1.4,g=.9,e=.5,m=1.55); S=dict(voz='S',v=1.0,t=1.1,g=.5,e=.3,m=1.5); L_=dict(voz='L',v=.96,t=1.1,g=.2,e=-.1,m=1.5); TR=d(v=.98,t=.9,g=0,e=-.45,m=1.5)      # triste
GR=d(v=1.02,t=1.9,g=1.7,e=.7,m=1.75)
T=[
 ('a1',.34,[('!!¡En !!este !!pueblo!',d(fin=1,v=1.0,t=2.4,g=3.0,e=.9,m=1.9,d=.16)),('Cada vez que guardas un ^^secreto... te crece el !!pelo.',d(v=1.05,t=1.6,g=1.3,e=.5,m=1.7,d=.34))]),
 ('a2',.34,[('Un secreto ^^pequeño, un !!dedo. Un secreto ^^gordo... y vas barriendo la !!calle.',x(C,.34))]),
 ('a3',.36,[('Y si dices la ^^verdad... se te cae de !!golpe. Así que aquí no se libra !!nadie.',x(N,.36))]),
 ('a4',.34,[('Si no has hecho los ^^deberes... entras en clase hecho un !!mago.',x(C,.34))]),
 ('a5',.36,[('El pelo del ^^alcalde tiene su propio !!aparcamiento. Y al que vende coches ^^usados... nadie le ha visto la cara en seis !!años.',x(C,.36))]),
 ('a6',.38,[('Y cortárselo está !!prohibido. El ^^peluquero lleva diez años... haciendo !!crucigramas.',x(C,.38))]),
 ('a7',.44,[('Luego está mi !!abuela. Siempre el mismo ^^moño. Ni un pelo de !!más. La más ^^sincera del !!pueblo.',x(N,.44,e=.5))]),
 ('b1',.42,[('¿Y ^^yo? Yo toco la !!trompeta. Tres horas. Todas las !!noches.',x(C,.42))]),
 ('b2',.40,[('Un lunes me puse el gorro de la ^^banda... que me apretaba un !!poco... y me fui al !!cole.',x(N,.40))]),
 ('b3',.36,[('Y me di !!cuenta. Todos tenían el pelo más !!largo. El del ^^autobús. La ^^cocinera. Mi profe... se tropezó con su propia !!coleta.',x(C,.36))]),
 ('b4',.40,[('«¿Qué me estáis !!escondiendo?»',x(N,.26,e=.1)),('!!«¡Nada!»',dict(O,d=.24,g=1.3,t=1.8)),('Y le creció un palmo... !!delante de mí.',x(C,.40))]),
 ('b5',.46,[('Se lo pregunté a ^^Turbo.',x(N,.20)),('!!«Nada.»',dict(S,d=.26)),('Y el flequillo le llegó al !!suelo.',x(C,.46))]),
 ('c1',.50,[('El jueves, cuando yo entraba... se callaba todo el !!mundo. Y entonces lo !!entendí. El ^^secreto... era sobre !!mí.',x(M,.50))]),
 ('c2',.42,[('Corrí a ver a la única que nunca me !!mentiría.',x(N,.26)),('«Abuela... ¿tú sabes qué !!es?»',x(N,.30,e=-.1,v=1.0)),('«Ni !!idea, cariño.»',dict(AB,d=.42))]),
 ('c3',.50,[('Le miré el ^^moño con lupa. Ni un pelo de !!más. Y la !!creí.',x(N,.50,e=.3))]),
 ('d1',.46,[('Pero a las cuatro de la !!mañana... oí un !!zumbido en el ^^baño. Abrí la puerta... solo un !!poco.',x(M,.46))]),
 ('d2',.44,[('Mi abuela tenía pelo hasta las !!rodillas. Y se lo estaba cortando... con la máquina de las !!ovejas.',x(G,.44))]),
 ('d3',.50,[('No era ^^sincera. Era !!rápida.',x(G,.50))]),
 ('d4',.40,[('Lo metió en un ^^saco, se puso el abrigo... y salió por la puerta de !!atrás. Así que la !!seguí.',x(M,.40))]),
 ('d5',.46,[('Cruzó el ^^puente. Pasó por delante del ^^banco. Y entró... en mi !!cole.',x(M,.46))]),
 ('e1',.50,[('El gimnasio estaba a !!oscuras. Pero por debajo de la puerta salía !!pelo. De todos los ^^colores. Y detrás... cuatrocientas personas susurraban mi !!nombre.',x(M,.50))]),
 ('e2',.60,[('Así que !!abrí.',x(M,.60,g=.3))]),
 ('f1',.40,[('Estaban en !!pijama. El pueblo !!entero. ^^Durmiendo en el gimnasio.',x(G,.40,e=.3))]),
 ('f2',.46,[('«¿Ya ha ^^parado... la !!trompeta?»',dict(L_,d=.46))]),
 ('f3',.56,[('Nadie se atrevía a !!hablar. Hasta que mi abuela respiró !!hondo.',x(M,.34)),('«Tuga... tocas !!fatal.»',dict(AB,d=.56,v=.96,g=.5,e=.1))]),
 ('f4',.60,[('Y a cuatrocientas personas... se les cayó el pelo a la !!vez.',x(G,.60,e=.4))]),
 ('f5',.50,[('Llevaban un ^^año durmiendo allí. Y nadie me lo dijo... para no hacerme !!daño.',x(TR,.50,e=-.1))]),
 ('g1',.54,[('Y entonces... me apretó más el !!gorro. Porque yo también tenía un !!secreto.',x(M,.54,g=.2))]),
 ('g2',.46,[('Yo no sé tocar la !!trompeta. Estaba copiando... los !!ronquidos de mi abuelo.',x(N,.46,e=.1,v=1.0))]),
 ('g3',.54,[('Desde que él no está, mi abuela no se duerme con el !!silencio. Así que yo ^^roncaba por él... hasta que ella cerraba los !!ojos.',x(TR,.54,e=-.1,v=1.0))]),
 ('g4',.54,[('«Ay, cariño... si yo me hacía la !!dormida. Para que te durmieras !!tú.»',dict(AB,d=.54,v=.98,g=.5,e=.3))]),
 ('g5',.60,[('Y se nos cayó el pelo... a los !!dos.',x(N,.60,e=.6))]),
 ('h1',.46,[('Esa noche nos quedamos !!todos. Cuatrocientas personas... !!roncando. Y mi abuela se durmió... en un !!minuto.',x(N,.46,e=.6))]),
 ('h2',.44,[('Con todo aquel pelo hicimos una !!manta. La más ^^grande del !!mundo.',x(N,.44,e=.6,g=.6))]),
 ('h3',.56,[('Solo a uno no se le cayó ni un !!pelo. Al !!alcalde. Y todavía no sabemos por !!qué.',x(C,.56))]),
 ('k1',.60,[('¿Y ^^tú? ¿Hasta dónde te llegaría el !!pelo?',x(M,.58,e=.3))]),
]
if __name__=='__main__':
    H=os.path.dirname(os.path.abspath(__file__)); g=lambda s: re.sub(r'\^+','*',s.replace('!!','*!'))
    L=["// \"Aqui los secretos hacen crecer el pelo\" - generado por texto.py. Adaptacion al mundo de Tuga de un video que paso el canal (el pelo crece con cada secreto; la persona mas sincera se lo corta a las cuatro de la mañana). El gimnasio, la trompeta que ronca y el desenlace son de aqui.","import {CIERRE_FAROL} from '../motor/cierre_guion.js';","export const LINEAS=["]
    for i,h,fr in T: L.append(f" ['{i}','{' '.join(g(t) for t,_ in fr)}',{h}],")
    L+=[" ...CIERRE_FAROL,","];"]; open(H+'/guion.js','w').write('\n'.join(L)+'\n'); tx=' '.join(t for _,_,f in T for t,_ in f); print(len(tx.split()),'palabras')
