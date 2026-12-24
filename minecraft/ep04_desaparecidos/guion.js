// "Los desaparecidos" (las doce uvas, version con misterio) - historia completa en un solo video. [id, texto, pausa despues]; *verde  *!rojo
// Logica: no comerte las doce = cambias de lado -> los dos lados son el mismo pueblo: las cosas se comparten (olor, columpio, nota, viento), las personas no se ven ni se tocan
// -> cada lado cree que el desaparecido es el otro -> en el otro lado siguen comiendose las doce por miedo a desaparecer, y por eso no vuelven -> dejarse una alli es la forma de volver
// -> Tuga no pasa de tres sin Turbo, por eso es quien cae en la cuenta -> Turbo se deja la suya a proposito esa misma noche para ir a buscarlo y se cruzan -> hay que esperar a la Nochevieja siguiente.
// Pistas del principio y donde se explican: plato con una uva (g3) - pan (e2) - columpio (h2) - Reloj (e5) - nota quemada (e6, f2, h1) - Luna y Benidorm (g1).
import {CIERRE} from '../motor/cierre_guion.js';
export const LINEAS=[
 ['a1','En este pueblo, si no te comes las *doce uvas... *!desapareces.',.30],
 ['a2','Suena la última campanada y... *!¡puf! Solo queda tu *plato. Con *una uva.',.42],
 ['a3','Nadie sabe a *dónde van. El alcalde dice que a la *Luna. Mi abuela, que a *Benidorm.',.30],
 ['a4','Pero ya van *!diecisiete... y no ha vuelto *!ninguno.',.48],
 ['b1','Y desde entonces pasan cosas *!raras.',.40],
 ['b2','La panadería lleva diez años cerrada... y huele a *pan.',.42],
 ['b3','El columpio se mueve *!solo.',.48],
 ['b4','El Reloj mira a sitios donde no hay *!nadie.',.45],
 ['b5','Y una mañana apareció una *nota. El alcalde la *!quemó sin leerla. Por si acaso.',.45],
 ['c1','Mi hermano *Turbo se come las doce en dos segundos.',.36],
 ['c2','Yo soy *Tuga. Y en doce campanadas... me da tiempo a *!tres.',.36],
 ['c3','Así que Turbo me mueve la *boca con las *manos.',.45],
 ['d1','Hasta que un año se me *!cayó una uva.',.35],
 ['d2','Turbo salió a por ella. Y volvió... un segundo *!tarde.',.55],
 ['d3','Cerré los ojos. Los abrí. Y yo *seguía allí.',.40],
 ['d4','Los que habían desaparecido... eran *!todos *!los *!demás.',.85],
 ['e1','La misma plaza. Las mismas mesas. Y *!nadie.',.55],
 ['e2','Entonces... olí a *pan.',.55],
 ['e3','«¡Ha vuelto *otro!», gritó el panadero. «¡Hace diez años que desapareció el *!pueblo *!entero!»',.30],
 ['e4','«No... desapareciste *tú.» «¿Yo? ¡Si yo no me he movido de *aquí!»',.50],
 ['e5','Y era verdad. No se iban a ningún sitio. Estaban *aquí, a nuestro lado. Y solo los veía el *Reloj.',.45],
 ['e6','La nota era de *ellos. Ponía: «¿Dónde *estáis?». Y ardió *!sola.',.40],
 ['e7','Pensaban que los fantasmas... éramos *!nosotros.',.70],
 ['f1','Pasé un *año con ellos. Y cada noche, un *remolino recorría la plaza. Era Turbo... *buscándome.',.65],
 ['f2','Le escribí *doce notas. El alcalde quemó *!las *!doce.',.45],
 ['f3','Llegó otra Nochevieja. Sacaron las uvas, temblando. «Come. Que si no, *!desapareces.»',.40],
 ['f4','Pero sin Turbo... yo no paso de *!tres.',.45],
 ['f5','Y ahí me llegó una *idea. La tuve en marzo.',.45],
 ['f6','Si ya has desaparecido... ¿qué pasa si desapareces *otra *vez?',.50],
 ['f7','Llevaban diez años comiéndose las uvas. Por *!miedo. Y por eso no *!volvían.',.40],
 ['f8','Sonaron las doce. Y *!nadie se comió la última uva.',1.15],
 ['g1','¡Feliz *año! ¡Volvimos! Mi abuela nos preguntó qué tal en *Benidorm.',.35],
 ['g2','Por fin estábamos todos. Todos... menos *!uno.',.80],
 ['g3','En el sitio de Turbo solo había un *plato. Con *una uva.',.75],
 ['g4','El que se come doce en dos segundos... se había dejado *una. Para ir a *buscarme.',1.15],
 ['h1','Le dejé una *nota. Esta vez no la quemó *nadie.',.45],
 ['h2','Y le esperé un *año entero, en el columpio. El de al lado... se movía *solo.',1.0],
 ['h3','Esa Nochevieja, la boca me la movió mi *abuela.',.45],
 ['h4','Y a las doce y un segundo... *apareció.',.80],
 ['h5','Y por una vez, se lo dije yo: «Has *tardado.»',1.75],
 ...CIERRE
];
