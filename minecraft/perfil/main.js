// Foto de perfil del canal: el modelo real de Tuga sobre un fondo de rayos pixelados. Uso: node perfil/render.cjs <carpeta>
import * as THREE from 'three';import {Post} from '../motor/post.js';import {G,matSombra} from '../motor/luz.js';import * as P from '../motor/personajes.js';
const N=2048,U=1/16;const gl=document.getElementById('gl');
const r=new THREE.WebGLRenderer({canvas:gl,preserveDrawingBuffer:true,antialias:true});r.setSize(N,N,false);r.autoClear=false;r.outputColorSpace=THREE.LinearSRGBColorSpace;
const post=new Post(r,N,N),s=new THREE.Scene(),cam=new THREE.PerspectiveCamera(22,1,.1,60),sc=new THREE.OrthographicCamera(-2.4,2.4,2.4,-2.4,.1,20),F=post.mFin.uniforms;
const tuga=new P.Personaje({...P.TUGA,pCara(c,o,q){P.TUGA.pCara(c,o,q);for(const x of[0,16])P.R(c,'#ff9aa8',x,12,3,2)}});s.add(tuga.g);
// caparazon para el retrato: el mismo dibujo que lleva a la espalda, mas ancho y redondeado, para que se lea de frente
const placa=(c,w,h,f)=>{P.ruido(c,w,h,'#c98343',.09);if(f!=='f')return P.ruido(c,w,h,'#a4642f',.09);const L='#5f3417';P.R(c,L,0,0,w,1);P.R(c,L,0,0,1,h);P.R(c,L,w-1,0,1,h);P.R(c,L,0,h-1,w,1);for(let x=(w/2|0)%9;x<w;x+=9){P.R(c,L,x,0,2,h);P.R(c,'#e8ab66',x+3,2,3,1)}for(let y=9;y<h;y+=9){P.R(c,L,0,y,w,2);for(let x=(w/2|0)%9;x<w;x+=9)P.R(c,'#e8ab66',x+3,y+3,3,1)}};
const gran=new THREE.Group();[[23,11,-4.2],[20,16,-3.6],[15.5,19.5,-3]].forEach(([w,h,z],i)=>gran.add(tuga.K([w,h,3],[-w/2,5.6-h/2,z-3],placa)));tuga.torso.add(gran);
const FONDOS={sol:['#ffb21f','#ff8f1a','#ffd65a'],mora:['#6a3bd6','#5429b8','#9a6bff'],coral:['#ff6f59','#f2503f','#ff9f7a'],cielo:['#3fb4ff','#2496ee','#8fdcff']};
const rng=n=>{const x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x)};
function fondo(c,q){const[a,b,h]=FONDOS[q],k=N/64;for(let y=0;y<64;y++)for(let x=0;x<64;x++){const dx=x-31.5,dy=y-35.5,an=Math.atan2(dy,dx)/Math.PI*9+.35,d=Math.hypot(dx,dy);c.fillStyle=((Math.floor(an)%2)+2)%2?a:b;c.fillRect(x*k,y*k,k+1,k+1);const br=Math.max(0,1-d/30);c.globalAlpha=Math.round(br*5)/5*.75;c.fillStyle=h;c.fillRect(x*k,y*k,k+1,k+1);c.globalAlpha=rng(x+y*64)*.07;c.fillStyle='#000';c.fillRect(x*k,y*k,k+1,k+1);c.globalAlpha=1}}
const lienzo=()=>{const c=document.createElement('canvas');c.width=c.height=N;return c};
window.foto=o=>{const q={fondo:'mora',ry:.25,boca:'feliz',parp:.3,ceja:null,gs:.58,gz:-.36,gx:2.3,cx:.0,cy:1.80,dist:2.5,alt:-.12,borde:28,mano:0,cab:[-.03,0,.05],lx:0,ly:0,cs:1,cap:0,giro:0,hs:1.24,cu:0,gran:1.06,gy:.4,bz:[.1,.16,.2],...o};
 gran.visible=q.gran>0;gran.scale.set(q.gran||1,q.gran||1,1);gran.position.y=q.gy*U;tuga.caparazon.visible=!q.gran;tuga.caparazon.scale.setScalar(q.cs);tuga.caparazon.position.set(0,q.cap*U,0);tuga.cuello.scale.setScalar(q.hs);
 tuga.gf.visible=q.gs>0;tuga.gf.scale.set(q.gs*1.3||1,q.gs||1,q.gs*1.3||1);tuga.cuello.position.y=(12+q.cu)*U;tuga.gf.position.set(q.gx*U,8.2*U,0);tuga.gf.rotation.z=q.gz;
 tuga.pose({cab:q.cab,bi:q.mano?[-2.75,.28,.35]:q.bz,bd:q.bz,giro:q.giro});tuga.cara({boca:q.boca,parp:q.parp,ceja:q.ceja,lx:q.lx,ly:q.ly});if(q.boca==='feliz'){const h=tuga.hocico.userData.reg.f;tuga.at.pinta(...h,c=>{P.ruido(c,h[1],h[2],'#6ceabb',.04);const o='#1c6b4d',n='#3a0d14';P.R(c,o,3,0,2,1);P.R(c,o,9,0,2,1);P.R(c,n,3,2,1,2);P.R(c,n,10,2,1,2);P.R(c,'#fff',4,3,6,1);P.R(c,n,4,4,6,1);P.R(c,n,5,5,4,1);P.R(c,'#ff6b80',6,4,2,1);P.R(c,'#ff8a9a',6,5,2,1)});tuga._k=null}tuga.en(0,0,0,q.ry);tuga.mat.uniforms.uBL.value=.0;tuga.mat.uniforms.uFill.value=.30;tuga.mat.uniforms.uRim.value.set(.5,.42,.25);
 cam.position.set(q.cx,q.cy+q.alt,q.dist*1.55);cam.lookAt(q.cx,q.cy,0);cam.updateMatrixWorld();G.uCam.value.copy(cam.position);
 const L=new THREE.Vector3(.55,.75,.9).normalize();G.uSun.value.copy(L);G.uSunC.value.set(1.15,1.05,.92);G.uSky.value.set(.52,.56,.66);G.uGnd.value.set(.42,.34,.30);G.uTorch.value.set(0,0,0);G.uFogD.value=0;G.uShK.value=.75;
 sc.position.copy(L).multiplyScalar(8).add(new THREE.Vector3(0,1.6,0));sc.lookAt(0,1.6,0);sc.updateMatrixWorld();sc.updateProjectionMatrix();G.uShM.value.multiplyMatrices(sc.projectionMatrix,sc.matrixWorldInverse);G.uSh.value=post.sh.depthTexture;
 post.D.foc.value=q.dist*1.5;post.D.ap.value=0;F.vin.value=0;F.blo.value=.05;F.sat.value=1.22;F.cont.value=.45;F.expo.value=1.12;
 r.setClearColor(0x3a7a5a,1);post.render(s,cam,sc,matSombra);const col=lienzo();col.getContext('2d').drawImage(gl,0,0);
 s.overrideMaterial=matSombra;r.setRenderTarget(null);r.setClearColor(0,0);r.clear();r.render(s,cam);s.overrideMaterial=null;const mas=lienzo();mas.getContext('2d').drawImage(gl,0,0);
 const rec=lienzo(),R=rec.getContext('2d');R.drawImage(mas,0,0);R.globalCompositeOperation='source-in';R.drawImage(col,0,0);
 const sil=c=>{const t=lienzo(),T=t.getContext('2d');T.drawImage(mas,0,0);T.globalCompositeOperation='source-in';T.fillStyle=c;T.fillRect(0,0,N,N);return t};
 const out=lienzo(),O=out.getContext('2d');fondo(O,q.fondo);
 const osc=sil('#000');O.globalAlpha=.20;O.drawImage(osc,34,44);O.globalAlpha=1;if(q.borde){const b=sil('#fff');for(let i=0;i<48;i++){const a=i/48*6.2832;O.drawImage(b,Math.cos(a)*q.borde,Math.sin(a)*q.borde)}}
 O.drawImage(rec,0,0);const fin=document.createElement('canvas');fin.width=fin.height=1080;const Z=fin.getContext('2d');Z.imageSmoothingQuality='high';Z.drawImage(out,0,0,1080,1080);return fin.toDataURL('image/png')};
