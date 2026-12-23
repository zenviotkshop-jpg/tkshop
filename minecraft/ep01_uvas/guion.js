// Guion del piloto. Cada linea es un golpe de voz; las palabras con * salen en color en el subtitulo.
export const LINEAS=[
 ['l1','En este pueblo, si no te comes las *doce *uvas a tiempo...'],
 ['l2','te quedas en el *!año *!viejo.'],
 ['l3','Doce campanadas.'],
 ['l4','Doce *uvas.'],
 ['l5','Al panadero se le *!cayó una...'],
 ['l6','y sigue en *!2012, esperando el *!fin del *!mundo.'],
 ['l7','Por eso el alcalde se las toma *peladas...'],
 ['l8','¡y mi abuela, con *embudo!'],
 ['l9','Solo hay una *!regla:'],
 ['l10','pase lo que pase... *!no *!dejes de masticar.'],
 ['l11','Yo soy *Tuga, y soy el más *lento de todo el pueblo.'],
 ['l12','Una vez tardé *tres *días en comerme un bocadillo.'],
 ['l13','Y este año, justo antes de la primera campanada,'],
 ['l14','miré mi plato...'],
 ['l15','y solo había *!once.'],
 ['l16','Alguien me había *!robado la *última.']];
const silabas=w=>{if(/2012/.test(w))return 4;const m=w.toLowerCase().normalize('NFD').replace(/[^a-zñ\u0301]/g,'').match(/[aeo]\u0301?[iuy]?(?![\u0301])|[iu]\u0301?/g);return Math.max(1,m?m.length:1)};
// Sin voz: tiempos estimados por silabas. Con voz: se pasa la lista [[ini,fin],...] y TODO el montaje se recoloca solo.
export function tiempos(voz){const P=[];let t=.12,k=0;const pausa={l1:.16,l2:.5,l3:.2,l4:.42,l5:.3,l6:.42,l7:.22,l8:.5,l9:.16,l10:.5,l11:.4,l12:.45,l13:.08,l14:.34,l15:.8,l16:0};
 for(const[id,tx]of LINEAS){for(const raw of tx.split(' ')){const col=raw.includes('*!')?2:raw.includes('*')?1:0,w=raw.replace(/\*!?/g,'');let a,b;if(voz){[a,b]=voz[k]}else{a=t;b=t+.045+silabas(w)*.108;t=b+(/\.\.\.$/.test(w)?.14:/[,:]$/.test(w)?.11:.01)}P.push({id,w,a,b,col,i:k});k++}t+=pausa[id]??.3}return P}
