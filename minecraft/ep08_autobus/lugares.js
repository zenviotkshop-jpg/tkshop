// La mina de queso del Rey Rata, el agujero de Tuga (cortado por delante, para verlo por dentro) y el autobus por dentro. Origen: suelo; camara por +z.
import * as THREE from 'three';import {Mundo} from '../motor/mundo.js';import {matMundo} from '../motor/luz.js';import {rng} from '../motor/texturas.js';
const cierra=(m,arr)=>{m.propagar();return{M:new THREE.Mesh(m.malla(),matMundo(arr)),luzEn:(x,y,z)=>m.luzEn(x,y,z)}};
const LA=(c,e=0)=>({all:'lana',tint:c,emis:e}),YE=(c,e=0)=>({all:'yeso',tint:c,emis:e}),MA={all:'tablas'},TR={all:'tronco'},OR={all:'oro',emis:.12},BO=(c,e=2.2)=>({all:'bombilla',tint:c,emis:e});
const QU=['#ffc430','#ffbb24','#ffce48'];
export const TRONO=[0,7,-33];
export function mina(arr){const m=new Mundo(84,50,80,-42,-6,-58),r=rng(5),B=(...a)=>m.box(...a),Q=QU.map(c=>m.def(YE(c))),H=m.def(YE('#d97f12')),F=m.def(BO('#ffa31a',1.05)),HO=[];
 for(let i=0;i<170;i++){const a=r()*6.283,y=2+r()*30,k=Math.sqrt(Math.max(.05,1-((y-2)/33)**2));HO.push([Math.cos(a)*33*k,y,-18+Math.sin(a)*37*k,(1.5+r()*3.2)**2])}for(let i=0;i<40;i++)HO.push([(r()-.5)*50,33+r()*2,-18+(r()-.5)*50,(1.6+r()*2.6)**2]);
 const CR=[];for(let i=0;i<46;i++)CR.push([(r()-.5)*56,-44+r()*58,(.8+r()*1.6)**2]);
 for(let x=-42;x<42;x++)for(let z=-58;z<22;z++){const ex=(x+.5)/32,ez=(z+18.5)/36;for(let y=-3;y<43;y++){const ey=Math.max(0,y-2)/33,d=Math.hypot(ex,ez,ey)+.025*Math.sin(x*.7+y*.5)*Math.sin(z*.6);if(y>=0&&d<1||d>1.22)continue;let h=0;if(y>=0)for(const[a,b,c,q]of HO){const s=(x-a)**2+(y-b)**2+(z-c)**2;if(s<q*.62){h=2;break}if(s<q)h=1}else if(y===-1)for(const[a,c,q]of CR)if((x-a)**2+(z-c)**2<q)h=1;if(h===2)continue;m.set(x,y,z,h?H:Q[(x*7+y*3+z*5+900)%3])}}
 // cascadas de queso fundido y sus charcos
 for(const[x,z,w,h]of[[-19,-38,3,24],[19,-40,4,26],[-27,-16,2,20],[27,-20,2,21]]){for(let i=0;i<w;i++)for(let y=0;y<h;y++)m.set(x+i,y,z,F);for(let a=-3;a<w+3;a++)for(let b=0;b<6;b++)if(Math.hypot(a-w/2+.5,b-1)<4.6)m.set(x+a,-1,z+b,F);for(const y of[2,9,16])m.luz(x,y,z+2,15)}
 // el trono: una escalinata de cuñas y un respaldo de oro
 const[TX,TY,TZ]=TRONO;for(let i=0;i<7;i++)m.fill(-10+i,i,TZ-5,9-i,i,TZ+9-i,YE(i&1?'#ffdc78':'#f0a820'));B(-1.4,7,TZ+2.6,1.4,7.05,TZ+3,LA('#b3142c'));for(let i=0;i<7;i++)B(-1.5,i+1,TZ+9-i-.98,1.5,i+1.06,TZ+10.02-i,LA('#b3142c'));B(-2.9,7,TZ-2.6,2.9,8.6,TZ-.4,OR);B(-3.2,7,TZ-3.4,3.2,15,TZ-2.6,OR);B(-2.4,8.6,TZ-2.6,2.4,14.2,TZ-2.4,LA('#b3142c'));for(const x of[-3.2,-.6,2.0])B(x,15,TZ-3.4,x+1.2,16.6,TZ-2.6,OR);
 for(const s of[-1,1]){const x=s*6;B(x-.2,7-1,TZ+2,x+.2,10,TZ+2.4,TR);B(x-.5,10,TZ+1.7,x+.5,10.9,TZ+2.7,BO('#ff9a2a',2.6));m.luz(x|0,10,TZ+3,15)}
 // andamios a los dos lados, con escaleras
 for(const s of[-1,1])for(const y of[5,10]){const x0=s*20,x1=s*(y===5?27:24);B(Math.min(x0,x1),y-.3,-24,Math.max(x0,x1),y,2,MA);for(let z=-24;z<=2;z+=6.5){B(x0-.2,0,z-.2,x0+.2,y+1.1,z+.2,TR)}B(x0-.1,y+.95,-24,x0+.1,y+1.1,2,TR);for(let q=0;q<10;q++)B(x0-.7,y-5+q*.5,2.2,x0+.7,y-4.85+q*.5,2.45,MA)}
 // vias
 for(let z=-20;z<16;z+=1.1)B(-13.2,0,z,-10.4,.08,z+.4,TR);for(const x of[-12.8,-11.0])B(x-.08,.08,-20,x+.08,.2,16,{all:'piedra',tint:'#8a90a4'});
 // bloques de queso a medio picar: aqui trabajan
 for(const[x,z]of PICAN)for(let a=0;a<3;a++)for(let y=0;y<3-(a&1);y++)for(let b=0;b<2;b++)m.set(x-1+a,y,z-2-b,(a+y+b)%4===1?H:Q[(a+y)%3]);
 // faroles colgados
 for(const[x,y,z]of[[-9,13,-6],[9,14,-9],[-6,17,-22],[7,18,-24],[-16,9,2],[16,9,1],[0,20,-12],[-20,14,-12],[20,14,-14]]){B(x-.04,y+1,z-.04,x+.04,34,z+.04,TR);B(x-.45,y,z-.45,x+.45,y+1,z+.45,BO('#ffd070',2.6));m.luz(x,y,z,15)}for(let x=-24;x<=24;x+=8)for(let z=-34;z<12;z+=9)m.luz(x,4,z,12);return cierra(m,arr)}
export const PICAN=[[-7,-9],[-3,-11],[3,-11],[7,-9],[-6,-16],[6,-16],[-15,-7],[15,-7]];
export const SUELO=38;
export function pozo(arr){const m=new Mundo(34,58,12,-17,-3,-9),r=rng(8),Q=QU.map(c=>m.def(YE(c))),H=m.def(YE('#d97f12')),P=m.def({all:'piedra',tint:'#8f8aa8'}),T=m.def({all:'corcho',tint:'#a8764c'}),A=m.def({all:'adoquin',tint:'#b8a8d8'}),HO=[];for(let i=0;i<60;i++)HO.push([-17+r()*34,r()*24,(1+r()*1.5)**2]);
 for(let x=-17;x<17;x++)for(let y=-3;y<SUELO;y++)for(let z=-9;z<1;z++){const tubo=x>=-2&&x<2&&z>=-3&&y>=0;if(tubo)continue;let h=0;if(y<24)for(const[a,b,q]of HO)if((x-a)**2+(y-b)**2<q){h=1;break}if(h&&z===0)continue;m.set(x,y,z,y<24+((x*3+99)%2)?(h?H:Q[(x*7+y*3+z*5+900)%3]):y<33?P:y<37?T:A)}
 for(let y=0;y<SUELO;y+=.55)m.box(-.55,y,-2.95,.55,y+.12,-2.8,MA);for(const x of[-.6,.6])m.box(x-.06,0,-2.95,x+.06,SUELO,-2.8,TR);for(let y=2;y<SUELO;y+=5)m.luz(0,y,-1,14);for(let y=2;y<SUELO;y+=6)for(const x of[-10,10])m.luz(x,y,2,14);return cierra(m,arr)}
// por dentro: tres ojos de buey enormes; detras va el decorado de carton (main.js)
export const VEN=[-3.6,0,3.6],VY=2.35;
export function interior(arr){const m=new Mundo(20,9,14,-10,-1,-7),B=(...a)=>m.box(...a),N=LA('#e0541c'),M=LA('#7a3a1c');B(-7,-.5,-3,7.5,0,5,{all:'tablasc',tint:'#8a5a3c'});B(-7,-.02,.9,7.5,.02,2.1,LA('#b3142c'));
 const s=.2;for(let j=0;j<24;j++){const y=j*s;let a=-7;const corta=(x0,x1,d,z1)=>x1>x0&&B(x0,y,-3.2,x1,y+s,z1,d);for(const c of VEN){const dy=y+s/2-VY,ri=Math.abs(dy)<1.25?Math.round(Math.sqrt(1.5625-dy*dy)/s)*s:0,re=Math.abs(dy)<1.55?Math.round(Math.sqrt(2.4025-dy*dy)/s)*s:0;if(!re)continue;corta(a,c-re,N,-3);corta(c-re,c-ri,M,-2.85);corta(c+ri,c+re,M,-2.85);a=c+re}corta(a,7.5,N,-3)}
 B(-7,4.8,-3.2,7.5,5.0,5,LA('#c8481a'));B(-7,4.68,.6,7.5,4.8,1.0,BO('#ffd890',2.2));B(7.5,0,-3.2,7.7,5,5,N);B(7.42,1.6,-1.8,7.5,3.9,3.6,BO('#2a3a6a',.5));for(const x of[-5.4,-1.8,1.8]){B(x-.55,0,-2.7,x+.55,.75,-1.2,LA('#2f8f8a'));B(x-.62,.75,-2.7,x-.42,2.0,-1.2,LA('#257a76'))}for(const x of[-1.8,1.8,5])B(x-.05,0,.5,x+.05,4.8,.6,OR);B(5.6,0,.1,6.6,.9,1.5,LA('#2f8f8a'));B(5.4,.9,.1,5.6,2.1,1.5,LA('#257a76'));B(6.9,.2,.2,7.4,1.5,1.6,M);
 for(const x of[-5,-1,3,6])for(const z of[-1,3])m.luz(x,3,z,14);return cierra(m,arr)}
