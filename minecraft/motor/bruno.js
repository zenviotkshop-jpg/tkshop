// BRUNO, el que cuenta: un bebe gigante que lleva setenta años en el bosque (musgo, nido, setas y un pino por sonajero). El modelo elegido por el canal (ep07_escondite/modelos.js, I), articulado.
// Mide 7 bloques con escala 1 (en el video, 2.2). La raiz esta en el suelo, mirando a +z. pose(): cad altura y giro de la cadera, pi/pd piernas, inc torso, cab cabeza, bi/bd [x,y,z,codo x,codo z]. cara(): ojos, boca, cejas y lagrimas.
import * as THREE from 'three';import {matPieza} from './luz.js';import {rng} from './texturas.js';import * as P from './personajes.js';
const {Atlas,caja,ruido,R}=P,U=1/16,PI=Math.PI;
const grp=(p,x,y,z,rx=0,ry=0,rz=0)=>{const g=new THREE.Group();g.position.set(x*U,y*U,z*U);g.rotation.set(rx,ry,rz);p.add(g);return g};
const liso=(col,a=.08)=>(c,w,h)=>ruido(c,w,h,col,a,2),motas=(a,cols,k=.10)=>(c,w,h)=>{ruido(c,w,h,a,.10,2);const r=rng(w*13+h*5);for(let y=0;y<h;y+=2)for(let x=0;x<w;x+=2)if(r()<k)R(c,cols[r()*cols.length|0],x,y,2,2)};
const corteza=(a,b)=>(c,w,h)=>{ruido(c,w,h,a,.10,2);const r=rng(w*7+h);for(let x=0;x<w;x+=4)R(c,b,x+(r()*2|0),r()*h*.5|0,2,4+r()*h*.5|0)};
const VERDE=['#4f8f3a','#6aa845','#3d7a35','#86bd52'];
export const MANTA=[-.35,0,.10,1.2,-.3];
export class Bruno{
 constructor(){const at=new Atlas(2048),mat=this.mat=matPieza(at.t,{fill:.24,rim:[.75,.45,.55],bl:.1}),luz=this.luzm=matPieza(at.t,{fill:0,rim:[0,0,0],em:.7,bl:0}),K=(d,o,p,den=1,m=mat)=>caja(at,m,d,o,p,den);this.K=K;const g=this.g=new THREE.Group();
  const PI1='#f2b48e',PI2='#e59f7a',PELO='#e8842a',PELO2='#c9661a',piel=liso(PI1,.022),pliegue=liso(PI2,.03);
  const red=(p,w,h,d,x,y,z,pt,c=4)=>{c=Math.min(c,3.4);for(const[a,b]of[[w-2*c,d],[w,d-2*c]])p.add(K([a,h,b],[x-a/2,y,z-b/2],pt))};
  const cad=this.cad=grp(g,0,0,0);this.pi=[];
  for(const s of[1,-1]){const h=grp(cad,s*15,16,1,0,0,s*.16);red(h,25,9,25,0,-2,0,piel,5);red(h,22,1.2,22,0,-3,0,pliegue,5);red(h,20,8,20,0,-11,0,piel,4);h.add(K([16,6,22],[-8,-16,-8],piel));for(let i=0;i<5;i++){const t=[4.4,3.4,3.2,3,2.6][i],x=s*(-6.4+[0,3.9,7.1,10.2,13][i]);h.add(K([t,t*.9,3.4],[x-t/2,-16,13.4],piel))}this.pi.push(h)}
  const TE=(c,w,h)=>{ruido(c,w,h,'#cfd2dc',.025,1);if(h>6)for(let x=3;x<w;x+=9)R(c,'#b4b8c6',x,h*.45|0,1,h)};red(cad,54,7,42,0,15,1,TE);red(cad,70,11,54,0,21.6,1,TE);red(cad,71.4,2.6,55.4,0,31.6,1,liso('#e2e4ec',.02));
  const im=grp(cad,3,25.6,28.6,0,0,-.10);im.add(K([19,1.3,1.3],[-9,3,0],'#c4ccda'),K([19,1.3,1.3],[-9,-3,0],'#c4ccda'),K([1.3,7,1.3],[9,-2.8,0],'#c4ccda'),K([9,8,4],[-15,-4.6,-.6],motas('#c98a3e',['#b5762e'],.2)),K([5,2,3.4],[-13,-6.2,-.4],'#c98a3e'),K([11,4,5],[-16,2.6,-1],motas('#6b4424',['#865a32'],.4)),K([1.8,3,1.8],[-11.4,6.4,.4],'#6b4424'),K([2,3,.6],[-13.4,-1.4,3.4],'#f0c07a'));
  // un volante por detras del pañal: es lo que se le ve asomar por los lados de la farola
  for(let i=0;i<8;i++)cad.add(K([7,5,2],[-29+i*7.3,27,-28-(i&1)],liso(i&1?'#e2e4ec':'#c4c8d4',.03)));
  const to=this.to=grp(cad,0,33,0);[[69,53,0,6],[73,57,5.6,13],[68,51,18,8],[60,42,25.6,9]].forEach(([w,d,y,h])=>red(to,w,h+.2,d,0,y,2,piel,7));to.add(K([4,2.6,.8],[-2,8,30],'#c97f5c'));
  const cu=this.cu=grp(to,0,32,5);red(cu,46,5,36,0,-2,0,pliegue,6);[[56,42,0,5],[62,46,4.6,14],[54,41,18,6],[47,37,23.6,14]].forEach(([w,d,y,h])=>red(cu,w,h+.2,d,0,y,-d/2+22,piel,5));
  for(const s of[-1,1])cu.add(K([5,9,7],[s>0?23:-28,21,-4],piel),K([1.4,5,4],[s>0?27.2:-28.6,23,-2.4],PI2),K([11,6,.8],[s*21-5.5,9,21.8],(c,w,h)=>{ruido(c,w,h,'#ee8f78',.05,1);for(const[x,y]of[[2,1],[6,2],[4,4],[8,1]])R(c,'#b8583a',x,y,1,1)}));
  // ojos: abiertos (con pupila que se mueve), felices (un arco) y cerrados con fuerza
  this.ojo=[];for(const s of[-1,1]){const o=grp(cu,s*8.2,25.4,20.4),ab=grp(o,0,0,0);ab.add(K([13,12,2.4],[-6.5,-6,0],liso('#fffdf6',.01)));const pu=grp(ab,0,0,0);pu.add(K([7,8.4,.8],[-3.5,-4.2,2.3],'#2f8f6a'),K([4.4,6,.6],[-2.2,-3,3],'#0f0d14'),K([2,2,.4],[-2.4,.9,3.6],'#ffffff',1,luz));const la=grp(ab,0,0,0);la.add(K([4,5,1.6],[s>0?3:-7,-9,1.6],'#8fdcff',1,luz));
   const fe=grp(o,0,0,0);[[-6.5,-1,3],[-4.5,1.4,3],[-2,2.6,4],[1.5,1.4,3],[3.5,-1,3]].forEach(([x,y,w])=>fe.add(K([w,3,1.2],[x,y-1,1.2],'#5a2c1c')));const ce=grp(o,0,0,0);[[-6,0],[-3,-1],[0,-1],[3,0]].forEach(([x,y])=>ce.add(K([3.2,2.6,1.2],[x,s*x*.35+y,1.2],'#5a2c1c')));
   const e=grp(cu,s*9.4,35,22.4);e.add(K([16,4,3.2],[-8,-2,0],motas(PELO,[PELO2],.3)));const ch=grp(cu,0,0,0);ch.add(K([3.4,8,1],[s*15-1.7,6,22],'#8fdcff',1,luz),K([3,4,1],[s*17-1.5,-1,22.2],'#8fdcff',1,luz));this.ojo.push({s,ab,pu,la,fe,ce,e,ch})}
  cu.add(K([7,5,5],[-3.5,15.4,20.4],liso('#f0a07c',.03)),K([1.4,1.4,.5],[-2.4,15.6,25.2],'#b8684a'),K([1.4,1.4,.5],[1,15.6,25.2],'#b8684a'));
  // bocas
  const bo=(n,...m)=>{const q=grp(cu,0,0,0);q.add(...m);q.userData.n=n;return q};const NEG='#5a141c',LEN='#e2566a',DI='#ffffff';
  this.boca=[bo('llora',K([16,7,1],[-8,5.4,21.6],NEG),K([12,2.4,1.4],[-6,5.2,21.8],LEN),K([5,2.6,1.6],[-2.5,10,21.8],DI),K([18,2,1.8],[-9,12.2,21.6],PI2)),
   bo('grito',K([20,11,1],[-10,2.4,21.6],NEG),K([14,3.4,1.4],[-7,2.2,21.8],LEN),K([5,2.8,1.6],[-2.5,10.8,21.8],DI),K([22,2,1.8],[-11,13.2,21.6],PI2)),
   bo('o',K([8,8,1],[-4,4.6,21.6],NEG),K([10,1.6,1.6],[-5,12.4,21.6],PI2)),
   bo('risa',K([20,6,1],[-10,6.4,21.6],NEG),K([14,3,1],[-7,3.6,21.6],NEG),K([10,2.6,1.4],[-5,3.4,21.8],LEN),K([5,2.8,1.6],[-2.5,9.8,21.8],DI),K([2.4,3,1.4],[-12,10.6,21.6],PI2),K([2.4,3,1.4],[9.6,10.6,21.6],PI2)),
   bo('sonrisa',K([12,2,1.4],[-6,6,21.6],'#7a2c26'),K([2.2,2.4,1.4],[-8,7.6,21.6],'#7a2c26'),K([2.2,2.4,1.4],[5.8,7.6,21.6],'#7a2c26')),
   bo('puchero',K([10,2,1.6],[-5,8.6,21.6],'#7a2c26'),K([2,2,1.6],[-7,6.8,21.6],'#7a2c26'),K([2,2,1.6],[5,6.8,21.6],'#7a2c26'),K([8,2.8,3],[-4,4.8,21.2],liso('#e88a72',.04)))];
  const pe=motas(PELO,[PELO2,'#f59b3e'],.4);red(cu,49,6,39.4,0,37,3.4,pe);red(cu,41,4,33,0,42.6,3.4,pe);let q=grp(cu,0,45.6,8,.2);[[8,6,.0],[7,5,.7],[6,5,.8],[5,4,.8]].forEach(([w,h,a])=>{q=grp(q,0,0,0,a);q.add(K([w,h,w],[-w/2,0,-w/2],pe));q=grp(q,0,h-1.4,0)});for(const s of[-1,1])cu.add(K([3,10,18],[s>0?22:-25,29,-8],pe));
  // brazos: hombro (h), codo (e), muñeca (m) y el dedo de señalar
  this.br=[];for(const s of[1,-1]){const h=grp(to,s*33,29,5);h.rotation.order='YXZ';red(h,25,9,27,0,-6,0,piel,6);red(h,27,15,28,0,-20,0,piel,6);const e=grp(h,0,-19,1);red(e,24,12,24,0,-11,0,piel,6);red(e,20,1.4,20,0,-12,0,pliegue,5);red(e,20,8,20,0,-19.6,0,piel,5);const m=grp(e,0,-19,0);red(m,13,8,13,0,-8,0,piel,3);
   const pu=grp(m,0,0,0);for(let i=0;i<4;i++)pu.add(K([3,4.4,4.4],[-6.2+i*3.2,-10,-5.4],liso(PI1,.05)));const de=grp(m,0,0,0);de.add(K([4.6,13,4.6],[-s*3-2.3,-19,-1],piel),K([3.6,3,1],[-s*3-1.8,-18.6,3.2],'#f7cdb0'));for(let i=0;i<3;i++)de.add(K([3,4.4,4.4],[(s>0?0:-6.2)+i*3.2-(s>0?0:0),-10,-5.4],liso(PI1,.05)));
   const ab=grp(m,0,0,0);for(let i=0;i<4;i++)ab.add(K([3,8,3.6],[-6.4+i*3.3,-15.5+Math.abs(i-1.4)*.8,-3],piel));m.add(K([4,4.6,4],[-s*8-2,-5,-1],piel));this.br.push({s,h,e,m,pu,de,ab})}
  // las manos tapandose los ojos (va en la cabeza; el antebrazo de verdad se esconde)
  this.tapa=[1,-1].map(s=>{const t=grp(cu,s*9.4,25,25.4,-.06,0,s*.16);red(t,16,12,6,0,-7,0,piel,3);for(let i=0;i<4;i++)t.add(K([3.5,8.4,4.6],[-7.6+i*3.9,4.4+(i===0||i===3?-1:0),-2.2],piel));const f=grp(t,s*2,-5,-1,-.22,0,s*.86);red(f,19,18,17,0,-18,-2,piel,4);red(f,17,1.4,15,0,-7,-2,pliegue,3);red(f,23,12,22,0,-29,-3,piel,5);t.visible=false;return t});
  // musgo, hiedra, setas y nido
  const hojas=(p,w,d,n,h,sd,t)=>{const r=rng(sd);for(let i=0;i<n;i++){const x=(r()-.5)*w,z=(r()-.5)*d,s=t[0]+r()*(t[1]-t[0]);p.add(K([s,1.6+r()*h*.25,s],[x-s/2,-1+r()*1.2,z-s/2],motas(VERDE[i%4],[VERDE[(i+1)%4]],.4)))}},hie=(p,x,y,z,n,l,sd)=>{const r=rng(sd);for(let i=0;i<n;i++){const L=l*(.5+r()*.5),X=x+i*3.4;p.add(K([1.4,L,1],[X,y-L,z],VERDE[i%3]));for(let k=0;k<L/3;k++)p.add(K([3,2.4,1.4],[X-1+(k&1)*1.6,y-3-k*3,z+.3],VERDE[(i+k)%4]))}};
  hojas(grp(cu,-4,46.6,2),42,18,22,6,3,[4,7]);for(const s of[-1,1])hojas(grp(to,s*27,34.2,-1),24,12,9,5,s+9,[4,6]);hie(to,-26,30,30.6,4,8,6);hie(cad,14,33,29,5,18,8);
  const ni=grp(cu,-11,49,8);for(let i=0;i<14;i++){const a=i/14*2*PI;ni.add(K([5,3.4,3],[Math.cos(a)*6-2.5,-1,Math.sin(a)*6-1.5],['#b08a50','#8f6c3a'][i&1]))}this.paj=grp(ni,0,0,0);this.paj.add(K([6,6,8],[-3,1,-4],'#3f9fe0'),K([5,5,5],[-2.5,5,1],'#58b4f0'),K([1.8,1.4,2.4],[-.9,6.6,6],'#ffb02a'),K([1.2,1.4,.6],[-2.2,7.6,5.8],'#10131f'),K([1.2,1.4,.6],[1,7.6,5.8],'#10131f'));
  for(const[x,y,z,k]of[[24,34,8,1.1],[30,32,2,.8]])to.add(K([2.4*k,4*k,2.4*k],[x-1.2*k,y,z-1.2*k],'#f4ead0'),K([7*k,3*k,7*k],[x-3.5*k,y+3.6*k,z-3.5*k],motas('#d8362e',['#ffffff'],.14)));
  const p=this.pino=grp(this.br[0].m,0,-5,0);p.add(K([4,26,4],[-2,-12,-2],corteza('#6b4a2e','#4a301c')));[[24,6,10],[19,5,16],[19,4,21],[14,6,25],[10,6,31],[6,6,37]].forEach(([w,h,y])=>p.add(K([w,h,w],[-w/2,y,-w/2],motas('#2f7a48',['#27683a','#3b9355'],.4))));for(const[x,y]of[[-5,-13],[3,-14],[0,-16]])p.add(K([1.4,6,1.4],[x,y-2,0],'#8a6240'));
  this.g.visible=false;this.pose({});this.cara({})}
 en(x,y,z,s=2.2,ry=0){this.g.visible=true;this.g.position.set(x,y,z);this.g.scale.setScalar(s);this.g.rotation.set(0,ry,0);return this}
 // sen: sentado en el suelo. mi/md: 'puño','dedo','abierta'. pino: lo lleva en la mano izquierda (giro de mas)
 pose(o={}){const c=this.cad;c.position.y=((o.sen?-14:0)+(o.alto||0))*U;c.rotation.set(o.rx||0,o.giro||0,o.rz||0);[o.pi,o.pd].forEach((q,i)=>{const s=i?-1:1,[x=0,z=.16]=q||(o.sen?[-1.38,.30]:[0,.16]);this.pi[i].rotation.set(x,o.sen?s*.35:0,s*z);this.pi[i].position.z=(o.sen?17:1)*U;this.pi[i].position.y=(o.sen?21:16)*U});this.to.rotation.set(o.inc??.02,0,o.lad||0);const[a=.06,b=0,d=0]=o.cab||[];this.cu.rotation.set(a,b,d);
  [['bi','mi'],['bd','md']].forEach(([n,m],i)=>{const B=this.br[i],s=B.s,[x=-.5,y=0,z=.22,ex=-.8,ez=-.9]=o[n]||[];B.h.rotation.set(x,s*y,s*z);B.e.rotation.set(ex,0,s*ez);const q=o[m]||'puño';B.e.visible=!o.tapa;this.tapa[i].visible=!!o.tapa;B.pu.visible=q==='puño';B.de.visible=q==='dedo';B.ab.visible=q==='abierta';const w=o[m+'r'];B.m.rotation.set(...(w||[0,0,0]))});this.pino.visible=!!o.pino;if(o.pino)this.pino.rotation.set(...(Array.isArray(o.pino)?o.pino:[0,0,0]));this.paj.position.y=(o.paj||0)*U;return this}
 // ojos: 'abre','feliz','cierra'; mira [x,y] -1..1; ceja: >0 pena, <0 enfado; cejaY sube; lag: lagrimas
 cara({ojos='abre',mira=[0,0],boca='llora',ceja=.32,cejaY=0,lag=0}={}){for(const o of this.ojo){o.ab.visible=ojos==='abre';o.fe.visible=ojos==='feliz';o.ce.visible=ojos==='cierra';o.pu.position.set(mira[0]*2.6*U,mira[1]*1.8*U,0);o.la.visible=!!lag;o.ch.visible=!!lag;o.e.rotation.z=-o.s*ceja;o.e.position.y=(35+cejaY)*U}this.boca.forEach(b=>b.visible=b.userData.n===boca);return this}
 // el pino, siempre derecho lo sujete como lo sujete
 derecho(rz=0){this.g.updateMatrixWorld(true);const k=new THREE.Quaternion();this.pino.parent.getWorldQuaternion(k);this.pino.quaternion.copy(k.invert());this.pino.rotateZ(rz);return this}
}
