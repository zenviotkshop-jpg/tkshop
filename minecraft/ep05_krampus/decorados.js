// Los lugares nuevos de "Krampus": la panaderia (con el tejado suelto, para arrancarlo), la cama que sale volando y la barriga por dentro. La cueva esta en gigacueva.js. Origen local = suelo; camara por +z.
import * as THREE from 'three';import {Mundo} from '../motor/mundo.js';import {matMundo} from '../motor/luz.js';import {rng} from '../motor/texturas.js';
const cierra=(m,arr,ox=0)=>{m.propagar();const M=new THREE.Mesh(m.malla(),matMundo(arr));M.position.x=ox;return{M,ox,luzEn:(x,y,z)=>m.luzEn(x-ox,y,z)}};
const LA=(c,e=0)=>({all:'lana',tint:c,emis:e}),NI={all:'nieve'},MA={all:'tablas'},TR={all:'tronco'},OR={all:'oro'},FAR={all:'farol',emis:2.4,luz:1},PAN=['#e0953c','#c97a2a','#f0b45a'];
const barra=(m,x,y,z,l,c)=>{m.box(x-l/2,y,z-.13,x+l/2,y+.2,z+.13,LA(c));for(let i=0;i<3;i++)m.box(x-l*.32+i*l*.28,y+.2,z-.09,x-l*.22+i*l*.28,y+.225,z+.09,LA('#ffe3ae'))},hogaza=(m,x,y,z,c)=>{m.box(x-.22,y,z-.18,x+.22,y+.24,z+.18,LA(c));m.box(x-.14,y+.24,z-.11,x+.14,y+.32,z+.11,LA(c));m.box(x-.03,y+.32,z-.12,x+.03,y+.335,z+.12,LA('#ffe3ae'))};
// ---- La panaderia: 12 x 10, paredes de 5. Puerta en la pared del fondo a la derecha (x 2..4), ventanas a la izquierda y en los lados, horno encendido, mostrador delante
export const PUERTA=[3,0,-4],MOSTR=1.02;
export function panaderia(arr){const m=new Mundo(18,12,16,-9,-1,-8),r=rng(9);m.fill(-6,-1,-5,5,-1,6,{all:'losa',tint:'#f0d8b8'});for(let x=-6;x<6;x++)for(let z=-5;z<7;z++)if((x+z)&1)m.set(x,-1,z,{all:'losa',tint:'#d88a6a'});
 const P={all:'yeso',tint:'#ffcf8a'},Z={all:'tablasc',tint:'#fff0dc'};for(let y=0;y<5;y++){for(let x=-6;x<6;x++)m.set(x,y,-5,y<1?Z:P);for(let z=-5;z<7;z++)for(const x of[-6,5])m.set(x,y,z,y<1?Z:P)}
 for(const x of[-6,-1,1,5])m.fill(x,0,-5,x,4,-5,TR);m.fill(-6,4,-5,5,4,-5,MA);for(const x of[-6,5])m.fill(x,4,-4,x,4,6,MA);
 // hueco de la puerta y de la ventana del fondo
 m.fill(2,0,-5,3,2,-5,0);m.fill(-3,1,-5,-2,2,-5,0);m.box(1.86,0,-4.1,2.02,3.1,-3.86,TR);m.box(3.98,0,-4.1,4.14,3.1,-3.86,TR);m.box(1.8,3,-4.1,4.2,3.2,-3.84,TR);m.box(-3.2,.84,-4.1,-.8,1.0,-3.7,MA);m.box(-3.2,3,-4.1,-.8,3.16,-3.8,MA);
 // horno de ladrillo
 m.fill(-5,0,-4,-5,1,-1,{all:'teja',tint:'#ffb09a'});for(const[z0,z1]of[[-4,-3.2],[-1.8,-1]])m.box(-4,0,z0,-3.2,2.4,z1,{all:'teja',tint:'#ffb09a'});m.box(-4.98,2,-4,-3.2,3.2,-1,{all:'teja',tint:'#ffb09a'});m.box(-4,0,-3.2,-3.2,.8,-1.8,{all:'teja',tint:'#ffb09a'});m.box(-4,.8,-3.2,-3.6,2,-1.8,{all:'bombilla',tint:'#ff7a1e',emis:1.6});m.box(-4.7,3.2,-3.2,-3.8,5,-1.9,{all:'piedra'});m.luz(-3,1,-3,14);
 // baldas con pan en las paredes
 for(const y of[1.5,2.5,3.5]){m.box(-.9,y,-4,.95,y+.1,-3.35,MA);for(let i=0;i<4;i++)(i+y*2)%2<1?barra(m,-.6+i*.42,y+.1,-3.68,.36,PAN[i%3]):hogaza(m,-.6+i*.42,y+.1,-3.68,PAN[(i+1)%3]);}
 for(const y of[1.5,2.6]){m.box(4.35,y,-2.6,5,y+.1,2.4,MA);for(let i=0;i<7;i++)hogaza(m,4.7,y+.1,-2.3+i*.72,PAN[(i+(y|0))%3])}m.box(4.2,0,-2.6,5,.9,2.4,Z);for(let i=0;i<5;i++){m.box(4.3,.9,-2.3+i*.95,4.9,1.3,-1.7+i*.95,LA(['#ff86b8','#8fe3d8','#ffd36a','#b06af0','#ff8a5a'][i]));m.box(4.45,1.3,-2.15+i*.95,4.75,1.42,-1.85+i*.95,LA('#fff6ee'))}
 // mostrador con la vitrina de dulces
 m.box(-2.6,0,.4,2.6,.92,1.3,{all:'tablasc',tint:'#ffb0a0'});for(let i=0;i<7;i++)m.box(-2.5+i*.74,.12,1.3,-1.95+i*.74,.8,1.36,LA(i&1?'#fff6ee':'#ff6a7a'));m.box(-2.75,.92,.3,2.75,MOSTR,1.4,{all:'tablas',tint:'#ffe0b8'});
 // sacos de harina, lampara y guirnalda
 for(const[x,z]of[[-4.4,1.4],[-4.2,2.4],[-3.5,1.8]]){m.box(x-.42,0,z-.36,x+.42,.9,z+.36,LA('#e8dcc0'));m.box(x-.3,.9,z-.24,x+.3,1.08,z+.24,LA('#c8b48c'))}
 for(let i=0;i<13;i++){const u=i/12,x=-4.8+u*9.6;m.box(x-.12,4.15-Math.sin(u*PI2)*.0-Math.abs(Math.sin(u*3.14*2))*.35,-3.8,x+.12,4.4-Math.abs(Math.sin(u*3.14*2))*.35,-3.58,{all:'bombilla',tint:['#ff4b4b','#ffd84a','#4ad0ff','#ff7ad0','#8aff6a'][i%5],emis:2.6})}m.luz(0,3,-3,12);
 for(const x of[-2.2,2.2]){m.box(x-.03,3.6,.7,x+.03,5,.76,TR);m.box(x-.3,3.1,.45,x+.3,3.6,1.05,FAR);m.luz(x,2.9,.8,15)}
 return cierra(m,arr)}
const PI2=Math.PI;
// el tejado, aparte: vigas y tablas por dentro, tejas con nieve por fuera. Origen: el centro, a la altura de las paredes (y=5)
export function tejado(arr){const m=new Mundo(20,12,20,-10,-2,-10),TJ={all:'teja',tint:'#c79aff'};for(let i=0;i<8;i++){const y=i*.5,w=6.6-i*.85;if(w<=0)break;m.box(-6.7,y,-w-.2,6.7,y+.5,-w+.85,TJ);m.box(-6.7,y,w-.85,6.7,y+.5,w+.2,TJ);m.box(-6.75,y+.5,-w-.24,6.75,y+.62,-w+.05,NI);m.box(-6.75,y+.5,w-.05,6.75,y+.62,w+.24,NI)}m.box(-6.4,-.12,-6,6.4,.12,6.4,{all:'tablas',tint:'#d8b48a'});for(let x=-5.6;x<6;x+=2.2)m.box(x-.2,-.45,-6,x+.2,-.1,6.4,TR);m.box(-6,-.7,-.25,6,-.4,.25,TR);
 m.propagar();return new THREE.Mesh(m.malla(),matMundo(arr))}
// ---- La cama de los hermanos: patas altas para caber debajo. Cabecero en z=-3.6, pies en z=.9
export const BAJO=1.02;
export function cama(arr){const m=new Mundo(6,5,8,-3,-1,-5),C=['#d8432f','#f0b43a','#fff2e0'];for(const x of[-1.62,1.38])for(const z of[-3.7,.66])m.box(x,0,z,x+.24,1.9+(z<0?.8:-.2),z+.24,TR);m.box(-1.5,BAJO,-3.6,1.5,BAJO+.22,.8,MA);m.box(-1.55,BAJO,-3.68,1.55,2.6,-3.5,MA);m.box(-1.55,BAJO,.72,1.55,1.62,.86,MA);m.box(-1.42,BAJO+.22,-3.5,1.42,BAJO+.6,.7,LA('#fff6ee'));for(let i=0;i<9;i++)m.box(-1.6,BAJO+(i%2)*.02,-2.3+i*.33,1.6,BAJO+.74,-1.97+i*.33,LA(C[i%3]));for(const x of[-.72,.72])m.box(x-.5,BAJO+.6,-3.4,x+.5,BAJO+.92,-2.6,LA('#e8f0ff'));m.propagar();return new THREE.Mesh(m.malla(),matMundo(arr))}
// ---- La barriga de Krampus por dentro: carne a franjas, costillas, un charco de caramelo derretido que alumbra y dulces sin digerir
export function barriga(arr){const m=new Mundo(30,22,30,-15,-4,-20),r=rng(31),CA=['#c8344e','#b02a46','#d8445a'].map(c=>m.def(LA(c,.03))),JU=m.def({all:'bombilla',tint:'#ff9a2a',emis:.75}),JU2=m.def({all:'bombilla',tint:'#ffc04a',emis:1.0}),HU={all:'yeso',tint:'#ffe9cc'};
 for(let x=-15;x<15;x++)for(let y=-4;y<18;y++)for(let z=-20;z<10;z++){const d=((x+.5)/10.5)**2+((y-6)/9.4)**2+((z+4.5)/11.5)**2,w=1+.06*Math.sin(x*1.1+z*.7)+.05*Math.sin(y*1.4+x*.5);if(y<0){m.set(x,y,z,y===-1&&d<w?(Math.hypot(x+.5,(z+3.5))<3.6||z>1||(x*x+z*3+400)%7<3&&Math.hypot(x,z+3)<5?CA[(x+z+80)%3]:(x*5+z*3+300)%6?JU:JU2):CA[(y+20)%3]);continue}if(d<w)continue;m.set(x,y,z,CA[Math.floor((y+Math.sin(x*.6)+20)/2)%3])}
 // costillas
 for(let k=0;k<5;k++){const z=-12+k*3.4;for(const s of[-1,1])for(let i=0;i<13;i++){const a=-.55+i*.165,rx=10.2*Math.sqrt(Math.max(.1,1-((z+4.5)/12.4)**2)),ry=9.1*Math.sqrt(Math.max(.1,1-((z+4.5)/12.4)**2)),x=s*Math.cos(a)*rx,y=6+Math.sin(a)*ry;m.box(x-.42,y-.75,z-.4,x+.42,y+.75,z+.4,HU)}}
 // dulces a medio deshacer
 const C=['#ff5a7a','#ffd84a','#5ad8ff','#8aff8a','#ff9ae0','#c88aff'];for(let i=0;i<34;i++){const a=r()*6.283,R0=4.6+r()*4.6,x=Math.cos(a)*R0,z=-4+Math.sin(a)*R0,s=.25+r()*.4;if(z>0)continue;m.box(x-s,0,z-s,x+s,s*1.5,z+s,LA(C[i%6]));m.box(x-s-.02,s*.5,z-s-.02,x+s+.02,s*.85,z+s+.02,LA('#fff6ee'))}for(const[x,z,h]of[[-6.4,-7,4],[5.8,-9,5],[7,-4,3]])for(let i=0;i<h*2;i++)m.box(x-.3+i*.05,i*.5,z-.3,x+.3+i*.05,i*.5+.5,z+.3,LA(i&1?'#fff6ee':'#ff3a3a'));
 m.box(-.5,0,-3.2,.5,.22,-2.2,MA);for(const x of[-.25,.2])m.box(x-.09,.22,-2.8,x+.09,.62,-2.62,LA('#fff6ee'));m.box(-.28,.62,-2.8,-.2,.8,-2.7,{all:'bombilla',tint:'#ffb02a',emis:3});m.box(.17,.62,-2.8,.25,.8,-2.7,{all:'bombilla',tint:'#ffb02a',emis:3});m.luz(0,1,-3,15);for(const[x,z]of[[-6,-4],[6,-5],[0,-12],[-5,-11],[5,-12],[7,0],[-7,0]])m.luz(x,1,z,13);
 return cierra(m,arr)}
