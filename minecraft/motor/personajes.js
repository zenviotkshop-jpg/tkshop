// Personajes de bloques articulados (codos y rodillas), caras pixeladas con expresiones y reparto del pueblo
import * as THREE from 'three';import {rng,hex} from './texturas.js';import {matPieza} from './luz.js';
const S=2,U=1/16;const css=(c,k=1)=>`rgb(${c.map(v=>Math.max(0,Math.min(255,v*k|0))).join()})`;
let semilla=1;
export const ruido=(c,w,h,col,a=.07,cell=2)=>{const C=typeof col==='string'?hex(col):col,r=rng(semilla++*7919);for(let y=0;y<h;y+=cell)for(let x=0;x<w;x+=cell){c.fillStyle=css(C,1+(r()*2-1)*a);c.fillRect(x,y,cell,cell)}};
export const R=(c,col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
export class Atlas{constructor(n=256){this.cv=document.createElement('canvas');this.cv.width=this.cv.height=n;this.c=this.cv.getContext('2d',{willReadFrequently:true});this.n=n;this.x=1;this.y=1;this.rh=0;const t=this.t=new THREE.CanvasTexture(this.cv);t.magFilter=THREE.NearestFilter;t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;t.flipY=true}
 sitio(w,h){if(this.x+w+2>this.n){this.x=1;this.y+=this.rh+2;this.rh=0}const p=[this.x,this.y];this.x+=w+2;this.rh=Math.max(this.rh,h);if(this.y+h>this.n)console.log('ERR atlas lleno');return p}
 pinta(p,w,h,fn){const c=this.c;c.save();c.translate(...p);c.beginPath();c.rect(0,0,w,h);c.clip();fn(c,w,h);c.restore();this.t.needsUpdate=true}}
// caja en unidades de pixel de personaje; o = esquina inferior relativa al pivote
export function caja(at,mat,[w,h,d],[ox,oy,oz],paint,den=S){
 const g=new THREE.BoxGeometry(w*U,h*U,d*U);g.translate((ox+w/2)*U,(oy+h/2)*U,(oz+d/2)*U);const uv=g.attributes.uv,reg={};
 [['r',d,h],['l',d,h],['t',w,d],['b',w,d],['f',w,h],['k',w,h]].forEach(([f,a,b],i)=>{const pw=Math.max(1,Math.round(a*den)),ph=Math.max(1,Math.round(b*den));const p=at.sitio(pw,ph);reg[f]=[p,pw,ph];at.pinta(p,pw,ph,(c)=>typeof paint==='string'?ruido(c,pw,ph,paint):paint(c,pw,ph,f));
  const e=.02,u0=(p[0]+e)/at.n,u1=(p[0]+pw-e)/at.n,v1=1-(p[1]+e)/at.n,v0=1-(p[1]+ph-e)/at.n;[[u0,v1],[u1,v1],[u0,v0],[u1,v0]].forEach((q,k)=>uv.setXY(i*4+k,...q))});
 const m=new THREE.Mesh(g,mat);m.userData.reg=reg;return m}
const grp=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x*U,y*U,z*U);p.add(g);return g};
export function pintaOjos(c,o){ // sobre 16x16
 const{ojo='#2b1c14',lx=0,ly=0,parp=0,susto=0,ceja=null,cejaY=0,piel='#e8b48c',tam=0}=o;const P=hex(piel);
 for(const s of[-1,1]){const x=s<0?2:10,y=5,w=4,h=5;const X=susto?x-(s<0?1:0):x,W=susto?5:w,Hh=susto?6:h,Y=susto?y-1:y;R(c,'#fff',X,Y,W,Hh);R(c,'#cfd8ee',X,Y+Hh-1,W,1);
  const pw=susto?2:3,ph=susto?2:4;const px=X+Math.round((W-pw)/2+lx*(W-pw)/2),py=Y+Math.round((Hh-ph)/2+ly*(Hh-ph)/2);R(c,ojo,px,py,pw,ph);if(!susto){R(c,'#0d0a12',px+(pw>2?1:0),py+1,pw>2?2:1,ph-2);}R(c,'#fff',px,py,1,1);
  const k=Math.round(parp*Hh);if(k>0){R(c,css(P,.84),X,Y,W,k);R(c,css(P,.55),X,Y+k-1,W,1)}
  if(ceja!==null){const cy=Y-2-cejaY-(susto?1:0);for(let i=0;i<W;i++){const dd=Math.round((s<0?i:W-1-i)/(W-1)*ceja);R(c,o.cejaCol||'#3a2418',X+i,cy+dd,1,o.cejaG||1)}}}}
export function pintaBoca(c,b,cx,cy,o={}){const L=o.labio||'#6b2326';const m={linea:()=>R(c,L,cx-2,cy,4,1),larga:()=>R(c,L,cx-3,cy,6,1),sonrisa:()=>{R(c,L,cx-2,cy+1,4,1);R(c,L,cx-3,cy,1,1);R(c,L,cx+2,cy,1,1)},triste:()=>{R(c,L,cx-2,cy,4,1);R(c,L,cx-3,cy+1,1,1);R(c,L,cx+2,cy+1,1,1)},
  o:()=>{R(c,'#3a0d14',cx-1,cy-1,3,3)},grito:()=>{R(c,'#3a0d14',cx-3,cy-1,6,4);R(c,'#fff',cx-3,cy-1,6,1);R(c,'#e2566a',cx-1,cy+2,3,1)},risa:()=>{R(c,'#3a0d14',cx-3,cy-1,6,3);R(c,'#fff',cx-3,cy-1,6,1);R(c,'#e2566a',cx-1,cy+1,3,1)},
  m1:()=>{R(c,L,cx-2,cy,3,1);R(c,L,cx+1,cy+1,2,1)},m2:()=>{R(c,L,cx-3,cy+1,2,1);R(c,L,cx-1,cy,3,1)}};(m[b]||m.linea)()}
export class Personaje{
 constructor(sp){this.sp=sp;const at=this.at=new Atlas(sp.atlas||256);const mat=this.mat=matPieza(at.t,{fill:sp.fill??.2,rim:sp.rim,bl:.3});this.g=new THREE.Group();const root=this.root=grp(this.g,0,0,0);
  const K=(...a)=>caja(at,mat,...a);this.K=K;const cam=sp.camisa||'#4a7fd0',pan=sp.pantalon||'#37405e',zap=sp.zapatos||'#33241e',piel=sp.piel||'#e8b48c';
  const cad=this.cadera=grp(root,0,12,0),tor=this.torso=grp(cad,0,0,0);tor.add(K([8,12,4],[-4,0,-2],sp.pTorso||((c,w,h,f)=>{ruido(c,w,h,cam);if(f==='f'||f==='k')R(c,'rgba(0,0,0,.22)',0,h-2,w,2)})));
  const cu=this.cuello=grp(tor,0,12,0);const HS=sp.cab||[8,8,8];this.cabeza=K(HS,[-HS[0]/2,0,-HS[2]/2],(c,w,h,f)=>{ruido(c,w,h,piel,.04);if(sp.pelo&&!sp.calvo){if(f==='t'||f==='k')ruido(c,w,h,sp.pelo,.12);if(f==='l'||f==='r')ruido(c,w,h*.55|0,sp.pelo,.12)}});cu.add(this.cabeza);
  this.mof=[-1,1].map(s=>{const m=K([1.6,3,3],[-.8,-1.5,-1.5],piel);const g=grp(cu,s*HS[0]/2,2.4,2);g.add(m);g.scale.setScalar(.01);return g});
  const brazo=s=>{const h=grp(tor,s*6,11,0);h.add(K([4,6.5,4],[-2,-4.5,-2],sp.pBrazo||cam));const e=grp(h,0,-4.5,0);e.add(K([3.8,5.5,3.8],[-1.9,-5.5,-1.9],(c,w,hh,f)=>{if(f==='b'||f==='t')return ruido(c,w,hh,piel,.05);ruido(c,w,hh,sp.antebrazo||sp.pBrazo||cam);ruido(c,w,hh,'#000000',0);ruido(c,w,hh,sp.antebrazo||cam);c.save();c.translate(0,hh-5);ruido(c,w,6,sp.guante||piel,.05);c.restore()}));const m=grp(e,0,-5.5,0);return{h,e,m}};
  const pierna=s=>{const h=grp(cad,s*2,0,0);h.add(K([4,6,4],[-2,-6,-2],pan));const k=grp(h,0,-6,0);k.add(K([3.9,6,3.9],[-1.95,-6,-1.95],(c,w,hh,f)=>{ruido(c,w,hh,pan);if(f==='b')return ruido(c,w,hh,zap);c.save();c.translate(0,hh-4);ruido(c,w,4,zap);c.restore()}));return{h,k}};
  this.bi=brazo(1);this.bd=brazo(-1);this.pi=pierna(1);this.pd=pierna(-1);sp.extra?.(this,K,grp);this.cara({});this.g.scale.setScalar(sp.escala||1);
  this.g.traverse(o=>{if(o.isMesh)o.frustumCulled=true})}
 cara(o){const sp=this.sp;const k=JSON.stringify(o);if(k===this._k)return;this._k=k;const[p,w,h]=this.cabeza.userData.reg.f;this.at.pinta(p,w,h,c=>{semilla=99;const piel=sp.piel||'#e8b48c';ruido(c,w,h,piel,.04);if(sp.pCara){sp.pCara(c,{...sp.c,...o,piel},this);return}
   if(sp.pelo&&!sp.calvo){ruido(c,w,3,sp.pelo,.12,1);R(c,css(hex(sp.pelo)),0,0,2,sp.patilla||6);R(c,css(hex(sp.pelo)),w-2,0,2,sp.patilla||6)}
   const q={ceja:0,cejaCol:sp.pelo||'#4a3020',piel,...sp.c,...o};R(c,'rgba(255,90,90,.28)',1,11,2,2);R(c,'rgba(255,90,90,.28)',13,11,2,2);pintaOjos(c,q);if(!sp.sinNariz)R(c,css(hex(piel),.8),7,9,2,2);pintaBoca(c,q.boca||'linea',8,14,q)});sp.luego?.({...sp.c,...o},this)}
 moflete(a,b){this.mof[0].scale.setScalar(Math.max(.01,a));this.mof[1].scale.setScalar(Math.max(.01,b))}
 // pose: cab[x,y,z] bi/bd[x,z,codo,y] pi/pd[x,rodilla,z] inc, giro, alto
 pose(o={}){const[a,b,c]=o.cab||[0,0,0];this.cuello.rotation.set(a,b,c);for(const n of['bi','bd']){const[x=0,z=0,e=0,y=0]=o[n]||[];const s=n==='bi'?1:-1;this[n].h.rotation.set(x,y*s,z*s,'YXZ');this[n].e.rotation.x=-e}
  for(const n of['pi','pd']){const[x=0,k=0,z=0]=o[n]||[];this[n].h.rotation.set(x,0,z*(n==='pi'?1:-1));this[n].k.rotation.x=k}this.torso.rotation.set(o.inc||0,o.giro||0,o.lad||0);this.root.position.y=(o.alto||0)*U;this.root.rotation.set(o.rx||0,0,o.rz||0);return this}
 andar(f,a=.6,o={}){const s=Math.sin(f),c=Math.cos(f);return this.pose({pi:[-s*a,Math.max(0,-c)*a*1.3],pd:[s*a,Math.max(0,c)*a*1.3],bi:[s*a*.9,.05,.3],bd:[-s*a*.9,.05,.3],alto:Math.abs(c)*.7*a,cab:[0,0,s*.03],giro:s*.08,...o})}
 en(x,y,z,ry=0){this.g.position.set(x,y,z);this.g.rotation.y=ry;return this}
 luz(m){const p=this.g.position;this.mat.uniforms.uBL.value=Math.min(1,m.luzEn(p.x,p.y+1.2,p.z)+.02)}
}
// ---------- piezas ----------
const chistera=(col,cin)=>(P,K)=>{P.cuello.add(K([11,1.2,11],[-5.5,7.4,-5.5],col),K([7.6,8,7.6],[-3.8,8.4,-3.8],(c,w,h,f)=>{ruido(c,w,h,col);if('flrk'.includes(f))ruido2(c,0,h-4,w,3,cin)}))};
const ruido2=(c,x,y,w,h,col)=>{c.save();c.translate(x,y);c.beginPath();c.rect(0,0,w,h);c.clip();ruido(c,w,h,col);c.restore()};
export const gorro=(col,b='#f4f4ff',pom=true)=>(P,K)=>{P.cuello.add(K([8.8,2.4,8.8],[-4.4,5.6,-4.4],b),K([8.4,3.4,8.4],[-4.2,7.8,-4.2],col));if(pom)P.cuello.add(K([3,3,3],[-1.5,11,-1.5],b))};
export const bufanda=(col,col2)=>(P,K)=>{const pt=(c,w,h)=>{for(let x=0;x<w;x+=4){ruido2(c,x,0,2,h,col);ruido2(c,x+2,0,2,h,col2||col)}};P.torso.add(K([9.4,2.6,6],[-4.7,10.6,-3],pt),K([2.4,6,1.2],[1.4,5,2.2],(c,w,h)=>{for(let y=0;y<h;y+=4){ruido2(c,0,y,w,2,col);ruido2(c,0,y+2,w,2,col2||col)}}))};
const bigote=(col,o={})=>(P,K)=>{P.cuello.add(K([5,1,.9],[-2.5,1.5,3.9],col),K([1.2,1.4,.9],[2.2,o.arriba?1.9:.6,3.9],col),K([1.2,1.4,.9],[-3.4,o.arriba?1.9:.6,3.9],col))};
const varios=(...f)=>(...a)=>f.forEach(x=>x(...a));
export function gorroFiesta(P,K,y=8,c1='#ff4fa3',c2='#ffd84a'){const g=new THREE.Group();const pt=(a,b)=>(c,w,h)=>{ruido(c,w,h,a);for(let x=0;x<w;x+=4)R(c,b,x,(x/2%2|0),1,1)};[[5,2],[4,2],[3,2],[2,2]].forEach(([w,h],i)=>g.add(K([w,h,w],[-w/2,i*2,-w/2],pt(i%2?c2:c1,i%2?c1:'#ffffff'))));g.add(K([2,2,2],[-1,8,-1],'#ffffff'));g.position.set(1.5*U,y*U,0);g.rotation.z=-.2;P.cuello.add(g);return g}
// ---------- TUGA: protagonista del canal ----------
export const tortuga=(q={})=>{const C={p:'#46cf9b',h:'#6ceabb',o:'#1c6b4d',oo:'#12503a',l:'#38b585',z:'#2fae80',n:'#3fc391',c1:'#a4642f',c2:'#5f3417',c3:'#c98343',c4:'#e8ab66',b1:'#e8403a',b2:'#ffd24a',...q};return{escala:.92,atlas:512,piel:C.p,camisa:C.p,cab:[9.5,8.5,9],fill:.24,rim:[.35,.45,.9],zapatos:C.z,pantalon:C.n,antebrazo:C.p,
 pTorso:(c,w,h,f)=>{ruido(c,w,h,f==='f'?'#f6e3a4':C.p);if(f==='f')for(let y=5;y<h;y+=6)R(c,'#d9bd73',0,y,w,1)},
 pCara(c,o,P){const lx=o.lx||0,ly=o.ly||0,susto=o.susto||0,parp=o.parp??.35;for(const s of[-1,1]){const x=s<0?1:12,y=1,w=6,h=8;R(c,C.o,x-1,y-1,w+2,h+1);R(c,'#fff',x,y,w,h);R(c,'#cfe6ee',x,y+h-1,w,1);const pw=susto?2:4,ph=susto?3:6,px=x+Math.round((w-pw)/2+lx*(w-pw)/2),py=y+Math.round((h-ph)/2+ly*(h-ph)/2)+(susto?0:1);R(c,'#10131f',px,py,pw,ph);R(c,'#fff',px+(pw>2?1:0),py+(ph>4?1:0),pw>2?2:1,pw>2?2:1);
   const k=Math.round((susto?0:Array.isArray(parp)?parp[s<0?0:1]:parp)*h);if(k>0){R(c,C.l,x,y,w,k);R(c,C.o,x,y+k-1,w,1)}if(o.ceja!=null)for(let i=0;i<w;i++){const d=Math.round((s<0?i:w-1-i)/(w-1)*o.ceja);R(c,C.oo,x+i,Math.max(0,y-2+d-(o.cejaY||0)),1,1)}}
  R(c,'rgba(255,120,130,.55)',0,12,3,2);R(c,'rgba(255,120,130,.55)',16,12,3,2);},
 luego(o,P){const h=P.hocico;if(!h)return;const[p,w,hh]=h.userData.reg.f;P.at.pinta(p,w,hh,c2=>{semilla=77;ruido(c2,w,hh,C.h,.04);R(c2,C.o,3,1,2,1);R(c2,C.o,w-5,1,2,1);pintaBoca(c2,o.boca||'linea',w/2|0,4,{labio:C.oo})})},
 extra(P,K){P.hocico=K([7,3.6,1.8],[-3.5,.1,4.4],C.h);P.cuello.add(P.hocico);
  const placa=(c,w,h,f)=>{ruido(c,w,h,C.c1,.1);const L=C.c2;if(f==='k'){for(const[x,y,a,b]of[[1,1,8,7],[11,1,8,7],[1,10,5,8],[8,10,5,8],[15,10,4,8],[1,20,8,5],[11,20,8,5]]){R(c,L,x-1,y-1,a+2,b+2);ruido2(c,x,y,a,b,C.c3);R(c,C.c4,x+1,y+1,2,1)}}else{for(let y=2;y<h;y+=7)R(c,L,0,y,w,1)}};
  const g=P.caparazon=new THREE.Group();g.add(K([12,14,1.6],[-6,-1.5,-3.4],'#f0dca0'),K([10.5,12.5,3.6],[-5.25,-.8,-7],placa),K([7.5,9,1.4],[-3.75,1,-8.3],placa));P.torso.add(g);P.torso.add(K([1.6,2,2.5],[-.8,-1.2,-5],C.p));
  const nb=P.torso.children.length;bufanda(C.b1,C.b2)(P,K);P.buf=P.torso.children.slice(nb);P.gf=gorroFiesta(P,K,8.4);q.extra?.(P,K)}}};
export const TUGA=tortuga();
// Turbo: el hermano rapido. Naranja, cinta de correr y gafas de piloto
export const TURBO=tortuga({p:'#f2a03c',h:'#ffc873',o:'#8a3f12',oo:'#6a2c0c',l:'#d9812a',z:'#d9812a',n:'#e8923a',c1:'#a8322a',c2:'#5c1512',c3:'#d8503f',c4:'#ff9a80',b1:'#2f7fe0',b2:'#ffffff',extra(P,K){
 P.cinta=new THREE.Group();P.cinta.add(K([10,2,9.5],[-5,6.4,-4.75],(c,w,h)=>{ruido(c,w,h,'#e23a2e');ruido2(c,0,h/2-1|0,w,1,'#ffffff')}),K([1.6,1.4,5],[-2.6,6.6,-9.4],'#e23a2e'),K([1.6,1.4,4],[.8,6,-8.6],'#c92f26'));
 P.cinta.add(K([10,1,.8],[-5,8.6,4.2],'#3a2a26'),K([4,2.6,1.4],[-4.6,8.2,4],(c,w,h)=>{ruido(c,w,h,'#ffd24a');R(c,'#7fe0ff',1,1,w-2,h-2);R(c,'#e8fbff',2,1,2,1)}),K([4,2.6,1.4],[.6,8.2,4],(c,w,h)=>{ruido(c,w,h,'#ffd24a');R(c,'#7fe0ff',1,1,w-2,h-2);R(c,'#e8fbff',2,1,2,1)}));P.cuello.add(P.cinta);
 P.dorsal=K([6,5,.5],[-3,3.6,2],(c,w,h,f)=>{ruido(c,w,h,'#fdfdff',.03);if(f==='f'){R(c,'#d8322e',5,1,2,8);R(c,'#d8322e',4,2,1,1);R(c,'#d8322e',4,8,4,1)}});P.torso.add(P.dorsal)}});
export const PASTOR={piel:'#e0a878',pelo:'#6a4a2a',camisa:'#f0ead8',pantalon:'#5a4a36',c:{ceja:-1,ojo:'#3a2a18'},pTorso:(c,w,h,f)=>{ruido(c,w,h,'#7a5434',.1);if(f==='f'){R(c,'#f0ead8',5,0,6,h);R(c,'#c9a24a',4,8,1,2);R(c,'#c9a24a',11,8,1,2)}},extra:varios((P,K)=>P.cuello.add(K([14,1.2,14],[-7,7.2,-7],'#e0b75a'),K([8.6,3.6,8.6],[-4.3,8.2,-4.3],(c,w,h,f)=>{ruido(c,w,h,'#e8c36a');if(f!=='t')R(c,'#8a4a24',0,h-3,w,2)})),bigote('#6a4a2a'),bufanda('#4f9a5a','#e8e0c8'))};
export const PANADERO={piel:'#f0bf98',pelo:'#5a3a22',camisa:'#f4f1ea',pantalon:'#6a7690',c:{ceja:-1,cejaG:1},pTorso:(c,w,h,f)=>{ruido(c,w,h,'#f4f1ea');if(f==='f'){for(let y=3;y<h;y+=6)for(const x of[5,10])R(c,'#4a6cc0',x,y,1,1);R(c,'#d23c3c',0,0,w,3)}},extra:varios((P,K)=>{P.gp=new THREE.Group();P.gp.add(K([8.6,3,8.6],[-4.3,7,-4.3],'#ffffff'),K([10.4,5,10.4],[-5.2,10,-5.2],'#fbfbff'));P.cuello.add(P.gp);P.plata=new THREE.Group();const al=(c,w,h)=>{ruido(c,w,h,'#b9c4d4',.28,1)};P.plata.add(K([9,3,9],[-4.5,6.5,-4.5],al),K([6,3,6],[-3,9.5,-3],al),K([3,4,3],[-1.5,12.5,-1.5],al));P.plata.visible=false;P.cuello.add(P.plata)},bigote('#5a3a22'))};
export const ALCALDE={piel:'#f3c7a2',pelo:'#2a2026',camisa:'#23263a',pantalon:'#1c1e2e',c:{ceja:-1,ojo:'#3b5a2a'},pTorso:(c,w,h,f)=>{ruido(c,w,h,'#23263a');if(f==='f'){R(c,'#f4f4fa',5,0,6,9);R(c,'#c23',7,1,2,5)}if(f==='f'||f==='k')for(let i=0;i<h;i++){const x=f==='f'?i*.62:w-i*.62-1;R(c,'#d8322e',x-2,i,2,1);R(c,'#ffce3a',x,i,2,1);R(c,'#d8322e',x+2,i,2,1)}},extra:varios(chistera('#1d1a24','#d8322e'),bigote('#6a3a20',{arriba:1}),(P,K)=>{P.cuello.add(K([9.4,9,1],[-4.7,-9,2.2].map((v,i)=>i==1?-1.2:v),(c,w,h)=>c.clearRect(0,0,w,h)))})};
export const ABUELA={escala:.86,piel:'#eebf9e',pelo:'#dfe3ee',camisa:'#8a4fc0',pantalon:'#6a3aa0',zapatos:'#3a2340',c:{ceja:0,cejaCol:'#c8ccda',ojo:'#3a5a8a'},pTorso:(c,w,h,f)=>{ruido(c,w,h,'#8a4fc0');for(let y=2;y<h;y+=5)for(let x=(y%2)*2+1;x<w;x+=5)R(c,'#ffd9f0',x,y,1,1);if(f==='f')ruido2(c,3,8,w-6,h,'#f5efe4')},extra:varios((P,K)=>{P.cuello.add(K([9,3.4,9],[-4.5,6,-4.8],'#e6e9f4'),K([5,4.4,5],[-2.5,9,-4],'#dfe3ee'));const aro=c=>'#ffcf4a';for(const s of[-1,1])P.cuello.add(K([4,.7,.7],[s*2.1-2,5.6,4.1],'#ffcf4a'),K([4,.7,.7],[s*2.1-2,2.7,4.1],'#ffcf4a'),K([.7,3.4,.7],[s*4-.35,2.7,4.1],'#ffcf4a'),K([.7,3.4,.7],[s*.4-.35,2.7,4.1],'#ffcf4a'));P.cadera.add(K([10,9,6.5],[-5,-8,-3.25],'#7a45b0'))},bufanda('#e46aa8','#f7a8d0'))};
export const ABUELO={piel:'#c9c9c9',pelo:'#f2f2f2',camisa:'#8c8c8c',pantalon:'#5a5a5a',zapatos:'#333333',fill:.3,rim:[.5,.6,.9],c:{ceja:1,cejaCol:'#ffffff',cejaG:2,ojo:'#333'},extra:varios((P,K)=>{P.cuello.add(K([9.4,2.6,9.4],[-4.7,6.6,-4.7],(c,w,h)=>{for(let x=0;x<w;x+=4){ruido2(c,x,0,2,h,'#6e6e6e');ruido2(c,x+2,0,2,h,'#888888')}}),K([9.4,1,3],[-4.7,6.4,4.4],'#5c5c5c'))},bigote('#ffffff'),bufanda('#a8a8a8','#d8d8d8'))};
const PIEL=['#f3c7a2','#e8b48c','#c98a5e','#8d5a3a','#6b4230','#f7d3b8'],PELO=['#2a1c18','#5a3a22','#a5622a','#e0b050','#3a2a3a','#c04a2a'],ROPA=['#e2513f','#3f7fe0','#f0b030','#2fa06a','#9a55d0','#f07fb0','#30b0b8','#f0ead8','#d8662a'];
export function vecino(i){const r=rng(i*977+13),q=a=>a[r()*a.length|0];const col=q(ROPA),c2=q(ROPA);const sp={piel:q(PIEL),pelo:q(PELO),camisa:col,pantalon:q(['#37405e','#4a3a2e','#2f4a44','#5a4a70','#3a3a46']),escala:.88+r()*.16,c:{ojo:q(['#3a2418','#2a5a3a','#2a4a8a'])}};
 const k=r();const e=[];if(k<.5)e.push(gorro(q(ROPA),q(['#f4f4ff','#ffe9b0'])));else if(k<.68)e.push((P,K)=>gorroFiesta(P,K,8,q(ROPA),q(ROPA)));else if(k<.8)e.push(chistera('#3a2a3a',q(ROPA)));else e.push((P,K)=>P.cuello.add(K([8.8,3,8.8],[-4.4,6.4,-4.6],sp.pelo),K([8.6,5,3],[-4.3,2,-4.8],sp.pelo)));if(r()<.65)e.push(bufanda(c2,q(ROPA)));if(r()<.22)e.push(bigote(sp.pelo));sp.extra=varios(...e);return new Personaje(sp)}
// ---------- atrezo ----------
export class Atrezo{constructor(n=1024){this.at=new Atlas(n);this.mat=matPieza(this.at.t,{fill:.1,bl:.6});this.uvaMat=matPieza(this.at.t,{fill:.16,bl:.45,em:.07,rim:[.3,.6,.2],keep:0});this.K=(d,o,p,m,den)=>caja(this.at,m||this.mat,d,o,p,den);const K=this.K;
  this._u=K([4,4,4],[-2,-2,-2],(c,w,h,f)=>{ruido(c,w,h,'#9fdc3c',.08);R(c,'#7dbb27',0,h-2,w,2);R(c,'#7dbb27',w-1,0,1,h);R(c,'#d9ff8a',1,1,3,2);R(c,'#f8ffe0',1,1,1,1)},this.uvaMat);
  this._p=K([4,4,4],[-2,-2,-2],(c,w,h)=>{ruido(c,w,h,'#e9f2b8',.05);R(c,'#fffff0',1,1,2,2);R(c,'#c9d48a',0,h-1,w,1)},matPieza(this.at.t,{fill:.12,bl:.3,em:.03}));
  this._r=K([1,1.6,1],[-.5,1.8,-.5],'#7a5a2a')}
 uva(pelada){const g=new THREE.Group();const a=(pelada?this._p:this._u).clone();g.add(a);if(!pelada)g.add(this._r.clone());return g}
 // plato con n huecos en rejilla 4x3; devuelve {g,uvas[]}
 plato(n=12,o={}){const K=this.K,g=new THREE.Group();const pt=(c,w,h,f)=>{ruido(c,w,h,'#c3cde4',.03);if(f==='t'){c.fillStyle='#2f63c8';for(let i=0;i<w;i+=4){c.fillRect(i,1,2,2);c.fillRect(i,h-3,2,2)}for(let i=0;i<h;i+=4){c.fillRect(1,i,2,2);c.fillRect(w-3,i,2,2)}}};g.add(K([22,1,17],[-11,0,-8.5],pt),K([18,.8,13],[-9,-.8,-6.5],'#9aa6c4'),K([22,1,1],[-11,1,-8.5],'#b4c0dc'),K([22,1,1],[-11,1,7.5],'#b4c0dc'),K([1,1,17],[-11,1,-8.5],'#b4c0dc'),K([1,1,17],[10,1,-8.5],'#b4c0dc'));const uvas=[];for(let i=0;i<n;i++){const u=this.uva(o.pelada);u.position.set((-7.05+(i%4)*4.7)*U,3*U,(-4.7+(i/4|0)*4.7)*U);u.userData.p=u.position.clone();g.add(u);uvas.push(u)}return{g,uvas}}
 platoSimple(){const g=new THREE.Group();g.add(this.K([14,.8,10],[-7,0,-5],'#c3cde4',null,1),this.K([11,2.4,8],[-5.5,.8,-4],(c,w,h,f)=>{for(let y=0;y<h;y+=6)for(let x=0;x<w;x+=6){R(c,'#7dbb27',x,y,6,6);R(c,'#a4e23f',x,y,5,5);R(c,'#e4ffa0',x+1,y+1,2,1)}},this.uvaMat));return g}
 texto(w,h,fn,den=4,d=1){return this.K([w,h,d],[-w/2,-h/2,-d/2],(c,pw,ph,f)=>{ruido(c,pw,ph,'#b88448',.08,2);if(f==='f')fn(c,pw,ph)},null,den)}
}
