// El final comun de todos los videos: el numero de la torre, la meta y el pueblo nuevo censurado. En el guion de cada episodio: export const LINEAS=[...historia,...CIERRE]
// La voz de estas frases se graba una sola vez (motor/voz_cierre/, la guarda scripts/cierre_voz.py) y se reutiliza. Solo cambia z3: dice el numero de motor/canal.json, el mismo que sale en el marcador.
import CANAL from './canal.json' with {type:'json'};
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
