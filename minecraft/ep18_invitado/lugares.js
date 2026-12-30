// Los sitios de «El Invitado»: el pueblo en Nochevieja (con la campana de plata en mitad de la plaza, donde estaba la fuente), el comedor gigante de debajo, la barriga por dentro, la cocina de la abuela y el tejado.
import * as THREE from 'three';import {Mundo} from '../motor/mundo.js';import {matMundo} from '../motor/luz.js';import {rng} from '../motor/texturas.js';import {pueblo as pueblo17,TARTA,TORRE} from '../ep17_circulo/lugares.js';
export {TARTA,TORRE};export {dentro as cocina,MESITA,OLLA} from '../ep14_palacio/lugares.js';export {tejados} from '../ep11_ojos/lugares.js';
const LA=(c,e=0)=>({all:'lana',tint:c,emis:e}),YE=(c,e=0)=>({all:'yeso',tint:c,emis:e}),PIE=c=>({all:'piedra',tint:c}),MC=c=>({all:'tablasc',tint:c}),BO=(c,e=2.2)=>({all:'bombilla',tint:c,emis:e}),OR=(e=.12,c='#ffd050')=>({all:'oro',tint:c,emis:e}),PL=(c='#dfe6ff',e=.05)=>({all:'chapa',tint:c,emis:e}),TR={all:'tronco'};
const cierra=(m,arr)=>{m.propagar();return{M:new THREE.Mesh(m.malla(),matMundo(arr)),luzEn:(x,y,z)=>m.luzEn(x,y,z)}};
const VIV=['#ff5a4a','#ffd23e','#3f9fe8','#5fc86a','#ff7ac0','#a070e8','#ff9a3a','#40c8c0'];
// ===== LA PLAZA ===== el hueco del comedor tiene radio HU (en y=0); alrededor, el borde de un plato de porcelana hasta 9.6
export const HU=7;
export function pueblo(arr){const w=pueblo17(arr,{hueco:HU+.2,extra:(m,B,r)=>{
  for(let x=-10;x<10;x++)for(let z=-10;z<10;z++){const d=Math.hypot(x+.5,z+.5);if(d>=HU+.2&&d<9.9)m.set(x,-1,z,YE(d>9?'#e8b838':d>8.2&&((x*3+z*5+99)%4<2)?'#5a8af0':'#ffffff',.04))}
  // guirnaldas de bombillas de la plaza a las esquinas y banderines
  for(const[a,b,c,d]of[[-10.4,5.4,10.4,5.4],[-10.4,-5.4,10.4,-5.4]])for(let i=0;i<=22;i++){const u=i/22,x=a+(c-a)*u,z=b+(d-b)*u,y=5.2+1.9*Math.sin(u*Math.PI*0)+.0-Math.sin(u*Math.PI)*-.0;if(Math.hypot(x,z)<HU+1.6)continue;B(x-.1,y-.35,z-.1,x+.1,y,z+.1,BO(['#ffb040','#ff6a9a','#7ae0ff'][i%3],2.4))}
  for(const s of[-1,1])for(const q of[-1,1])m.luz(s*10,4,q*5,14);
 }});
 // el pozo que baja al comedor: paredes con luces calientes
 const m=new Mundo(24,34,24,-12,-34,-12),B=(...a)=>m.box(...a);for(let x=-12;x<12;x++)for(let z=-12;z<12;z++){const d=Math.hypot(x+.5,z+.5);if(d>=HU+.2&&d<HU+2.2)for(let y=-33;y<-1;y++)m.set(x,y,z,y%6===5?OR(.12):PIE((x*3+y*5+z*7+900)%5?'#8a4a6a':'#7a3e5c'))}
 for(let y=-6;y>-32;y-=7)for(let i=0;i<8;i++){const a=i*.785+y;B(Math.cos(a)*6.8-.35,y,Math.sin(a)*6.8-.35,Math.cos(a)*6.8+.35,y+1.1,Math.sin(a)*6.8+.35,BO('#ffb050',2.4));m.luz(Math.cos(a)*5,y,Math.sin(a)*5,14)}B(-9,-34,-9,9,-33.6,9,LA('#ff8a4a',.5));
 const p=cierra(m,arr),g=new THREE.Group();g.add(w.M,p.M);return{M:g,luzEn:w.luzEn}}
// la campana de plata que lo tapa (origen: el suelo, en el centro)
export function campana(arr){const m=new Mundo(20,14,20,-10,-1,-10),B=(...a)=>m.box(...a),R=[8.3,8.2,8,7.7,7.2,6.5,5.6,4.4,2.8];R.forEach((R_,y)=>{const n=26;for(let i=0;i<n;i++){const a=i/n*6.283,x=Math.cos(a)*(R_-.5),z=Math.sin(a)*(R_-.5),w=R_*.16+.25;B(x-w,y*.78,z-w,x+w,y*.78+.82,z+w,y===0?OR(.12):PL(i%7===2?'#ffffff':i&1?'#c4d0f0':'#b4c2e6',i%7===2?.3:.04))}});for(let i=-3;i<3;i++)for(let j=-3;j<3;j++)if(Math.hypot(i+.5,j+.5)<3)B(i,6.9,j,i+1,7.4,j+1,PL('#d8e2ff',.1));B(-.6,7.4,-.6,.6,8.2,.6,OR(.12));B(-1.1,8.2,-1.1,1.1,9.8,1.1,OR(.16));B(-.8,9.8,-.8,.8,10.2,.8,OR(.2));m.propagar();return new THREE.Mesh(m.malla(),matMundo(arr))}
// ===== EL COMEDOR ===== la mesa es redonda, tapa a y=0 y radio MESA; el suelo, a y=-12; el Invitado se sienta en SILLA; arriba, el agujero de la plaza (radio HU) a y=TECHO
export const MESA=16,TECHO=33,SILLA=[0,-3.2,-21.5],PLATO=[0,.42,1.5],ANILLO=HU+1.2;
export function comedor(arr){const m=new Mundo(84,52,84,-42,-13,-42),B=(...a)=>m.box(...a),r=rng(8);
 for(let x=-42;x<42;x++)for(let z=-42;z<42;z++){const X=x+.5,Z=z+.5,d=Math.hypot(X,Z);
  if(d<40)m.set(x,-13,z,((x>>2)+(z>>2))&1?YE('#5a2038'):YE('#e8c8a0'));
  if(d>=35&&d<38)for(let y=-12;y<TECHO;y++){const a=Math.atan2(Z,X),k=((a*8/Math.PI+100.5)%2);m.set(x,y,z,y<-6?MC('#7a3a2a'):y===-6||y===TECHO-4?OR(.1):k<.34?OR(.08):((y>>1)+((a*20|0)&1))&1?{all:'papel',tint:'#a8305a'}:{all:'papel',tint:'#96284e'})}
  if(d<36&&d>=HU+.2)m.set(x,TECHO,z,d<ANILLO+1.5?OR(.12):((d|0)%6===0?OR(.08):YE('#5c2a54')));
  if(d<MESA){m.set(x,-1,z,LA(d>MESA-1.2?'#e84a5a':d>MESA-2.2?'#ffffff':((x+z)&1)?'#fff8f0':'#f6ecec'))}
  if(d>=MESA-1&&d<MESA)for(let y=-2;y>-7-((x*7+z*3+99)%2);y--)m.set(x,y,z,LA(((Math.atan2(Z,X)*9+50|0)&1)?'#ffffff':'#f0dfe6'))}
 B(-2,-12,-2,2,-1,2,MC('#8a4a2a'));
 // el plato, con su cenefa azul y el borde de oro
 {const[X,Y,Z]=PLATO;for(let i=-6;i<6;i+=.5)for(let j=-6;j<6;j+=.5){const d=Math.hypot(i+.25,j+.25);if(d<5.9)B(X+i,0,Z+j,X+i+.5,d>4.2?.42+(d-4.2)*.16:.30,Z+j+.5,d>5.45?OR(.15):d>4.6&&d<5.1&&((Math.atan2(j+.25,i+.25)*8+40|0)&1)?LA('#4a7af0'):YE('#ffffff',.03))}}
 // cubiertos de gigante
 for(const x of[-8.2])
  {B(x-.35,0,-1,x+.35,.35,8.5,PL());B(x-1.3,0,-2.2,x+1.3,.35,-1,PL());for(let i=0;i<4;i++)B(x-1.3+i*.75,0,-5.6,x-.95+i*.75,.35,-2.2,PL());B(x-.5,.0,7,x+.5,.42,9,OR(.14))}
 B(7.9,0,1.5,8.6,.4,8.8,OR(.14));B(7.7,0,-6,8.9,.3,1.5,PL('#eef2ff'));B(7.5,0,-5,7.7,.3,1.0,PL('#ffffff',.2));
 // velas como torres
 for(const[x,z,h]of[[-11.2,-6.5,9],[11.2,-6.5,9],[-13,1,6],[13,2.5,6.5]]){B(x-1.5,0,z-1.5,x+1.5,.5,z+1.5,OR(.14));B(x-.6,.5,z-.6,x+.6,1.6,z+.6,OR(.14));B(x-.9,1.6,z-.9,x+.9,h,z+.9,LA('#fff4dc',.12));for(let i=0;i<5;i++)B(x-1.0+i*.42,h-.5-r()*2.4,z+.82,x-.7+i*.42,h,z+1.05,LA('#fffaf0',.16));B(x-.1,h,z-.1,x+.1,h+.5,z+.1,LA('#2a2030'));B(x-.35,h+.4,z-.35,x+.35,h+1.5,z+.35,BO('#ff9a30',2.8));B(x-.18,h+1.5,z-.18,x+.18,h+2.2,z+.18,BO('#ffe080',3));m.luz(x,h+2,z+(z<0?2:0),15);m.luz(x*.8,4,z,12)}
 // comida de Nochevieja: turron, un pavo de caja, un racimo de uvas y una copa
 for(let i=0;i<4;i++){const y=i*1.0;B(-12.4+(i&1)*.4,y,-12.4,-6.6+(i&1)*.4,y+.95,-9.4,LA(['#e8c088','#7a3e22','#f0d8a8','#d88a5a'][i]));for(let k=0;k<7;k++)B(-12.2+k*.8,y+.2+(k%3)*.2,-9.42,-11.9+k*.8,y+.55+(k%3)*.2,-9.3,LA('#fff4d8'))}
 for(let i=0;i<26;i++){const a=r()*6.283,q=r()*1.9,y=.5+((26-i)/26)*0+Math.max(0,2.4-q*1.2)*r();B(12-1.9+Math.cos(a)*q-.0,y,-11.4+Math.sin(a)*q,12-.9+Math.cos(a)*q,y+1.0,-10.4+Math.sin(a)*q,LA(i%3?'#a8e060':'#c4f07a',.06))}B(9.5,0,-13,13,.4,-9.2,OR(.12));
 {const x=5.6,z=-9.6;B(x-1.2,0,z-1.2,x+1.2,.25,z+1.2,{all:'chapa',tint:'#c8e8ff',emis:.15});B(x-.2,.25,z-.2,x+.2,3.4,z+.2,{all:'chapa',tint:'#d8f0ff',emis:.2});B(x-1.3,3.4,z-1.3,x+1.3,6.6,z+1.3,LA('#c8204a',.10));B(x-1.4,6.6,z-1.4,x+1.4,7.4,z+1.4,{all:'chapa',tint:'#d8f0ff',emis:.2})}
 // cuadros: retratos de cenas de otros anos
 const CU=['#ffb060','#8a4a2a','#e8b04a','#b07ad0','#ff9ad0','#7ad0f0'];for(let i=0;i<9;i++){const a=-Math.PI/2+(i-4)*.40,R=34.6,X=Math.cos(a)*R,Z=Math.sin(a)*R,al=Math.abs(Math.cos(a))>.75,w=2.8,y=7+(i&1)*4.4;const bx=(q0,y0,q1,y1,f,d)=>al?B(X-(X>0?f:-.0)-.0,y0,Z+q0,X+(X>0?0:f),y1,Z+q1,d):B(X+q0,y0,Z,X+q1,y1,Z+f,d);bx(-w-.5,y-.5,w+.5,y+7.1,.4,OR(.14));bx(-w,y,w,y+6.6,.6,YE('#2a1a38'));bx(-w*.6,y+1,w*.6,y+3.6,.9,LA(CU[i%6],.1));bx(-w*.4,y+3.6,w*.4,y+4.6,.9,LA(CU[(i+1)%6],.1));for(const s of[-.32,.22])bx(w*s,y+2.4,w*(s+.12),y+3.0,1.0,LA('#1a1020'))}
 // la silla
 {const[X,Y,Z]=SILLA;B(X-9,Y-2.5,Z-7,X+9,Y-.6,Z+6,LA('#5a1a3a'));B(X-9.5,-12,Z-7.5,X-7.5,Y-2.5,Z+6,MC('#8a4a2a'));B(X+7.5,-12,Z-7.5,X+9.5,Y-2.5,Z+6,MC('#8a4a2a'));B(X-9.6,Y-2,Z-8,X+9.6,Y+21,Z-6.6,OR(.08,'#e8a030'));B(X-8.4,Y-1,Z-6.8,X+8.4,Y+19.6,Z-6.2,LA('#8a1f4a'));for(const s of[-1,1])B(X+s*9.2-1,Y+21,Z-8.2,X+s*9.2+1,Y+23.4,Z-6.4,OR(.14))}
 // la lampara de arana, colgada del borde del agujero
 for(let i=0;i<18;i++){const a=i/18*6.283,X=Math.cos(a)*15,Z=Math.sin(a)*15;B(X-.06,TECHO-6,Z-.06,X+.06,TECHO,Z+.06,OR(.1));B(X-.5,TECHO-7.4,Z-.5,X+.5,TECHO-6,Z+.5,BO(i&1?'#ffc060':'#ff9ac0',2.4));if(!(i%3))m.luz(X,TECHO-8,Z,15)}
 for(const s of[-1,1])for(const z of[-28,-10,10])m.luz(s*28,6,z,15);for(const x of[-20,0,20])m.luz(x,10,-30,15);m.luz(0,8,6,13);m.luz(-6,3,4,12);m.luz(6,3,4,12);return cierra(m,arr)}
// ===== LA BARRIGA ===== cueva redonda y blanda; las ventanas redondas son los botones del chaleco (en la pared de z=-9); abajo, un charco de crema
export const VENT=[[-3.6,7.4],[3.6,7.4],[-5.2,3.9],[5.2,3.9],[-1.7,4.6],[1.7,4.6]];
export function barriga(arr){const m=new Mundo(36,30,36,-18,-6,-18),B=(...a)=>m.box(...a),r=rng(6);
 for(let x=-18;x<18;x++)for(let y=-6;y<24;y++)for(let z=-18;z<18;z++){const X=x+.5,Y=y+.5-5,Z=z+.5,d=Math.hypot(X/13.5,Y/10.5,Z/13),b=.05*Math.sin(X*.9+Y*.7)+.04*Math.sin(Z*1.1+X*.4);if(d>1+b&&d<1.32)m.set(x,y,z,LA((x*3+y*5+z*7+999)%6?((y+(Math.atan2(Z,X)*6|0)+60)%5?'#d0507a':'#b83e6a'):'#e86a90',.05))}
 for(const[x,y]of VENT){for(let i=-1.4;i<1.4;i+=.4)for(let j=-1.4;j<1.4;j+=.4){const d=Math.hypot(i+.2,j+.2);if(d<1.45)B(x+i,y+j,-10.0,x+i+.4,y+j+.4,-9.6+(d>1.05?.35:0),d>1.05?OR(.2):BO('#ffd880',2.2))}m.luz(x,y,-8,15);m.luz(x*.8,y-1,-5,12)}
 for(let x=-13;x<13;x++)for(let z=-12;z<12;z++)if(Math.hypot((x+.5)/12.5,(z+.5)/12)<1)B(x,-1.2,z,x+1,-.0-((x*3+z*7+99)%3)*.03,z+1,LA((x+z)&1?'#ffe6a8':'#ffdc94',.06));
 for(let i=0;i<16;i++){const a=r()*6.283,q=5+r()*6;const X=Math.cos(a)*q,Z=-Math.abs(Math.sin(a)*q)+2,s=.3+r()*.7;B(X-s,-.2,Z-s,X+s,.2+s*.5,Z+s,LA(['#fff4d0','#ffc870','#e88a5a'][i%3],.08))}
 // la campanilla, arriba
 B(-1.0,13,-1.0,1.0,16,1.0,LA('#ff7a9a',.1));B(-1.5,11.6,-1.5,1.5,13.4,1.5,LA('#ff6a8a',.12));m.luz(0,8,3,13);m.luz(0,3,5,12);return cierra(m,arr)}
