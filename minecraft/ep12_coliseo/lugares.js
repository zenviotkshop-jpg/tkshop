// Los sitios de «El coliseo»: la calle del cole (con la lavadora colgando de la casa de la abuela) y el Coliseo, con la misma calle al otro lado de la meta.
import * as THREE from 'three';import {Mundo} from '../motor/mundo.js';import {matMundo} from '../motor/luz.js';import {rng} from '../motor/texturas.js';
const LA=(c,e=0)=>({all:'lana',tint:c,emis:e}),PIE=c=>({all:'piedra',tint:c}),PC=c=>({all:'piedrac',tint:c}),LO=c=>({all:'losa',tint:c}),YE=c=>({all:'yeso',tint:c}),MC=c=>({all:'tablasc',tint:c}),BO=(c,e=2.2)=>({all:'bombilla',tint:c,emis:e}),HO=(c='#b8f0a0')=>({all:'hojas',tint:c}),TR={all:'tronco'},TE=c=>({all:'teja',tint:c}),VE={all:'ventana',emis:.5},AR=c=>({all:'arena',tint:c}),CH=c=>({all:'chapa',tint:c});
const VIV=['#ff5a4a','#ffd23e','#3f9fe8','#5fc86a','#ff7ac0','#a070e8','#ff9a3a','#40c8c0'],MUR=['#ffc98a','#9fe0d0','#ffb0a8','#b8d0ff','#ffe28a','#d8b8f8','#b8f0a0'],TEJ=['#ff8a60','#7f9cff','#e87a9a','#58b8a8'];
const malla=(m,arr)=>new THREE.Mesh(m.malla(),matMundo(arr)),cierra=(m,arr)=>{m.propagar();return{M:malla(m,arr),luzEn:(x,y,z)=>m.luzEn(x,y,z)}};
// una casa pegada a la calle: s=-1 izquierda, 1 derecha; la fachada mira a la calle (x = s*5)
function casaC(m,s,z0,w,h,n,oz){const B=(a,y0,z,b,y1,z1,d)=>m.box(Math.min(a,b),y0,oz+z,Math.max(a,b),y1,oz+z1,d),c=MUR[n%7],x=(q)=>s*(5+q);
 for(let a=0;a<7;a++)for(let y=0;y<h;y++)for(let k=0;k<w;k++){if(a>1&&a<6&&k>0&&k<w-1&&y<h-1)continue;const X=s>0?5+a:-6-a;m.set(X,y,oz+z0+k,y<1?PIE('#b8a8b0'):YE(c))}
 for(let y=2;y<h-2;y+=4)for(let k=1.2;k+1.8<w;k+=2.9){const z=z0+k;B(x(-.10),y,z,x(.05),y+2,z+1.5,VE);B(x(-.16),y-.18,z-.15,x(.02),y,z+1.65,MC('#ffffff'));B(x(-.14),y+2,z-.15,x(.02),y+2.2,z+1.65,MC('#ffffff'));for(const q of[-.55,1.5])B(x(-.13),y,z+q,x(.02),y+2,z+q+.5,MC(TEJ[(n+1)%4]));if((n+y)%3===0){B(x(-.5),y-.5,z-.1,x(0),y-.1,z+1.6,MC('#c87850'));for(let i=0;i<4;i++)B(x(-.45),y-.1,z+i*.4,x(-.12),y+.3,z+.3+i*.4,LA(VIV[(n+i)%8]))}}
 B(x(-.12),0,z0+w-2.1,x(.04),2.7,z0+w-.7,MC('#b84a2a'));B(x(-.2),2.7,z0+w-2.3,x(.02),2.95,z0+w-.5,TR);for(const k of[0,w-.22])B(x(-.12),0,z0+k,x(.02),h,z0+k+.22,TR);
 for(let e=0;e<4;e+=.5)B(x(-.8+e*.9),h+e*1.0,z0-.4+e*.1,x(8-e*.9),h+.54+e,z0+w+.4-e*.1,TE(TEJ[n%4]))}
// la calle del cole, desde z=oz hacia dentro; la casa de la abuela a la izquierda, z -18..-10, con la viga de la polea
export const LAVA=[0,-14];
export function calleCole(m,oz,o={}){const B=(x0,y0,z0,x1,y1,z1,d)=>m.box(x0,y0,oz+z0,x1,y1,oz+z1,d),F=o.fondo||-46,I=o.ini||0;
 for(let x=-12;x<12;x++)for(let z=F-6;z<I;z++)m.set(x,-1,oz+z,Math.abs(x+.5)<4?((x*5+z*3+900)%7?{all:'adoquin',tint:'#ffe8d8'}:LO('#ffd8b8')):LO('#e8d0d8'));
 let n=0;for(const[s,z,w,h]of[[-1,-8,8,9],[1,-9,9,12],[-1,-18,9,14],[1,-18,8,9],[-1,-27,8,10],[1,-27,8,13],[-1,-36,8,12],[1,-36,8,9],[1,-45,8,11],[-1,-45,8,9],...(o.extra||[])])casaC(m,s,z,w,h,n++,oz);
 // la viga y la polea de la abuela; su balcon
 B(-5.2,12.6,-14.2,.4,13.0,-13.8,TR);B(-5,11.2,-14.15,-4.6,12.7,-13.85,TR);B(-6.6,7.6,-16.6,-3.4,7.9,-11.4,MC('#ffffff'));for(let i=0;i<=8;i++)B(-3.55,7.9,-16.6+i*.63,-3.4,9.0,-16.45+i*.63,CH('#3a3450'));B(-3.6,9,-16.6,-3.35,9.15,-11.4,CH('#3a3450'));for(const z of[-16.6,-11.55])B(-5,8.9,z,-3.4,9.1,z+.15,CH('#3a3450'));
 // el cole al fondo
 for(let x=-12;x<12;x++)for(let y=0;y<12;y++)m.set(x,y,oz+F-2,y<2?PIE('#b8a8b0'):{all:'teja',tint:'#ff9a78'});for(const x of[-8,-4,3,7])for(const y of[3,7])B(x-.1,y,F-1.05,x+1.6,y+2.2,F-.9,VE);B(-1.6,0,F-1.05,1.6,3.8,F-.8,MC('#3f7fe0'));B(-2.4,4.4,F-1.0,2.4,6.0,F-.8,LA('#ffd23e'));for(let i=0;i<4;i++)B(-4+i,12+i*.9,F-2.4,4-i,12.9+i*.9,F-.8,TE('#7f9cff'));B(-1,9,F-1,1,11,F-.8,{all:'oro'});
 // banderines, farolas y arbolitos
 for(const[z,y]of[[-5,9],[-22,10.5],[-32,9.5]])for(let i=0;i<=22;i++){const u=i/22,x=-5+10*u,yy=y-Math.sin(u*3.1416)*1.7;B(x-.25,yy,z-.03,x+.27,yy+.05,z+.03,TR);if(i%2)B(x-.2,yy-.55,z-.04,x+.2,yy,z+.04,LA(VIV[(i>>1)%8]))}
 for(const[x,z]of[[-4.4,-4],[4.4,-12],[-4.4,-24],[4.4,-30]]){B(x-.1,0,z-.1,x+.1,3.6,z+.1,CH('#3a3450'));B(x-.3,3.6,z-.3,x+.3,4.3,z+.3,{all:'farol',emis:1.4});B(x-.4,4.3,z-.4,x+.4,4.5,z+.4,CH('#3a3450'))}
 for(const[x,z]of[[4.2,-3],[-4.2,-20],[4.2,-22]]){B(x-.6,0,z-.6,x+.6,.8,z+.6,MC('#d88a4a'));B(x-.15,.8,z-.15,x+.15,1.8,z+.15,TR);B(x-.8,1.6,z-.8,x+.8,3.2,z+.8,HO());B(x-.5,3.2,z-.5,x+.5,3.8,z+.5,HO('#d0ffa8'))}}
export function calle(arr){const m=new Mundo(26,30,76,-13,-2,-56);calleCole(m,0,{ini:18,extra:[[1,1,9,10],[-1,1,9,12]]});for(let x=-12;x<12;x++)for(let y=0;y<10;y++)m.set(x,y,13,y<1?PIE('#b8a8b0'):YE('#ffe0b0'));const B=(...a)=>m.box(...a);for(const x of[-7,-3,1.4,5.4])for(const y of[2,6]){B(x,y,12.9,x+1.6,y+2,13.02,VE);B(x-.2,y-.2,12.8,x+1.8,y,13.02,MC('#ffffff'))}for(let i=0;i<5;i++)B(-13,10+i,12.4+i*.4,13,11+i,16,TE('#e87a9a'));return cierra(m,arr)}
// ===== EL COLISEO ===== se corre hacia -z: salida en z=46, meta en z=-57, puerta en z=-60, calle detras. Suelo en y=0; grada a partir de |x|=13
export const SALIDA=46,META=-57,PUERTA=-60,HUECO=[-38,-4],MEDIO=13;
const DD=(x,z)=>Math.hypot(Math.max(0,Math.abs(x)-MEDIO),Math.max(0,z-50,PUERTA-z)),ALT=d=>d<=0?-1:3+2*Math.floor(Math.max(0,d-1)/2);
// una huella: tres dedos (la de papa, y la de Tuga) o un zapato
const huella=(B,x,z,c,tres,k=1)=>{if(tres){B(x-.20*k,0,z-.16*k,x+.20*k,.045,z+.30*k,c);for(const q of[-1,0,1])B(x+q*.17*k-.07*k,0,z-(q?.40:.50)*k,x+q*.17*k+.07*k,.045,z-.20*k,c)}else{B(x-.15*k,0,z-.42*k,x+.15*k,.03,z+.06*k,c);B(x-.13*k,0,z+.14*k,x+.13*k,.03,z+.40*k,c)}};
export function coliseo(arr){const m=new Mundo(112,98,196,-56,-34,-118),B=(...a)=>m.box(...a),r=rng(12),A1=m.def(AR('#ffe2a4')),A2=m.def(AR('#ffd890')),S1=m.def(LO('#ffdca8')),S2=m.def(PC('#f0c088')),S3=m.def(PIE('#e8b880')),OSC=m.def(PIE('#5a3f90')),OSC2=m.def(PIE('#432c78'));
 const sue=new Mundo(26,3,HUECO[1]-HUECO[0],-13,-2,HUECO[0]),en=z=>z>=HUECO[0]&&z<HUECO[1],tierra=(x,z)=>((x*7+z*3+999)%5<1)?A2:A1;
 for(let x=-56;x<56;x++)for(let z=-66;z<78;z++){const cx=x+.5,cz=z+.5,d=DD(cx,cz);if(z<PUERTA&&Math.abs(cx)<16)continue;
  if(d<=0){if(en(z)){sue.set(x,-1,z,(x*7+z*3+999)%5<1?AR('#ffd890'):AR('#ffe2a4'));continue}m.set(x,-1,z,tierra(x,z));if(z===HUECO[1]||z===HUECO[0]-1)for(let y=-33;y<-1;y++)m.set(x,y,z,y>-4?S3:(y&1)?OSC:OSC2);continue}
  if(d>41)continue;const h=ALT(d),b=Math.max(-1,h-3);if(Math.abs(cx)<14.5&&en(z))for(let y=-33;y<0;y++)m.set(x,y,z,y>-4?S3:(y&1)?OSC:OSC2);for(let y=d<2?0:b;y<h;y++)m.set(x,y,z,y===h-1?S1:d<2?((z&3)?S2:S3):S2)}
 // el borde de la pista: cenefa, y huecos con sombra en el muro
 for(const s of[-1,1]){B(s*13-.35,2.6,PUERTA,s*13+.35,3.15,50,PC('#fff0d0'));for(let z=-56;z<48;z+=6){B(s*12.98-.06,.0,z,s*12.98+.06,2.0,z+1.7,PIE('#8a5a48'));B(s*12.9-.12,2.0,z-.2,s*12.9+.12,2.3,z+1.9,PC('#fff0d0'));if(z%12===0){B(s*12.6-.12,1.2,z+3.6,s*12.6+.12,2.4,z+3.9,TR);B(s*12.6-.24,2.4,z+3.5,s*12.6+.24,3.0,z+4.0,BO('#ff9030',1.9))}}}
 // la pista: calles y meta
 for(const x of[-9,-4.5,0,4.5,9]){B(x-.09,0,HUECO[1],x+.09,.03,SALIDA,LA('#ffffff'));B(x-.09,0,META,x+.09,.03,HUECO[0],LA('#ffffff'));sue.box(x-.09,0,HUECO[0],x+.09,.03,HUECO[1],LA('#ffffff'))}B(-13,0,SALIDA-.3,13,.04,SALIDA+.3,LA('#ffffff'));for(let i=0;i<26;i++)for(let k=0;k<2;k++)B(-13+i,0,META-1+k,-12+i,.05,META+k,LA((i+k)&1?'#1c1826':'#ffffff'));
 // las huellas: turquesa, muchisimas al principio y cada vez menos; unas naranjas de tres dedos pasan la meta
 const TQ=LA('#30c8e8',.25);for(let i=0;i<46;i++){const x0=-11.5+r()*23,z1=-50+Math.pow(r(),.75)*88,dz=1.05+r()*.3;let x=x0,k=0;for(let z=44-r()*3;z>z1;z-=dz){x+=(r()-.5)*.25;const q=(k++&1)?.26:-.26,Q=en(z)?(...a)=>sue.box(...a):B;if(i<30||z<20)huella(Q,x+q,z,TQ,0,.95)}}
 {let k=0;for(let z=44;z>-63;z-=.95){const q=(k++&1)?.30:-.30,Q=en(z)?(...a)=>sue.box(...a):B;huella(Q,1.9+q+.3*Math.sin(z*.2),z,LA('#ff5a20',.5),1,1.25)}}
 // la espuma, abajo del todo
 for(let i=0;i<170;i++){const x=-13+r()*26,z=HUECO[0]+r()*34,s=1.2+r()*2.2;B(x-s,-33,z-s,x+s,-32+r()*3.4,z+s,LA(['#ffffff','#d8f4ff','#e8e0ff'][i%3],.16))}
 // el fondo de la salida: porton de madera
 for(let x=-7;x<7;x++)for(let y=0;y<14;y++)for(let z=50;z<52;z++){const arco=Math.abs(x+.5)<4&&y<7+Math.sqrt(Math.max(0,16-(x+.5)**2));m.set(x,y,z,arco?0:S2)}for(let i=-4;i<4;i++)B(i+.04,0,51,i+.96,11,51.3,MC(i&1?'#a86040':'#8a4a34'));for(const y of[2,5.5,9])B(-4,y,50.8,4,y+.4,51,CH('#5a4a5a'));
 // la portada de la meta: pilares, arco y dos relojes de arena de piedra
 for(let x=-16;x<16;x++)for(let y=0;y<24;y++)for(let z=PUERTA-3;z<PUERTA;z++){const q=Math.abs(x+.5),arco=q<4&&y<9+Math.sqrt(Math.max(0,16-q*q));if(arco)continue;m.set(x,y,z,(y%5===4)?S1:((x+y*3)%7<1?S3:S2))}
 for(const s of[-1,1]){for(const q of[5,8]){B(s*q-.8,0,PUERTA-.1,s*q+.8,17,PUERTA+.9,PC('#fff0d0'));B(s*q-1.1,0,PUERTA-.1,s*q+1.1,1,PUERTA+1.2,PC('#f0d0a0'));B(s*q-1.1,16.4,PUERTA-.1,s*q+1.1,17.2,PUERTA+1.2,PC('#f0d0a0'))}}
 B(-11,17.2,PUERTA-.2,11,18.6,PUERTA+1.6,PC('#fff0d0'));for(let i=0;i<9;i++)B(-10.5+i*1.15,18.6+i*.75,PUERTA-1,10.5-i*1.15,19.4+i*.75,PUERTA+1.1,PC(i&1?'#ffe4b8':'#fff0d0'));
 {const z=PUERTA+1.35;for(let i=0;i<5;i++){const w=1.9-i*.42;B(-w,22.4-i*.42,z-.4,w,22.85-i*.42,z+.1,{all:'oro'});B(-w,18.9+i*.42,z-.4,w,19.35+i*.42,z+.1,{all:'oro'})}B(-2.3,22.8,z-.5,2.3,23.2,z+.2,CH('#5a4a5a'));B(-2.3,18.6,z-.5,2.3,18.95,z+.2,CH('#5a4a5a'))}
 for(const s of[-1,1]){const x=s*13.2,z=PUERTA+2.2;B(x-1.8,0,z-1.8,x+1.8,3,z+1.8,PC('#f0d0a0'));for(let i=0;i<6;i++){const w=1.6-i*.24;B(x-w,3.4+i*.6,z-w,x+w,4.02+i*.6,z+w,i<3?AR('#ffc860'):PC('#e8f0ff'));B(x-w,10-i*.6,z-w,x+w,10.62-i*.6,z+w,PC('#e8f0ff'))}B(x-1.9,3,z-1.9,x+1.9,3.4,z+1.9,{all:'oro'});B(x-1.9,10.6,z-1.9,x+1.9,11,z+1.9,{all:'oro'})}
 // la corona del coliseo: arcos, banderas y toldos
 for(let z=-64;z<76;z+=8)for(const s of[-1,1]){const x=s*52.5;B(x-1.4,36,z-1.2,x+1.4,58,z+1.2,PC('#f0c890'));B(x-1.6,55,z-1.2,x+1.6,58.5,z+7,PC('#ffe4b8'));B(x-1.2,50,z-1.2,x+1.2,55,z+.0,PC('#f0c890'));B(s*51-.1,44,z+2.4,s*51+.1,53,z+4.6,LA(VIV[((z+64)/8|0)%8]))}
 for(let x=-52;x<53;x+=8)B(x-1.4,40,74,x+1.4,58,77,PC('#f0c890')),B(x-1.4,55,74,x+7,58.5,77,PC('#ffe4b8'));
 let n=0;for(let z=-54;z<64;z+=13)for(const s of[-1,1]){const c=[['#ff5a4a','#fff0d8'],['#3fa8e0','#fff0d8'],['#ffc83e','#fff0d8']][n++%3];for(let i=0;i<15;i++)B(Math.min(s*(51-i*1.9),s*(49-i*1.9)),52-i*.55-Math.sin(i/15*3.14)*2.2,z,Math.max(s*(51-i*1.9),s*(49-i*1.9)),52.2-i*.55-Math.sin(i/15*3.14)*2.2,z+7,LA(c[i&1]))}
 calleCole(m,PUERTA-4,{fondo:-46});for(let x=-5;x<5;x++)for(let z=PUERTA-4;z<PUERTA;z++)m.set(x,-1,z,LO('#ffdca8'));
 const base=cierra(m,arr);sue.propagar();base.SUE=malla(sue,arr);base.M.add(base.SUE);
 // el publico: sentado y gris azulado, o vivo y de colores; en tres tandas para que salten
 const GRIS=['#8ea6c8','#7288b4','#a4b4d0','#6078a4','#94a0c0','#b4c4dc'],PG=['#a8d0e8','#94bcdc','#b8dcf0'],PV=['#f3c7a2','#c98a5e','#8d5a3a','#f7d3b8'];
 const gente=viva=>[0,1,2].map(t=>{const g=new Mundo(2,2,2,0,0,0),q=rng(50+t);const uno=(x,y,z,dx,dz,i)=>{if(i%3!==t)return;const c=viva?VIV[q()*8|0]:GRIS[q()*6|0],p=viva?PV[q()*4|0]:PG[q()*3|0],w=.46,h=1.15+q()*.25;g.box(x-w,y,z-w,x+w,y+h,z+w,LA(c));g.box(x-.36,y+h,z-.36,x+.36,y+h+.72,z+.36,LA(p));if(q()<.6)g.box(x-.42,y+h+.55,z-.42,x+.42,y+h+.8+q()*.4,z+.42,LA(viva?VIV[q()*8|0]:GRIS[q()*6|0]));if(viva){for(const s of[-1,1]){const ax=dx?0:s*.6,az=dx?s*.6:0;g.box(x+ax-.13,y+h-.3,z+az-.13,x+ax+.13,y+h+.95,z+az+.13,LA(c))}}else{const ex=dx*.38,ez=dz*.38;for(const s of[-1,1])g.box(x+ex+(dx?-.02:s*.16)-.07,y+h+.30,z+ez+(dx?s*.16:-.02)-.07,x+ex+(dx?-.02:s*.16)+.07,y+h+.44,z+ez+(dx?s*.16:-.02)+.07,LA('#24304c'))}};
  let i=0;for(let k=0;k<19;k++){const d=2.1+k*2,y=3+k*2,sa=k<3?1.5:k<9?1.9:2.5;for(const s of[-1,1])for(let z=-58;z<50;z+=sa){i++;if(k===0&&s<0&&z>18&&z<40)continue;if(q()<.9)uno(s*(MEDIO+d),y,z+q()*.4,-s,0,i)}for(let x=-MEDIO-d*.7;x<MEDIO+d*.7;x+=sa){i++;const dz=Math.sqrt(Math.max(0,d*d-Math.max(0,Math.abs(x)-MEDIO)**2));if(dz>2&&(k>5||Math.abs(x)>8))uno(x,y,50+dz,0,-1,i)}}
  g.propagar();const M=malla(g,arr);base.M.add(M);return M});
 base.muertos=gente(0);base.vivos=gente(1);return base}
