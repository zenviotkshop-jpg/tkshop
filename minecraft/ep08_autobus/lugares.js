// La mina de queso del Rey Rata, el agujero de Tuga (cortado por delante, para verlo por dentro) y el autobus por dentro. Origen: suelo; camara por +z.
import * as THREE from 'three';import {Mundo} from '../motor/mundo.js';import {matMundo} from '../motor/luz.js';import {rng} from '../motor/texturas.js';
const cierra=(m,arr)=>{m.propagar();return{M:new THREE.Mesh(m.malla(),matMundo(arr)),luzEn:(x,y,z)=>m.luzEn(x,y,z)}};
const LA=(c,e=0)=>({all:'lana',tint:c,emis:e}),YE=(c,e=0)=>({all:'yeso',tint:c,emis:e}),MA={all:'tablas'},TR={all:'tronco'},OR={all:'oro',emis:.12},BO=(c,e=2.2)=>({all:'bombilla',tint:c,emis:e});
const QU=['#ffc430','#ffbb24','#ffce48'];
export const TRONO=[0,7,-33],JAULAS=[[-13,9,-15],[14,11,-14],[-18,16,-30],[19,14,-33],[-9,21,-44],[10,24,-48]];const NE_={all:'lana',tint:'#2a2430'};
const CZ=-38,RX=54,RY=58,RZ=62; // una cueva de 108 de ancho, 58 de alto y 124 de fondo
export function mina(arr){const m=new Mundo(132,74,138,-66,-6,-108),r=rng(5),B=(...a)=>m.box(...a),QO=['#e8a020','#dc9418','#f0ae30'],Q=QO.map(c=>m.def(YE(c))),H=m.def(YE('#a85a0c')),F=m.def(BO('#ff8a12',1.05)),HO=[];
 for(let i=0;i<230;i++){const a=r()*6.283,y=2+r()*50,k=Math.sqrt(Math.max(.05,1-((y-2)/RY)**2));HO.push([Math.cos(a)*(RX+1)*k,y,CZ+Math.sin(a)*(RZ+1)*k,(2+r()*5)**2])}
 const CR=[];for(let i=0;i<90;i++)CR.push([(r()-.5)*96,-96+r()*114,(.8+r()*2.2)**2]);
 // paredes con repisas a cuatro alturas: las luces de cada piso dan la escala
 for(let x=-66;x<66;x++)for(let z=-108;z<30;z++){const ex=(x+.5)/RX,ez=(z-CZ+.5)/RZ,e2=ex*ex+ez*ez;for(let y=-3;y<66;y++){const ey=Math.max(0,y-2)/RY,d=Math.sqrt(e2+ey*ey)+.018*Math.sin(x*.5+y*.4)*Math.sin(z*.45),rep=y>5&&y<48&&(y%11===0)&&z<2;if(y>=0&&d<(rep?.925:1)||d>1.13)continue;let h=0;if(y>=0&&!rep){for(const[a,b,c,q]of HO){const s=(x-a)**2+(y-b)**2+(z-c)**2;if(s<q*.62){h=2;break}if(s<q)h=1}}else if(y===-1)for(const[a,c,q]of CR)if((x-a)**2+(z-c)**2<q)h=1;if(h===2)continue;m.set(x,y,z,h?H:Q[(x*7+y*3+z*5+9000)%3])}}
 for(const y of[11,22,33,44]){const k=Math.sqrt(1-((y-2)/RY)**2)*.945,n=30;for(let i=0;i<n;i++){const a=i/n*6.283+y,x=Math.cos(a)*RX*k,z=CZ+Math.sin(a)*RZ*k;if(z>-1)continue;B(x-.06,y+1,z-.06,x+.06,y+2.2,z+.06,TR);B(x-.4,y+2.2,z-.4,x+.4,y+3,z+.4,BO('#ffa040',2.8));m.luz(x,y+2,z,13)}}
 // estalactitas, y columnas de suelo a techo
 const techo=(x,z)=>2+RY*Math.sqrt(Math.max(0,1-(x/RX)**2-((z-CZ)/RZ)**2)),cono=(x,z,y0,y1,r0,r1)=>{for(let y=y0;y<y1;y++){const R0=r0+(r1-r0)*(y-y0)/(y1-y0),n=Math.ceil(R0);for(let a=-n;a<=n;a++)for(let b=-n;b<=n;b++)if(a*a+b*b<=R0*R0)m.set(Math.round(x)+a,y,Math.round(z)+b,(a+b+y)%7===0?H:Q[(a*7+y*3+b*5+900)%3])}};
 for(let i=0;i<70;i++){const x=(r()-.5)*92,z=-92+r()*104,t=techo(x,z)|0,l=8+r()*24;if(t<24||(Math.abs(x)<9&&z>-46&&t-l<34))continue;cono(x,z,Math.max(18,t-l|0),t+3,.5,1.4+r()*2.6)}
 for(const[x,z,q]of[[-35,-10,2.6],[36,-13,2.8],[-27,-55,3.4],[28,-58,3.6],[-13,-84,3],[15,-86,3.2]]){const t=techo(x,z)|0,c=t/2|0;cono(x,z,0,c,q*1.7,q*.75);cono(x,z,c,t+3,q*.75,q*2)}
 // puentes colgantes, muy arriba
 for(const[x0,x1,y,z]of[[-50,50,23,-22],[-27,28,34,-56]]){for(let x=x0;x<x1;x++){const q=(x-x0)/(x1-x0),c=y-4*Math.sin(q*3.1416);if((x*13+900)%7)B(x+.1,c,z-1,x+.95,c+.2,z+1,MA);for(const s of[-1,1]){B(x,c+1.2,z+s-.05,x+1,c+1.3,z+s+.05,TR);if(x%4===0)B(x,c,z+s-.07,x+.14,c+1.3,z+s+.07,TR)}if(x%12===0){B(x-.3,c+1.3,z-1.3,x+.3,c+1.9,z-.7,BO('#ffa040',2.6));m.luz(x,c+1|0,z,12)}}}
 // jaulas colgadas
 for(const[x,y,z]of JAULAS){B(x-1,y,z-1,x+1,y+.15,z+1,TR);B(x-1,y+3,z-1,x+1,y+3.2,z+1,TR);for(let i=0;i<=4;i++)for(const s of[-1,1]){const q=-1+i*.5;B(x+q-.05,y,z+s-.05,x+q+.05,y+3,z+s+.05,NE_);B(x+s-.05,y,z+q-.05,x+s+.05,y+3,z+q+.05,NE_)}B(x-.06,y+3.2,z-.06,x+.06,64,z+.06,NE_)}
 // cascadas de queso fundido y sus charcos
 for(const[x,z,w]of[[-40,-40,4],[39,-46,5],[-20,-92,6],[24,-90,5],[-45,-20,3],[45,-24,3]]){for(let i=0;i<w;i++)for(let y=0;y<techo(x,z);y++)m.set(x+i,y,z,F);for(let a=-6;a<w+6;a++)for(let b=-3;b<9;b++)if(Math.hypot(a-w/2+.5,b-2)<6.5)m.set(x+a,-1,z+b,F);for(let y=2;y<44;y+=8)m.luz(x+1,y,z+2,15)}
 // el trono: una escalinata de cuñas y un respaldo de oro
 const[TX,TY,TZ]=TRONO;for(let i=0;i<7;i++)m.fill(-10+i,i,TZ-5,9-i,i,TZ+9-i,YE(i&1?'#ffdc78':'#f0a820'));B(-1.4,7,TZ+2.6,1.4,7.05,TZ+3,LA('#b3142c'));for(let i=0;i<7;i++)B(-1.5,i+1,TZ+9-i-.98,1.5,i+1.06,TZ+10.02-i,LA('#b3142c'));B(-2.9,7,TZ-2.6,2.9,8.6,TZ-.4,OR);B(-3.2,7,TZ-3.4,3.2,15,TZ-2.6,OR);B(-2.4,8.6,TZ-2.6,2.4,14.2,TZ-2.4,LA('#b3142c'));for(const x of[-3.2,-.6,2.0])B(x,15,TZ-3.4,x+1.2,16.6,TZ-2.6,OR);
 for(const s of[-1,1]){const x=s*6;B(x-.2,7-1,TZ+2,x+.2,10,TZ+2.4,TR);B(x-.5,10,TZ+1.7,x+.5,10.9,TZ+2.7,BO('#ff9a2a',2.6));m.luz(x|0,10,TZ+3,15)}
 // andamios a los dos lados, con escaleras
 for(const s of[-1,1])for(const y of[5,10]){const x0=s*20,x1=s*(y===5?27:24);B(Math.min(x0,x1),y-.3,-24,Math.max(x0,x1),y,2,MA);for(let z=-24;z<=2;z+=6.5){B(x0-.2,0,z-.2,x0+.2,y+1.1,z+.2,TR)}B(x0-.1,y+.95,-24,x0+.1,y+1.1,2,TR);for(let q=0;q<10;q++)B(x0-.7,y-5+q*.5,2.2,x0+.7,y-4.85+q*.5,2.45,MA)}
 // vias
 for(let z=-20;z<16;z+=1.1)B(-13.2,0,z,-10.4,.08,z+.4,TR);for(const x of[-12.8,-11.0])B(x-.08,.08,-20,x+.08,.2,16,{all:'piedra',tint:'#8a90a4'});
 // bloques de queso a medio picar: aqui trabajan
 for(const[x,z]of PICAN)for(let a=0;a<3;a++)for(let y=0;y<3-(a&1);y++)for(let b=0;b<2;b++)m.set(x-1+a,y,z-2-b,(a+y+b)%4===1?H:Q[(a+y)%3]);
 // faroles colgados del techo: pocos, y lo demas a oscuras
 for(const[x,y,z]of[[-9,12,-6],[9,13,-9],[-6,17,-22],[7,18,-24],[-19,11,0],[19,11,-2]]){B(x-.04,y+1,z-.04,x+.04,64,z+.04,TR);B(x-.45,y,z-.45,x+.45,y+1,z+.45,BO('#ffb050',2.6));m.luz(x,y,z,15)}for(const[x,z]of PICAN)m.luz(x,3,z+1,13);for(const z of[-24,-12,0,8])m.luz(0,3,z,12);return cierra(m,arr)}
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

// LA PUERTA: una cara de rata gigante tallada en la roca. La boca es la entrada; los dos dientes (sueltos, en main.js) suben y bajan
export const CARA=-14;
export function boca(arr){const m=new Mundo(76,54,76,-38,-4,-46),r=rng(12),B=(...a)=>m.box(...a),P=['#a594b4','#9888a8','#b2a0c0'].map(c=>m.def({all:'piedra',tint:c})),O=m.def({all:'piedra',tint:'#5a4a66'}),RS=m.def({all:'piedra',tint:'#e07088'}),QU_=m.def(YE('#c98516')),RO=m.def(BO('#ff2410',2.6)),NG=m.def(LA('#07050a'));
 const PO=m.def({all:'piedra',tint:'#4a3c56'});const alto=(x,y)=>{let h=-9,c=O;const el=(cx,cy,rx,ry,z,d)=>{const q=((x+.5-cx)/rx)**2+((y+.5-cy)/ry)**2;if(q<1){const v=z+d*Math.sqrt(1-q);if(v>h){h=v;c=P[(x*7+y*3+900)%3]}return 1}};
  for(const s of[-1,1]){el(s*13,28,7.5,8,-1,3);if(((x+.5-s*13)/5)**2+((y+.5-27.5)/5.6)**2<1){h=.5;c=RS}}el(0,15,15,14,0,6);el(0,9,8.5,7,6,8);for(const s of[-1,1]){if(((x+.5-s*7.5)/4.2)**2+((y+.5-18.5)/3.2)**2<1){h=5;c=RO;if(Math.abs(x+.5-s*7)<.9&&Math.abs(y+.5-18.5)<2.6)c=NG}{const u=Math.abs(x+.5),q=y+.5-(20.4+(u-3)*.38);if((x+.5)*s>2.5&&u<13&&q>-1&&q<1.6){h=8;c=O}}}if(Math.abs(x+.5)<2.5&&Math.abs(y-13)<1.6){h=15;c=RS}return[h,c]};
 for(let x=-38;x<38;x++)for(let y=0;y<48;y++){const[h,c]=alto(x,y),en=Math.abs(x+.5)<5&&y<8;if(en)continue;const z1=CARA+Math.round(Math.max(h,-2+2*Math.sin(x*.4)*Math.sin(y*.33)));for(let z=CARA-4;z<z1;z++)m.set(x,y,z,h>-3?c:(x*5+y*3+z+900)%3?O:PO)}
 // bigotes, y techo de roca
 for(const s of[-1,1])for(const[y,a]of[[7,-.10],[9.5,.06],[12,.22]])for(let q=0;q<11;q++)B(s*(7.5+q)-.55,y+q*a,CARA+11-q*.35,s*(7.5+q)+.55,y+q*a+.3,CARA+11.3-q*.35,LA('#1a1420'));for(let x=-38;x<38;x++)for(let z=CARA-4;z<30;z++)m.set(x,47-((x*x+z*3)%5===0?1:0),z,O);
 // la garganta: tunel hacia una luz de queso
 for(let z=-42;z<CARA+8;z++)for(let y=-1;y<10;y++)for(const x of[-6,5])m.set(x,y,z,z<CARA-10?QU_:O);for(let z=-42;z<CARA+8;z++)for(let x=-6;x<6;x++){m.set(x,9,z,O);m.set(x,-1,z,z<CARA-8?QU_:O)}for(let x=-6;x<6;x++)for(let y=0;y<9;y++)m.set(x,y,-43,m.def(BO('#ff9a20',.9)));m.luz(0,4,-40,15);m.luz(0,4,-32,13);
 // suelo, paredes y techo de roca oscura
 for(let x=-38;x<38;x++)for(let z=CARA-4;z<30;z++){if(m.b&&Math.abs(x+.5)<5&&z<CARA+8)continue;m.set(x,-1,z,Math.abs(x+.5)<4?m.def({all:'adoquin',tint:'#7a6880'}):P[(x*3+z*5+900)%3]);if(Math.abs(x)>22+3*Math.sin(z*.4)){for(let y=0;y<4+(Math.abs(x)-20)*3&&y<48;y++)m.set(x,y,z,P[(x+y*3+z*5+900)%3])}}
 // antorchas, huesos de queso y carteles
 for(const s of[-1,1])for(const z of[2,11]){const x=s*8.5;B(x-.25,0,z-.25,x+.25,4.6,z+.25,TR);B(x-.6,4.6,z-.6,x+.6,5.6,z+.6,BO('#ff7a20',2.8));m.luz(x,5,z,15)}
 for(let i=0;i<22;i++){const x=(r()<.5?-1:1)*(6+r()*12),z=-2+r()*18,h=.4+r()*1.2;B(x,0,z,x+.6+r(),h,z+.6+r(),YE(r()<.5?'#c98516':'#d8d0c0'))}
 m.luz(-7,20,CARA+5,12);m.luz(7,20,CARA+5,12);return cierra(m,arr)}
