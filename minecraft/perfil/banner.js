// Banner de YouTube (2560x1440). Movil: solo se ven los 1546x423 px del centro; ordenador: 2560x423; tele: todo.
import * as THREE from 'three';import {Escena} from '../motor/pueblo.js';import {Post} from '../motor/post.js';import {G,matSombra} from '../motor/luz.js';import * as P from '../motor/personajes.js';import {Ojeras} from '../motor/ojeras.js';import {feliz,caparazonGrande} from './comun.js';
const W=2560,H=1440,U=1/16,X=v=>new THREE.Vector3(...v);const gl=document.getElementById('gl');
const r=new THREE.WebGLRenderer({canvas:gl,preserveDrawingBuffer:true,antialias:true});r.setSize(W,H,false);r.autoClear=false;r.outputColorSpace=THREE.LinearSRGBColorSpace;
const post=new Post(r,W,H),sc=new THREE.OrthographicCamera(),F=post.mFin.uniforms,E=new Escena({sinNavidad:true});
const lienzo=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return[c,c.getContext('2d')]};
// ---- fondo: la plaza al anochecer ----
function plaza(q){const cam=new THREE.PerspectiveCamera(q.fov,W/H,.1,200);cam.position.set(...q.de);cam.lookAt(X(q.a));cam.updateMatrixWorld();G.uCam.value.copy(cam.position);E.amb('noche',{a:'ocaso',k:.42,fd:.006});E.reloj({min:50,hor:7.83,mira:[-.2,.7],boca:.1,enfado:-.1});E.nieve(0,0,0,0,0);E.chispas([]);E.luna.position.set(...q.luna);E.luna.scale.setScalar(1.5);
 for(let i=0;i<4;i++){G.uPL.value[i].set(0,-99,0,1);G.uPC.value[i].set(0,0,0)}E.sombra(sc,0,-8,24);G.uSh.value=post.sh.depthTexture;post.D.foc.value=q.foco;post.D.ap.value=q.ap;F.vin.value=.25;F.expo.value=q.expo;F.blo.value=.5;post.render(E.s,cam,sc,matSombra);const[c,x]=lienzo();x.drawImage(gl,0,0);return c}
// ---- personajes y letras, recortados con borde blanco ----
const s=new THREE.Scene(),pj={};const add=(n,sp)=>{const c=pj[n]=new P.Personaje(sp);s.add(c.g);return c};
const rosa=sp=>({...sp,pCara(c,o,q){sp.pCara(c,o,q);for(const x of[0,16])P.R(c,'#ff9aa8',x,12,3,2)}});
const tuga=add('tuga',rosa(P.TUGA)),tur=add('tur',rosa(P.TURBO)),alc=add('alc',P.ALCALDE),abu=add('abu',P.ABUELA),pan=add('pan',P.PANADERO);
const gT=caparazonGrande(tuga),gR=caparazonGrande(tur,['#5c1512','#a8322a','#d8503f','#ff9a80']);[tuga,tur].forEach(p=>p.caparazon.visible=false);tur.gf.visible=false;
const O=new Ojeras(E.mt);s.add(O.g);O.gorro.visible=O.manta.visible=false;
// letras de bloques
const LET={T:['#####','#####','..#..','..#..','..#..','..#..'],U:['##.##','##.##','##.##','##.##','#####','.###.'],G:['.####','#####','##...','##.##','#####','.###.'],A:['.###.','#####','##.##','#####','##.##','##.##']};
LET.T=['#####','#####','.###.','.###.','.###.','.###.'];
const At=new P.Atrezo(1024),letras=new THREE.Group();'TUGA'.split('').forEach((l,k)=>LET[l].forEach((f,j)=>[...f].forEach((c,i)=>{if(c!=='#')return;const col=['#fff0a0','#ffe066','#ffd23e','#ffbe2e','#ffa526','#ff8f1f'][j];letras.add(At.K([4,4,5],[(k*6+i)*4-46,(5-j)*4,-2.5],(x,w,h)=>{P.ruido(x,w,h,col,.05);P.R(x,'rgba(255,255,255,.45)',0,0,w,1);P.R(x,'rgba(120,40,0,.28)',0,h-1,w,1)}))})));s.add(letras);
const D=16,cam2=new THREE.PerspectiveCamera(10,W/H,.1,80);
window.banner=o=>{const q={p:340,yc:1.77,fov:46,de:[1.5,2.2,13],a:[0,6.2,-20],luna:[-24,30,-70],foco:30,ap:.02,expo:1.3,borde:9,tx:-1.58,rx:1.58,...o};
 const fondo=plaza(q);const alto=H/q.p,d=alto/2/Math.tan(5*Math.PI/180);cam2.position.set(0,q.yc,d);cam2.lookAt(0,q.yc,0);cam2.updateMatrixWorld();G.uCam.value.copy(cam2.position);
 const L=X([.45,.75,.9]).normalize();G.uSun.value.copy(L);G.uSunC.value.set(1.15,1.02,.9);G.uSky.value.set(.52,.54,.68);G.uGnd.value.set(.40,.32,.32);G.uTorch.value.set(0,0,0);G.uFogD.value=0;G.uShK.value=.7;
 const cab=(p,h)=>p.cuello.scale.setScalar(h);const luz=(p,f)=>{p.mat.uniforms.uBL.value=0;p.mat.uniforms.uFill.value=f;p.mat.uniforms.uRim.value.set(.5,.42,.3)};[tuga,tur].forEach(p=>{cab(p,1.24);luz(p,.30)});[alc,abu,pan].forEach(p=>{cab(p,1.12);luz(p,.26)});
 tuga.gf.scale.set(.72,.5,.72);tuga.gf.position.set(-2.3*U,8.2*U,0);tuga.gf.rotation.z=.36;gT.scale.set(q.gs||.9,.95,1);gR.scale.set(q.gs||.9,.95,1);
 tuga.pose({cab:[-.03,0,-.05],bi:[.1,.12,.2],bd:[.1,.12,.2]}).en(q.tx,0,0,.24);tuga.cara({boca:'feliz',parp:.3,lx:.0});feliz(tuga);
 tur.pose({cab:[-.02,0,.06],bi:[.1,.12,.2],bd:[.1,.12,.2]}).en(q.rx,0,0,-.24);tur.cara({boca:'feliz',parp:.0});feliz(tur,'#ffc873','#8a3f12');
 abu.pose({cab:[0,.05,.04],bi:[.05,.05,.1],bd:[.05,.05,.1]}).en(-2.74,.10,-.5,.3);abu.cara({boca:'sonrisa'});alc.pose({cab:[0,.1,-.03],bi:[.1,.08,.2],bd:[.1,.08,.2]}).en(-3.50,-.30,-.8,.3);alc.cara({boca:'larga'});pan.g.visible=false;
 O.en(q.ox??3.12,q.oy??-1.72,-1.5,q.os??1.27,-.22).pose({parp:.36,mira:[-.5,.1],ceja:.12,cab:[.02,-.05,.03],abre:.0});O.brillo(.3);
 letras.scale.setScalar(q.lt??.355);letras.position.set(0,q.ly??1.765,.35);letras.rotation.set(-.06,0,0);
 sc.left=sc.bottom=-5;sc.right=sc.top=5;sc.near=.1;sc.far=40;sc.position.copy(L).multiplyScalar(16).add(X([0,1.6,0]));sc.lookAt(0,1.6,0);sc.updateMatrixWorld();sc.updateProjectionMatrix();G.uShM.value.multiplyMatrices(sc.projectionMatrix,sc.matrixWorldInverse);
 post.D.foc.value=d;post.D.ap.value=0;F.vin.value=0;F.blo.value=.06;F.expo.value=1.12;
 const[out,C]=lienzo();C.drawImage(fondo,0,0);C.fillStyle=`rgba(46,20,110,${q.velo??.26})`;C.fillRect(0,0,W,H);const g=C.createRadialGradient(W/2,H/2,60,W/2,H/2,820);g.addColorStop(0,'rgba(40,14,96,.62)');g.addColorStop(1,'rgba(40,14,96,0)');C.fillStyle=g;C.fillRect(0,0,W,H);
 // cada capa se recorta por separado: asi todos llevan su borde aunque se tapen
 const todo=[O.g,alc.g,abu.g,tuga.g,tur.g,letras];const capa=(cs,borde)=>{todo.forEach(o=>o.visible=cs.includes(o));r.setClearColor(0x4a3a7a,1);post.render(s,cam2,sc,matSombra);const[col,cx]=lienzo();cx.drawImage(gl,0,0);
  s.overrideMaterial=matSombra;r.setRenderTarget(null);r.setClearColor(0,0);r.clear();r.render(s,cam2);s.overrideMaterial=null;const[mas,mx]=lienzo();mx.drawImage(gl,0,0);
  const tinta=(a,c)=>{const[t,T]=lienzo();T.drawImage(mas,0,0);T.globalCompositeOperation='source-in';if(c)T.drawImage(c,0,0);else{T.fillStyle=a;T.fillRect(0,0,W,H)}return t};
  C.globalAlpha=.45;C.drawImage(tinta('#12062e'),12,16);C.globalAlpha=1;const b=tinta('#ffffff');for(let i=0;i<40;i++){const a=i/40*6.2832;C.drawImage(b,Math.cos(a)*borde,Math.sin(a)*borde)}C.drawImage(tinta(0,col),0,0)};
 capa([O.g],q.borde);capa([alc.g],q.borde);capa([abu.g],q.borde);capa([tuga.g,tur.g],q.borde);capa([letras],q.borde+1);
 C.font=`900 ${q.tam??57}px Mont`;C.textAlign='center';C.textBaseline='middle';C.lineJoin='round';[['En este pueblo pasan',q.l1??806],['cosas muy raras',q.l2??870]].forEach(([t,y])=>{C.lineWidth=16;C.strokeStyle='#160838';C.strokeText(t,W/2,y);C.fillStyle='#fff';C.fillText(t,W/2,y)});
 if(q.guia){C.strokeStyle='#ff0';C.lineWidth=4;C.strokeRect(507,508.5,1546,423);C.strokeStyle='#0ff';C.strokeRect(0,508.5,2560,423)}
 return out.toDataURL('image/png')};
