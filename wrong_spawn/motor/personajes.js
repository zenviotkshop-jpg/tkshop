// Personajes de bloques articulados (codos y rodillas) y caras pixeladas con expresiones. Viene del motor de Tuga (minecraft/motor); el reparto de cada video va en su carpeta
import * as THREE from 'three';import {rng,hex} from './texturas.js';import {matPieza} from './luz.js';
const S=2,U=1/16;const css=(c,k=1)=>`rgb(${c.map(v=>Math.max(0,Math.min(255,v*k|0))).join()})`;
let semilla=1;
export const ruido=(c,w,h,col,a=.07,cell=2,sem)=>{/* sem: grano fijo, para lo que se repinta fotograma a fotograma */const C=typeof col==='string'?hex(col):col,r=rng((sem??semilla++)*7919);for(let y=0;y<h;y+=cell)for(let x=0;x<w;x+=cell){c.fillStyle=css(C,1+(r()*2-1)*a);c.fillRect(x,y,cell,cell)}};
export const R=(c,col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
export class Atlas{constructor(n=256){this.cv=document.createElement('canvas');this.cv.width=this.cv.height=n;this.c=this.cv.getContext('2d',{willReadFrequently:true});this.n=n;this.x=1;this.y=1;this.rh=0;const t=this.t=new THREE.CanvasTexture(this.cv);t.magFilter=THREE.NearestFilter;t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;t.flipY=true}
 sitio(w,h){if(this.x+w+2>this.n){this.x=1;this.y+=this.rh+2;this.rh=0}const p=[this.x,this.y];this.x+=w+2;this.rh=Math.max(this.rh,h);if(this.y+h>this.n&&!this.lleno){this.lleno=1;console.log('ERR atlas lleno',this.n)}return p}
 pinta(p,w,h,fn){const c=this.c;c.save();c.translate(...p);c.beginPath();c.rect(0,0,w,h);c.clip();fn(c,w,h);c.restore();this.t.needsUpdate=true}}
// caja en unidades de pixel de personaje; o = esquina inferior relativa al pivote
export function caja(at,mat,[w,h,d],[ox,oy,oz],paint,den=S){
 const g=new THREE.BoxGeometry(w*U,h*U,d*U);g.translate((ox+w/2)*U,(oy+h/2)*U,(oz+d/2)*U);const uv=g.attributes.uv,reg={};
 [['r',d,h],['l',d,h],['t',w,d],['b',w,d],['f',w,h],['k',w,h]].forEach(([f,a,b],i)=>{const pw=Math.max(1,Math.round(a*den)),ph=Math.max(1,Math.round(b*den));const p=at.sitio(pw,ph);reg[f]=[p,pw,ph];at.pinta(p,pw,ph,(c)=>typeof paint==='string'?ruido(c,pw,ph,paint):paint(c,pw,ph,f));
  const e=.02,u0=(p[0]+e)/at.n,u1=(p[0]+pw-e)/at.n,v1=1-(p[1]+e)/at.n,v0=1-(p[1]+ph-e)/at.n;[[u0,v1],[u1,v1],[u0,v0],[u1,v0]].forEach((q,k)=>uv.setXY(i*4+k,...q))});
 const m=new THREE.Mesh(g,mat);m.userData.reg=reg;return m}
const grp=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x*U,y*U,z*U);p.add(g);return g};
export function pintaOjos(c,o){ // sobre 16x16
 const{ojo='#2b1c14',lx=0,ly=0,parp=0,susto=0,ceja=null,cejaY=0,piel='#e8b48c',tam=0,rojo=0}=o;const P=hex(piel);
 for(const s of[-1,1]){const x=s<0?2:10,y=5,w=4,h=5;const X=susto?x-(s<0?1:0):x,W=susto?5:w,Hh=susto?6:h,Y=susto?y-1:y;R(c,'#fff',X,Y,W,Hh);R(c,'#cfd8ee',X,Y+Hh-1,W,1);if(rojo){R(c,'#ffd9d2',X,Y,W,Hh);R(c,'#e8483a',X,Y+1,1,1);R(c,'#e8483a',X+W-1,Y+2,1,1);R(c,'#e8483a',X,Y+Hh-2,1,1);R(c,'#ff9a8a',X,Y+Hh-1,W,1)}
  const pw=susto?2:3,ph=susto?2:4;const px=X+Math.round((W-pw)/2+lx*(W-pw)/2),py=Y+Math.round((Hh-ph)/2+ly*(Hh-ph)/2);R(c,ojo,px,py,pw,ph);if(!susto){R(c,'#0d0a12',px+(pw>2?1:0),py+1,pw>2?2:1,ph-2);}R(c,'#fff',px,py,1,1);
  const k=Math.round((Array.isArray(parp)?parp[s<0?0:1]:parp)*Hh);if(k>0){R(c,css(P,.84),X,Y,W,k);R(c,css(P,.55),X,Y+k-1,W,1)}
  if(ceja!==null){const cy=Y-2-cejaY-(susto?1:0);for(let i=0;i<W;i++){const dd=Math.round((s<0?i:W-1-i)/(W-1)*ceja);R(c,o.cejaCol||'#3a2418',X+i,cy+dd,1,o.cejaG||1)}}}}
export function pintaBoca(c,b,cx,cy,o={}){const L=o.labio||'#6b2326';const m={linea:()=>R(c,L,cx-2,cy,4,1),larga:()=>R(c,L,cx-3,cy,6,1),sonrisa:()=>{R(c,L,cx-2,cy+1,4,1);R(c,L,cx-3,cy,1,1);R(c,L,cx+2,cy,1,1)},triste:()=>{R(c,L,cx-2,cy,4,1);R(c,L,cx-3,cy+1,1,1);R(c,L,cx+2,cy+1,1,1)},
  titere:()=>{R(c,'#1c0a06',cx-4,cy-2,1,6);R(c,'#1c0a06',cx+3,cy-2,1,6);R(c,'#1c0a06',cx-3,cy-2,6,1);R(c,'#fff',cx-3,cy-1,6,1)},o:()=>{R(c,'#3a0d14',cx-1,cy-1,3,3)},grito:()=>{R(c,'#3a0d14',cx-3,cy-1,6,4);R(c,'#fff',cx-3,cy-1,6,1);R(c,'#e2566a',cx-1,cy+2,3,1)},risa:()=>{R(c,'#3a0d14',cx-3,cy-1,6,3);R(c,'#fff',cx-3,cy-1,6,1);R(c,'#e2566a',cx-1,cy+1,3,1)},
  m1:()=>{R(c,L,cx-2,cy,3,1);R(c,L,cx+1,cy+1,2,1)},m2:()=>{R(c,L,cx-3,cy+1,2,1);R(c,L,cx-1,cy,3,1)}};(m[b]||m.linea)()}
export class Personaje{
 constructor(sp){this.sp=sp;const at=this.at=new Atlas(sp.atlas||256);const mat=this.mat=matPieza(at.t,{fill:sp.fill??.2,rim:sp.rim,bl:.3});this.g=new THREE.Group();const root=this.root=grp(this.g,0,0,0);
  const K=(...a)=>caja(at,mat,...a);this.K=K;const cam=sp.camisa||'#4a7fd0',pan=sp.pantalon||'#37405e',zap=sp.zapatos||'#33241e',piel=sp.piel||'#e8b48c';
  const cad=this.cadera=grp(root,0,12,0),tor=this.torso=grp(cad,0,0,0);tor.add(K([8,12,4],[-4,0,-2],sp.pTorso||((c,w,h,f)=>{ruido(c,w,h,cam);if(f==='f'||f==='k')R(c,'rgba(0,0,0,.22)',0,h-2,w,2)})));
  const cu=this.cuello=grp(tor,0,12,0);const HS=sp.cab||[8,8,8];this.cabeza=K(HS,[-HS[0]/2,0,-HS[2]/2],(c,w,h,f)=>{ruido(c,w,h,piel,.04);if(sp.pelo&&!sp.calvo){if(f==='t'||f==='k')ruido(c,w,h,sp.pelo,.12);if(f==='l'||f==='r')ruido(c,w,h*.55|0,sp.pelo,.12)}});cu.add(this.cabeza);
  this.mof=[-1,1].map(s=>{const m=K([1.6,3,3],[-.8,-1.5,-1.5],piel);const g=grp(cu,s*HS[0]/2,2.4,2);g.add(m);g.scale.setScalar(.01);return g});
  const brazo=s=>{const h=grp(tor,s*6,11,0);h.add(K([4,6.5,4],[-2,-4.5,-2],sp.pBrazo||cam));const e=grp(h,0,-4.5,0);e.add(K([3.8,5.5,3.8],[-1.9,-5.5,-1.9],(c,w,hh,f)=>{if(f==='b'||f==='t')return ruido(c,w,hh,piel,.05);if(sp.pBrazo&&!sp.antebrazo)sp.pBrazo(c,w,hh,f);else ruido(c,w,hh,sp.antebrazo||cam);c.save();c.translate(0,hh-5);ruido(c,w,6,sp.guante||piel,.05);c.restore()}));const m=grp(e,0,-5.5,0);return{h,e,m}};
  const pierna=s=>{const h=grp(cad,s*2,0,0);h.add(K([4,6,4],[-2,-6,-2],sp.pPierna||pan));const k=grp(h,0,-6,0);k.add(K([3.9,6,3.9],[-1.95,-6,-1.95],(c,w,hh,f)=>{sp.pPierna?sp.pPierna(c,w,hh,f):ruido(c,w,hh,pan);if(f==='b')return ruido(c,w,hh,zap);c.save();c.translate(0,hh-4);ruido(c,w,4,zap);c.restore()}));return{h,k}};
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
