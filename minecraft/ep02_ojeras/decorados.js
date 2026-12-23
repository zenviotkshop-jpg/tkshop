// Dormitorios (casa de munecas sin techo) e interior del saco. Origen local = suelo, centro. Camara por +z.
import * as THREE from 'three';import {Mundo} from '../motor/mundo.js';import {matMundo} from '../motor/luz.js';import {rng} from '../motor/texturas.js';
const cierra=(m,arr,ox)=>{m.propagar();const M=new THREE.Mesh(m.malla(),matMundo(arr));M.position.x=ox;return{M,ox,luzEn:(x,y,z)=>m.luzEn(x-ox,y,z)}};
const regalo=(m,x,y,z,s,c1,c2)=>{m.box(x-s/2,y,z-s/2,x+s/2,y+s*.8,z+s/2,{all:'lana',tint:c1});m.box(x-s*.09,y-.01,z-s/2-.02,x+s*.09,y+s*.8+.03,z+s/2+.02,{all:'lana',tint:c2});m.box(x-s/2-.02,y-.01,z-s*.09,x+s/2+.02,y+s*.8+.03,z+s*.09,{all:'lana',tint:c2});m.box(x-s*.25,y+s*.8,z-.06,x+s*.25,y+s*.98,z+.06,{all:'lana',tint:c2})};
export const CAMA=1.02; // altura del colchon
export function cuarto(arr,ox,o){const m=new Mundo(14,9,13,-7,-1,-6);const pared={all:'yeso',tint:o.col};m.fill(-6,-1,-5,5,-1,6,{all:'tablasc',tint:o.suelo||'#d8b8a0'});m.fill(-6,0,-5,5,6,-5,pared);m.fill(-6,0,-5,-6,6,5,pared);m.fill(5,0,-5,5,6,5,pared);
 m.fill(-2,2,-5,1,4,-5,0);for(const x of[-6,-3,2,5])m.fill(x,0,-5,x,6,-5,{all:'tronco'});m.fill(-6,5,-5,5,5,-5,{all:'tablas'});m.fill(-6,6,-5,5,6,-5,{all:'tronco'});for(const x of[-6,5])m.fill(x,5,-5,x,5,5,{all:'tablas'});m.box(-5,0,-4,5,.3,-3.86,{all:'tablas'});
 // ventana con marco y nieve
 m.box(-2.25,1.72,-4.12,2.25,2,-3.6,{all:'tablas'});m.box(-2.2,5,-4.1,2.2,5.25,-3.75,{all:'tablas'});for(const x of[-2.2,2])m.box(x,2,-4.1,x+.2,5,-3.8,{all:'tablas'});m.box(-2,2,-5,2,2.16,-4.2,{all:'nieve'});
 const cor={all:'lana',tint:o.cortina||o.manta},cor2={all:'lana',tint:o.cortina2||o.manta2};for(const q of[-1,1])for(let i=0;i<4;i++){const x=q*(1.62+i*.28);m.box(x-.14,1.85,-3.98-(i%2)*.08,x+.14,5.05,-3.72-(i%2)*.08,i%2?cor:cor2)}m.box(-2.9,4.75,-4,2.9,5.2,-3.66,cor);m.box(-2.95,5.2,-4,2.95,5.32,-3.6,{all:'oro'});
 // cama
 m.box(-1.5,.25,-3.9,1.5,.62,.75,{all:'tablas'});m.box(-1.5,0,-4,1.5,2.1,-3.72,{all:'tablas'});m.box(-1.5,0,.6,1.5,1.15,.85,{all:'tablas'});m.box(-1.36,.62,-3.72,1.36,CAMA,.6,{all:'lana'});m.box(-1.05,CAMA,-3.7,1.05,CAMA+.5,-3.1,{all:'lana',tint:'#eef2ff'});
 if(!o.sinManta)for(let i=0;i<6;i++)m.box(-1.5,.5,-2.15+i*.45,1.5,CAMA+.42-(i==5?.06:0),-1.7+i*.45+.001,{all:'lana',tint:i%3===1?(o.raya||o.manta2):i%2?o.manta:o.manta2});
 // mesilla con lampara
 m.box(1.9,0,-3.9,3,1,-2.9,{all:'tablas'});m.box(2.25,1,-3.6,2.65,1.12,-3.2,{all:'oro'});m.box(2.15,1.12,-3.7,2.75,1.72,-3.1,{all:'farol',emis:2.2,luz:1});m.luz(2,1,-2,15);m.luz(0,3,1,8);
 // arbolito, calcetines, alfombra, cuadro, regalos
 m.box(-4.1,0,-3.5,-3.7,.6,-3.1,{all:'tronco'});[[1.1,.6,1.2],[.85,1.5,1],[.6,2.3,.9],[.32,3,.6]].forEach(([w,y,h])=>m.box(-3.9-w,y,-3.3-w,-3.9+w,y+h,-3.3+w,{all:'hojasn'}));const C=['#ff4b4b','#ffd84a','#4ad0ff','#ff7ad0','#8aff6a'];for(let i=0;i<11;i++){const w=[1.12,.87,.62][i%3],y=[.95,1.8,2.6][i%3],k=((i*37)%10)/5-1;m.box(-3.9+k*w-.1,y,-3.3+w,-3.9+k*w+.1,y+.2,-3.3+w+.16,{all:'bombilla',tint:C[i%5],emis:3})}m.box(-4.1,3.55,-3.5,-3.7,3.95,-3.1,{all:'bombilla',tint:'#ffb02a',emis:4});m.luz(-3,2,-2,11);
 regalo(m,-2.6,0,-2.6,.8,'#d8432f','#ffe08a');regalo(m,-3.4,0,-1.7,.62,'#3f8fd8','#ffffff');regalo(m,3.9,0,-1.6,.9,'#4fb070','#ffd84a');
 for(let i=0;i<14;i++)m.box(-3.5+i*.5,-.0,1.2,-3+i*.5,.05,3.4,{all:'lana',tint:i%2?o.manta:'#f3ead8'});m.box(3,2.6,-3.98,4.4,4,-3.86,{all:'tablas'});m.box(3.15,2.75,-3.87,4.25,3.85,-3.82,{all:'mosaico'});
 for(let i=0;i<4;i++){const x=-4.9,z=-2.4+i*1.1;m.box(x-.06,2.5,z,x+.14,3.3,z+.42,{all:'lana',tint:['#d8342f','#2f9f5a'][i%2]});m.box(x-.06,2.5,z,x+.14,2.8,z+.75,{all:'lana',tint:['#d8342f','#2f9f5a'][i%2]});m.box(x-.08,3.2,z-.05,x+.17,3.45,z+.47,{all:'nieve'})}
 return cierra(m,arr,ox)}
export function saco(arr,ox){const m=new Mundo(24,16,24,-12,-1,-12),r=rng(12);const T=['#a8322a','#9a2c26','#b23a30'],PAR=['#d89a3a','#3f7fb8','#4f9a5a','#c06a9a'];for(let y=-1;y<14;y++)for(let x=-12;x<12;x++)for(let z=-12;z<12;z++){const R0=y<9?9.4-Math.max(0,1-y)*.8:9.4-(y-8)*1.25;const d=Math.hypot(x+.5,z+.5);if((y===-1&&d<10.5)||(d>=R0&&d<R0+1.7)){const p=((x+40>>1)*7+(z+40>>1)*13+(y+4>>1)*5)%23;m.set(x,y,z,{all:'lana',tint:p<4?PAR[p]:T[(x*3+y*5+z*7+90)%3]})}}
 for(const[x,z]of[[-5.5,-5],[5.5,-4.5],[0,-7]]){m.box(x-.05,3.9,z-.05,x+.05,12,z+.05,{all:'tronco'});m.box(x-.42,3,z-.42,x+.42,3.9,z+.42,{all:'farol',emis:2.4,luz:1});m.luz(x,3,z,15)}m.luz(0,3,0,12);m.luz(0,3,5,11);
 const C=['#d8432f','#3f8fd8','#4fb070','#f2b53a','#b065c8','#f0f0f0'];for(let i=0;i<46;i++){const a=r()*6.28,d=5.8+r()*2.4;if(Math.sin(a)>.35)continue;const s=.7+r()*1.1,x=Math.cos(a)*d,z=Math.sin(a)*d;regalo(m,x,0,z,s,C[r()*6|0],C[r()*6|0]);if(r()<.6)regalo(m,x+r()*.3,s*.8,z,s*.7,C[r()*6|0],C[r()*6|0])}
 return cierra(m,arr,ox)}
