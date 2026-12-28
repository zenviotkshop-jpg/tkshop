"""El guion y la direccion de la voz, en un solo sitio: de aqui salen guion.js y las FRASES de direccion.py (python3 ep13_manana/texto.py).
^ y ^^ destacan una palabra; !! ademas la sube de tono. Cada linea: (id, hueco final, [(texto, como se dice)])."""
import os,re
def d(**k): return k
M=d(v=1.02,t=.8,g=-.3,e=-.1,m=1.5)      # misterio
N=d(v=1.06,t=1.1,g=.2,e=.2,m=1.6)       # contando
C=d(v=1.05,t=1.4,g=.5,e=.35,m=1.7)      # chiste
G=d(v=1.0,t=1.2,g=.8,e=.2,m=1.65)       # golpe
def x(b,gap,**k): r=dict(b); r.update(k); r['d']=gap; return r
AB=dict(voz='A',v=1.0,t=1.2,g=.6,e=.3,m=1.5); YA=dict(voz='B',v=1.0,t=1.1,g=.5,e=.3,m=1.5); AI=(0,-28)
T=[
 ('a1',.36,[('!!¡En !!este !!pueblo!',d(fin=1,v=1.0,t=2.4,g=3.0,e=.9,m=1.9,d=.16)),('¡Si no tienes nada pendiente para ^^mañana...',d(fin=1,v=1.05,t=1.3,g=.8,e=.3,m=1.6,d=.22)),('te !!apagas!',d(v=1.0,t=1.9,g=2.0,e=.6,m=1.75,d=.32))]),
 ('a2',.42,[('Cada noche, a las ^^doce, pasa el !!Farolero.',x(M,.28)),('Es más alto que la ^^iglesia.',x(M,.26)),('Y donde tendría que estar la ^^cabeza... lleva un !!farol.',x(M,.40))]),
 ('a3',.48,[('Cada vecino tiene su ^^farola, con su ^^nombre.',x(N,.26,r=AI)),('Si no has dejado nada para mañana... la ^^tapa.',x(M,.32)),('Y te quedas ^^gris. Para !!siempre.',x(G,.46))]),
 ('b1',.36,[('Por eso aquí todos dejamos algo a ^^medias.',x(N,.26,r=AI)),('El alcalde lleva veinte años sin arreglar un ^^bache.',x(C,.28)),('Y mi hermano Turbo... nunca termina los !!deberes.',x(C,.34))]),
 ('b2',.42,[('Yo soy ^^Tuga.',x(N,.22)),('A mí me queda pendiente !!todo.',x(C,.40))]),
 ('c1',.46,[('El problema es mi ^^abuelo. Porque él lo termina !!todo.',x(N,.26,r=AI)),('Lo arregla todo, lo recoge todo, se acaba hasta las ^^lentejas.',x(C,.30)),('Solo tiene una cosa ^^pendiente.',x(M,.44))]),
 ('c2',.42,[('Cada día le pregunta a mi ^^abuela:',x(N,.24,fin=1)),('«¿Te ^^casas conmigo?»',dict(YA,d=.30)),('Y ella siempre le ^^contesta:',x(N,.22,fin=1)),('«Pregúntamelo !!mañana.»',dict(AB,d=.40))]),
 ('c3',.42,[('Se lo pidió con ^^flores. Se lo pidió en ^^globo.',x(N,.26,r=AI)),('Se lo pidió dentro de una !!tarta.',x(C,.28)),('«Pregúntamelo !!mañana.»',dict(AB,d=.40))]),
 ('c4',.52,[('Cincuenta ^^años. Dos ^^nietos. Y siguen sin !!casarse.',x(C,.34)),('Yo creía que mi abuela no le ^^quería.',x(M,.50))]),
 ('d1',.44,[('Este invierno, mi abuela empezó a ^^olvidarse de las cosas.',x(M,.28,r=AI)),('Primero, de las ^^gafas. Las llevaba !!puestas.',x(C,.30)),('Luego, del camino a ^^casa.',x(M,.42))]),
 ('d2',.58,[('Y una mañana me miró, muy ^^educada, y me dijo:',x(M,.26,fin=1)),('«Hola, guapo. ¿Y tú de ^^quién eres?»',dict(AB,d=.56))]),
 ('d3',.40,[('Mi abuelo no faltó ni un ^^día.',x(N,.26,r=AI,e=.3)),('Esa tarde se puso la ^^corbata, y se lo volvió a ^^preguntar:',x(N,.24,fin=1)),('«¿Te ^^casas conmigo?»',dict(YA,d=.38))]),
 ('d4',.50,[('Ella le miró de arriba ^^abajo. ^^Sonrió. Y le dijo:',x(M,.40,fin=1)),('!!«¡Sí!»',dict(AB,d=.48))]),
 ('d5',.55,[('Y la farola de mi abuelo... !!parpadeó.',x(M,.52))]),
 ('e1',.42,[('¡La boda fue esa misma !!noche!',x(G,.26,t=1.7,g=1.4,e=.4)),('Vino el pueblo ^^entero. Mi abuelo lloraba y bailaba a la ^^vez.',x(C,.28)),('Y a mí me mandaron a por los ^^anillos.',x(N,.40))]),
 ('e2',.60,[('Estaban en el cajón de mi ^^abuela. Debajo de una ^^libreta.',x(M,.30,r=AI)),('Y en la tapa ponía: «Por si un día se me !!olvida.»',x(M,.58))]),
 ('f1',.44,[('«Esta noche tiene tanta ^^fiebre que ya no le queda nada para ^^mañana.',dict(AB,d=.30)),('El Farolero está en la !!ventana.',dict(AB,d=.32)),('Y él, casi sin voz, me lo ha ^^preguntado.',dict(AB,d=.42))]),
 ('f2',.50,[('Yo iba a decirle que ^^sí.',dict(AB,d=.34)),('Pero si le digo que sí... ya no le queda nada !!pendiente.',dict(AB,d=.34)),('Así que le he dicho: pregúntamelo !!mañana.»',dict(AB,d=.48))]),
 ('f3',.55,[('Y la farola... se volvió a ^^encender.',x(M,.52))]),
 ('f4',.60,[('Cincuenta años diciéndole ^^mañana.',x(M,.30,r=AI)),('No era un ^^no. Era lo que lo mantenía !!encendido.',x(G,.58))]),
 ('g1',.50,[('Y hoy... se le había !!olvidado.',x(G,.48))]),
 ('g2',.46,[('Eran las doce menos ^^tres. El Farolero ya venía por los !!tejados.',x(G,.28,r=AI)),('Si yo llegaba con los anillos, se ^^casaban.',x(M,.26)),('Y si se casaban... mi abuelo se !!apagaba.',x(G,.44))]),
 ('g3',.40,[('^^Grité. Pero con la ^^orquesta no me oía nadie.',x(N,.26)),('Y todos me gritaban: ^^¡Corre, Tuga, !!corre!',x(G,.38,t=1.6,g=1.2))]),
 ('g4',.62,[('Y por primera vez en mi ^^vida... fui lento a !!propósito.',x(C,.60))]),
 ('h1',.55,[('Pero Turbo no lo ^^sabía. «¡Trae, que los llevo !!yo!»',x(N,.26,r=AI)),('Turbo tarda dos ^^segundos. Yo tardé ^^uno.',x(N,.36)),('Me los !!tragué.',x(C,.54))]),
 ('h2',.46,[('Sonaron las ^^doce.',x(M,.34)),('El Farolero se agachó hasta la farola de mi ^^abuelo. Y empezó a !!taparla.',x(M,.34)),('Pero antes miró su ^^lista.',x(M,.44))]),
 ('h3',.52,[('«Pendiente para mañana: una ^^boda. Faltan los !!anillos.»',x(M,.34)),('Y me miró la ^^barriga.',x(C,.50))]),
 ('h4',.60,[('Los anillos... salían !!mañana.',x(C,.58))]),
 ('h5',.60,[('Se quitó el ^^sombrero, y se ^^fue.',x(N,.30,r=AI,e=.3)),('Y la farola brilló más que !!nunca.',x(N,.58,e=.35))]),
 ('i1',.55,[('Mi abuelo leyó la libreta ^^entera. Cincuenta años creyendo que era un ^^no.',x(M,.32,r=AI,e=.2)),('Y cuando levantó la ^^cabeza... ella ya no sabía quién era !!él.',x(M,.54,e=.1))]),
 ('i2',.55,[('Así que se ^^arrodilló, y se lo preguntó:',x(M,.28,fin=1,e=.2)),('«¿Te ^^casas conmigo?»',dict(YA,d=.54))]),
 ('i3',.75,[('Mi abuela no se acordaba de la ^^boda. Ni del ^^pueblo. Ni de ^^mí.',x(M,.36,r=AI,e=.1)),('Pero de eso... !!sí.',x(M,.42,e=.3)),('«Pregúntamelo !!mañana.»',dict(AB,d=.72))]),
 ('j1',.46,[('Desde entonces, la boda es cada ^^noche.',x(N,.26,r=AI,e=.35)),('Y cada noche, yo llego ^^tarde con los !!anillos.',x(C,.28)),('Bien ^^lavados.',x(C,.44))]),
 ('j2',.60,[('¿Y mi abuela? Ella tampoco se ^^apaga.',x(N,.28,e=.3)),('Siempre le queda algo pendiente: !!contestarle.',x(N,.58,e=.35))]),
 ('j3',.60,[('¿Y ^^tú? ¿Qué tienes pendiente para !!mañana?',x(M,.58,e=.3))]),
]
if __name__=='__main__':
    H=os.path.dirname(os.path.abspath(__file__)); g=lambda s: re.sub(r'\^+','*',s.replace('!!','*!'))
    L=["// \"Pregúntamelo mañana\" - generado por texto.py. Parte de la idea de un video que paso el canal (alguien pide lo mismo cada dia y siempre le contestan que manana). El Farolero, la norma, los anillos y el final son de Tuga.","import {CIERRE_FAROL} from '../motor/cierre_guion.js';","export const LINEAS=["]
    for i,h,fr in T: L.append(f" ['{i}','{' '.join(g(t) for t,_ in fr)}',{h}],")
    L+=[" ...CIERRE_FAROL,","];"]; open(H+'/guion.js','w').write('\n'.join(L)+'\n'); tx=' '.join(t for _,_,f in T for t,_ in f); print(len(tx.split()),'palabras')
