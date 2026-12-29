"""El guion y la direccion de la voz, en un solo sitio: de aqui salen guion.js y las FRASES de direccion.py (python3 ep15_pilla/texto.py).
^ y ^^ destacan una palabra; !! ademas la sube de tono. Cada linea: (id, hueco final, [(texto, como se dice)])."""
import os,re
def d(**k): return k
M=d(v=1.02,t=.8,g=-.3,e=-.1,m=1.5)      # misterio
N=d(v=1.07,t=1.1,g=.2,e=.2,m=1.6)       # contando
C=d(v=1.06,t=1.4,g=.5,e=.35,m=1.7)      # chiste
G=d(v=1.0,t=1.2,g=.8,e=.2,m=1.65)       # golpe
def x(b,gap,**k): r=dict(b); r.update(k); r['d']=gap; return r
AB=dict(voz='A',v=1.0,t=1.2,g=.6,e=.3,m=1.5); MA=dict(voz='M',v=1.0,t=1.1,g=.5,e=.3,m=1.5); NU=dict(voz='B',v=1.0,t=1.2,g=.6,e=.3,m=1.5); PA=dict(voz='P',v=1.0,t=1.1,g=.5,e=.3,m=1.5); AI=(0,-28)
T=[
 ('a1',.30,[('!!¡En !!este !!pueblo!',d(fin=1,v=1.0,t=2.4,g=3.0,e=.9,m=1.9,d=.16)),('¡Jugamos al ^^pilla-pilla... todas las !!noches!',d(v=1.05,t=1.8,g=1.8,e=.6,m=1.75,d=.28))]),
 ('a2',.36,[('Siempre hay uno que la ^^lleva.',x(N,.20)),('Y si a ^^medianoche la sigues llevando... nadie vuelve a !!verte.',x(M,.34,g=.2))]),
 ('a3',.36,[('Puedes pillar a ^^cualquiera. Menos a quien te pilló a !!ti.',x(G,.34))]),
 ('b1',.42,[('A mí no me habían pillado ^^nunca. Hasta esta !!mañana.',x(N,.22)),('Mi abuela me dio un ^^abrazo... y me dejó una mano ^^roja en la !!espalda.',x(M,.40,g=.3))]),
 ('b2',.32,[('La marca se pasa con la ^^mano. Por eso, aquí, todos llevamos !!guantes.',x(N,.30))]),
 ('b3',.36,[('El panadero se casó con ^^manoplas del horno.',x(C,.20)),('Y se baila así: cada uno a una ^^punta del !!churro.',x(C,.34))]),
 ('b4',.36,[('Y ^^Nube, mi mejor amiga, vende choques de ^^manos. A !!moneda.',x(C,.34))]),
 ('c1',.42,[('^^Irse no se puede. Lo intentamos en ^^coche... y pasamos ^^cuatro veces por el mismo !!bar.',x(N,.22)),('Todas las carreteras ^^vuelven aquí.',x(M,.20)),('Eso sí: las ^^tortitas, !!buenísimas.',x(C,.40))]),
 ('c2',.42,[('Y cada ^^hora, un hombre de abrigo negro toca una ^^campana de colegio.',x(M,.24,r=AI)),('Lo llamamos... el señor !!Recreo.',x(M,.40,g=.4))]),
 ('c3',.44,[('Donde él se ^^para, cerca está quien la lleva. Y a medianoche viene a !!buscarlo.',x(M,.42))]),
 ('d1',.36,[('Una vez le tocó a mi ^^padre. Tuvo ^^dieciséis horas. Y no pilló a !!nadie.',x(N,.34,r=AI,e=.1))]),
 ('d2',.40,[('Se puso ^^dos pares de guantes, nos abrazó... y se fue detrás de la ^^campana.',x(M,.22)),('Turbo todavía era un !!huevo.',x(C,.38))]),
 ('d3',.42,[('Yo me enfadé ^^muchísimo. Solo tenía que tocar a !!alguien.',x(G,.40,t=1.5))]),
 ('d4',.36,[('Desde entonces, mi abuela me despide siempre ^^igual.',x(N,.22,e=.3)),('«Sé ^^bueno.»',dict(AB,d=.16)),('^^«Siempre.»',x(N,.18,e=.5)),('Y chocamos los ^^guantes.',x(N,.34,e=.3))]),
 ('d5',.46,[('Pero esta mañana me abrazó... y no me ^^soltaba.',x(M,.22)),('Y no vi su ^^guante encima de la !!mesa.',x(M,.44,g=.3))]),
 ('e1',.40,[('En el colegio, todos se pegaron a la ^^pared.',x(N,.18)),('Nube me dio la ^^vuelta con su mano de goma.',x(N,.20)),('«Tuga... ¿quién te ha !!tocado?»',dict(NU,d=.38))]),
 ('e2',.44,[('Me miré en el ^^espejo. Cinco dedos ^^rojos. Y en uno... un ^^hueco.',x(M,.24,r=AI)),('Justo donde mi abuela lleva el !!anillo.',x(M,.42,g=.4))]),
 ('e3',.46,[('La ^^llamé.',x(N,.16)),('«Abuela... ^^¿sabías que la llevabas?»',x(M,.24,t=1.2,g=.6)),('Solo la oía ^^respirar.',x(M,.26)),('«Sé bueno, ^^Tuga.»',dict(AB,d=.24)),('Y !!colgó.',x(M,.44))]),
 ('f1',.40,[('A las ^^cinco, el señor Recreo estaba en medio del campo de ^^fútbol. Mirándome a !!mí.',x(M,.38,g=.2))]),
 ('f2',.40,[('Me quedaban ^^siete horas. Y ya sabía a quién !!pillar.',x(G,.22)),('A ^^Rufo. Pilló a un niño pequeño... y presumió un !!mes.',x(C,.38))]),
 ('f3',.44,[('Estaba en el bar, de ^^espaldas. Me quité el !!guante.',x(M,.28)),('Y le escribió su !!madre.',x(N,.20)),('«¿Qué quieres de !!cenar?»',x(N,.42,e=.5))]),
 ('f4',.42,[('Me puse el ^^guante.',x(N,.22,e=.3)),('Y enfrente, os lo ^^juro, el señor Recreo dijo que !!sí con la cabeza.',x(M,.40))]),
 ('g1',.40,[('A las ^^nueve solo quedaba ^^Manolo, con su !!perro.',x(M,.22)),('Vio mi espalda... y se quitó el ^^guante.',x(M,.20)),('«Tengo ochenta y cuatro años, chaval. ^^Venga.»',dict(MA,d=.38))]),
 ('g2',.42,[('Le miré la ^^mano. Miré a su ^^perro.',x(M,.26)),('«Buenas noches, ^^Manolo.»',x(N,.40,e=.4))]),
 ('h1',.36,[('A las doce menos ^^veinte vino Nube. Sin su mano de !!goma.',x(M,.22)),('^^«Píllame. Soy !!rápida.»',dict(NU,d=.22)),('«Nube... te adelantó un !!caracol.»',x(C,.34))]),
 ('h2',.50,[('No ^^bajaba la mano. Y le !!temblaba.',x(M,.28)),('Y ahí entendí a mi ^^padre.',x(N,.48,e=.4))]),
 ('i1',.38,[('Eché a ^^correr. La campana ya no !!paraba.',x(G,.20,v=1.08)),('Y cada vez que miraba atrás... estaba una ^^farola más !!cerca.',x(M,.36,g=.3))]),
 ('i2',.42,[('Mi abuela pudo pillar a ^^cualquiera. Y me eligió a !!mí.',x(G,.40))]),
 ('j1',.42,[('La puerta de casa, ^^abierta. Y al lado, mi ^^mochila, ya !!hecha.',x(M,.26)),('Detrás de mí, dos ^^botas subieron al !!porche.',x(M,.24,g=.2)),('«Abuela... ¿por qué !!yo?»',x(G,.40,t=1.6,g=1.0))]),
 ('j2',.56,[('«Por favor... dime que no has pillado a !!nadie.»',dict(AB,d=.34)),('«A ^^nadie.»',x(N,.30,e=.5)),('Y mi abuela... !!sonrió.',x(N,.54,e=.3))]),
 ('k1',.46,[('Dieron las ^^doce. Y el señor Recreo me abrió la ^^carretera. La de !!verdad.',x(G,.44))]),
 ('k2',.48,[('Solo sale quien no se la pasa a ^^nadie. Uno cada noche. Y si te lo cuentan... ya no !!vale.',x(N,.24)),('Esa noche salía ^^ella. Y me dio su !!sitio.',x(N,.46,e=.4))]),
 ('k3',.44,[('Al final estaba el ^^mar. Y mi padre, con dos pares de !!guantes.',x(N,.22,e=.4)),('Se los ^^quitó.',x(N,.24,e=.3)),('«Hijo... ¿has traído ^^tortitas?»',dict(PA,d=.42))]),
 ('k4',.46,[('Luego salió ^^Nube. Luego, mi ^^abuela. El último fue Turbo: no había quien lo !!pillara.',x(C,.44))]),
 ('k5',.60,[('¿Y ^^tú? ¿A quién se la !!pasarías?',x(M,.58,e=.3))]),
]
if __name__=='__main__':
    H=os.path.dirname(os.path.abspath(__file__)); g=lambda s: re.sub(r'\^+','*',s.replace('!!','*!'))
    L=["// \"El pilla-pilla\" - generado por texto.py. Adaptacion al mundo de Tuga de un video que paso el canal (un pueblo que juega todas las noches al pilla-pilla y la madre que te marca). La salida, el sitio que cede la abuela, el padre y el final son de aqui.","import {CIERRE_FAROL} from '../motor/cierre_guion.js';","export const LINEAS=["]
    for i,h,fr in T: L.append(f" ['{i}','{' '.join(g(t) for t,_ in fr)}',{h}],")
    L+=[" ...CIERRE_FAROL,","];"]; open(H+'/guion.js','w').write('\n'.join(L)+'\n'); tx=' '.join(t for _,_,f in T for t,_ in f); print(len(tx.split()),'palabras')
