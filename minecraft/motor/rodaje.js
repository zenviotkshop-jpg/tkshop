// Herramientas de rodaje comunes: lienzo, camara, focos, palabras, particulas y bucle de pintado. Cada episodio solo escribe reparto, decorados y planos.
import * as THREE from 'three';import {Escena} from './pueblo.js';import {Post} from './post.js';import {G,matSombra} from './luz.js';import * as P from './personajes.js';import {rng} from './texturas.js';
import {cl,L,V,S,tiempos,subtitulos,rotulo} from './montaje.js';
export const U=1/16,PI=Math.PI;
// mudas: palabras que no llevan subtitulo (p => true), porque ya salen escritas en grande en la imagen
export function rodaje(LINEAS,{propios=[],vel=.92,pueblo,mudas}={}){
 const Q=window.ESC||1,W=1080*Q|0,H=1920*Q|0;const gl=document.getElementById('gl'),out=document.getElementById('out').getContext('2d');
 const r=new THREE.WebGLRenderer({canvas:gl,preserveDrawingBuffer:true});r.setSize(W,H,false);r.autoClear=false;r.outputColorSpace=THREE.LinearSRGBColorSpace;
 const E=new Escena(pueblo),post=new Post(r,W,H),sc=new THREE.OrthographicCamera(),cam=new THREE.PerspectiveCamera(50,W/H,.1,220),F=post.mFin.uniforms;post.D.fr.value=220;
 // ---- palabras ----
 const PAL=tiempos(LINEAS,window.VOZ,vel),subt=subtitulos(mudas?PAL.filter(p=>!mudas(p)):PAL,propios);const w=(id,n=0)=>{const q=PAL.filter(p=>p.id===id);return q[n<0?q.length+n:n]},ini=(id,n)=>w(id,n).a-.05,fin=(id,n=-1)=>w(id,n).b;
 // estan sonando las palabras i0..i1 de esa linea (T = principio del plano); dilo: boca de quien las dice
 const suena=(T,t,id,i0=0,i1=-1)=>{const a=T+t,q=PAL.filter(p=>p.id===id),b=i1<0?q.length+i1:i1;return q.some((p,i)=>i>=i0&&i<=b&&a>=p.a-.02&&a<p.b+.03)};const dilo=(T,t,id,i0,i1,cal='linea')=>suena(T,t,id,i0,i1)?(Math.sin(t*25)>.1?'grito':'o'):cal;
 // ---- reparto y atrezo ----
 const pers={},extra=[],add=(n,sp)=>{const c=sp instanceof P.Personaje?sp:new P.Personaje(sp);pers[n]=c;E.s.add(c.g);return c};const suelto=o=>{E.s.add(o);extra.push(o);return o};const G3=(...m)=>{const g=new THREE.Group();g.add(...m);return g};const wp=o=>{const v=new THREE.Vector3();o.updateWorldMatrix(true,false);o.getWorldPosition(v);return v};
 // ---- estado del plano ---- (Z.act: decorado que da la luz a los personajes; Z.nieva 0 no, 1 delante de la camara)
 const Z={foco:6,ap:.14,shK:16,shC:[0,-4],nieva:0,fx:[],act:E.m,rot:null};
 const casa0=[E.esfera,E.camp].map(o=>o.position.clone());
 const limpia=()=>{[E.esfera,E.camp].forEach((o,i)=>{o.position.copy(casa0[i]);o.scale.setScalar(1)});Object.values(pers).forEach(c=>{const u=c.mat.uniforms;c.g.visible=false;c.g.scale.setScalar(c.sp.escala||1);c.g.rotation.set(0,0,0);u.uGris.value=0;u.uPie.value=-999;u.uDul.value=-999;u.uTY.value=-999;u.uMad.value=-999;u.uMadN.value.set(0,1,0);u.uCol.value.set(1,1,1);u.uFill.value=c.sp.fill??.2;c.moflete(0,0)});extra.forEach(o=>o.visible=false);
  for(let i=0;i<4;i++){G.uPL.value[i].set(0,-99,0,1);G.uPC.value[i].set(0,0,0)}G.uEmK.value=1;G.uCorte.value=-999;for(let i=0;i<3;i++){G.uTi.value[i].set(0,0,0,0);G.uTiB.value[i].set(-999,-999,999,999)}F.viejo.value=0;F.onda.value=9;F.flash.value=0;F.neg.value=0;F.expo.value=1.15;F.vin.value=.42;F.sat.value=1.28;F.tin.value.set(1,1,1);F.cen.value.set(.5,.6);
  Object.assign(Z,{foco:6,ap:.14,shK:16,shC:[0,-4],nieva:0,fx:[],act:E.m,rot:null});E.malla.visible=E.esfera.visible=E.camp.visible=E.nubes.visible=true;E.luna.scale.setScalar(1);E.luna.position.set(-22,44,-70);E.sol.scale.setScalar(1);E.sol.position.set(16,38,-70);E.nubes.position.set(0,0,0);E.bad.position.x=0;E.camp.rotation.set(0,0,0);cam.userData.roll=0;cam.userData.up=null;E.amb('noche')};
 const camara=(p,a,fov,t=0,tem=1)=>{const n=(k,s)=>Math.sin(t*k+s)*.6+Math.sin(t*k*2.3+s*2)*.4;cam.fov=fov;cam.position.set(p[0]+n(1.3,1)*.02*tem,p[1]+n(1.7,2)*.018*tem,p[2]);cam.up.set(...(cam.userData.up||[0,1,0]));cam.lookAt(a[0]+n(1.1,3)*.03*tem,a[1]+n(1.5,4)*.03*tem,a[2]);if(cam.userData.roll)cam.rotateZ(cam.userData.roll);Z.foco=cam.position.distanceTo(new THREE.Vector3(...a))};
 const foc=(i,x,y,z,rad,c)=>{G.uPL.value[i].set(x,y,z,rad);G.uPC.value[i].set(...c)};const ver=(c,x,y,z,ry=0)=>{c.en(x,y,z,ry);c.g.visible=true;return c};const pon=(o,x,y,z,ry=0,s=1)=>{o.visible=true;o.position.set(x,y,z);o.rotation.set(0,ry,0);o.scale.setScalar(s);return o};const parpadeo=(t,s=0)=>((t*.9+s*.37)%2.6)<.12?1:0;
 // ---- particulas ---- [x,y,z,tam,[r,g,b],giro]
 const polvo=(t,x,y,z,sd,n=26,v=2.6,cols=[[.8,.86,1],[.62,.7,.95],[.95,.97,1]],T=1.3,tam=1)=>{if(t<0||t>T)return;const q=rng(sd);for(let i=0;i<n;i++){const a=q()*6.28,e=q()*1.5-.1,s=v*(.4+q()*.8)*(1-Math.exp(-t*3.2));Z.fx.push([x+Math.cos(a)*s*.9,y+Math.max(0,q()*.5+e*s*.7-t*t*1.2),z+Math.sin(a)*s*.9,(.09+q()*.18)*(1-t/T)*tam,cols[q()*cols.length|0].map(k=>k*.42),t*4+i])}};
 const trozos=(t,x,y,z,sd,n=30,cols=[[.30,.32,.36],[.42,.44,.50],[.22,.23,.27]],o={})=>{const T=o.T||1.2;if(t<0||t>T)return;const q=rng(sd);for(let i=0;i<n;i++){const a=q()*6.28,v=(o.v||1.8)*(.4+q()*.9),h=q()*(o.alto||1.6),vy=1+q()*2.2;const yy=y+h+vy*t-5.2*t*t;Z.fx.push([x+Math.cos(a)*(.25+v*t),Math.max(y+.04,yy),z+Math.sin(a)*(.25+v*t),(.06+q()*.13)*(1-Math.max(0,t/T-.7)/.3)*(o.tam||1),cols[q()*cols.length|0],t*6*(q()-.5)+i])}};
 const estela=(n,fn,cols=[[1,.5,.12],[1,.78,.3],[.35,.6,1]],tam=.17)=>{for(let i=0;i<n;i++){const[x,y,z]=fn(i/n,i);Z.fx.push([x,y,z,tam*(1-i/n)+.02,cols[i%cols.length].map(v=>v*.5),i])}};
 const estre=(t,x,y,z,R0=.55)=>{for(let i=0;i<6;i++){const a=t*6+i/6*6.28;Z.fx.push([x+Math.cos(a)*R0,y+Math.sin(a*2)*.06,z+Math.sin(a)*R0*.7,.12,[1,.75,.2],a])}};
 const corazones=(t,x,y,z,n=9)=>{for(let i=0;i<n;i++){const s=(t*.6+i/n)%1,a=i*2.4;Z.fx.push([x+Math.cos(a)*.9*(.4+s),y+s*1.5,z+Math.sin(a)*.5,.15*(1-s*.6),[1,.22,.35].map(v=>v*.6),s*3])}};
 const confeti=(t,x,y,z,n=90,anc=7,alt=6,sd=3)=>{const q=rng(sd),C=[[1,.25,.2],[.2,.55,1],[1,.8,.15],[.3,.9,.45],[1,.45,.8]];for(let i=0;i<n;i++){const v=.9+q()*1.1,h=q(),k=((h*alt-t*v)%alt+alt)%alt;Z.fx.push([x+(q()*2-1)*anc+Math.sin(t*2+i)*.2,y+k,z+(q()*2-1)*anc*.7,.07+q()*.07,C[i%5].map(a=>a*.45),t*4+i])}};
 const lagri=(t,c,suelo,n=2,s=.055,f=1)=>{for(let i=0;i<n;i++){const k=((t*.75+i/n)%1),q=wp(c.cuello);Z.fx.push([q.x+(-.17+i*.34)*f,L(q.y+.22,suelo,k*k),q.z+(.34+.25*k)*f,s,[.25,.55,.95],0])}};
 // ---- planos y sonidos ----
 const PL=[],EV=[];const plano=(t0,fn,o={})=>PL.push({t0,fn,...o});const ev=(t,n,g=1)=>EV.push([+t.toFixed(3),n,g]);
 const arranca=(mia,antes=async()=>{},encima=()=>{})=>{PL.sort((a,b)=>a.t0-b.t0);PL.forEach((p,i)=>p.t1=PL[i+1]?.t0??window.DUR);window.PLANOS=PL.map(p=>[p.t0,p.t1]);window.EVENTOS=EV.sort((a,b)=>a[0]-b[0]);window.PALABRAS=PAL.map(p=>[p.w,p.a,p.b,p.id]);
  // un fotograma de un plano: limpia, coloca y pinta en gl
  const cuadro=(t,p,fn)=>{G.uT.value=t;limpia();mia(t);const lt=t-p.t0,d=p.t1-p.t0;fn(lt,cl(lt/d),d);cam.updateProjectionMatrix();cam.updateMatrixWorld();{const q=cam.position;Z.fx=Z.fx.filter(p=>Math.hypot(p[0]-q.x,p[1]-q.y,p[2]-q.z)>(p[3]<.056?.8:1.7))}E.chispas(Z.fx);if(Z.nieva){const f=new THREE.Vector3();cam.getWorldDirection(f);E.nieve(t*Z.nieva+4,cam.position.x+f.x*9,cam.position.y+f.y*9,cam.position.z+f.z*9,1,cam.position,Z.foco<4.6?Z.foco*1.05:2.4)}else E.nieve(0,0,0,0,0);
   G.uCam.value.copy(cam.position);E.sombra(sc,...Z.shC,Z.shK);G.uSh.value=post.sh.depthTexture;Object.values(pers).forEach(c=>{if(c.g.visible)c.luz(Z.act)});post.D.foc.value=Z.foco;post.D.ap.value=Z.ap;F.T.value=t;post.render(E.s,cam,sc,matSombra)};
  // plano(t0,fn,{otra,corte}): la misma imagen vista desde los dos lados. corte(camino,t,u,d) dibuja en un Path2D la parte que ensena "otra"; devuelve false si no se ve, o una funcion que pinta el borde
  window.pinta=t=>{const p=PL.find(p=>t>=p.t0&&t<p.t1)||PL.at(-1),lt=t-p.t0,d=p.t1-p.t0;let ca=null,bo=null;if(p.otra){ca=new Path2D();bo=p.corte(ca,lt,cl(lt/d),d);if(bo===false)ca=null}cuadro(t,p,p.fn);out.drawImage(gl,0,0,1080,1920);
   if(ca){const z={...Z};cuadro(t,p,p.otra);out.save();out.clip(ca);out.drawImage(gl,0,0,1080,1920);out.restore();bo?.(out);Object.assign(Z,z)}
   const R0=Z.rot||(p.rot&&t>=(p.rotT||0)?[p.rot,235]:null);if(R0)rotulo(out,...R0);encima(out,t,p);subt(out,t)};
  window.listo=(async()=>{await document.fonts.load('900 40px Mont');await antes();E.s.traverse(o=>o.updateMatrix());pinta(0);return true})()};
 return{Q,E,post,cam,F,G,PAL,w,ini,fin,suena,dilo,pers,add,extra,suelto,G3,wp,Z,camara,foc,ver,pon,parpadeo,polvo,trozos,estela,estre,corazones,confeti,lagri,plano,ev,arranca}}
