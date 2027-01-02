// Los sitios de «El círculo»: el pueblo entero con su carretera cuadrada (la fuente, la pastelería con forma de tarta, la panadería y la casa de Tuga), el parque redondo, la montaña y el descampado del columpio viejo, detrás del colegio.
import * as THREE from 'three';import {Mundo} from '../motor/mundo.js';import {matMundo} from '../motor/luz.js';import {rng} from '../motor/texturas.js';import {cuento,arbol} from '../ep11_ojos/lugares.js';import {icono} from '../ep14_palacio/sitios.js';
const TJ_=[1,3,2,4,5,7,6,0,9,3,11,2,13,8,5,1,15,10,4,7,12,17,14,3]; // para que los tejados vecinos no salgan del mismo color
const LA=(c,e=0)=>({all:'lana',tint:c,emis:e}),PIE=c=>({all:'piedra',tint:c}),YE=(c,e=0)=>({all:'yeso',tint:c,emis:e}),MC=c=>({all:'tablasc',tint:c}),BO=(c,e=2.2)=>({all:'bombilla',tint:c,emis:e}),HO=c=>({all:'hojas',tint:c}),TR={all:'tronco'},TE=c=>({all:'teja',tint:c}),FA={all:'farol',emis:1.6},NG=LA('#2a2436'),VI=(e=.6)=>({all:'ventana',emis:e}),AG={all:'agua',tint:'#6ac0ff',emis:.10};
const VIV=['#ff5a4a','#ffd23e','#3f9fe8','#5fc86a','#ff7ac0','#a070e8','#ff9a3a','#40c8c0'],HJ=['#7fd860','#6ccc58','#8ee070','#ff9ad0','#ffb868'];
const TEJ=['#ff6a5a','#4aa0f4','#ffd04a','#b07af4','#ff8ac8','#38c4c0','#ff9a4a'];
// la casa de cuento, con el tejado de un color vivo que se distingue desde el aire
const casa_=(m,x,y,z,w,d,h,n)=>{cuento(m,x,y,z,w,d,h,TJ_[n%24]);const c=TEJ[TJ_[(n+5)%24]%7];for(let e=0;e<w/2+.6;e+=.5)m.box(x-.64+e,y+h+.04+e*1.1,z-.54,x+w+.64-e,y+h+.60+e*1.1,z+d+.64,LA(c,.03))};
const cierra=(m,arr)=>{m.propagar();return{M:new THREE.Mesh(m.malla(),matMundo(arr)),luzEn:(x,y,z)=>m.luzEn(x,y,z)}};
const CE=(x,z)=>({all:'cesped',tint:(x*7+z*3+900)%5?'#8ad87a':'#9ce488'}),TI=YE('#c89468');
const flor=(B,r,x,z,y=0)=>{const c=VIV[r()*8|0];B(x-.04,y,z-.04,x+.04,y+.34,z+.04,LA('#5fae4a'));B(x-.13,y+.30,z-.13,x+.13,y+.50,z+.13,LA(c));B(x-.05,y+.46,z-.05,x+.05,y+.55,z+.05,LA('#fff2a0'))};
const farola=(m,x,z,s,h=4)=>{const B=(...a)=>m.box(...a);B(x-.12,0,z-.12,x+.12,h+.9,z+.12,NG);B(x-.32,0,z-.32,x+.32,.4,z+.32,NG);B(Math.min(x,x+s),h+.75,z-.07,Math.max(x,x+s),h+.9,z+.07,NG);const X=x+s;B(X-.3,h,z-.3,X+.3,h+.62,z+.3,FA);B(X-.4,h+.62,z-.4,X+.4,h+.8,z+.4,NG)};
const macetas=(B,r,x0,x1,z)=>{for(let e=0;e<(x1-x0)/.38;e++)B(x0+e*.38,1.35,z,x0+e*.38+.28,1.7+r()*.15,z+.4,LA(VIV[(e+(x0|0)+40)%8]))};
const COCHE=['#ff5a4a','#40b8ff','#ffd23e','#5fc86a','#ff7ac0'];
const coche=(B,x,z,c,l=1)=>{const w=l?1.0:1.9,d=l?1.9:1.0;B(x-w,.30,z-d,x+w,1.05,z+d,LA(c));B(x-w*.82,1.05,z-d*.55,x+w*.82,1.75,z+d*.55,LA('#bfe8ff'));B(x-w*.86,1.75,z-d*.58,x+w*.86,1.9,z+d*.58,LA(c));for(const a of[-1,1])for(const b of[-1,1])B(x+a*w-.12-(l?0:.25),0,z+b*d*(l?.62:1)-(l?.32:.12),x+a*w+.12+(l?0:.25),.62,z+b*d*(l?.62:1)+(l?.32:.12),NG)};
// ===== EL PUEBLO ===== carretera cuadrada de centro |x| o |z| = LADO y ancho 7; dentro, la plaza de la fuente (0,0), la torre (TORRE), la tarta en TARTA; la panaderia y la casa de Tuga en la calle del sur, mirando a +z (fachada en z=FAS); el colegio en la del norte; el parque, la mancha verde del noroeste
export const LADO=40,FAS=35,PANAD=9,CASA=-20,TARTA=[17,-15],TORRE=[0,21.5,-22.6],MARCA=[17,-40];
export function pueblo(arr,o={}){const HJ_=o.hj||HJ,CE_=o.ce||CE;const m=new Mundo(148,66,148,-74,-3,-74),B=(...a)=>m.box(...a),r=rng(41),AS={all:'losa',tint:'#a49ac8'},AS2={all:'losa',tint:'#988ebe'},AD={all:'adoquin',tint:'#e0d0ec'},AD2={all:'adoquin',tint:'#ccb8de'},L1={all:'losa',tint:'#ffe6c8'},L2={all:'losa',tint:'#f4d0b0'};
 for(let x=-74;x<74;x++)for(let z=-74;z<74;z++){const X=x+.5,Z=z+.5;if(o.hueco&&Math.hypot(X,Z)<o.hueco)continue;const a=Math.max(Math.abs(X),Math.abs(Z)),h=a>57?Math.min(16,((a-57)/3|0)*2+(Z<-57&&a>62?4:0)):0,d=Math.abs(a-LADO)<3.5?((x+z)&1?AS:AS2):Math.abs(a-LADO)<5?((x*3+z*5+900)%6?AD:AD2):a<11?((x+z)&1?L1:L2):(Math.abs(X)<3||Math.abs(Z)<3)&&a<LADO?((x*3+z*5+900)%6?AD:AD2):CE_(x,z);for(let y=-3;y<h;y++)m.set(x,y,z,y===h-1?d:TI)}
 // raya blanca de la carretera
 for(let i=-36;i<37;i+=3)for(const s of[-1,1]){B(i-.7,0,s*LADO-.1,i+.7,.02,s*LADO+.1,LA('#fff6ee'));B(s*LADO-.1,0,i-.7,s*LADO+.1,.02,i+.7,LA('#fff6ee'))}
 o.extra?.(m,B,r);
 // la fuente: tres platos, con el agua cayendo
 if(!o.hueco&&!o.sinfuente){for(let x=-6;x<6;x++)for(let z=-6;z<6;z++){const d=Math.hypot(x+.5,z+.5);if(d<5.2&&d>=4.1)m.set(x,0,z,PIE('#fff2e0'));else if(d<4.1)B(x,0,z,x+1,.62,z+1,AG)}for(const[y,w]of[[2.6,2.6],[4.6,1.5]]){B(-w,y,-w*.6,w,y+.4,w*.6,PIE('#ffe8d0'));B(-w*.6,y,-w,w*.6,y+.4,w,PIE('#ffe8d0'));B(-w*.8,y+.4,-w*.45,w*.8,y+.5,w*.45,AG);for(let i=0;i<10;i++){const a=i*.628;B(Math.cos(a)*w-.10,.6,Math.sin(a)*w-.10,Math.cos(a)*w+.10,y+.2,Math.sin(a)*w+.10,{all:'agua',tint:'#b8e8ff',emis:.25})}}B(-.7,0,-.7,.7,4.8,.7,PIE('#ffe0c0'));B(-.35,5,-.35,.35,6.6,.35,PIE('#ffe0c0'));B(-.6,6.6,-.6,.6,7.6,.6,{all:'oro',emis:.2})}
 for(const s of[-1,1])for(const q of[-1,1]){B(s*8-.9,0,q*8-.9,s*8+.9,.7,q*8+.9,PIE('#fff2e0'));for(let i=0;i<9;i++)flor(B,r,s*8-.6+r()*1.2,q*8-.6+r()*1.2,.7);farola(m,s*10.4,q*5.4,-s,4.4)}
 // la pasteleria: una tarta de tres pisos
 {const[X,Z]=TARTA,PI_=[[7.4,0,5,'#ffd8ec','#ff5a9a'],[5.4,5,4.4,'#fff2d8','#ff9ac8'],[3.4,9.4,3.6,'#ffd8ec','#ff5a9a']];for(const[R,y0,h,c,g]of PI_)for(let a=-8;a<8;a++)for(let b=-8;b<8;b++){const d=Math.hypot(a+.5,b+.5);if(d>R)continue;B(X+a,y0,Z+b,X+a+1,y0+h-.8,Z+b+1,YE(c));const go=d>R-1.2?(((a*5+b*3+99)%4)*.5):0;B(X+a-.1,y0+h-.8-go,Z+b-.1,X+a+1.1,y0+h,Z+b+1.1,LA(g))}
  for(const[R,y0,h]of PI_){const n=R*2.6|0;for(let i=0;i<n;i++){const a=i/n*6.283;B(X+Math.cos(a)*(R-.5)-.42,y0+h,Z+Math.sin(a)*(R-.5)-.42,X+Math.cos(a)*(R-.5)+.42,y0+h+.7,Z+Math.sin(a)*(R-.5)+.42,LA('#ffffff'))}}
  B(X-1.2,13,Z-1.2,X+1.2,15.2,Z+1.2,LA('#ff2a3a'));B(X-.1,15.2,Z-.1,X+.1,16.8,Z+.1,LA('#5fae4a'));B(X+.1,16.3,Z-.3,X+1.1,16.8,Z+.3,LA('#6fce5a'));for(let i=0;i<5;i++){const a=i*1.256+.6;B(X+Math.cos(a)*4.4-.18,9.4,Z+Math.sin(a)*4.4-.18,X+Math.cos(a)*4.4+.18,11.2,Z+Math.sin(a)*4.4+.18,LA(VIV[i]));B(X+Math.cos(a)*4.4-.14,11.2,Z+Math.sin(a)*4.4-.14,X+Math.cos(a)*4.4+.14,11.7,Z+Math.sin(a)*4.4+.14,BO('#ffd070',2.4))}
  B(X-1.2,0,Z+7,X+1.2,3.2,Z+7.5,MC('#8a4a2a'));B(X-1.5,0,Z+6.9,X-1.2,3.5,Z+7.6,LA('#fff'));B(X+1.2,0,Z+6.9,X+1.5,3.5,Z+7.6,LA('#fff'));B(X-1.5,3.2,Z+6.9,X+1.5,3.5,Z+7.6,LA('#fff'));for(let i=0;i<7;i++)B(X-2.1+i*.6,3.5,Z+7,X-1.5+i*.6,3.8,Z+9,LA(i&1?'#fff':'#ff5a9a'));for(const s of[-1,1])B(X+s*4-1,1.2,Z+5.9,X+s*4+1,2.9,Z+6.3,VI(1))}
 // la torre
 {const z=-29;for(let y=0;y<28;y++)for(let x=-4;x<4;x++)for(let q=0;q<6;q++)if(x===-4||x===3||!q||q===5)m.set(x,y,z+q,YE(y%6===5?'#c8a0f0':'#fff0dc'));for(let i=0;i<11;i++)B(-4.8+i*.42,28+i*.9,z-.8+i*.3,4.8-i*.42,28.95+i*.9,z+6.8-i*.3,TE(i&1?'#a070e8':'#8a5ad8'));B(-.18,37.5,z+2.8,.18,40.5,z+3.2,{all:'oro'})}
 // casas: hilera de dentro (mirando a la carretera) y de fuera
 let n=0;const H=[7,9,6,8,7,10,8,6,9,7],deco=(X,s,z)=>{for(let k=0;k<2;k++){const q=z+1+k*3;B(X-.14,1.4,q,X+.14,3.0,q+1.4,VI());B(X-.35,1.0,q-.1,X+.35,1.35,q+1.5,MC('#c87850'));for(let e=0;e<4;e++)B(X-.25,1.35,q+e*.38,X+.25,1.7+r()*.15,q+e*.38+.28,LA(VIV[(e+n)%8]))}};
 for(let i=0;i<8;i++){const t=-34+i*8.6|0,h=H[i];if(Math.abs(t+3.5)<6)continue; // las calles de la plaza
  for(const s of[-1,1]){const x=s>0?28:-35;casa_(m,x,0,t,7,6,h,n);icono(B,x+3.5,h+3.4,t+3,n,1);deco(s>0?35:-35,s,t);n++}
  if(Math.abs(t+3-PANAD)>7&&Math.abs(t+3-CASA)>7&&Math.abs(t)<26){cuento(m,t,0,29,7,6,H[(i+3)%10],n);icono(B,t+3.5,H[(i+3)%10]+3.4,32,n,1);n++}}
 for(let i=0;i<11;i++){const t=-50+i*9.4|0,h=H[(i+5)%10];for(const s of[-1,1]){const x=s>0?46:-53;casa_(m,x,0,t,7,6,h,n);icono(B,x+3.5,h+3.4,t+3,n,1);deco(s>0?46:-46,-s,t);n++}if(Math.abs(t)<44){if(!o.despejado){cuento(m,t,0,47,7,6,H[(i+2)%10],n);icono(B,t+3.5,H[(i+2)%10]+3.4,50,n,1);for(let k=0;k<2;k++)B(t+1+k*3,1.4,46.85,t+2.4+k*3,3.0,47.1,VI())}n++;if(Math.abs(t+3-MARCA[0])>16){cuento(m,t,0,-53,7,6,H[(i+7)%10],n);icono(B,t+3.5,H[(i+7)%10]+3.4,-50,n,1);n++}}}
 // barrio de dentro: casitas entre la plaza y la carretera
 for(const[x,z]of[[-26,14],[-17,14],[-26,22],[-16,23],[14,14],[22,16],[14,23],[22,24],[5,-34],[22,-27]]){const h=6+(n*3)%4;casa_(m,x,0,z-3,6,5,h,n);icono(B,x+3,h+3.4,z,n,.9);n++}
 // el parque de lejos
 for(let i=0;i<16;i++)arbol(m,-26+r()*15,0,-27+r()*15,5+r()*3,HJ_[i%5]);for(let x=-22;x<-16;x++)for(let z=-22;z<-17;z++)B(x,0,z,x+1,.08,z+1,AG);
 // el colegio
 {const X=8,Z=-35;B(X,0,Z,X+18,8,Z+6,YE('#ffcf70'));B(X-.3,8,Z-.3,X+18.3,8.6,Z+6.3,YE('#ff7a5a'));for(let i=0;i<6;i++)for(const y of[1.4,4.8])for(const q of[Z-.12,Z+5.95])B(X+1+i*2.9,y,q,X+2.7+i*2.9,y+1.9,q+.17,VI());for(let i=0;i<5;i++)B(X+6+i*.6,8.6+i*.9,Z+1,X+12-i*.6,9.5+i*.9,Z+5,YE('#ff7a5a'));B(X+8.9,13,Z+2.8,X+9.1,16,Z+3.2,NG);B(X+9.1,14.6,Z+2.9,X+10.8,15.8,Z+3.1,LA('#ff4a6a'))}
 // el columpio de lejos
 {const[x]=MARCA,z=-47;for(const s of[-1.8,1.8])B(x+s-.12,0,z-.12,x+s+.12,3.4,z+.12,LA('#ff5a4a'));B(x-1.9,3.4,z-.12,x+1.9,3.6,z+.12,LA('#ff5a4a'))}
 // la panaderia, con su pan gigante
 {const X=PANAD,z=FAS;B(X-5,0,z-6,X+5,7,z,YE('#ffe0b0'));B(X-3.9,.9,z-.05,X-1.3,3.9,z+.12,VI(1.1));B(X+1.3,.9,z-.05,X+3.9,3.9,z+.12,VI(1.1));for(let i=0;i<6;i++)B(X-3.7+(i%3)*.8,1.0,z+.05,X-3.1+(i%3)*.8,1.4+(i%2)*.1,z+.35,LA(['#e0a050','#c87830'][i&1]));for(let i=0;i<4;i++)B(X+1.5+i*.6,1.0,z+.05,X+1.95+i*.6,1.45,z+.35,LA('#e8b060'));B(X-1.0,0,z-.05,X+1.0,3.3,z+.14,MC('#8a4a2a'));for(let i=0;i<20;i++)B(X-5+i*.5,4.2-.0,z,X-4.5+i*.5,4.5,z+1.8,LA(i&1?'#ffffff':'#ff8a2a'));for(let i=0;i<9;i++)B(X-5.5+i*.5,7+i*.45,z-6.5,X+5.5-i*.5,7.5+i*.45,z+.6,TE(i&1?'#ff9a5a':'#f0823e'));
  for(let i=0;i<7;i++){const w=1.5-Math.abs(i-3)*.18;B(X-3.5+i,11.2,z-3-w,X-2.4+i,11.2+w*1.7,z-3+w,LA('#e09a40'));if(i%2)B(X-3.3+i,11.2+w*1.7,z-3-w*.7,X-2.9+i,11.35+w*1.7,z-3+w*.7,LA('#ffe0a0'))}}
 // la casa de Tuga, con su porche
 {const X=CASA,z=FAS-2;for(const[a,b]of[[-5,-1.2],[1.2,5]])B(X+a,0,z-6,X+b,6.4,z,YE('#ffe2a8'));B(X-1.2,3.5,z-6,X+1.2,6.4,z,YE('#ffe2a8'));B(X-1.2,0,z-.5,X+1.2,3.5,z-.3,MC('#8a4a2a'));B(X+.6,1.6,z-.3,X+.85,1.85,z-.2,{all:'oro',emis:.3});for(let i=0;i<11;i++)B(X-5.6+i*.5,6.4+i*.48,z-6.6,X+5.6-i*.5,6.9+i*.48,z+.8,TE(i&1?'#ff8a60':'#f07850'));for(const x of[-3.9,2.3]){B(X+x,2,z,X+x+1.6,3.8,z+.1,VI(.8));B(X+x-.2,1.6,z,X+x+1.8,2,z+.5,MC('#c87850'));for(let e=0;e<5;e++)B(X+x+e*.34,2,z+.1,X+x+e*.34+.24,2.3,z+.45,LA(VIV[e]))}
  B(X-4.6,-.02,z,X+4.6,.3,z+2.2,MC('#c8885a'));B(X-1.8,-.02,z+2.2,X+1.8,.16,z+2.7,MC('#b87848'));for(const x of[-4.5,-2.2,2.2,4.5])B(X+x-.12,.3,z+1.9,X+x+.12,4.2,z+2.14,MC('#fff0d8'));B(X-4.9,4.2,z,X+4.9,4.45,z+2.4,TE('#ff8a60'))}
 // farolas, arboles y coches de la carretera
 for(let i=-32;i<=32;i+=8)for(const s of[-1,1]){if(!(o.despejado&&s>0))farola(m,i,s*(LADO+4.2),0);if(i%16)arbol(m,s*(LADO+4.4),0,i,5,HJ_[(i/8+20)%5]);else farola(m,s*(LADO+4.2),i,-s)}
 for(const[x,z,c,l]of[[-10,45,0,0],[-36,45,1,0],[45,-10,2,1],[45,18,3,1],[-45,10,4,1],[-45,-24,1,1],[-30,-45,2,0]])if(!(o.despejado&&z>40))coche(B,x,z,COCHE[c],l);
 for(let i=0;i<70;i++){const a=r()*4|0,q=-52+r()*104,w=54+r()*3,x=a<2?q:a===2?w:-w,z=a<2?(a?w:-w):q,H=5+r()*3;if(!(o.despejado&&z>44&&Math.abs(x)<40))arbol(m,x,0,z,H,HJ_[i%5])}for(let i=0;i<60;i++){const a=r()*6.283,R=66+r()*7,x=Math.max(-72,Math.min(72,Math.cos(a)*R*1.3)),z=Math.max(-72,Math.min(72,Math.sin(a)*R*1.3)),e=Math.max(Math.abs(x),Math.abs(z)),h=Math.min(16,((e-57)/3|0)*2+(z<-57&&e>62?4:0));arbol(m,x,h,z,5+r()*3,HJ_[i%3])}
 for(let i=0;i<260;i++){const x=-34+r()*68,z=-34+r()*68;if(Math.max(Math.abs(x),Math.abs(z))<12||Math.abs(x)<4||Math.abs(z)<4)continue;flor(B,r,x,z)}
 // banderines en la calle de la panaderia
 for(const x of[-6,24])for(let i=0;i<=22;i++){const u=i/22,z=35+12*u,y=7.6-Math.sin(u*Math.PI)*1.5;B(x-.03,y,z-.3,x+.03,y+.05,z+.3,TR);if(i%2)B(x-.04,y-.5,z-.2,x+.04,y,z+.2,LA(VIV[(i+x+40)%8]))}
 return cierra(m,arr)}
// ===== EL PARQUE ===== camino redondo de radio RP alrededor del lago de los patos; por fuera, setos, bancos y casas
export const RP=11;
export function parque(arr){const m=new Mundo(96,46,96,-48,-3,-48),B=(...a)=>m.box(...a),r=rng(9);
 for(let x=-48;x<48;x++)for(let z=-48;z<48;z++){const d=Math.hypot(x+.5,z+.5),h=d>36?Math.min(8,((d-36)/3|0)*2):0,ag=Math.hypot(x+.5,(z+.5)*1.25)<5.4;for(let y=-3;y<h;y++)m.set(x,y,z,ag&&y===-1?AG:y===h-1?Math.abs(d-RP)<1.7?{all:'losa',tint:(x+z)&1?'#ffe6c8':'#f4d4b4'}:Math.abs(x+.5)<2&&z>RP?{all:'losa',tint:'#ffe6c8'}:CE(x,z):TI)}
 for(let i=0;i<34;i++){const a=i/34*6.283;B(Math.cos(a)*5.6-.45,0,Math.sin(a)*4.6-.45,Math.cos(a)*5.6+.45,.3+(i%3)*.1,Math.sin(a)*4.6+.45,PIE(i&1?'#e0d8ec':'#c8c0dc'))}for(const[x,z]of[[-2,1],[2.4,-1.6],[.6,2.2]])B(x-.5,-.02,z-.5,x+.5,.04,z+.5,LA('#5fce6a'));
 // el templete de rayas, en el centro del lago; tobogan y sauces
 for(let i=0;i<7;i++){const a=i/7*6.283+.4,R=8.2;if(i===5)continue;arbol(m,Math.cos(a)*R,0,Math.sin(a)*R*.95,i%2?6.5:5,HJ[i%5])}
 {const x=-7.2,z=2.6;for(const s of[-.5,.5])for(const q of[-.5,.5])B(x+s-.08,0,z+q-.08,x+s+.08,3,z+q+.08,LA('#ff5a4a'));B(x-.6,2.0,z-.6,x+.6,2.15,z+.6,LA('#ffd23e'));for(let i=0;i<9;i++)B(x+.6+i*.32,1.95-i*.21,z-.45,x+.94+i*.32,2.08-i*.21,z+.45,LA('#40b8ff'))}
 for(let i=0;i<40;i++){const a=i/40*6.283;if(Math.abs(Math.sin(a)-1)<.06)continue;B(Math.cos(a)*15.4-.9,0,Math.sin(a)*15.4-.9,Math.cos(a)*15.4+.9,1.2,Math.sin(a)*15.4+.9,HO(i&1?'#5cc050':'#6cd060'))}
 for(let i=0;i<8;i++){const a=i/8*6.283+.35,x=Math.cos(a)*13.4,z=Math.sin(a)*13.4;farola(m,x,z,0,3.6)}
 for(let i=0;i<120;i++){const a=r()*6.283,R=i%2?6.4+r()*2.6:13+r()*1.6;flor(B,r,Math.cos(a)*R,Math.sin(a)*R)}
 for(const s of[-1,1]){B(s*2.6-.5,0,20,s*2.6+.5,4.4,21,PIE('#fff2e0'));B(s*2.6-.35,4.4,20.2,s*2.6+.35,5.1,20.8,BO('#ffd070',1.4))}B(-3.1,4.0,20.3,3.1,4.4,20.7,LA('#ff7ac0'));
 let n=2;for(let i=0;i<15;i++){const a=i/15*6.283+.2,x=Math.cos(a)*25,z=Math.sin(a)*25;if(Math.abs(x)<5&&z>0)continue;const h=6+(i*3)%5;casa_(m,x-3.5|0,0,z-3|0,7,6,h,n);icono(B,(x-3.5|0)+3.5,h+3.4,(z-3|0)+3,n,1);n++;const x2=Math.cos(a+.2)*20,z2=Math.sin(a+.2)*20;arbol(m,x2,0,z2,6+r()*2,HJ[i%5])}
 for(let i=0;i<44;i++){const a=r()*6.283,R=38+r()*9,x=Math.max(-46,Math.min(46,Math.cos(a)*R)),z=Math.max(-46,Math.min(46,Math.sin(a)*R)),d=Math.hypot(x,z);arbol(m,x,Math.min(8,((d-36)/3|0)*2),z,6+r()*4,HJ[i%3])}
 return cierra(m,arr)}
// ===== LA MONTAÑA ===== centro en (0,0), alta ALT, falda de radio 27; el camino que la rodea, a radio RM; el pueblo, pequeñito, al fondo
export const RM=31,ALT=38;
export const alturaM=(x,z)=>{const d=Math.hypot(x,z),a=Math.atan2(z,x),R=26+Math.sin(a*5)*2+Math.sin(a*3+1)*2;return d<R?Math.floor(Math.pow(1-d/R,1.25)*ALT+Math.sin(x*.7)*Math.cos(z*.6)*1.2):0};
export function montana(arr){const m=new Mundo(124,58,124,-62,-3,-62),B=(...a)=>m.box(...a),r=rng(17),P1=PIE('#b8a8d8'),P2=PIE('#a898cc'),NI={all:'nieve'};
 for(let x=-62;x<62;x++)for(let z=-62;z<62;z++){const d=Math.hypot(x+.5,z+.5),h=Math.max(0,alturaM(x+.5,z+.5)),e=d>48?Math.min(6,((d-48)/4|0)*2):0,H=Math.max(h,e);for(let y=-3;y<H;y++)m.set(x,y,z,y===H-1?h>27?NI:h>13?((x*3+z*5+900)%5?P1:P2):h>0?CE(x,z):Math.abs(d-RM)<2?{all:'arena',tint:'#ffe0b0'}:CE(x,z):h>13?P2:TI)}
 for(let i=0;i<70;i++){const a=r()*6.283,R=15+r()*10,x=Math.cos(a)*R,z=Math.sin(a)*R,h=Math.max(0,alturaM(x,z));for(let j=0;j<4;j++){const w=1.5-j*.36;B(x-w,h+1+j*1.1,z-w,x+w,h+2.1+j*1.1,z+w,HO(j&1?'#58b868':'#4aa85c'))}B(x-.25,h-1,z-.25,x+.25,h+1.1,z+.25,TR)}
 for(let i=0;i<26;i++){const a=r()*6.283,R=36+r()*9;arbol(m,Math.cos(a)*R,0,Math.sin(a)*R,5+r()*4,HJ[i%5])}for(let i=0;i<150;i++){const a=r()*6.283,R=28+r()*18;if(Math.abs(R-RM)<2.2)continue;flor(B,r,Math.cos(a)*R,Math.sin(a)*R)}
 let n=1;for(let i=0;i<9;i++){const x=-34+i*8.4,z=40+Math.sin(i*2)*3;if(Math.hypot(x,z)<39||Math.abs(x+3)<9)continue;casa_(m,x|0,0,z|0,6,5,5+i%3,n++)}
 return cierra(m,arr)}
// ===== EL COLUMPIO VIEJO ===== la carretera va a lo largo de x por z=0; la marca, en (0,0); el columpio en COL, a este lado; enfrente (z<-12), la espalda del colegio y el pueblo; detras de la camara (+z), el prado y la montaña
export const COL=[-4.6,2.7];
export function columpio(arr){const m=new Mundo(116,58,120,-58,-3,-62),B=(...a)=>m.box(...a),r=rng(71),AS={all:'losa',tint:'#a49ac8'},AS2={all:'losa',tint:'#988ebe'},P1=PIE('#b8a8d8'),P2=PIE('#a898cc'),NI={all:'nieve'};
 const mon=(x,z)=>{const d=Math.hypot(x-2,(z-58)*1.0);return d<30?Math.floor(Math.pow(1-d/30,1.2)*46):0};
 for(let x=-58;x<58;x++)for(let z=-62;z<58;z++){const h=Math.max(mon(x,z),Math.abs(x+.5)>46?Math.min(6,((Math.abs(x)-46)/3|0)*2):0,z<-52?4:0),ro=Math.abs(z+.5)<2.6;for(let y=-3;y<h;y++)m.set(x,y,z,y===h-1?ro&&!h?((x+z)&1?AS:AS2):h>24?NI:h>10?((x*3+z*5+900)%5?P1:P2):(z<-7&&z>-13&&!h)?{all:'adoquin',tint:(x*3+z*5+900)%6?'#e0d0ec':'#ccb8de'}:CE(x,z):h>10?P2:TI)}
 for(let i=-56;i<57;i+=3)if(Math.abs(i)>2)B(i-.7,0,-.09,i+.7,.02,.09,LA('#fff6ee'));
 // la marca: una cruz de tiza que hizo Turbo
 for(const s of[-1,1])for(let i=-5;i<=5;i++)B(i*.12-.09,0,s*i*.12-.09,i*.12+.09,.035,s*i*.12+.09,LA('#ffffff',.25));
 // el colegio, por detras
 {const X=-13,Z=-20;B(X,0,Z,X+26,8.4,Z+7,YE('#ffcf70'));B(X-.3,8.4,Z-.3,X+26.3,9.1,Z+7.3,YE('#ff7a5a'));for(let i=0;i<8;i++)for(const y of[1.4,5.0]){if(i===4&&y<2)continue;const x=X+1.4+i*3.1;B(x,y,Z+6.95,x+1.8,y+2.0,Z+7.12,VI(.8));B(x-.15,y-.3,Z+6.95,x+1.95,y,Z+7.4,MC('#fff0d8'))}B(X+13.6,0,Z+6.95,X+15.6,3.2,Z+7.15,MC('#4a8ad8'));for(let i=0;i<6;i++)B(X+8+i*.8,9.1+i*.9,Z+1.5,X+18-i*.8,10.0+i*.9,Z+6.5,YE('#ff7a5a'));B(X+12.9,14.4,Z+3.9,X+13.1,18.5,Z+4.1,NG);B(X+13.1,16.6,Z+3.95,X+15.4,18.2,Z+4.05,LA('#ff4a6a'));macetas(B,r,X+1,X+12,Z+7.2)}
 // mas pueblo a los lados y detras
 let n=3;for(let i=0;i<9;i++)for(const[z,q]of[[-20,0],[-32,4],[-44,1]]){const x=-50+i*11+q;if(z===-20&&Math.abs(x+3)<19)continue;const h=6+(i*3+q)%5+(z<-40?3:0);casa_(m,x|0,0,z,7,6,h,n);icono(B,(x|0)+3.5,h+3.4,z+3,n,1);n++}
 {const z=-56;for(let y=0;y<30;y++)for(let x=14;x<22;x++)for(let q=0;q<6;q++)if(x===14||x===21||!q||q===5)m.set(x,y,z+q,YE(y%6===5?'#c8a0f0':'#fff0dc'));for(let i=0;i<11;i++)B(13.2+i*.42,30+i*.9,z-.8+i*.3,22.8-i*.42,30.95+i*.9,z+6.8-i*.3,TE(i&1?'#a070e8':'#8a5ad8'))}
 // el columpio: dos asientos, uno descolgado
 {const[x,z]=COL,H=LA('#ff6a5a'),C=LA('#cfd4e8');for(const s of[-1.9,1.9])for(const q of[-1,1])for(let j=0;j<8;j++)B(x+s-.1,j*.44,z+q*(1.0-j*.12)-.1,x+s+.1,j*.44+.46,z+q*(1.0-j*.12)+.1,H);B(x-2.1,3.5,z-.13,x+2.1,3.74,z+.13,H);for(const q of[-1.25,-.45])B(x+q-.035,.9,z-.035,x+q+.035,3.5,z+.035,C);B(x-1.35,.80,z-.22,x-.35,.92,z+.22,MC('#c87850'));B(x+.42,.3,z-.035,x+.49,3.5,z+.035,C);B(x+.35,.0,z-.2,x+.55,.75,z+.22,MC('#c87850'))}
 // vallas, arboles, flores y un cartel
 for(let i=0;i<30;i++){const x=-56+i*3.9;if(Math.abs(x)<16)continue;B(x-.12,0,-6.2,x+.12,1.2,-6,MC('#fff0d8'));B(x,.8,-6.15,x+3.9,.95,-6.05,MC('#fff0d8'))}
 for(let i=0;i<42;i++){const x=-54+r()*108,z=14+r()*30;if(mon(x,z)>8||Math.abs(x)<9&&z<24)continue;arbol(m,x,Math.max(0,mon(x,z)),z,5+r()*4,HJ[i%5])}for(const s of[-1,1])for(const z of[5,-9])arbol(m,s*(z>0?15:18),0,z+s,7,HJ[z>0?3:0]);
 for(let i=0;i<330;i++){const x=-34+r()*68,z=i%3?3+r()*22:-3-r()*3;if(Math.hypot(x+1.5,z)<8.4&&i%4)continue;flor(B,r,x,z,Math.max(0,mon(x,z)))}
 return cierra(m,arr)}
