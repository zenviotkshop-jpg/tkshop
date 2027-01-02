"""El guion y la direccion de la voz, en un solo sitio: de aqui salen guion.js y las FRASES de direccion.py (python3 ep24_llorar/texto.py).
^ y ^^ destacan una palabra; !! ademas la sube de tono. Cada linea: (id, hueco final, [(texto, como se dice)])."""
import os,re
def d(**k): return k
M=d(v=1.02,t=.8,g=-.3,e=-.1,m=1.5)      # misterio
N=d(v=1.07,t=1.1,g=.2,e=.2,m=1.6)       # contando
C=d(v=1.06,t=1.4,g=.5,e=.35,m=1.7)      # chiste
G=d(v=1.0,t=1.2,g=.8,e=.2,m=1.65)       # golpe
def x(b,gap,**k): r=dict(b); r.update(k); r['d']=gap; return r
O=dict(voz='O',v=.98,t=1.2,g=.4,e=0,m=1.5); AB=dict(voz='A',v=1.04,t=1.4,g=.9,e=.5,m=1.55); S=dict(voz='S',v=1.0,t=1.1,g=.5,e=.3,m=1.5); PA=dict(voz='P',v=.96,t=1.0,g=.2,e=.5,m=1.45); B=dict(voz='B',v=.98,t=1.0,g=.2,e=.5,m=1.5); MA=dict(voz='M',v=1.04,t=1.6,g=1.0,e=.6,m=1.65); TR=d(v=.98,t=.9,g=0,e=-.45,m=1.5)      # triste
GR=d(v=1.02,t=1.9,g=1.7,e=.7,m=1.75)
T=[
 ('a1',.40,[('!!¡En !!este !!pueblo!',d(fin=1,v=1.0,t=2.4,g=3.0,e=.9,m=1.9,d=.16)),('Hay un !!gigante que solo se mueve... si alguien !!llora.',d(v=1.05,t=1.6,g=1.3,e=.4,m=1.7,d=.40))]),
 ('a2',.44,[('Está en mitad de la ^^plaza. Más alto que la ^^iglesia. Quieto como una !!estatua.',x(M,.34)),('Y por cada !!lágrima que cae... da un !!paso.',x(M,.44,g=.3))]),
 ('a3',.44,[('Vamos al cole entre sus !!pies. Las ^^palomas duermen en sus !!hombros.',x(N,.30)),('Pero nadie le mira nunca a la !!cara.',x(M,.44))]),
 ('a4',.40,[('Por eso aquí no llora !!nadie. Ni en las ^^bodas. Si te caes de la ^^bici... te !!ríes.',x(C,.40,e=.2))]),
 ('a5',.40,[('A los ^^bebés los crían bajo !!tierra. Hasta los cinco !!años. Allí abajo... no los !!oye.',x(M,.40,e=.1))]),
 ('a6',.50,[('Y en cada puerta hay una !!campana. Si alguien oye ^^llorar, la !!toca... y el pueblo entero se !!encierra.',x(M,.50,g=.2))]),
 ('b1',.50,[('Hace tres años tocaron por mi hermano !!Turbo.',x(M,.40)),('Lloró una !!noche. Muy !!bajito.',x(TR,.50,e=-.2))]),
 ('b2',.50,[('Por la mañana su cama estaba !!vacía. Y la ventana... !!abierta.',x(M,.50))]),
 ('b3',.56,[('Y el gigante ya no estaba en su !!sitio. Estaba más ^^cerca de mi !!casa.',x(M,.40)),('Y con las manos !!cerradas.',x(G,.56,v=.97))]),
 ('b4',.50,[('Nadie volvió a decir su !!nombre. Mi ^^abuela solo !!sonreía. Y !!sonreía.',x(TR,.50,e=-.2))]),
 ('c1',.50,[('La semana pasada se murió mi !!abuelo. El único que me decía que se puede estar !!triste.',x(TR,.36,e=-.3)),('«Llorar es como ^^llover, Tuga. Luego sale el !!sol.»',dict(B,d=.50))]),
 ('c2',.50,[('En su ^^entierro... el pueblo entero !!sonreía. Yo !!también. Por ^^él.',x(TR,.50,e=-.2))]),
 ('c3',.46,[('Aguanté tres !!días. Sonreí en el !!cole. Sonreí hasta al !!espejo.',x(N,.46,e=0))]),
 ('c4',.50,[('Pero ^^anoche... encontré su !!bufanda en un cajón. Todavía olía a !!él.',x(TR,.50,e=-.1))]),
 ('d1',.60,[('Y se me cayó una !!lágrima.',x(M,.44,e=-.1)),('Solo !!una.',x(M,.60,v=.96))]),
 ('d2',.46,[('Fuera sonó una !!campana. Y !!otra. Y la calle !!entera. ^^Portazos. !!Cerrojos.',x(M,.46,g=.9,t=1.4,v=1.08))]),
 ('d3',.56,[('Y entonces lo !!oí. Un !!paso. Temblaron los !!cristales.',x(M,.44,g=.4)),('Del ^^susto... lloré !!más. Y otro !!paso. Y !!otro.',x(M,.56,g=.7,t=1.3))]),
 ('d4',.50,[('Algo rascó mi !!ventana. Se abrió muy !!despacio. Y una voz que no oía desde hacía tres ^^años... me !!dijo:',x(M,.44)),('«No tengas !!miedo, Tuga. Solo viene... a !!abrazarte.»',dict(S,d=.50,v=.96,g=.2,e=.2))]),
 ('e1',.46,[('Era !!Turbo. Sentado en su !!mano.',x(G,.40,e=.5)),('«Tres años comiendo pan de !!paloma.»',dict(S,d=.46,t=1.4,g=.6))]),
 ('e2',.50,[('«No se come a !!nadie. Busca al que ^^llora... y lo !!abraza.»',dict(S,d=.36)),('«Pero dejé de !!llorar... y se quedó ^^quieto. Con la mano !!cerrada.»',dict(S,d=.50,e=0))]),
 ('e3',.46,[('«Solo se abre si alguien !!llora. Y en este pueblo... no llora !!nadie.»',dict(S,d=.46,e=0))]),
 ('e4',.50,[('En el ^^pecho tenía una casa !!entera. Con camas de !!plumas. Y allí estaban !!todos los que lloraron alguna !!vez.',x(M,.50,e=.5,g=.4))]),
 ('f1',.56,[('Lloré todo lo que tenía !!guardado. Hasta la última !!lágrima.',x(TR,.40,e=0)),('Y el gigante... se !!paró.',x(G,.56,v=.97))]),
 ('f2',.50,[('Con nosotros !!dentro. Y abajo... todos !!encerrados. !!Sonriendo.',x(M,.50,g=.2))]),
 ('f3',.50,[('Entonces se abrió una !!puerta. Era mi !!abuela. Cruzó la plaza en !!bata... y fue la primera en mirarle a la !!cara.',x(M,.50,g=.3,e=.2))]),
 ('f4',.60,[('No era un !!monstruo. Era el más !!triste de todos.',x(TR,.46,e=.1)),('Y en el pie, debajo del ^^musgo, ponía: «Para que nadie llore !!solo».',x(M,.60,e=.3,v=.99))]),
 ('g1',.56,[('Y mi abuela dejó de !!sonreír.',x(M,.44)),('«Le echo tanto de !!menos...»',dict(AB,d=.56,v=.92,g=.1,e=-.3))]),
 ('g2',.50,[('El ^^panadero la oyó. Cogió la !!campana... y no la !!tocó. Salió a !!abrazarla. Y lloró ^^también.',x(M,.40,e=.3)),('Y luego !!otro. Y !!otro. El pueblo !!entero.',x(N,.50,e=.5,g=.6))]),
 ('g3',.60,[('Y el gigante... abrió las !!manos.',x(G,.50,e=.5)),('Y nos abrazó a !!todos. A la !!vez.',x(N,.60,e=.7,v=1.0))]),
 ('h1',.44,[('Ahora los ^^bebés viven !!arriba. Y en las ^^bodas el que más llora es el !!alcalde.',x(C,.44))]),
 ('h2',.56,[('Y el gigante viene !!siempre. Aunque sea por una !!tontería.',x(C,.34)),('«¡Que es la !!cebolla!»',dict(MA,d=.40)),('Da !!igual. Te abraza !!igual.',x(C,.56,e=.6))]),
 ('k1',.60,[('¿Y ^^tú? ¿A quién le darías hoy un !!abrazo?',x(M,.58,e=.4))]),
]
if __name__=='__main__':
    H=os.path.dirname(os.path.abspath(__file__)); g=lambda s: re.sub(r'\^+','*',s.replace('!!','*!'))
    L=["// \"Prohibido llorar\" - generado por texto.py. Adaptacion al mundo de Tuga de un video que paso el canal (un gigante de piedra que solo se mueve cuando alguien llora). Las manos cerradas, la casa del pecho, la placa y el desenlace son de aqui.","import {CIERRE_FAROL} from '../motor/cierre_guion.js';","export const LINEAS=["]
    for i,h,fr in T: L.append(f" ['{i}','{' '.join(g(t) for t,_ in fr)}',{h}],")
    L+=[" ...CIERRE_FAROL,","];"]; open(H+'/guion.js','w').write('\n'.join(L)+'\n'); tx=' '.join(t for _,_,f in T for t,_ in f); print(len(tx.split()),'palabras')
