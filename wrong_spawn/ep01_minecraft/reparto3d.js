// Los personajes del video 1 en bloques. Diseños propios: ni pieles ni bichos copiados del juego.
import * as THREE from 'three';import {Personaje,Atlas,caja,ruido,R,pintaOjos,pintaBoca} from '../motor/personajes.js';import {matPieza} from '../motor/luz.js';import {hex,rng} from '../motor/texturas.js';
const U=1/16;
// ---- el chico: el mismo del perfil del canal (pijama de rayas azules, antifaz morado y el pelo de punta) ----
const rayas=(c,w,h,f)=>{ruido(c,w,h,'#e4ecfa',.03);for(let x=1;x<w;x+=4){c.fillStyle='#4aa3ff';c.fillRect(x,0,2,h)}};
export const CHICO={escala:.92,atlas:512,piel:'#ffc79a',pelo:'#5a2f22',camisa:'#e4ecfa',pantalon:'#f3f7ff',zapatos:'#ffc79a',patilla:5,fill:.24,rim:[.18,.22,.46],c:{ojo:'#2a1a4a',ceja:0,cejaCol:'#5a2f22',cejaG:1},
 pTorso:(c,w,h,f)=>{rayas(c,w,h);if(f==='f'){R(c,'#1a1230',w/2-.5,0,1,h);for(const y of[6,13,19])R(c,'#ffd23f',w/2-1,y,2,2);R(c,'#ffffff',2,0,4,3);R(c,'#ffffff',w-6,0,4,3);R(c,'#cfe0ff',w-6,7,5,6);R(c,'#4aa3ff',w-6,7,5,1)}},
 pBrazo:rayas,pPierna:rayas,
 extra(P,K){ // pelo de punta, antifaz en la frente y el boli de mama en el bolsillo
  const pe='#5a2f22',p2='#7d4632';P.cuello.add(K([8.8,2.2,8.8],[-4.4,6.6,-4.4],pe),K([8.6,5,2.6],[-4.3,2,-4.7],pe));P.pelos=new THREE.Group();for(const[x,z,h,a,b]of[[-3,1,3,.35,.2],[-1,2.4,4,.1,.35],[1.2,1.6,3.4,-.15,.3],[3,.6,2.8,-.4,.1],[-2,-1.8,3.2,.3,-.3],[.4,-1.2,4.4,.05,-.15],[2.6,-2.2,3,-.35,-.3]]){const m=K([2,h,2],[-1,0,-1],h>3.3?p2:pe);const g=new THREE.Group();g.position.set(x*U,8.4*U,z*U);g.rotation.set(b,0,a);g.add(m);P.pelos.add(g)}P.cuello.add(P.pelos);
  const tela=(c,w,h,f)=>{ruido(c,w,h,'#7a4dff',.05);if(f==='f'){for(const s of[0,1]){const x=s?11:2;R(c,'#fff4d6',x,1,1,1);R(c,'#fff4d6',x+1,2,3,1);R(c,'#fff4d6',x+4,1,1,1)}R(c,'#5a30d6',0,h-1,w,1)}};P.antifaz=new THREE.Group();P.antifaz.add(K([9,2.6,1.1],[-4.5,-1.1,4.05],tela),K([9.4,1.2,9.4],[-4.7,-.4,-4.7],'#5a30d6'));P.antifaz.position.y=7.1*U;P.cuello.add(P.antifaz);
  P.boli=new THREE.Group();P.boli.add(K([.8,3,.8],[-.4,0,-.4],'#ff5f8f'),K([.9,.8,.9],[-.45,3,-.45],'#ffd23f'));P.boli.position.set(2.4*U,7.4*U,2.3*U);P.torso.add(P.boli);
  for(const q of[P.pi,P.pd])q.k.add(K([3.9,1.5,1.7],[-1.95,-6,1.9],(c,w,h,f)=>{ruido(c,w,h,'#ffc79a',.03);if(f==='f'||f==='t')for(let x=3;x<w;x+=3)R(c,'#d98f63',x,f==='t'?h-4:0,1,h);if(f==='f')for(let x=1;x<w;x+=3)R(c,'#fff0e2',x,0,1,1)},4));
  // lo que lleva escrito en la mano (la derecha)
  P.nota=K([.3,3.2,3.4],[-2.05,-4.4,-1.7],(c,w,h,f)=>{ruido(c,w,h,'#ffc79a',.03);if(f==='l')for(let y=2;y<h-1;y+=3)for(let x=1;x<w-1;x+=1)if((x*7+y*3)%4)R(c,'#2a49c8',x,y,1,1)},4);P.bd.e.add(P.nota)}};
export const antifazPuesto=(P,k)=>{P.antifaz.position.y=(7.1-3.1*k)*U}; // 1: tapa los ojos
// ---- zombis: los vecinos. Cada uno conserva la ropa de cuando era una persona ----
const OJO=[1,.86,.22];
export const zombi=(i,E)=>{const r=rng(i*97+5),q=a=>a[r()*a.length|0],piel=q(['#8fae6e','#7f9f74','#9ab07a','#86a88a']),osc='#3c4a34';
 const T=[{camisa:'#e9e4f4',n:'bata'},{camisa:'#3c4668',n:'traje'},{camisa:'#d86a5a',n:'jersey'},{camisa:'#5a8a9a',n:'pijama'},{camisa:'#c9b060',n:'chaleco'}][i%5];
 const sp={escala:.9+r()*.14,piel,pelo:q(['#3a3a34','#6a5a48','#a8a49a']),camisa:T.camisa,pantalon:q(['#3a3f52','#54493c','#6a6a72']),zapatos:'#2a2622',antebrazo:piel,guante:piel,fill:.12,rim:[.20,.30,.55],
  pTorso:(c,w,h,f)=>{ruido(c,w,h,T.camisa,.12);if(f==='f'){if(T.n==='traje'){R(c,'#e8e8ee',6,0,4,12);R(c,'#a8322a',7,1,2,9)}if(T.n==='bata'){R(c,'#b9a8d8',6,0,1,h);R(c,'#b9a8d8',3,13,10,2)}if(T.n==='jersey')for(let y=4;y<h;y+=6)R(c,'#f0d8a0',0,y,w,2);if(T.n==='pijama')for(let y=2;y<h;y+=4)R(c,'#e8f0f4',0,y,w,1);if(T.n==='chaleco'){R(c,'#f4f0e4',5,0,6,h)}}for(let k=0;k<5;k++)R(c,osc,r()*w|0,r()*h|0,2+r()*3|0,1+r()*2|0);for(let x=0;x<w;x+=3)if(r()<.5)R(c,osc,x,h-2,2,2)},
  pCara:(c,o)=>{for(const x of[2,10]){R(c,'#5f7a4e',x-1,5,6,5);R(c,'#26301e',x,6,4,3)}R(c,'#5f7a4e',7,9,2,2);R(c,'#1c2418',4,12,8,2);R(c,'#e8e6c8',5,12,1,1);R(c,'#e8e6c8',9,13,1,1);R(c,'#5f7a4e',2,11,2,3);if(sp.pelo){ruido(c,16,3,sp.pelo,.12,1)}},
  extra(P,K){P.cuello.add(K([8.6,2,8.6],[-4.3,6.8,-4.3],sp.pelo));const m=E.mt(OJO,{em:2.2,fill:0,rim:[0,0,0]});P.ojos=[-1,1].map(s=>{const o=E.cub(.105,.105,.03,m,s*2*U,4.25*U,4.08*U);P.cuello.add(o);return o});
   if(T.n==='bata'){P.taza=new THREE.Group();P.taza.add(K([3,3.4,3],[-1.5,-1.7,-1.5],'#f4f0e4'),K([.8,2,1.6],[1.5,-1,-.8],'#f4f0e4'));P.bd.m.add(P.taza)}if(T.n==='traje'){const g=new THREE.Group();g.add(K([1.6,5,7],[-.8,-5.4,-3.5],'#6a4226'),K([.8,1,2.4],[-.4,-.4,-1.2],'#c9a24a'));P.bi.m.add(g)}}};
 return new Personaje(sp)};
export const andaZombi=(P,f,o={})=>P.pose({pi:[-Math.sin(f)*.42,Math.max(0,-Math.cos(f))*.3],pd:[Math.sin(f)*.42,Math.max(0,Math.cos(f))*.3],bi:[-1.35+.1*Math.sin(f*1.3),.06,.18],bd:[-1.2-.1*Math.sin(f*1.1),.06,.12],cab:[.06,Math.sin(f*.5)*.15,.16*Math.sin(f*.7)],lad:.07*Math.sin(f),inc:.08,...o});
// ---- la vaca: cuadrada y sin ninguna prisa ----
export class Vaca{constructor(){this.sp={escala:1};const at=new Atlas(512),mat=this.mat=matPieza(at.t,{fill:.22,rim:[.3,.35,.5]}),K=(...a)=>caja(at,mat,...a);this.at=at;const g=this.g=new THREE.Group(),r=rng(8);
  const cuero=(c,w,h,f)=>{ruido(c,w,h,'#f6efe2',.04);for(let k=0;k<3+w*h/220;k++){const x=(r()*w/2|0)*2-2,y=(r()*h/2|0)*2-2;ruidoEn(c,x,y,6+(r()*5|0)*2,4+(r()*4|0)*2,'#6a3f2a')}};
  this.cu=new THREE.Group();this.cu.position.set(0,12*U,0);g.add(this.cu);this.cu.add(K([13,11,20],[-6.5,0,-10],cuero),K([6,2,6],[-3,-1.6,-8],'#f2a8a8'));
  this.pat=[[-4,7],[4,7],[-4,-7],[4,-7]].map(([x,z])=>{const p=new THREE.Group();p.position.set(x*U,12*U,z*U);p.add(K([4,12,4],[-2,-12,-2],(c,w,h)=>{ruido(c,w,h,'#f6efe2',.04);c.save();c.translate(0,h-5);ruido(c,w,5,'#4a3630');c.restore()}));g.add(p);return p});
  this.cab=new THREE.Group();this.cab.position.set(0,20*U,10*U);g.add(this.cab);this.f=K([10,9,7],[-5,-4,0],(c,w,h,f)=>{ruido(c,w,h,'#6a3f2a',.05);if(f==='t')R(c,'#f6efe2',w/2-3,0,6,h)});this.cab.add(this.f);this.mor=new THREE.Group();this.mor.position.set(0,-2.2*U,7*U);this.cab.add(this.mor);this.mor.add(K([8,4.4,2.4],[-4,-2.4,0],(c,w,h,f)=>{ruido(c,w,h,'#f2b0a8',.04);if(f==='f'){R(c,'#8a4a4a',3,2,2,2);R(c,'#8a4a4a',w-5,2,2,2);R(c,'#8a4a4a',4,h-2,w-8,1)}}));
  this.cab.add(K([1.6,3.4,1.6],[-5.4,4.6,2],'#efe6d0'),K([1.6,3.4,1.6],[3.8,4.6,2],'#efe6d0'),K([3.4,2,1.4],[-8.2,2,2],'#6a3f2a'),K([3.4,2,1.4],[4.8,2,2],'#6a3f2a'));this.rabo=new THREE.Group();this.rabo.position.set(0,21*U,-10*U);this.rabo.add(K([1.2,9,1.2],[-.6,-9,-1.2],'#f6efe2'),K([2,3,2],[-1,-11.4,-1.6],'#4a3630'));g.add(this.rabo);this.cara({})}
 cara({parp=.35,lx=0,ly=0}={}){const k=[parp,lx,ly].join();if(k===this._k)return;this._k=k;const[p,w,h]=this.f.userData.reg.f;this.at.pinta(p,w,h,c=>{ruido(c,w,h,'#6a3f2a',.05,2,9);R(c,'#f6efe2',w/2-3,0,6,h);c.save();c.translate((w-16)/2,0);pintaOjos(c,{piel:'#6a3f2a',ojo:'#241410',parp,lx,ly,ceja:null});c.restore()})}
 pose({t=0,anda=0,masca=1,cab=[0,0,0]}={}){this.cab.rotation.set(...cab);this.mor.position.x=masca?Math.sin(t*5)*.035:0;this.mor.position.y=-2.2*U-(masca?Math.abs(Math.cos(t*5))*.02:0);this.rabo.rotation.set(.12,0,Math.sin(t*2.3)*.4);this.pat.forEach((p,i)=>{p.rotation.x=anda?Math.sin(t*5+(i%3?PI2:0))*.45*anda:0});return this}
 en(x,y,z,ry=0){this.g.position.set(x,y,z);this.g.rotation.y=ry;return this}
 luz(m){const p=this.g.position;this.mat.uniforms.uBL.value=Math.min(1,m.luzEn(p.x,p.y+1.2,p.z)+.02)}}
const PI2=Math.PI,ruidoEn=(c,x,y,w,h,col)=>{c.save();c.translate(x,y);c.beginPath();c.rect(0,0,w,h);c.clip();ruido(c,w,h,col,.06);c.restore()};
