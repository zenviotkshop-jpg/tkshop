"""El guion y la direccion de la voz, en un solo sitio: de aqui salen guion.js y las FRASES de direccion.py (python3 ep21_mamut/texto.py).
^ y ^^ destacan una palabra; !! ademas la sube de tono. Cada linea: (id, hueco final, [(texto, como se dice)])."""
import os,re
def d(**k): return k
M=d(v=1.02,t=.8,g=-.3,e=-.1,m=1.5)      # misterio
N=d(v=1.07,t=1.1,g=.2,e=.2,m=1.6)       # contando
C=d(v=1.06,t=1.4,g=.5,e=.35,m=1.7)      # chiste
G=d(v=1.0,t=1.2,g=.8,e=.2,m=1.65)       # golpe
def x(b,gap,**k): r=dict(b); r.update(k); r['d']=gap; return r
O=dict(voz='O',v=.98,t=1.2,g=.4,e=0,m=1.5); AB=dict(voz='A',v=1.04,t=1.4,g=.9,e=.5,m=1.55); S=dict(voz='S',v=1.0,t=1.1,g=.5,e=.3,m=1.5); TR=d(v=.98,t=.9,g=0,e=-.45,m=1.5)      # triste
GR=d(v=1.02,t=1.9,g=1.7,e=.7,m=1.75)
T=[
 ('a1',.34,[('!!¡En !!este !!pueblo!',d(fin=1,v=1.0,t=2.4,g=3.0,e=.9,m=1.9,d=.16)),('Cuando cierras los ^^ojos... ves por los ojos de quien más te !!quiere.',d(v=1.05,t=1.6,g=1.3,e=.5,m=1.7,d=.34))]),
 ('a2',.34,[('Don Paco los cierra... y aparece encima de la !!nevera. Es su !!gato.',x(C,.34))]),
 ('a3',.36,[('El panadero los cerró en mitad de la cena... y vio otra ^^cocina. Llena de fotos !!suyas. Ahora vive !!allí.',x(C,.36))]),
 ('a4',.38,[('Mi abuela se ve a sí misma... desde !!arriba. Porque mi abuelo está en el ^^cielo. Por eso duerme con los labios !!pintados.',x(N,.38,e=.5))]),
 ('a5',.44,[('El dentista solo ve ^^negro. Al dentista no lo quiere !!nadie.',x(C,.44))]),
 ('b1',.50,[('Y cuando los cierro ^^yo... también está !!negro.',x(TR,.50))]),
 ('b2',.40,[('Así que hice ^^pruebas. Mi abuela miró un !!plátano. !!Negro. Turbo miró sus ^^zapatillas. !!Negro. Probé hasta con el ^^cartero. !!Negro.',x(C,.40))]),
 ('b3',.36,[('Y mi ^^mamut no ayudaba. Se llama !!Listo... y es el animal más ^^tonto del !!mundo.',x(C,.36))]),
 ('b4',.36,[('Se come las ^^puertas. Le da los buenos días a la !!fuente. Y si le tiro la pelota... corre hacia el otro !!lado.',x(C,.20)),('«¡La tienes ^^delante, !!Listo!»',x(GR,.36))]),
 ('b5',.46,[('Y nunca hace !!caso.',x(C,.18)),('«¡Siéntate! ¡Quieto! ¡En el alcalde !!no!»',x(GR,.46))]),
 ('c1',.46,[('Una noche, mi abuela me hizo la !!pregunta.',x(M,.20)),('«¿Y tú qué ves... cuando cierras los !!ojos?»',dict(AB,d=.34,e=.2,g=.6)),('«Me veo a mí, abuela. Porque me miras !!tú.»',x(N,.46,e=.1,v=1.0))]),
 ('c2',.50,[('Era !!mentira. Pero ¿cómo le dices a tu abuela... que no te quiere !!nadie?',x(TR,.50))]),
 ('c3',.44,[('Entonces vino ^^Listo. Se chocó con mi ventana. !!Dos veces. Y me puso la trompa en el !!pie.',x(N,.44,e=.4))]),
 ('c4',.42,[('Al día siguiente se chocó con la torre del ^^Reloj. Tan fuerte... que dieron las !!trece. Y lo llevamos a la !!veterinaria.',x(C,.42))]),
 ('d1',.50,[('Ella le levantó el ^^flequillo... y se quedó muy !!callada.',x(M,.36)),('«¿Cuánto tiempo lleva !!ciego?»',dict(O,d=.50))]),
 ('d2',.46,[('!!¿Ciego?',x(G,.40,g=1.2,v=.96)),('Mi abuela miró al ^^suelo.',x(M,.26)),('«Desde el !!incendio.»',dict(AB,d=.46,v=.96,g=.2,e=-.3,t=1.0))]),
 ('d3',.36,[('Yo todavía era un !!huevo. La casa estaba ^^ardiendo... y nadie podía entrar a por !!mí.',x(M,.26,g=.4)),('«¡Quieto, Listo! ¡Que !!quema!»',dict(AB,d=.30,g=1.5,t=1.9)),('Pero Listo nunca hace !!caso.',x(G,.36,e=.5))]),
 ('d4',.50,[('Me sacó enroscado en la !!trompa. Y el humo... se llevó sus !!ojos.',x(M,.50,g=.2))]),
 ('d5',.54,[('«Lo último que vio en su vida... fuiste !!tú. Saliendo del !!huevo.»',dict(AB,d=.46,v=.96,g=.3,e=.2)),('«Nadie te quiere como ^^él. Yo llevo diez años... en segundo !!puesto.»',dict(AB,d=.54,v=.98,g=.5,e=.4))]),
 ('e1',.60,[('Cerré los !!ojos. !!Negro. Porque quien más me quiere... no puede !!ver.',x(TR,.60,g=.3))]),
 ('e2',.40,[('Nunca encontró una ^^puerta. Pero a mí... me encontraba !!siempre.',x(N,.40,e=.5))]),
 ('e3',.50,[('Así que yo fui sus !!ojos.',x(N,.24,e=.5,g=.6)),('«Puerta, ^^Listo. Farola, ^^Listo. Alcalde, !!Listo.»',x(C,.50,v=.98))]),
 ('e4',.80,[('Y una noche me puso la trompa en el ^^pie... y ya no se !!despertó.',x(TR,.80,v=.95))]),
 ('f1',.60,[('Yo no quería cerrar los !!ojos. Porque ahora sí... que no quedaba !!nadie.',x(TR,.60))]),
 ('f2',.50,[('Pero los !!cerré. Y no estaba !!negro.',x(M,.50,g=.6,e=.2))]),
 ('f3',.56,[('Vi ^^hierba. Vi !!nubes. Vi mi pueblo... desde !!arriba. Y vi una tortuga... sentada al lado de una cama !!vacía.',x(N,.56,e=.3,v=1.0))]),
 ('f4',.56,[('Listo podía !!ver. Podía mirar cualquier cosa del !!mundo. Y me miraba a !!mí.',x(N,.56,e=.6,v=1.0,g=.6))]),
 ('g1',.70,[('Así que levanté su !!pelota.',x(N,.22,e=.5)),('«La tienes ^^delante, !!Listo.»',x(N,.34,e=.4,v=.96)),('Y por primera vez en su vida... corrió hacia el lado !!bueno.',x(N,.70,e=.8,g=.9))]),
 ('h1',.40,[('Esa noche, mi abuela cerró los ^^ojos... y no se vio a !!ella. Vio un ^^mamut... corriendo hacia mi !!abuelo.',x(N,.40,e=.6,g=.6))]),
 ('h2',.46,[('Luego vio el !!cielo. Y luego... solo !!lana.',x(C,.46,e=.6))]),
 ('h3',.56,[('Nunca la había oído reírse !!dormida.',x(N,.56,e=.8))]),
 ('k1',.60,[('¿Y ^^tú? Si cierras los !!ojos... ¿quién te está !!mirando?',x(M,.58,e=.3))]),
]
if __name__=='__main__':
    H=os.path.dirname(os.path.abspath(__file__)); g=lambda s: re.sub(r'\^+','*',s.replace('!!','*!'))
    L=["// \"El mas tonto del mundo\" - generado por texto.py. Adaptacion al mundo de Tuga de un video que paso el canal (ves por los ojos de quien mas te quiere; su perro es ciego). El mamut, el huevo y el desenlace con los abuelos son de aqui.","import {CIERRE_FAROL} from '../motor/cierre_guion.js';","export const LINEAS=["]
    for i,h,fr in T: L.append(f" ['{i}','{' '.join(g(t) for t,_ in fr)}',{h}],")
    L+=[" ...CIERRE_FAROL,","];"]; open(H+'/guion.js','w').write('\n'.join(L)+'\n'); tx=' '.join(t for _,_,f in T for t,_ in f); print(len(tx.split()),'palabras')
