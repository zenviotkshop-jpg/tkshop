// Los sitios de «Prohibido llorar»: el pueblo en otoño con el hueco del gigante en la plaza, la guarderia bajo tierra, la calle de las campanas, el cementerio de la colina y la casa que el gigante lleva en el pecho.
import * as THREE from 'three';import {Mundo} from '../motor/mundo.js';import {matMundo} from '../motor/luz.js';import {rng} from '../motor/texturas.js';import {pueblo as pueblo17,TARTA,TORRE,CASA,PANAD,FAS} from '../ep17_circulo/lugares.js';import {cuento,arbol} from '../ep11_ojos/lugares.js';
export {TARTA,TORRE,CASA,PANAD,FAS};export {cuarto,cocina,CAMA,VENT} from '../ep21_mamut/lugares.js';export {aula,PUP,bano,ESPE} from '../ep22_pelo/lugares.js';export {paseo,boda,ARCO,TORRE as TO13} from '../ep13_manana/lugares.js';
const LA=(c,e=0)=>({all:'lana',tint:c,emis:e}),YE=(c,e=0)=>({all:'yeso',tint:c,emis:e}),PIE=c=>({all:'piedra',tint:c}),MC=c=>({all:'tablasc',tint:c}),BO=(c,e=2.2)=>({all:'bombilla',tint:c,emis:e}),LO=c=>({all:'losa',tint:c}),TE=c=>({all:'teja',tint:c}),OR=(e=.12)=>({all:'oro',tint:'#ffd050',emis:e}),VI=(e=1.2)=>({all:'ventana',emis:e}),HO=c=>({all:'hojas',tint:c}),TR={all:'tronco'},NG=LA('#2a2436'),PI=Math.PI;
const VIV=['#ff5a4a','#ffd23e','#3f9fe8','#5fc86a','#ff7ac0','#a070e8','#ff9a3a','#40c8c0'],OT=['#ff9a2a','#ff6a2a','#ffc83a','#e84a2a','#ffb04a'];
const cierra=(m,arr)=>{m.propagar();return{M:new THREE.Mesh(m.malla(),matMundo(arr)),luzEn:(x,y,z)=>m.luzEn(x,y,z)}},CE=(x,z)=>({all:'cesped',tint:(x*7+z*3+900)%5?'#c8d070':'#d8d87c'});
const casa=(m,x,y,z,w,d,h,n,o)=>{x=Math.round(x);z=Math.round(z);cuento(m,x,y,z,w,d,h,n,o);const c=['#ff6a5a','#4aa0f4','#ffd04a','#b07af4','#ff8ac8','#38c4c0','#ff9a4a'][n%7];for(let e=0;e<w/2+.6;e+=.5)m.box(x-.64+e,y+h+.04+e*1.1,z-.54,x+w+.64-e,y+h+.60+e*1.1,z+d+.64,LA(c,.03))};
const hoja=(B,r,x,z,y=0)=>{const w=.12+r()*.12;B(x-w,y,z-w,x+w,y+.05,z+w,LA(OT[r()*5|0],.04))};
export const pueblo=arr=>pueblo17(arr,{despejado:1,sinfuente:1,hj:OT,ce:CE,extra(m,B,r){for(let i=0;i<520;i++)hoja(B,r,-44+r()*88,-44+r()*88);
 // el corro de piedra donde siempre ha estado el gigante
 for(let i=0;i<30;i++){const a=i/30*2*PI;if(Math.abs(Math.cos(a))<.28||Math.abs(Math.sin(a))<.24)continue;B(Math.cos(a)*9.6-.5,0,Math.sin(a)*9.6-.5,Math.cos(a)*9.6+.5,.5,Math.sin(a)*9.6+.5,PIE('#e8d8f0'))}}});
// ===== LA GUARDERIA DE DEBAJO DE LA TIERRA ===== una cueva redonda pintada de cielo; cunas en CUNAS [x,y,z], el tobogan a la derecha y la escalera que sube a la trampilla en ESCA
export const CUNAS=[],ESCA=[-8.6,-9.0];for(let k=0;k<2;k++)for(let i=0;i<(k?7:5);i++){const n=k?6:4,a=PI*(1.17+.66*i/n),R=k?12.4:7.6;CUNAS.push([Math.cos(a)*R,k?2:0,Math.sin(a)*R+3,-a-PI/2])}
export function guarderia(arr){const m=new Mundo(52,40,52,-26,-3,-26),B=(...a)=>m.box(...a),r=rng(15),R=16;
 for(let x=-22;x<22;x++)for(let z=-22;z<22;z++){const d=Math.hypot(x+.5,z+.5-1);const dz=Math.hypot(x+.5,z+.5-3);if(d<R+.4)for(let y=-1;y<((dz>10.2&&z<2)?2:0);y++)m.set(x,y,z,y<1&&dz<=10.2?((x+z)&1?LO('#ffe0a8'):LO('#ffd08a')):y===1?LO('#b8e8c8'):PIE('#c8a890'));
  for(let y=0;y<26;y++){const q=Math.hypot(d,Math.max(0,y-8)*1.05);if(q>=R&&q<R+2&&!(z>9))m.set(x,y,z,y<3?PIE(['#b08870','#a87e68'][(x+z+y)&1]):YE(y<7?(y&1?'#8ad0f8':'#9cdcff'):'#7cc4f6'))}}
 // nubes y sol pintados, raices que cuelgan y farolillos de estrella
 for(let i=0;i<13;i++){const a=PI*(1.06+.88*r()),y=6+r()*7,q=Math.sqrt(Math.max(0,R*R-Math.pow(Math.max(0,y-8)*1.05,2)))-.5,x=Math.cos(a)*q,z=1+Math.sin(a)*q;B(x-1.4,y,z-.3,x+1.4,y+.7,z+.5,LA('#ffffff',.25));B(x-.7,y+.5,z-.3,x+.9,y+1.2,z+.5,LA('#ffffff',.25))}
 B(-2,11.0,-11.6,2,15,-11,BO('#ffdc50',1.5));B(-2.8,11.8,-11.5,2.8,14.2,-10.9,BO('#ffdc50',1.5));for(const s of[-1,1]){B(s*.9-.3,13,-10.9,s*.9+.3,13.8,-10.7,NG);B(s*.9-.25,11.9,-10.9,s*.9+.25,12.2,-10.7,NG)}B(-.9,11.7,-10.9,.9,12,-10.7,NG);
 for(let i=0;i<16;i++){const a=r()*6.28,q=3+r()*9,x=Math.cos(a)*q,z=1+Math.sin(a)*q*.8-3,l=4+r()*4;B(x-.14,21-l-q*.45,z-.14,x+.14,24,z+.14,TR);if(i%2){const y=20.4-l-q*.45,c=VIV[i%8];B(x-.5,y-.2,z-.2,x+.5,y+.2,z+.2,BO(c,2.0));B(x-.2,y-.5,z-.2,x+.2,y+.5,z+.2,BO(c,2.0))}}
 // tobogan, bloques, alfombra
 for(let i=0;i<14;i++)B(9.0-i*.42,4.2-i*.30,-1.2,9.5-i*.42,4.45-i*.30,1.0,LA('#ff5a4a',.05));for(let i=0;i<14;i++)for(const q of[-1.3,1.0])B(9.0-i*.42,4.3-i*.30,q,9.5-i*.42,4.85-i*.30,q+.12,LA('#ffd23e'));B(9.4,0,-1.3,10.9,4.4,1.1,MC('#3f9fe8'));for(let i=0;i<6;i++)B(10.9,.3+i*.7,-.9,11.2,.5+i*.7,.7,LA('#ffffff'));
 for(let x=-4;x<4;x++)for(let z=1;z<7;z++)if(Math.hypot(x+.5,z-3.5)<4)B(x,0,z,x+1,.07,z+1,LA((x+z)&1?'#a070e8':'#ffb0dc'));[[-4.6,4.6,'#ff5a4a'],[-5.7,5.2,'#3f9fe8'],[-5.1,4.9,'#ffd23e',1],[5.2,5.6,'#5fc86a'],[6.2,5.0,'#ff7ac0']].forEach(([x,z,c,y=0])=>B(x-.5,y,z-.5,x+.5,y+1,z+.5,LA(c)));
 // la escalera y la trampilla
 {const[X,Z]=ESCA;for(const s of[-.8,.8])B(X+s-.1,0,Z+.2,X+s+.1,17,Z+.45,MC('#c8743a'));for(let i=0;i<22;i++)B(X-.8,.5+i*.75,Z+.2,X+.8,.66+i*.75,Z+.4,MC('#e8a060'))}
 for(const[x,z]of[[-6,4],[0,0],[6,4],[0,-7],[-8,-4],[8,-4]])m.luz(x,7,z,14);m.luz(0,2,7,14);m.luz(0,13,-4,14);return cierra(m,arr)}
// ===== LA CALLE DE LAS CAMPANAS ===== casas a los dos lados (fachadas en x=±7), cada una con su porche y su campana en CAMPANAS [x,y,z,lado]; la calle se aleja hacia -z
export const CAMPANAS=[],PUERTAS=[];for(let i=0;i<5;i++)for(const s of[-1,1]){const z=4-i*9;CAMPANAS.push([s*4.9,3.7,z+2.3,s]);PUERTAS.push([s*7,z,s])}
export function calle(arr){const m=new Mundo(90,46,100,-45,-3,-74),B=(...a)=>m.box(...a),r=rng(33),AD=['#e0c8e8','#ccb0dc'];for(let x=-45;x<45;x++)for(let z=-74;z<26;z++)m.set(x,-1,z,Math.abs(x+.5)<4.6?{all:'adoquin',tint:AD[(x*3+z*5+900)%6?0:1]}:CE(x,z));
 let n=0;for(let i=0;i<7;i++)for(const s of[-1,1]){const z=4-i*9,h=7+(i*3+(s>0?2:0))%4,x0=s>0?7:-14,MU=['#ffd8a0','#ffb8a0','#a8dcf0','#d8c0ff','#c8ecb0','#ffe08a','#ffc0dc'][n%7],TJ=['#e85a4a','#4a8ae0','#8a5ad8','#3fae86','#f0823e'][n%5];
  for(let y=0;y<h;y++)for(let a=0;a<7;a++)for(let b=-3;b<4;b++)if(a===0||a===6||b===-3||b===3)m.set(x0+a,y,z+b,y<1?PIE('#c8b0c8'):YE(MU));
  for(let e=0;e<10;e++)B(x0-.7+(s>0?0:0),h+e*.52,z-3.7+e*.42,x0+7.7,h+.56+e*.52,z+4.7-e*.42,TE(TJ));
  const X=s*7,F=(a,y0,z0,b,y1,z1,d)=>B(Math.min(X-s*a,X-s*b),y0,z0,Math.max(X-s*a,X-s*b),y1,z1,d);F(0,0,z-.95,.12,3.3,z+.95,MC(['#8a4a2a','#3a6ab0','#a83a4a','#3a7a5a'][n%4]));F(0,3.3,z-1.15,.2,3.6,z+1.15,MC('#fff0d8'));F(.1,1.5,z+.5,.25,1.8,z+.75,OR(.3));for(const q of[-2.7,1.5]){F(-.02,1.6,z+q,.10,3.3,z+q+1.3,VI(1.3));F(0,1.25,z+q-.1,.3,1.6,z+q+1.4,MC('#fff0d8'))}F(-.02,5,z-.7,.1,6.4,z+.7,VI(1.3));
  F(0,-.02,z-3,2.6,.28,z+3,MC('#c8885a'));for(const q of[-2.9,2.7])F(2.3,.28,z+q,2.5,4.3,z+q+.2,MC('#fff0d8'));F(-.1,4.3,z-3.3,2.9,4.6,z+3.3,TE(TJ));F(1.95,4.15,z+2.2,2.25,4.35,z+2.5,NG);for(let k=0;k<3;k++)F(1.5,.28,z-2.6+k*.5,2.0,.9+(k%2)*.3,z-2.2+k*.5,HO(OT[(k+n)%5]));
  if(i<5){m.luz(s*5,3,z,12)}n++}
 for(let i=0;i<5;i++)for(const s of[-1,1]){const z=-.5-i*9;B(s*3.9-.12,0,z-.12,s*3.9+.12,4.6,z+.12,NG);B(s*3.9-.4,4.6,z-.4,s*3.9+.4,5.5,z+.4,BO('#ffd890',2.6));B(s*3.9-.5,5.5,z-.5,s*3.9+.5,5.7,z+.5,NG);m.luz(s*3.9,4,z,13)}
 for(let i=0;i<240;i++)hoja(B,r,-4.5+r()*9,-50+r()*66);for(let i=0;i<16;i++){const s=i&1?1:-1;arbol(m,s*(17+r()*6),0,8-i*4.4,8+r()*3,OT[i%5])}return cierra(m,arr)}
// ===== EL CEMENTERIO DE LA COLINA ===== la tumba del abuelo en TUMBA, debajo de un arbol enorme naranja; el pueblo entero, abajo, detras
export const TUMBA=[0,0,-3.4];
export function cementerio(arr){const m=new Mundo(150,70,140,-75,-22,-108),B=(...a)=>m.box(...a),r=rng(52);const hh=(x,z)=>{const d=Math.hypot(x*.8,z+2);return d<15?0:-Math.min(18,Math.ceil((d-15)/2.2)*1)};
 for(let x=-75;x<75;x++)for(let z=-108;z<30;z++){const h=hh(x+.5,z+.5);for(let y=h-4;y<h;y++)m.set(x,y,z,y===h-1?CE(x,z):YE('#b88a68'))}
 // el arbol
 B(-8.2,0,-10.2,-5.8,9,-7.8,TR);B(-7.6,8,-9.6,-6.4,13,-8.4,TR);for(const[dx,dy,dz]of[[3,8,1],[-3,9,0],[1,10,-3],[2,11,3]])for(let i=0;i<8;i++){const u=i/8;B(-7+dx*u*1.6-.4,7+dy*u*.6,-9+dz*u*1.6-.4,-7+dx*u*1.6+.4,7.9+dy*u*.6,-9+dz*u*1.6+.4,TR)}
 for(let i=0;i<130;i++){const a=r()*6.28,e=r()*1.5,q=4+r()*4.4,w=.8+r()*1.0;const x=-6.6+Math.cos(a)*q*Math.cos(e*.8)*1.15,y=12.4+Math.sin(e)*5.2-r()*2.4,z=-8.6+Math.sin(a)*q*Math.cos(e*.8);B(x-w,y-w*.7,z-w,x+w,y+w*.7,z+w,HO(OT[i%5]))}
 // lapidas redondeadas, con flores
 const lap=(x,z,k=1)=>{B(x-.7*k,0,z-.16,x+.7*k,1.5*k,z+.16,PIE('#e0d4ec'));B(x-.5*k,1.5*k,z-.16,x+.5*k,1.8*k,z+.16,PIE('#e0d4ec'));B(x-.9*k,0,z-.3,x+.9*k,.25,z+.3,PIE('#c8b8d8'));for(let i=0;i<4;i++){const c=VIV[r()*8|0],X=x-.6+i*.4;B(X-.04,.0,z+.5,X+.04,.35,z+.58,LA('#5fae4a'));B(X-.14,.3,z+.4,X+.14,.55,z+.68,LA(c))}};
 for(const[x,z]of[[-11,2],[-11.4,-3],[11,-1],[11.6,-6],[7.6,-10],[3.4,-11.6],[-12,6],[12,4]])lap(x,z);lap(TUMBA[0],TUMBA[2],1.55);B(-1.9,0,-3.0,1.9,.34,.9,YE('#b88a68'));for(let i=0;i<70;i++){const x=-1.8+r()*3.6,z=-2.9+r()*3.7;B(x-.16,.3,z-.16,x+.16,.58,z+.16,LA(['#ff5a4a','#ffd23e','#ffffff','#ff9a3a'][i%4],.04))}
 for(let i=0;i<300;i++){const a=r()*6.28,q=2+r()*13;hoja(B,r,Math.cos(a)*q,-2+Math.sin(a)*q)}for(let i=0;i<13;i++){const a=-.15-i*.235,x=Math.cos(a)*15,z=-2+Math.sin(a)*14;B(x-.1,0,z-.1,x+.1,1.3,z+.1,MC('#fff0e0'));}
 // el pueblo, abajo
 let n=0;for(let i=0;i<30;i++){const x=-66+(i*23)%130+r()*4,z=-52-(i%5)*9,h=-18;casa(m,x,h,z,7,6,6+(i*3)%5,n++)}for(let i=0;i<46;i++)arbol(m,-70+r()*140,-18,-44-r()*56,6+r()*4,OT[i%5]);for(let y=0;y<26;y++)for(let x=-3;x<3;x++)for(let q=0;q<5;q++)if(x===-3||x===2||!q||q===4)m.set(x+14,-18+y,-74+q,YE(y%6===5?'#c8a0f0':'#fff0dc'));for(let i=0;i<9;i++)B(10.4+i*.4,8+i*.9,-74.6+i*.3,17.6-i*.4,8.95+i*.9,-68.4-i*.3,TE('#a070e8'));
 m.luz(0,4,0,10);return cierra(m,arr)}
// ===== LA CASA DEL PECHO ===== dentro del gigante: un pozo redondo de piedra con balcones de madera y camas de plumas en NIDOS [x,y,z,giro]; las puertas del corazon en z=+9 (detras de la camara)
export const NIDOS=[];for(let k=0;k<4;k++)for(let i=0;i<5;i++){const a=PI*(1.06+.88*i/4)+(k&1?.06:-.04);NIDOS.push([Math.cos(a)*8.3,k*5.2+(k?0:.0),Math.sin(a)*8.3,-a-PI/2])}
export function pecho(arr){const m=new Mundo(44,46,44,-22,-3,-22),B=(...a)=>m.box(...a),r=rng(71),R=11,PD=['#9088b8','#8880b0','#9c94c4'];for(let x=-16;x<16;x++)for(let z=-16;z<16;z++){const d=Math.hypot(x+.5,z+.5);if(d<R+.5)m.set(x,-1,z,MC((x+20)&1?'#d89a5a':'#cc8c4e'));for(let y=0;y<34;y++)if(d>=R&&d<R+2&&!(z>7))m.set(x,y,z,PIE(PD[(x*3+y*5+z*7+900)%3]))}
 // balcones de madera, barandillas y puntales
 for(let k=1;k<4;k++){const y=k*5.2;for(let i=0;i<46;i++){const a=PI*(.98+1.04*i/45),c=Math.cos(a),s=Math.sin(a);for(const q of[7.0,8,9,10,10.8])B(c*q-.62,y-.35,s*q-.62,c*q+.62,y,s*q+.62,MC((i+q|0)&1?'#c87a42':'#b86c38'));if(i%2===0)B(c*6.7-.09,y,s*6.7-.09,c*6.7+.09,y+1.0,s*6.7+.09,MC('#ffe0b0'));B(c*6.7-.34,y+.95,s*6.7-.34,c*6.7+.34,y+1.12,s*6.7+.34,MC('#ffe0b0'));if(i%9===4)B(c*7-.2,y-5.2,s*7-.2,c*7+.2,y-.3,s*7+.2,MC('#a85e30'))}}
 // una cama de plumas: un nido enorme y mullido
 NIDOS.forEach(([x,y,z],i)=>{for(let q=0;q<14;q++){const a=q/14*2*PI;B(x+Math.cos(a)*1.45-.36,y,z+Math.sin(a)*1.45-.36,x+Math.cos(a)*1.45+.36,y+.6+(q%3)*.1,z+Math.sin(a)*1.45+.36,MC(q&1?'#a8683a':'#c88850'))}B(x-1.3,y,z-1.3,x+1.3,y+.45,z+1.3,LA('#fff6ec',.05));for(let q=0;q<16;q++){const a=r()*6.28,d=r()*1.5;B(x+Math.cos(a)*d-.24,y+.4,z+Math.sin(a)*d-.12,x+Math.cos(a)*d+.24,y+.62+r()*.12,z+Math.sin(a)*d+.12,LA(['#ffffff','#f0e8ff','#ffe8f0'][q%3],.06))}const a=Math.atan2(z,x);B(x+Math.cos(a)*1.9-.28,y+2.6,z+Math.sin(a)*1.9-.28,x+Math.cos(a)*1.9+.28,y+3.3,z+Math.sin(a)*1.9+.28,BO(['#ffd070','#ffb860','#ffe090'][i%3],2.6));if(i%2===0)m.luz(Math.round(x*.8),y+2,Math.round(z*.8),13)});
 // escaleras de cuerda, palomar arriba, alfombra, mesa con pan y ropa tendida
 for(let k=0;k<3;k++){const s=k&1?-1:1,x=s*4.6;for(const q of[-.55,.55])B(x+q-.06,k*5.2,-4.9,x+q+.06,k*5.2+6.2,-4.78,MC('#ffe0b0'));for(let i=0;i<9;i++)B(x-.55,k*5.2+.4+i*.62,-4.9,x+.55,k*5.2+.52+i*.62,-4.78,MC('#ffe0b0'))}
 for(let x=-4;x<4;x++)for(let z=-3;z<5;z++)if(Math.hypot(x+.5,z-.5)<4)B(x,0,z,x+1,.07,z+1,LA((x+z)&1?'#ff6a5a':'#ffd88a'));B(-6.9,0,1.2,-4.5,1.1,3.0,MC('#a8683a'));B(-7.1,1.1,1.0,-4.3,1.3,3.2,MC('#ffe0b0'));for(let i=0;i<4;i++)B(-6.7+i*.55,1.3,1.5+(i%2)*.6,-6.25+i*.55,1.62,2.0+(i%2)*.6,LA('#e8a850'));
 for(let q=0;q<3;q++)for(let i=0;i<=20;i++){const u=i/20,a=.5+q*1.9,x=L_(-7,7,u),y=10.5+q*6-Math.sin(u*PI)*1.5,z=-2+(u-.5)*Math.sin(a)*6;B(x-.36,y,z-.03,x+.36,y+.06,z+.03,NG);if(i%2)B(x-.15,y-.42,z-.15,x+.15,y-.04,z+.15,BO(VIV[(i+q)%8],2.4))}
 for(let i=0;i<60;i++){const a=r()*6.28,q=r()*8;B(Math.cos(a)*q-.2,.06,Math.sin(a)*q-.08,Math.cos(a)*q+.2,.14,Math.sin(a)*q+.08,LA('#ffffff',.05))}
 for(const[x,z]of[[0,2],[-5,-2],[5,-2],[0,-5]])m.luz(x,3,z,14);m.luz(0,9,0,13);m.luz(0,15,0,13);m.luz(0,22,0,12);return cierra(m,arr)}
const L_=(a,b,k)=>a+(b-a)*k;
