// "Por mí y por todos" - algo enorme cuenta hasta cien en el bosque, y a quien pilla en la calle lo convierte en lo que tenga al lado. Idea y monstruo elegidos por el canal: un bebe gigante, el del bosque.
// Al que cuenta se le oye desde el primer segundo, pero NO se le ve hasta f1. Todo cuadra con las normas del escondite: cuenta con la cara en un arbol, el que esta escondido detras de «casa» no lo ve, y el ultimo salva a todos.
// Lo que avisa sin que se note: se salta el treinta y siete (es un bebe, no sabe contar) y a la abuela le suena la voz (jugaba con el). «Los gigantes crecen muy despacio»: por eso, setenta años despues, sigue en pañales.
// [id, texto, pausa]. *verde lima  *!rojo. Las frases de Bruno (a1, a4, b5, d3, g3) llevan otra voz: direccion.py
import {CIERRE_CORTO} from '../motor/cierre_guion.js';
export const LINEAS=[
 ['a1','*!¡Uno!',.25],
 ['a2','En este pueblo, si oyes *contar en el bosque... *!corre.',.22],
 ['a3','Porque si llega a *cien y sigues en la *calle...',.20],
 ['a4','*!¡Cien!',.25],
 ['a5','te conviertes en lo que tengas al *!lado.',.45],
 ['b1','El *alcalde se apoyó en un *banco. Ahora se le sientan *!encima.',.30],
 ['b2','Y *Nube, mi oveja, es el único *buzón con *lana.',.30],
 ['b3','Nadie sabe quién *cuenta: los que lo han visto son *!farolas.',.28],
 ['b4','Solo sabemos una *cosa. Siempre se salta el *!treinta *!y *!siete.',.20],
 ['b5','*!¡Treinta *!y *!seis! *!¡Treinta *!y *!ocho!',.35],
 ['c1','Mi *abuela es la única que no corre. Dice que esa voz le *suena.',.38],
 ['d1','Yo soy *Tuga, el más *lento del pueblo, y anoche no me daba tiempo a llegar a *casa.',.22],
 ['d2','Así que me escondí donde *nunca iba a mirar: detrás de su propio *!árbol.',.35],
 ['d3','*!¡Noventa *!y *!nueve! *!¡Cien!',.35],
 ['d4','Algo *enorme me pasó por encima y corrió hacia el *pueblo.',.55],
 ['e1','Y en el árbol, escrito a *navaja, ponía: «Cuenta tú, *Bruno. Nosotros nos *escondemos».',.30],
 ['e2','Había seis *nombres. El último... era el de mi *!abuela.',.40],
 ['e3','No estaba *cazando. Estaba jugando al *escondite. Y llevaba *!setenta *!años buscándolos.',.50],
 ['f1','Entonces *!volvió. Y por fin lo *vi. Era... un *!bebé.',1.00],
 ['f2','Los gigantes crecen muy *despacio.',.40],
 ['f3','Fue a *!tocarme. Pero en el escondite, el *último puede salvar a todos. Y a ser el último... no me gana *nadie.',.35],
 ['f4','Toqué el *árbol. *!«¡Por mí y por *!todos mis compañeros!»',.75],
 ['g1','*!¡Pop! El banco era el *alcalde. *!¡Pop! El buzón dijo *«bee».',.40],
 ['g2','Y mi abuela salió en zapatillas. *«Perdona, *Bruno. *Me *llamaron *a *cenar.»',.45],
 ['g3','*!«¿Y *!qué *!había?»',1.00],
 ['h1','Ahora le toca esconderse a *él. Lleva tres días detrás de una *farola.',.40],
 ['h2','Lo ve el pueblo *entero, pero nadie dice *nada.',.35],
 ['h3','Y cuando contamos... nos saltamos el *treinta *y *siete.',.70],
 ...CIERRE_CORTO,
];
