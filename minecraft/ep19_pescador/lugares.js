// Los sitios de «El Pescador»: el pueblo de dia (con los hilos que bajan del cielo), el barco gigante que flota encima de las nubes, el cubo de los vecinos, el lago del pueblo con su embarcadero y el cuarto de Tuga.
import * as THREE from 'three';import {Mundo} from '../motor/mundo.js';import {matMundo} from '../motor/luz.js';import {rng} from '../motor/texturas.js';import {cuento,arbol} from '../ep11_ojos/lugares.js';import {icono} from '../ep14_palacio/sitios.js';
export {pueblo,CASA,FAS,TORRE,LADO} from '../ep17_circulo/lugares.js';
const LA=(c,e=0)=>({all:'lana',tint:c,emis:e}),PIE=c=>({all:'piedra',tint:c}),YE=(c,e=0)=>({all:'yeso',tint:c,emis:e}),MC=c=>({all:'tablasc',tint:c}),BO=(c,e=2.2)=>({all:'bombilla',tint:c,emis:e}),OR=(e=.12,c='#ffd050')=>({all:'oro',tint:c,emis:e}),PL=(c='#dfe6ff',e=.05)=>({all:'chapa',tint:c,emis:e}),TR={all:'tronco'},NG=LA('#2a2436'),VI=(e=.6)=>({all:'ventana',emis:e}),AG={all:'agua',tint:'#58b4f8',emis:.12};
const VIV=['#ff5a4a','#ffd23e','#3f9fe8','#5fc86a','#ff7ac0','#a070e8','#ff9a3a','#40c8c0'],HJ=['#7fd860','#6ccc58','#8ee070','#ff9ad0','#ffb868'],TEJ=['#ff6a5a','#4aa0f4','#ffd04a','#b07af4','#ff8ac8','#38c4c0','#ff9a4a'];
const cierra=(m,arr)=>{m.propagar();return{M:new THREE.Mesh(m.malla(),matMundo(arr)),luzEn:(x,y,z)=>m.luzEn(x,y,z)}};
const CE=(x,z)=>({all:'cesped',tint:(x*7+z*3+900)%5?'#8ad87a':'#9ce488'}),TI=YE('#c89468');
const casa_=(m,x,y,z,w,d,h,n)=>{cuento(m,x,y,z,w,d,h,[1,3,2,4,5,7,6,0,9,11,8,10][n%12]);const c=TEJ[(n*3+2)%7];for(let e=0;e<w/2+.6;e+=.5)m.box(x-.64+e,y+h+.04+e*1.1,z-.54,x+w+.64-e,y+h+.60+e*1.1,z+d+.64,LA(c,.03));icono((...a)=>m.box(...a),x+w/2,y+h+3.4,z+d/2,n,1)};
const flor=(B,r,x,z,y=0)=>{const c=VIV[r()*8|0];B(x-.04,y,z-.04,x+.04,y+.34,z+.04,LA('#5fae4a'));B(x-.13,y+.30,z-.13,x+.13,y+.50,z+.13,LA(c))};
// ===== LOS HILOS ===== un bosque de hilos con su anzuelo; g: grosor; sitios: [x,y del anzuelo,z,cebo 0..5]
export function hilos(arr,sitios,g=.05,alto=130){const m=new Mundo(1,1,1,0,0,0),B=(...a)=>m.box(...a),H=LA('#fff6d8',.35),AZ=PL('#c8d4f0',.12);
 for(const[x,y,z,c]of sitios){const k=Math.max(1,g/.07);B(x-g/2,y+.7*k,z-g/2,x+g/2,alto,z+g/2,H);B(x-.07*k,y,z-.07*k,x+.07*k,y+.7*k,z+.07*k,AZ);B(x-.07*k,y,z-.07*k,x+.42*k,y+.14*k,z+.07*k,AZ);B(x+.28*k,y,z-.07*k,x+.42*k,y+.36*k,z+.07*k,AZ);
  const X=x+.15*k,Y=y+.02,q=k*.9;if(c===0){B(X-.42*q,Y-.62*q,z-.08*q,X+.42*q,Y+.02*q,z+.08*q,OR(.3));B(X-.30*q,Y-.74*q,z-.08*q,X+.30*q,Y+.14*q,z+.08*q,OR(.3))}else if(c===1){B(X-.4*q,Y-.6*q,z-.4*q,X+.4*q,Y,z+.4*q,LA('#ff4a6a',.1));B(X-.42*q,Y-.6*q,z-.1*q,X+.42*q,Y+.03*q,z+.1*q,LA('#ffe060',.2));B(X-.1*q,Y-.6*q,z-.42*q,X+.1*q,Y+.03*q,z+.42*q,LA('#ffe060',.2))}else if(c===2){B(X-.16*q,Y-1.0*q,z-.16*q,X+.16*q,Y-.4*q,z+.16*q,LA('#e8a860'));B(X-.34*q,Y-.45*q,z-.34*q,X+.34*q,Y+.1*q,z+.34*q,LA(['#ff9ad0','#8ae0ff','#fff0a0'][(x*7|0)&1],.1))}else if(c===3){B(X-.5*q,Y-.4*q,z-.06*q,X+.5*q,Y,z+.06*q,LA('#5fc86a',.15));B(X-.14*q,Y-.32*q,z-.09*q,X+.14*q,Y-.08*q,z+.09*q,LA('#e8ffe0',.2))}else if(c===4){B(X-.35*q,Y-.7*q,z-.3*q,X+.35*q,Y,z+.3*q,LA('#c87a3a'));B(X-.35*q,Y-.95*q,z-.08*q,X-.1*q,Y-.6*q,z+.08*q,LA('#fff'))}}
 return new THREE.Mesh(m.malla(),matMundo(arr))}
// ===== EL BARCO ===== la cubierta esta a y=0 y va a lo largo de x (de -62 a 62); la borda de delante, a z=+20; las nubes, a y=-8. El Pescador se sienta en SENT mirando a +z; el cubo va en CUBO, la regla en REGLA
export const SENT=[0,4.4,-9],CUBO=[-15.5,0,5],REGLA=[7,.0,9],MASTIL=[25,0,-8],ANCHO=x=>21*Math.sqrt(Math.max(0,1-Math.pow(Math.abs(x)/63,3.4)));
export function barco(arr){const m=new Mundo(220,92,180,-110,-17,-90),B=(...a)=>m.box(...a),r=rng(23);
 const bu=(x,z)=>-10+Math.round(1.7*Math.sin(x*.13+1)*Math.cos(z*.11)+1.3*Math.sin(x*.29+z*.21)+1.2*Math.cos(z*.31-x*.08)+(((x*7+z*13+9000)%11)===0?1:0));
 for(let x=-110;x<110;x++)for(let z=-90;z<90;z++){const w=ANCHO(x+.5),a=Math.abs(z+.5),h=bu(x,z);if(a>w-1)for(let y=Math.max(-17,h-3);y<=h;y++)m.set(x,y,z,LA(y===h&&(x*3+z*5+900)%4?'#ffffff':'#e6eeff',.10));
  if(w<=0)continue;for(let y=-14;y<0;y++){const q=w-Math.pow(Math.max(0,-y-2)/12,2)*7;if(a<q&&(a>=q-1.6||y>=-1))m.set(x,y,z,y===-1?MC(((z>>1)&1)?'#c8905a':'#b87e4c'):y===-3?OR(.05,'#e8b050'):MC((y&1)?'#8a5230':'#9a6038'))}
  if(a<w&&a>=w-1){m.set(x,2,z,MC('#a86a3c'));if((x+300)%4===0){m.set(x,0,z,MC('#8a5230'));m.set(x,1,z,MC('#8a5230'))}}}
 // la caja donde se sienta, y otras de carga
 B(-6.5,0,-14,6.5,4.4,-4.5,MC('#a8743e'));for(const x of[-6.6,-.5,5.6])B(x,0,-14.1,x+1.0,4.5,-4.4,MC('#7a4a28'));for(const[x,z,s,c]of[[-34,-10,6,'#b07a44'],[-33,-10,4.4,'#a06a3a'],[41,9,5,'#b07a44'],[36,-14,4,'#a06a3a']]){B(x-s/2,0,z-s/2,x+s/2,s,z+s/2,MC(c));B(x-s/2-.1,s*.42,z-s/2-.1,x+s/2+.1,s*.58,z+s/2+.1,MC('#6a4022'))}
 // barriles y un rollo de hilo
 for(const[x,z]of[[-26,12],[-28.5,9],[33,13]]){for(const[y,R]of[[0,1.7],[1.4,2.0],[2.8,2.0],[4.2,1.7]]){B(x-R,y,z-R*.6,x+R,y+1.4,z+R*.6,MC('#96602f'));B(x-R*.6,y,z-R,x+R*.6,y+1.4,z+R,MC('#96602f'))}B(x-2.05,1.2,z-1.3,x+2.05,1.6,z+1.3,PL('#8a94a8'));B(x-1.3,1.2,z-2.05,x+1.3,1.6,z+2.05,PL('#8a94a8'))}
 // la caja de los cebos, abierta: todo lo que la gente quiere, en gigante
 {const X=17.5,Z=1.5;B(X-4,0,Z-2.6,X+4,3,Z+2.6,MC('#3f7fb8'));B(X-4.2,2.6,Z-2.8,X+4.2,3.1,Z+2.8,OR(.1));B(X-4,3,Z-3.6,X+4,7.4,Z-2.8,MC('#3a74aa'));B(X-3.4,3.6,Z-2.9,X+3.4,6.8,Z-2.6,LA('#fff0d0'));for(let i=0;i<16;i++){const x=X-3.4+r()*6.4,z=Z-2+r()*3.6,y=2.8+r()*.8;B(x-.6,y,z-.6,x+.6,y+.35,z+.6,OR(.25))}B(X-2.6,3.2,Z-.6,X-1.2,4.8,Z+.8,LA('#ff4a6a',.1));B(X-2.7,3.2,Z-.1,X-1.1,4.9,Z+.3,LA('#ffe060',.2));B(X+1.2,3.2,Z-.8,X+3,3.9,Z+1.0,LA('#c8784a'));B(X-.2,3.3,Z+.2,X+.8,5.0,Z+1.2,LA('#7ae0ff',.1))}
 // el mastil, las vergas, la vela con remiendos, la cofa y las jarcias
 {const[X,,Z]=MASTIL;for(let y=0;y<66;y+=6)B(X-1.5+y*.012,y,Z-1.5+y*.012,X+1.5-y*.012,y+6,Z+1.5-y*.012,MC(y%12?'#9a6236':'#8a5630'));for(const[y,w]of[[50,17],[17,20]])B(X-w,y,Z+1.2,X+w,y+1.3,Z+2.5,MC('#7a4826'));
  for(let i=0;i<16;i++)for(let j=0;j<16;j++){const x=X-17+i*2.15,y=18.6+j*2.0,b=2.6*Math.sin((j+.5)/16*Math.PI)*Math.sin((i+.5)/16*Math.PI),k=(i*7+j*5)%23;B(x,y,Z+1.6+b,x+2.18,y+2.03,Z+2.1+b,LA(k===4?'#ff9a8a':k===11?'#8ac8f0':k===17?'#ffe08a':(i+j)&1?'#fff4e0':'#f6e8d0',.05))}
  B(X-3.4,55,Z-3.4,X+3.4,55.8,Z+3.4,MC('#8a5630'));for(const s of[-1,1]){B(X+s*3.4-.3,55.8,Z-3.4,X+s*3.4+.3,58,Z+3.4,MC('#a86a3c'));B(X-3.4,55.8,Z+s*3.4-.3,X+3.4,58,Z+s*3.4+.3,MC('#a86a3c'))}B(X-.3,66,Z-.3,X+.3,71,Z+.3,OR(.1));for(let i=0;i<6;i++)B(X+.3+i,68-(i%2)*.3,Z-.1,X+1.3+i,70.6-i*.25-(i%2)*.3,Z+.1,LA('#ff4a5a',.1));
  for(const[a,b]of[[60,1],[-52,-1]])for(let i=0;i<54;i++){const u=i/54;B(X+(a-X)*u-.16,58*(1-u)+1.5*u,Z-.16,X+(a-X)*(u+.022)+.16,58*(1-u)+1.5*u+1.0,Z+.16,LA('#e8d0a0'))}}
 // el camarote de popa, con sus faroles
 {const x0=-59,x1=-43;B(x0,0,-13,x1,11,13,MC('#a86a3c'));B(x0-1,11,-14.5,x1+1.5,12.2,14.5,MC('#7a4826'));B(x1,0,-2,x1+.3,7,2,MC('#5a3418'));for(const z of[-9,5.5])B(x1,3.5,z,x1+.3,8,z+4,VI(1.1));for(let i=0;i<5;i++)B(x0+1+i*3.0,3.6,12.9,x0+2.9+i*3.0,7.4,13.3,VI(1.1));for(const z of[-14,13]){B(x1,12,z-.2,x1+.4,16,z+.2,NG);B(x1-.9,14,z-1,x1+1.1,16.4,z+1,BO('#ffc060',2.4))}}
 // el bauprés
 for(let i=0;i<20;i++)B(56+i*1.0,1+i*.45,-.7,57.2+i*1.0,2.4+i*.45,.7,MC('#8a5630'));
 // las cañas de la borda, cada una con su hilo, que se mete en las nubes
 for(let i=0;i<13;i++){const x=-38+i*6.4;if(Math.abs(x)<4)continue;const z=ANCHO(x);for(let k=0;k<8;k++)B(x-.22,2.4+k*.9,z-1+k*1.1,x+.22,3.5+k*.9,z+.4+k*1.1,MC('#c8a050'));B(x-.1,-17,z+7.6,x+.1,9.4,z+7.8,LA('#fff6d8',.3))}
 for(const x of[-40,-20,0,20,40])for(const z of[-10,10])m.luz(x,6,z,14);return cierra(m,arr)}
// el cubo (origen: el centro del fondo): radio RC, alto HC; dentro, un poco de agua
export const RC=8,HC=8.6;
export function cubo(arr){const m=new Mundo(22,14,22,-11,-1,-11),B=(...a)=>m.box(...a),n=34;for(let i=0;i<n;i++){const a=i/n*6.283,x=Math.cos(a)*RC,z=Math.sin(a)*RC,w=.80;B(x-w,0,z-w,x+w,HC+(i%3)*.12,z+w,MC(['#c89050','#b88044','#d09c5c'][i%3]));for(const y of[1.4,6.2])B(x-w-.12,y,z-w-.12,x+w+.12,y+.8,z+w+.12,PL('#8a94a8'))}
 for(let x=-8;x<8;x++)for(let z=-8;z<8;z++)if(Math.hypot(x+.5,z+.5)<RC-.2){B(x,0,z,x+1,.3,z+1,MC('#a87440'));B(x,.3,z,x+1,.62,z+1,AG)}for(const s of[-1,1])B(s*(RC+.9)-.5,HC-1.2,-.7,s*(RC+.9)+.5,HC+1.2,.7,PL('#aab4c8'));m.luz(0,3,0,15);m.luz(4,3,4,14);m.luz(-4,3,-4,14);m.luz(4,3,-4,14);m.luz(-4,3,4,14);return cierra(m,arr)}
// los cientos de vecinos del cubo: muñecos de cajas, de pie en el agua, por anillos; dejan libre el centro
export function gentio(arr){const m=new Mundo(1,1,1,0,0,0),B=(...a)=>m.box(...a),r=rng(5),PI_=['#f0c09a','#d89a70','#a86a44','#ffd8b8'],PE=['#4a2a1a','#e8a030','#d85a2a','#2a2430','#ff7ac0','#8a8aa0'];
 for(const[R,n]of[[7.0,30],[5.8,24],[4.7,18]])for(let i=0;i<n;i++){const a=(i+r()*.4)/n*6.283+R,x=Math.cos(a)*R,z=Math.sin(a)*R,h=.55+r()*.25,p=PI_[r()*4|0],c=VIV[r()*8|0],q=PE[r()*6|0];B(x-.34,.4,z-.34,x+.34,h+1.0,z+.34,LA(c));B(x-.33,h+1.0,z-.33,x+.33,h+1.66,z+.33,YE(p));B(x-.36,h+1.5,z-.36,x+.36,h+1.86,z+.36,LA(q));
  const ux=-Math.cos(a),uz=-Math.sin(a);for(const s of[-1,1]){const X=x+ux*.33-uz*s*.15,Z=z+uz*.33+ux*s*.15;B(X-.08,h+1.20,Z-.08,X+.08,h+1.40,Z+.08,LA('#ffffff',.2));B(X+ux*.05-.045,h+1.24,Z+uz*.05-.045,X+ux*.05+.045,h+1.36,Z+uz*.05+.045,LA('#1a1020'))}}
 return new THREE.Mesh(m.malla(),matMundo(arr))}
// ===== EL LAGO ===== centro en (0,0), radio RL; el agua, a y=0; el embarcadero llega desde +z hasta MUE
export const RL=25,MUE=[0,.55,13];
export function lago(arr){const m=new Mundo(140,60,140,-70,-4,-70),B=(...a)=>m.box(...a),r=rng(31);
 for(let x=-70;x<70;x++)for(let z=-70;z<70;z++){const d=Math.hypot(x+.5,(z+.5)*1.04),a=Math.atan2(z,x),R=RL+1.4*Math.sin(a*5)+1.0*Math.sin(a*3+1),h=d>50?Math.min(20,((d-50)/2.6|0)*2):0;for(let y=-4;y<Math.max(h,0);y++)m.set(x,y,z,d<R&&y===-1?AG:d<R+2.2&&y===-1?{all:'arena',tint:'#ffe8b8'}:y===Math.max(h,0)-1?(Math.abs(d-33)<1.8&&!h?{all:'losa',tint:(x+z)&1?'#ffe6c8':'#f4d4b4'}:h>12?PIE((x*3+z*5+900)%5?'#b8a8d8':'#a898cc'):CE(x,z)):TI)}
 // embarcadero, con sus postes, un farol y una barca
 for(let i=0;i<20;i++)B(-2,.25,12.6+i*.98,2,.55,13.5+i*.98,MC(i&1?'#c88f58':'#b87e4a'));for(let i=0;i<6;i++)for(const s of[-1,1])B(s*1.95-.2,-1.2,13+i*3.6-.2,s*1.95+.2,1.2,13+i*3.6+.2,MC('#8a5630'));B(-2.2,1.2,30.8,-1.9,4.2,31.1,NG);B(-2.45,4.2,30.55,-1.65,5.1,31.35,{all:'farol',emis:1.8});
 B(-8.5,-.15,8,-5.5,.2,14.5,MC('#ff7a5a'));for(const s of[-1,1])B(-7+s*1.5-.15,.0,8,-7+s*1.5+.15,.85,14.5,MC('#ff7a5a'));B(-8.6,0,7.8,-5.4,.85,8.1,MC('#ff7a5a'));B(-8.6,0,14.4,-5.4,.85,14.7,MC('#ff7a5a'));B(-8.4,.5,10.8,-5.6,.65,11.6,MC('#fff0d8'));
 // nenufares y juncos
 for(let i=0;i<16;i++){const a=r()*6.283,R=8+r()*13,x=Math.cos(a)*R,z=Math.sin(a)*R;if(Math.abs(x)<4&&z>4)continue;B(x-.7,-.02,z-.7,x+.7,.05,z+.7,LA('#4fc05a'));if(i%2)B(x-.25,.05,z-.25,x+.25,.4,z+.25,LA('#ff9ad0',.1))}for(let i=0;i<60;i++){const a=r()*6.283,R=RL+.3+r()*1.6,x=Math.cos(a)*R,z=Math.sin(a)*R;if(Math.abs(x)<4&&z>0)continue;B(x-.07,0,z-.07,x+.07,1.2+r()*.9,z+.07,LA('#5fae4a'));B(x-.11,1.4,z-.11,x+.11,1.9,z+.11,LA('#a0622e'))}
 // las casas alrededor
 let n=0;for(let i=0;i<21;i++){const a=i/21*6.283+.15,R=41+(i&1)*2.5,x=Math.cos(a)*R,z=Math.sin(a)*R;if(z>0&&Math.abs(x)<7)continue;casa_(m,x-3.5|0,0,z-3|0,7,6,6+(i*3)%5,n++);}
 {const X=9,z=-52;for(let y=0;y<32;y++)for(let x=-4;x<4;x++)for(let q=0;q<6;q++)if(x===-4||x===3||!q||q===5)m.set(X+x,y,z+q,YE(y%6===5?'#c8a0f0':'#fff0dc'));for(let i=0;i<11;i++)B(X-4.8+i*.42,32+i*.9,z-.8+i*.3,X+4.8-i*.42,32.95+i*.9,z+6.8-i*.3,LA(i&1?'#a070e8':'#8a5ad8'))}
 for(let i=0;i<64;i++){const a=r()*6.283,R=i%3?51+r()*14:29.5+r()*1.4,x=Math.max(-68,Math.min(68,Math.cos(a)*R)),z=Math.max(-68,Math.min(68,Math.sin(a)*R));if(z>0&&Math.abs(x)<6)continue;const d=Math.hypot(x,z);arbol(m,x,d>50?Math.min(20,((d-50)/2.6|0)*2):0,z,5+r()*4,HJ[i%5])}for(let i=0;i<220;i++){const a=r()*6.283,R=28+r()*9;flor(B,r,Math.cos(a)*R,Math.sin(a)*R)}
 for(let i=0;i<14;i++){const a=i/14*6.283,x=Math.cos(a)*30.4,z=Math.sin(a)*30.4;if(z>0&&Math.abs(x)<5)continue;B(x-.12,0,z-.12,x+.12,3.6,z+.12,NG);B(x-.34,3.6,z-.34,x+.34,4.3,z+.34,{all:'farol',emis:1.8});m.luz(x,4,z,14)}m.luz(1.9,5,12.9,14);
 return cierra(m,arr)}
// ===== EL CUARTO DE TUGA ===== la ventana, en la pared de atras (z=-5): de VEN[0] a VEN[1]
export const VEN=[-1.9,1.9,1.5,4.7],CAL=[-4.0,3.7,-4.93],CAMA=[-3.1,-1.4];
export function cuarto(arr){const m=new Mundo(60,34,60,-30,-3,-48),B=(...a)=>m.box(...a),r=rng(12);
 for(let x=-30;x<30;x++)for(let z=-48;z<-6;z++)m.set(x,-1,z,Math.abs(z+13)<3?{all:'losa',tint:'#ffe6c8'}:CE(x,z));let n=2;for(let i=0;i<6;i++)casa_(m,-27+i*9,0,-27-(i&1)*3,7,6,6+(i*2)%4,n++);for(let i=0;i<9;i++)if(i!==4)arbol(m,-26+i*6.4+(i>4?3:-3),0,-18.5-(i&1)*2,4.5,HJ[i%5]);
 for(let x=-5;x<5;x++)for(let z=-5;z<6;z++){m.set(x,-1,z,MC((x+20)&1?'#d8a46a':'#cc9860'));m.set(x,6,z,YE('#fff4e0'))}
 const P=(x,y,z)=>m.set(x,y,z,y<1?MC('#fff0d8'):{all:'papel',tint:(x+z+40)&1?'#7ac8d8':'#8ad4e0'});for(let y=0;y<6;y++){for(let z=-6;z<6;z++){P(-6,y,z);P(5,y,z)}for(let x=-6;x<6;x++){P(x,y,6);if(!(x>=-2&&x<2&&y>=1&&y<5))P(x,y,-6)}}
 // el marco, el alfeizar y las cortinas
 for(const x of[-2.1,1.9])B(x,1.2,-5.15,x+.22,5,-4.8,MC('#fff0d8'));B(-2.2,4.8,-5.15,2.2,5.05,-4.75,MC('#fff0d8'));B(-2.3,.95,-5.2,2.3,1.2,-4.5,MC('#fff0d8'));for(let i=0;i<5;i++)for(const s of[-1,1])B(s*(2.0+i*.24)-.13,.6,-4.8+(i&1)*.1,s*(2.0+i*.24)+.13,5.2,-4.6+(i&1)*.1,LA(i&1?'#ff9a4a':'#ffb060'));B(-3.4,5.2,-4.8,3.4,5.35,-4.65,OR(.1));
 // la cama, la mesilla con lampara, la alfombra y los estantes
 {const[X,Z]=CAMA;B(X-1.5,0,Z-2.6,X+1.5,.55,Z+2.6,MC('#a8683a'));B(X-1.42,.55,Z-2.5,X+1.42,.95,Z+2.5,LA('#ffffff'));B(X-1.5,.75,Z-1.2,X+1.5,1.08,Z+2.62,LA('#58c890'));for(let i=0;i<5;i++)B(X-1.52,.8,Z-.8+i*.75,X+1.52,1.1,Z-.5+i*.75,LA('#ffe08a'));B(X-1.0,.95,Z-2.4,X+1.0,1.25,Z-1.5,LA('#fff8e8'));B(X-1.55,0,Z-2.8,X+1.55,1.9,Z-2.55,MC('#8a5630'));}
 B(-1.3,0,-4.4,-.4,1.0,-3.6,MC('#a8683a'));B(-1.0,1.0,-4.1,-.7,1.4,-3.8,OR(.1));B(-1.2,1.4,-4.3,-.5,2.0,-3.6,BO('#ffd890',1.6));for(let x=-1;x<3;x++)for(let z=-2;z<2;z++)B(x,0,z,x+1,.05,z+1,LA((x+z)&1?'#ff7a6a':'#ffe0c0'));B(4.4,2.4,-1.5,5,2.6,2.5,MC('#a8683a'));for(let i=0;i<9;i++)B(4.5,2.6,-1.4+i*.42,4.95,3.3+(i%3)*.15,-1.08+i*.42,LA(VIV[i%8]));B(2.6,0,-4.6,4.6,1.5,-3.4,MC('#b87848'));B(3.0,1.5,-4.3,3.7,1.95,-3.8,LA('#58c890'));
 m.luz(0,4,0,14);m.luz(0,3,-4,13);m.luz(-3,3,2,13);m.luz(3,3,2,13);return cierra(m,arr)}
