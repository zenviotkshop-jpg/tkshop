// El final comun de todos los videos: el numero de la torre, la meta y el pueblo nuevo censurado. En el guion de cada episodio: export const LINEAS=[...historia,...CIERRE]
// La voz de estas frases se graba una sola vez (motor/voz_cierre/, la guarda scripts/cierre_voz.py) y se reutiliza. Solo cambia z3: dice el numero de motor/canal.json, el mismo que sale en el marcador.
import CANAL from './canal.json' with {type:'json'};import PIZ from './pizarra.json' with {type:'json'};
const U=['','un','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve','veinte','veintiún','veintidós','veintitrés','veinticuatro','veinticinco','veintiséis','veintisiete','veintiocho','veintinueve'],D=['','','','treinta','cuarenta','cincuenta','sesenta','setenta','ochenta','noventa'],C=['','ciento','doscientos','trescientos','cuatrocientos','quinientos','seiscientos','setecientos','ochocientos','novecientos'];
export const enLetras=n=>n<30?U[n]:n<100?D[n/10|0]+(n%10?' y '+U[n%10]:''):n===100?'cien':n<1000?C[n/100|0]+(n%100?' '+enLetras(n%100):''):((n/1000|0)>1?enLetras(n/1000|0)+' ':'')+'mil'+(n%1000?' '+enLetras(n%1000):''); // delante de «suscriptores»
export const NUMERO='z3'; // la unica frase que se genera en cada video
export const CIERRE=[
 ['z1','¿Y el *número de la torre? Sois *vosotros.',.42],
 ['z2','El Reloj también os *!ve.',.50],
 ['z3',`Tenemos ${enLetras(CANAL.youtube).split(' ').map(w=>'*!'+w).join(' ')} suscriptor${CANAL.youtube===1?'':'es'}.`,0],
 ['z4','Una es mi *abuela.',.42],
 ['z5','Y hace falta llegar a *mil.',.30],
 ['z6','Cuando lleguemos... el pueblo entero va a *cambiar.',.50],
 ['z7','Ya está hecho. Pero el alcalde no me deja *!enseñarlo.',.40],
 ['z8','Solo digo que hay una ~no|ria ~|gigante... y que *vuela.',.50],
 ['z9','*Suscríbete... y lo *destapamos.',1.2],
];
// El corto, para que el video entero no pase de minuto y medio: la abuela, la meta y el pueblo nuevo (10 s en vez de 21). Misma voz guardada. En el guion: ...CIERRE_CORTO; cierre.js y cierre.py ven solos cual es.
export const CIERRE_CORTO=CIERRE.filter(l=>['z3','z4','z5','z6','z9'].includes(l[0]));
// El de los farolillos (26 de diciembre de 2026), el que se usa desde «Por mí y por todos»: habla de lo que se lleva el que mira, no de lo que nos falta. Cada suscriptor es un farolillo de verdad en el cielo (los que diga canal.json) y el siguiente, el del espectador, esta apagado en las manos de Tuga. En «Por mí y por todos» eran 36, y el siguiente era justo el treinta y siete que se salta Bruno.
// s1 lleva el numero: se lee otra vez en cada video, con la voz de Tuga. En el guion: ...CIERRE_FAROL; cierre.js lo ve solo.
const N_=enLetras(CANAL.youtube).split(' ');
export const PALABRAS_N=N_.length; // cuantas palabras ocupa el numero: las de detras se cuentan desde ahi
export const SIGUIENTE=enLetras(CANAL.youtube+1).replace(/ún$/,'uno').replace(/un$/,'uno'); // el numero que le toca al que mira
export const CIERRE_FAROL=[
 ['s1',`Ya somos ${N_.map(w=>'*!'+w).join(' ')} suscriptor${CANAL.youtube===1?'':'es'}: un *farolillo por cada *uno.`,.35],
 ['s2','Y con *mil... el pueblo entero va a *!cambiar.',.40],
 ['s3',`El ${SIGUIENTE.split(' ').map(w=>'*!'+w).join(' ')} está *apagado. Es el *!tuyo.`,.30],
 ['s4','*Suscríbete... y lo echamos a *volar.',.70],
 PIZ.vacia?['s5','Y la *pizarra de *Turbo está *!vacía: esta vez no ha comentado *!nadie. El primero que *comente... la tiene *!entera.',1.3]: // motor/pizarra.json con "vacia": true cuando no hay comentarios
 PIZ.ranking?['s5','Esta vez no comentó *!nadie. Así que la *pizarra es para los *tres que *!más comentan: *Javier, *Jessica y *Mateo. ¿Quién les quita el *!sitio?',1.5]: // "ranking": true: nadie ha comentado y salen los tres que mas veces lo han hecho
 PIZ.regalo==='helado'?['s5','Y la *pizarra *!entera es para *Richel, que quiere un *pastel de *!helado. ¿Quién será el *!siguiente?',1.5]: // "regalo": quien comenta pide algo y baja colgado de un hilo
 PIZ.regalo==='ojos'?['s5','Y *Adrea pregunta en la *pizarra por qué no ve *!nada cuando cierra los *!ojos. Porque quien más te *quiere... está *!durmiendo. Y soñando *!contigo. ¿Quién será el *!siguiente?',1.5]: // pregunta sobre «El más tonto del mundo»: Tuga le contesta
 PIZ.regalo==='baila'?['s5','Y *Javier pregunta en la *pizarra si puedo *!bailar. ¿Que si *!puedo? *¡Dale, *!Turbo! ¿Quién será el *!siguiente?',1.5]: // preguntan si Tuga baila: baila
 PIZ.regalo==='corona'?['s5','Y *Pilar fue la *!primera en comentar: ¡para ella la *!corona! Y *Javier dice que tengo *!flow. Ya lo *!sé. ¿Quién será el *!siguiente?',1.5]: // quien comenta primero lo dice: se lleva una corona; y Tuga se pone las gafas de sol
 PIZ.regalo==='hola'?['s5','Y la *pizarra *!entera es para *Yeiris, que nos dijo *!hola. *¡Hola, *!Yeiris! ¿Quién será el *!siguiente?',1.5]: // quien comenta solo saluda: le saludan los dos
 PIZ.fijar?['s5','Nos pidieron *fijar este comentario. Y lo hemos *!fijado... con cuatro *!clavos. ¿Quién será el *!siguiente?',1.5]: // "fijar": true (con "entera") cuando quien comenta pide que se lo fijemos
 PIZ.entera?['s5','Y la *pizarra entera es para quien *comentó *!primero. ¿Quién será el *!siguiente?',1.7]: // "entera": true cuando solo hay un comentario: sale enorme
 ['s5','Y si *comentas... saldrás en la *!pizarra del cuarto de *Turbo.',1.0+.4*Math.max(0,(PIZ.comentarios||[]).length-1)], // motor/cuarto_turbo.js; los nombres, en pizarra.json
];
