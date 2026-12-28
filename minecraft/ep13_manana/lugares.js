// Los sitios de «Pregúntamelo mañana»: el paseo de las Farolas (con la boda), el almendro del mirador y el cuarto de la abuela.
import * as THREE from 'three';import {Mundo} from '../motor/mundo.js';import {matMundo} from '../motor/luz.js';import {rng} from '../motor/texturas.js';import {cuento,arbol} from '../ep11_ojos/lugares.js';
const LA=(c,e=0)=>({all:'lana',tint:c,emis:e}),PIE=c=>({all:'piedra',tint:c}),YE=c=>({all:'yeso',tint:c}),MC=c=>({all:'tablasc',tint:c}),BO=(c,e=2.2)=>({all:'bombilla',tint:c,emis:e}),HO=(c='#b8f0a0')=>({all:'hojas',tint:c}),TR={all:'tronco'},TE=(c='#ff9a70')=>({all:'teja',tint:c});
const VIV=['#ff5a4a','#ffd23e','#3f9fe8','#5fc86a','#ff7ac0','#a070e8','#ff9a3a','#40c8c0'];
const cierra=(m,arr)=>{m.propagar();return{M:new THREE.Mesh(m.malla(),matMundo(arr)),luzEn:(x,y,z)=>m.luzEn(x,y,z)}};
// ===== EL PASEO DE LAS FAROLAS ===== suelo y=0; |x|<7; las farolas (piezas.js) en x=+-FX y los z de FZ; el arco de la boda en z=ARCO; la iglesia al fondo
export const FX=5.4,FZ=[9,4,-1,-6,-11,-16],ARCO=-19,TORRE=[0,15.2,-33.4];
export function paseo(arr){const m=new Mundo(76,48,90,-38,-3,-62),B=(...a)=>m.box(...a),r=rng(14);
 for(let x=-38;x<38;x++)for(let z=-62;z<28;z++){const a=Math.abs(x+.5);m.set(x,-1,z,a<2?((x+z)&1?{all:'losa',tint:'#ffd9b0'}:{all:'losa',tint:'#ffc890'}):a<7?((x*3+z*5+900)%6?{all:'adoquin',tint:'#d8d0ec'}:{all:'adoquin',tint:'#c0b4e0'}):a<8?PIE('#b8a8c0'):{all:'cesped',tint:'#a8e088'})}
 let n=0;for(const s of[-1,1])for(let i=0;i<7;i++){const w=7,z=13-i*8.4|0,h=[8,10,7,9,8,11,9][(i+(s>0?3:0))%7],x=s>0?9:-16;if(z<-38)continue;cuento(m,x,0,z-6,w,6,h,n++);for(let k=0;k<2;k++){const q=z-5+k*3,xx=s>0?8.86:-8.86;B(xx-.14,1.4,q,xx+.14,3.0,q+1.4,{all:'ventana',emis:1.8});B(xx-.35,1.0,q-.1,xx+.35,1.35,q+1.5,MC('#c87850'));for(let e=0;e<4;e++)B(xx-.25,1.35,q+e*.38,xx+.25,1.7+r()*.15,q+e*.38+.28,LA(VIV[(e+i)%8]))}m.luz(s*7.4,2.2,z-3,11)}
 for(const s of[-1,1])for(let i=0;i<5;i++)cuento(m,s>0?21+i%2*2:-28-i%2*2,0,8-i*10,7,6,10+(i*3)%5,n++);
 // la iglesia: nave, torre, reloj (piezas) y aguja
 {const z=-40;for(let x=-7;x<7;x++)for(let y=0;y<10;y++)for(let q=0;q<9;q++)if(x===-7||x===6||q===8||y===9)m.set(x,y,z-q+4,YE('#fff0dc'));for(let i=0;i<9;i++)B(-7.6+i*.86,10+i*.7,z-6,7.6-i*.86,10.75+i*.7,z+5.6,TE('#7f9cff'));for(let y=0;y<20;y++)for(let x=-3;x<3;x++)for(let q=0;q<6;q++)if(x===-3||x===2||!q||q===5)m.set(x,y,z+1+q,YE(y%5===4?'#ffd8b8':'#fff0dc'));for(let i=0;i<9;i++)B(-3.7+i*.4,20+i*1.0,z+.4+i*.4,3.7-i*.4,21.05+i*1.0,z+7.6-i*.4,TE(i&1?'#7f9cff':'#6a88f0'));B(-.18,29,z+3.8,.18,31.6,z+4.2,{all:'oro'});B(-.8,30.3,z+3.8,.8,30.7,z+4.2,{all:'oro'});B(-1.5,0,z+6.9,1.5,4,z+7.15,MC('#a05a38'));B(-1.8,4,z+6.8,1.8,4.5,z+7.3,PIE('#d0b8b0'));B(-.08,0,z+7.1,.08,4,z+7.2,TR);for(const x of[-5.4,4.4])B(x,3,z+4.95,x+1,6.4,z+5.15,{all:'ventana',emis:2});B(-1.2,7.5,z+6.95,1.2,10,z+7.15,{all:'ventana',emis:2});m.luz(0,5,z+9,14)}
 for(const[x,z,h,c]of[[-10,-30,10,'#b8f0a0'],[10,-30,10,'#b8f0a0'],[-13,-40,12,'#a8f088'],[13,-40,12,'#a8f088'],[-20,18,9,'#a8f088'],[20,18,9,'#b8f0a0']])arbol(m,x,0,z,h,c);
 for(const z of[7,-3,-13])for(const s of[-1,1]){B(s*6.6-.35,.45,z-1,s*6.6+.35,.6,z+1,MC('#c87850'));B(s*6.95-.08,.6,z-1,s*6.95+.08,1.3,z+1,MC('#c87850'));for(const q of[-.8,.8])B(s*6.6-.3,0,z+q-.08,s*6.6+.3,.45,z+q+.08,LA('#2a2436'))}
 return cierra(m,arr)}
export function boda(arr){const m=new Mundo(40,30,60,-20,-3,-46),B=(...a)=>m.box(...a),r=rng(5),RS=['#ff7ac0','#ffb0d8','#ffffff','#ff5a7a'];
 for(let i=0;i<260;i++){const x=(r()*2-1)*1.7,z=ARCO+1+r()*28;B(x-.13,0,z-.13,x+.13,.04,z+.13,LA(RS[i%4],.08))}B(-1.9,0,ARCO-3,1.9,.02,ARCO+30,LA('#ff9ac8'));
 for(let i=0;i<3;i++){const w=3.4-i*.4;B(-w,i*.2,ARCO-2.2+i*.2,w,i*.2+.2,ARCO+1.4-i*.3,i&1?MC('#fff0e0'):LA('#ffffff'))}
 for(const s of[-1,1])for(const z of[-1.6,-.9])B(s*2.6-.14,.6,ARCO+z-.14,s*2.6+.14,5,ARCO+z+.14,MC('#ffffff'));for(let i=0;i<=22;i++){const a=i/22*PI_,x=Math.cos(a)*2.6,y=4.6+Math.sin(a)*2.1;B(x-.2,y-.2,ARCO-1.7,x+.2,y+.2,ARCO-.8,MC('#ffffff'))}
 for(let i=0;i<150;i++){const u=r(),s=r()<.5?-1:1;let x,y;if(u<.45){x=s*2.6;y=.8+r()*4}else{const a=r()*PI_;x=Math.cos(a)*2.6;y=4.6+Math.sin(a)*2.1}const w=.14+r()*.16,X=x+(r()-.5)*.6,Y=y+(r()-.5)*.6,Z=ARCO-1.2+(r()-.5)*1.4;B(X-w,Y-w,Z-w,X+w,Y+w,Z+w,r()<.4?HO('#8ff080'):LA(RS[i%4],.15))}
 let k=0;for(const z of[10,5,0,-5,-10,-15])for(let i=0;i<=30;i++){const u=i/30,x=-8.6+17.2*u,y=8.4-Math.sin(u*PI_)*2.6;B(x-.3,y,z-.03,x+.32,y+.05,z+.03,TR);if(i%2){B(x-.17,y-.4,z-.17,x+.17,y-.04,z+.17,BO(VIV[k++%8],2.6))}}for(const z of[8,0,-8,-14])m.luz(0,5,z,13);
 for(const s of[-1,1])for(let i=0;i<8;i++){const z=8-i*3.2;B(s*2.3-.3,0,z-.3,s*2.3+.3,.7,z+.3,MC('#ffffff'));for(let q=0;q<5;q++){const X=s*2.3+(r()-.5)*.6,Z=z+(r()-.5)*.6;B(X-.2,.7+r()*.3,Z-.2,X+.2,1.15+r()*.3,Z+.2,LA(RS[(q+i)%4],.12))}}
 return cierra(m,arr)}
const PI_=Math.PI;
// ===== EL ALMENDRO DEL MIRADOR ===== loma con un almendro enorme; el banco en BANCO, mirando a +z; detras, el lago y las casitas de la otra orilla. El camino a casa sale por la izquierda, con su poste
export const BANCO=[0,0,0],POSTE=[-13,0,5];
export function almendro(arr){const m=new Mundo(110,58,110,-55,-16,-78),B=(...a)=>m.box(...a),r=rng(77),CE=m.def({all:'cesped',tint:'#b0f098'}),CE2=m.def({all:'cesped',tint:'#9ce488'}),TI=m.def({all:'tierra',tint:'#ffd8b0'}),AG=m.def({all:'agua',tint:'#8fd8ff'}),PI2=m.def(PIE('#b8a8b8'));
 const alt=(x,z)=>{const q=Math.hypot(x*.62,(z-4)*.9);return q<15?-1:Math.max(-13,-1-Math.floor((q-15)*.9))};
 for(let x=-55;x<55;x++)for(let z=-78;z<32;z++){const h=z>6?Math.max(alt(x,z),-1-(Math.max(0,Math.abs(x)-24)>>1)):alt(x,z);if(h<=-12){m.set(x,-13,z,AG);continue}const cam=Math.abs(z-6-Math.sin(x*.25)*1.6)<1.5&&x<2;for(let y=Math.max(-14,h-2);y<=h;y++)m.set(x,y,z,y<h?PI2:cam?TI:(x+z)&1?CE:CE2)}
 for(let x=-55;x<55;x++)for(let z=-78;z<-58;z++){const h=-12+((-58-z)>>2);for(let y=-13;y<=h;y++)m.set(x,y,z,(x+z)&1?CE:CE2)}let n=0;for(let i=0;i<13;i++){const x=-50+i*8,z=-66-(i*5)%9;cuento(m,x,-12+((-58-z)>>2)+1,z-5,6,5,6+(i*3)%4,n++);m.luz(x+3,-6,z+2,12)}
 // el tronco y las ramas
 for(let i=0;i<16;i++){const w=1.9-i*.07,x=Math.sin(i*.35)*.8;B(x-w,i,-5-w,x+w,i+1.05,-5+w,TR)}for(let i=0;i<7;i++){const a=i*.9,w=1.0;for(let k=0;k<3;k++)B(Math.cos(a)*(1.6+k*.8)-w*(.8-k*.2),0,-5+Math.sin(a)*(1.6+k*.8)-w*(.8-k*.2),Math.cos(a)*(1.6+k*.8)+w*(.8-k*.2),1.6-k*.5,-5+Math.sin(a)*(1.6+k*.8)+w*(.8-k*.2),TR)}
 for(let i=0;i<9;i++){const a=i*.7+.2,l=7+r()*3;for(let k=0;k<l*2;k++){const u=k/2,y=11+u*.62+(i%3);B(Math.cos(a)*u-.4,y,-5+Math.sin(a)*u*.8-.4,Math.cos(a)*u+.4,y+.7,-5+Math.sin(a)*u*.8+.4,TR)}}
 const RS=['#ff9ac8','#ffb4d8','#ffc8e4','#ff86bc'];for(let i=0;i<300;i++){const a=r()*6.283,q=Math.sqrt(r())*12.5,y=13+r()*7.5*(1-q/16)+(1-q/13)*2.5,w=.8+r()*1.3;B(Math.cos(a)*q-w,y-w*.6,-5+Math.sin(a)*q*.8-w,Math.cos(a)*q+w,y+w*.6,-5+Math.sin(a)*q*.8+w,LA(RS[i%4],.10))}
 for(let i=0;i<13;i++){const a=i*.48+.1,q=4+(i*37%7),x=Math.cos(a)*q*1.1,z=-5+Math.sin(a)*q*.8+1.5,y=11-(i*5)%4;B(x-.04,y+.8,z-.04,x+.04,14,z+.04,TR);B(x-.34,y,z-.34,x+.34,y+.8,z+.34,{all:'farol',emis:2.4});B(x-.4,y+.8,z-.4,x+.4,y+.95,z+.4,LA('#2a2436'));if(i%2)m.luz(x,y-1,z+.5,14)}m.luz(0,3,2,13);
 for(let i=0;i<220;i++){const a=r()*6.283,q=Math.sqrt(r())*14,x=Math.cos(a)*q,z=-3+Math.sin(a)*q*.8;if(alt(x,z)<-1)continue;B(x-.13,0,z-.13,x+.13,.04,z+.13,LA(RS[i%4],.05))}
 // el banco (respaldo detras)
 B(-1.7,.62,-.5,1.7,.78,.5,MC('#c87850'));for(let i=0;i<3;i++)B(-1.7,1.0+i*.36,-.62,1.7,1.24+i*.36,-.5,MC('#c87850'));for(const x of[-1.5,1.5]){B(x-.1,0,-.45,x+.1,.62,.45,LA('#2a2436'));B(x-.1,.6,-.66,x+.1,2.0,-.56,LA('#2a2436'))}
 // el poste del camino
 {const[X,,Z]=POSTE;B(X-.14,0,Z-.14,X+.14,3.6,Z+.14,TR);B(X-.35,3.6,Z-.35,X+.35,3.9,Z+.35,MC('#ffffff'))}
 for(const[x,z,h]of[[-22,-4,8],[20,-6,9],[-19,14,7],[23,12,8]])arbol(m,x,Math.max(-13,alt(x,z))+1,z,h,'#a8f088');for(let i=0;i<60;i++){const x=-22+r()*44,z=-4+r()*20;if(alt(x,z)<-1||Math.abs(x)<3&&z<3)continue;B(x-.05,0,z-.05,x+.05,.4,z+.05,HO());B(x-.16,.4,z-.16,x+.16,.66,z+.16,LA(VIV[i%8]))}
 return cierra(m,arr)}
// ===== EL CUARTO DE LA ABUELA ===== x -7..7, z -7..6; ventana en la pared del fondo (VEN); la cama a la derecha, con la cabeza al fondo; la comoda a la izquierda (el cajon y la libreta son piezas)
export const VEN=[-.6,3.4,2.0,5.8],COM=[-4.4,-5.6];
export function cuarto(arr){const m=new Mundo(34,26,34,-17,-2,-18),B=(...a)=>m.box(...a),PA={all:'papel',tint:'#c8a0e0'},PB={all:'papel',tint:'#b890d4'};
 for(let x=-7;x<7;x++)for(let z=-7;z<9;z++)m.set(x,-1,z,{all:'tablas',tint:(x+z)&1?'#d8a888':'#c89878'});for(let y=0;y<9;y++){for(let x=-8;x<8;x++){if(x>=-1&&x<4&&y>=2&&y<6)continue;m.set(x,y,-8,x&1?PA:PB)}for(let z=-7;z<9;z++)for(const x of[-8,7])m.set(x,y,z,z&1?PA:PB)}
 B(-8,0,-7,8,.7,-6.85,MC('#8a4a60'));for(const x of[-1.0,3.8])B(x-.15,1.8,-7.2,x+.35,6.3,-6.75,MC('#ffffff'));for(const y of[1.8,5.9])B(-1.2,y,-7.2,4.2,y+.35,-6.6,MC('#ffffff'));B(1.4,2,-7.1,1.6,6,-6.95,MC('#ffffff'));B(-1,3.9,-7.1,4,4.05,-6.95,MC('#ffffff'));for(const s of[-1.9,4.2])for(let k=0;k<4;k++)B(s+k*.26-.1,1.2,-6.8,s+k*.26+.16,6.8,-6.6-(k&1)*.1,LA(k&1?'#ff8ab8':'#ff9ec8'));B(-2.4,6.7,-6.85,5.4,6.95,-6.65,{all:'oro'});
 // la cama
 const TB=MC('#a86848');B(1.0,0,-6.4,4.6,3.0,-6.0,TB);B(1.0,3.0,-6.45,4.6,3.3,-5.95,MC('#c88860'));B(1.2,0,-6.0,4.4,1.0,-.6,TB);B(1.3,1.0,-6.0,4.3,1.35,-.7,LA('#ffffff'));B(1.9,1.35,-5.8,3.7,1.75,-4.7,LA('#f4f0ff'));B(1.0,0,-.7,4.6,1.7,-.35,TB);
 // mesilla con vela, silla y alfombra
 B(5.0,0,-6.2,6.6,1.5,-4.7,TB);B(5.6,1.5,-5.7,6.0,2.2,-5.3,LA('#ffffff'));B(5.7,2.2,-5.6,5.9,2.6,-5.4,BO('#ffc860',3));m.luz(5.8,3,-4.6,14);B(-3.4,0,-3.4,4.6,.05,4.6,LA('#e06a90'));B(-3.0,.05,-3.0,4.2,.07,4.2,LA('#ffd0e0'));
 // la comoda: tres cajones; el de arriba es una pieza
 const[X,Z]=COM;B(X-2,0,Z-1.1,X-1.8,3.2,Z+1.1,TB);B(X+1.8,0,Z-1.1,X+2,3.2,Z+1.1,TB);B(X-2,0,Z-1.1,X+2,3.2,Z-.95,TB);B(X-2.1,3.2,Z-1.2,X+2.1,3.45,Z+1.25,MC('#c88860'));for(const y of[.15,1.15]){B(X-1.75,y,Z-1,X+1.75,y+.9,Z+1.1,MC('#b87850'));for(const q of[-.8,.8])B(X+q-.18,y+.36,Z+1.1,X+q+.18,y+.56,Z+1.24,{all:'oro'})}B(X-1.8,2.05,Z-1,X+1.8,2.12,Z+1.1,TB);
 // encima: jarron con flores y fotos en la pared
 B(X-1.5,3.45,Z-.5,X-.9,4.2,Z+.1,LA('#58c0e8'));for(let i=0;i<6;i++)B(X-1.6+(i%3)*.3,4.2+(i>>1)*.2,Z-.5+(i&1)*.3,X-1.3+(i%3)*.3,4.55+(i>>1)*.2,Z-.2+(i&1)*.3,LA(VIV[i]));m.luz(-4,5,-3,13);m.luz(0,6,1,12);
 for(const[x,y,c]of[[-5.8,5.0,'#ffd23e'],[-4.2,5.6,'#ff9a3a'],[-2.8,4.8,'#58c0e8']]){B(x-.55,y,-6.98,x+.55,y+1.3,-6.86,MC('#c88860'));B(x-.42,y+.13,-6.9,x+.42,y+1.17,-6.8,LA(c));for(const q of[-.18,.18])B(x+q-.13,y+.3,-6.84,x+q+.13,y+.85,-6.76,LA('#f0c0a0'))}
 return cierra(m,arr)}
