// El pueblo nuevo: la etapa que se abre cuando el canal llegue a la meta del contador (motor/canal.json). Hasta entonces solo se ensena tapado con la lona o pixelado (motor/censura.js).
// Una isla que vuela con el pueblo de siempre puesto al dia: la torre del Reloj, rascacielos de los colores de las casas, noria, tren colgante y coches voladores.
// Origen local = suelo de la plaza, en el centro de la isla. Se puede mover, pero no girar (las caras de los bloques no giran la luz).
import * as THREE from 'three';import {Mundo} from './mundo.js';import {matMundo,matPieza} from './luz.js';import {rng} from './texturas.js';
const PI=Math.PI,RI=27; // radio de la isla
const NE={ci:'#5af0ff',ro:'#ff5ac8',am:'#ffd24a',ve:'#8aff6a',mo:'#b48aff',na:'#ff9a3a'};
const bo=(c,e=2.6)=>({all:'bombilla',tint:c,emis:e}),CH=c=>({all:'chapa',tint:c||'#ffffff'}),OR={all:'oro'};
const borde=(x,z)=>RI-1.2+1.3*Math.sin(Math.atan2(z,x)*5+1)+.9*Math.sin(Math.atan2(z,x)*9+2); // contorno irregular
// rascacielos: [x,z,ancho,fondo,alto,color,neon,tipo]
const TORRES=[[-19,-11,8,8,30,'#ff7a5c',NE.ci,'pisos'],[-11,-20,9,8,43,'#4fb4f0',NE.ro,'aros'],[12,-20,9,8,37,'#ffc84a',NE.ci,'girada'],[20,-10,8,8,27,'#6fd07a',NE.am,'pisos'],[-22,2,7,8,20,'#f08ac0',NE.am,'girada'],[21,3,7,8,17,'#9a88f0',NE.ve,'aros'],[-17,13,7,6,11,'#ffa04a',NE.ci,'pisos'],[17,13,7,6,9,'#5ad0c4',NE.ro,'pisos']];
const NORIA={x:15,y:41,z:-29,r:12.5},RELOJ={y:27.5,z:-2.36,r:6.4},VIA={r:22.6,y:8.2};
export function puebloNuevo(E,letrero){const m=new Mundo(72,104,72,-36,-32,-36),r=rng(77),B=(...a)=>m.box(...a),alto=new Map(),sube=(x,z,y)=>{const k=x+','+z;if((alto.get(k)??-99)<y)alto.set(k,y)};
 // ---- la isla ----
 for(let x=-32;x<32;x++)for(let z=-32;z<32;z++){const X=x+.5,Z=z+.5,d=Math.hypot(X,Z),b=borde(X,Z);if(d>b)continue;const k=1-Math.pow(d/b,1.7),h=2+Math.round(k*21+Math.sin(x*.9)*Math.cos(z*.8)*2*k+r()*1.6);
  for(let y=-1-h;y<-1;y++)m.set(x,y,z,y>-4?{all:'corcho',tint:'#c89870'}:r()<.035?bo(NE.ci,2.2):{all:'piedra',tint:['#b8a8d0','#a898c4','#c4b4da'][(x+y*2+z+90)%3]});
  const an=Math.atan2(Z,X),anillo=d>10.4&&d<11.5,radio=Math.abs(Math.sin(an*4))<.9/d&&d>5.5;m.set(x,-1,z,d<3.2?{all:'mosaico'}:anillo?bo(NE.ci,1.1):d<14?(radio?bo(NE.am,.9):{all:(x+z)&1?'losa':'adoquin',tint:'#ffffff'}):radio||d>b-2.2?{all:'losa'}:{all:'cesped'});sube(x,z,0)}
 for(let i=0;i<72;i++){const a=i/72*2*PI,q=borde(Math.cos(a),Math.sin(a))-.5,x=Math.cos(a)*q,z=Math.sin(a)*q;B(x-.18,0,z-.18,x+.18,1.0,z+.18,CH());if(i%3===0)B(x-.26,1,z-.26,x+.26,1.45,z+.26,bo(i%2?NE.ci:NE.ro,2.6))}
 // motores: por aqui se sabe que vuela
 for(let i=0;i<6;i++){const a=(i+.5)/6*2*PI,x=Math.cos(a)*18.5,z=Math.sin(a)*18.5;B(x-3.0,-18,z-3.0,x+3.0,-9,z+3.0,CH('#c8d2f0'));B(x-3.8,-20.4,z-3.8,x+3.8,-18,z+3.8,CH('#98a2d4'));B(x-3.0,-20.6,z-3.0,x+3.0,-20.2,z+3.0,bo(NE.ci,3.4));B(x-3.1,-15.4,z-3.1,x+3.1,-14.8,z+3.1,bo(NE.ro,2));B(x-3.1,-12.4,z-3.1,x+3.1,-11.8,z+3.1,bo(NE.am,2))}B(-4,-29,-4,4,-20,4,CH('#c8d2f0'));B(-4.8,-31,-4.8,4.8,-28.4,4.8,CH('#98a2d4'));B(-3.8,-31.2,-3.8,3.8,-30.8,3.8,bo(NE.ci,3.4));B(-4.1,-25.4,-4.1,4.1,-24.8,4.1,bo(NE.ro,2));
 // cascadas (aparte: con la lona puesta no caen)
 const ma=new Mundo(2,2,2,0,0,0);for(const[x0,w]of[[-9,3],[7,2]]){const z=borde(x0,RI)-1.6;B(x0,-1,z-6,x0+w,.06,z+1.6,{all:'agua',tint:'#bff0ff'});for(let i=0;i<w;i++)for(let j=0;j<9;j++)ma.box(x0+i+j*.02,-3.4*(j+1),z+1.6+(i%2)*.2+j*.12,x0+i+1-j*.02,-3.4*j+.06,z+2.4+(i%2)*.2+j*.12,{all:'agua',tint:(i+j)%2?'#e0faff':'#a8e8ff',luz:1})}
 // ---- la torre del Reloj, puesta al dia ----
 const T=(y0,y1,w,t)=>B(-w,y0,-8-w,w,y1,-8+w,t);T(0,1,6.4,{all:'losa'});m.fill(-5,1,-13,4,38,-4,CH());for(let y=2;y<38;y++)for(let i=-3;i<3;i++)if(y<20||y>35){const l=r()<.72;m.set(i,y,-4,l?{all:'cristalz',emis:.95,tint:y%6<2?'#8fe8ff':'#ffd080'}:{all:'cristal'})}
 for(let y=2;y<38;y++)for(let z=-12;z<-5;z++)for(const x of[-5,4])if(y%5)m.set(x,y,z,r()<.6?{all:'cristalz',emis:.9,tint:'#ffd080'}:{all:'cristal'});for(const x of[-5.12,4.62])B(x,1,-3.38,x+.5,39,-2.88,bo(NE.ci,2.4));for(const y of[1,19.6,35.6,39]){B(-5.7,y,-13.7,5.7,y+.55,-2.3,OR);B(-5.75,y+.55,-13.75,5.75,y+.72,-2.25,bo(NE.am,1.8))}
 for(let i=0;i<44;i++){const a=i/44*2*PI,x=Math.cos(a)*(RELOJ.r+.35),y=RELOJ.y+Math.sin(a)*(RELOJ.r+.35);B(x-.48,y-.48,-3.6,x+.48,y+.48,-2.4,OR);const q=RELOJ.r+1.15,X=Math.cos(a)*q,Y=RELOJ.y+Math.sin(a)*q;B(X-.42,Y-.42,-3.4,X+.42,Y+.42,-2.7,bo(i%2?NE.ro:NE.ci,2.8))}
 [[5,4],[4,4],[3,5],[2,6],[1,8]].reduce((y,[w,h],i)=>{T(y,y+h,w,i%2?CH('#5a86ff'):CH());T(y+h-.4,y+h,w+.25,bo([NE.ci,NE.ro][i%2],2));return y+h},39.7);B(-.3,66.5,-8.3,.3,69,-7.7,OR);B(-.9,69,-8.35,.9,70.6,-7.65,bo('#ffb02a',4));B(-1.5,69.5,-8.35,1.5,70.1,-7.65,bo('#ffb02a',4));for(let x=-5;x<5;x++)for(let z=-13;z<-3;z++)sube(x,z,42);sube(0,-8,71);sube(-1,-8,71);
 m.fill(-1,1,-4,0,3,-4,bo(NE.am,1.6));
 // ---- rascacielos ----
 for(const[cx,cz,w,d,h,c,n,tipo]of TORRES){const x0=cx-(w>>1),z0=cz-(d>>1);let yy=1;B(x0-.6,0,z0-.6,x0+w+.6,1,z0+d+.6,{all:'losa'});
  const piso=(x,z,W,D,y,k)=>{for(let a=0;a<W;a++)for(let b=0;b<D;b++){const ex=a===0||a===W-1,ez=b===0||b===D-1;if(!ex&&!ez)continue;if(tipo==='aros'&&ex&&ez)continue;const esq=ex&&ez,vent=!esq&&k%4!==3,l=r();m.set(x+a,y,z+b,vent?(l<.62?{all:'cristalz',emis:.92,tint:l<.2?n:l<.45?'#ffcf7a':'#a8ecff'}:{all:'cristal'}):CH(c))}};
  for(let k=0;k<h;k++,yy++){let W=w,D=d,dx=0,dz=0;if(tipo==='pisos'&&k>h*.62){W-=2;D-=2;dx=dz=1}if(tipo==='girada'){const q=(k/4|0)%4;dx=[0,1,1,0][q];dz=[1,1,0,0][q]}piso(x0+dx,z0+dz,W,D,yy,k);for(let a=0;a<W;a++)for(let b=0;b<D;b++)sube(x0+dx+a,z0+dz+b,yy+1);
   if(k%4===3||(tipo==='girada'&&k%4===0))for(let a=0;a<W;a++)for(let b=0;b<D;b++)m.set(x0+dx+a,yy,z0+dz+b,CH(c));if(tipo==='aros'&&k%8===7)B(x0-.45,yy+.35,z0-.45,x0+w+.45,yy+.75,z0+d+.45,bo(n,2.4));if(tipo==='girada'&&k%4===3)B(x0+dx-.12,yy+.86,z0+dz-.12,x0+dx+W+.12,yy+1.02,z0+dz+D+.12,bo(n,2.2))}
  const top=yy,ch=tipo==='pisos'?1:0,X0=x0+ch,Z0=z0+ch,W=w-2*ch,D=d-2*ch;for(let a=0;a<W;a++)for(let b=0;b<D;b++)m.set(X0+a,top,Z0+b,{all:'cesped'});B(X0-.1,top,Z0-.1,X0+W+.1,top+.9,Z0,CH(c));B(X0-.1,top+.2,Z0+D,X0+W+.1,top+.75,Z0+D+.22,bo(n,2.6));
  if(tipo==='pisos')for(const q of[[x0,z0],[x0+w-.3,z0],[x0,z0+d-.3],[x0+w-.3,z0+d-.3]])B(q[0]-.08,1,q[1]-.08,q[0]+.38,1+Math.ceil(h*.62),q[1]+.38,bo(n,2.2));
  // azotea: jardin, helipuerto o antena
  if(tipo==='aros'){B(cx-.2,top+1,cz-.2,cx+.2,top+9,cz+.2,CH());for(const q of[3,6,8.6])B(cx-.5,top+q,cz-.5,cx+.5,top+q+.5,cz+.5,bo('#ff4a4a',3.2));sube(cx,cz,top+10)}
  else for(const[a,b]of[[1.6,1.8],[W-1.8,D-1.6]]){const x=X0+a,z=Z0+b,co=tipo==='girada'?'#ff9ad0':'#8ae06a';B(x-.2,top+1,z-.2,x+.2,top+2.6,z+.2,{all:'tronco'});B(x-1.1,top+2.4,z-1.1,x+1.1,top+4.1,z+1.1,{all:'follaje',tint:co});B(x-.7,top+4.1,z-.7,x+.7,top+4.9,z+.7,{all:'follaje',tint:co});sube(Math.floor(x),Math.floor(z),top+5)}}
 // pasarelas de cristal entre torres
 for(const[x0,x1,y,z]of[[-15,-12,17,-15],[-7,-5,24,-13],[4,8,21,-13]]){B(x0,y,z-1.2,x1,y+.3,z+1.2,CH());B(x0,y+.3,z-1.1,x1,y+2.5,z+1.1,{all:'cristalz',emis:.9,tint:'#bff4ff'});B(x0,y+2.5,z-1.2,x1,y+2.8,z+1.2,CH())}
 // via del tren colgante, que da la vuelta a la isla
 for(let i=0;i<96;i++){const a=i/96*2*PI,x=Math.cos(a)*VIA.r,z=Math.sin(a)*VIA.r;B(x-.85,VIA.y,z-.85,x+.85,VIA.y+.35,z+.85,CH('#c8d4ff'));B(x-.3,VIA.y+.35,z-.3,x+.3,VIA.y+.5,z+.3,bo(NE.ro,2.2));if(i%12===6)B(x-.35,0,z-.35,x+.35,VIA.y,z+.35,CH());sube(Math.floor(x),Math.floor(z),VIA.y+3)}
 // arboles de la plaza, farolas de luz blanca y el arbol de Navidad de siempre, ahora de neon
 for(const[x,z,c]of[[-8,9,'#ff9ad0'],[8.5,9,'#8ae06a'],[-10,3,'#8ae06a'],[10.5,3,'#ff9ad0'],[-5,17,'#ff9ad0'],[5,18,'#8ae06a'],[0,23,'#6af0d0'],[-12,20,'#8ae06a'],[12,20,'#ff9ad0']]){B(x-.3,0,z-.3,x+.3,2.6,z+.3,{all:'tronco'});B(x-1.7,2.4,z-1.7,x+1.7,4.4,z+1.7,{all:'follaje',tint:c});B(x-1.1,4.4,z-1.1,x+1.1,5.6,z+1.1,{all:'follaje',tint:c})}
 for(const[x,z]of[[-6,6],[6,6],[-4,12],[4,12],[-7,-1],[7,-1]]){B(x-.12,0,z-.12,x+.12,4.2,z+.12,CH());B(x-.6,4.2,z-.6,x+.6,4.5,z+.6,bo('#e8fbff',3))}
 for(let i=0;i<40;i++){const a=r()*6.28,q=4+r()*20;m.luz(Math.cos(a)*q,3+r()*14,Math.sin(a)*q,9)}for(let y=2;y<40;y+=4)m.luz(0,y,-1,11);
 // patas de la noria
 for(const s of[-1,1])for(let i=0;i<16;i++){const k=i/16;B(NORIA.x+s*(6.5*(1-k))-.45,-2+k*(NORIA.y+2),NORIA.z-1.6,NORIA.x+s*(6.5*(1-k))+.45,-2+(k+1/16)*(NORIA.y+2),NORIA.z-.8,CH('#d8e0ff'))}
 for(let i=-NORIA.r;i<=NORIA.r;i++)for(const q of[-1,0,1])sube(NORIA.x+i,NORIA.z+q,NORIA.y+Math.sqrt(Math.max(0,(NORIA.r+2)**2-i*i)));
 m.propagar();const g=new THREE.Group(),M=new THREE.Mesh(m.malla(),matMundo(E.arr));g.add(M);const agua=new THREE.Mesh(ma.malla(),matMundo(E.arr));g.add(agua);
 // ---- lo que se mueve ----
 const mo=new THREE.Group();g.add(mo);const esf=new THREE.Mesh(new THREE.PlaneGeometry(RELOJ.r*2,RELOJ.r*2),E.esfera.material);esf.position.set(0,RELOJ.y,RELOJ.z);mo.add(esf);
 const mb=(c,e=2.4)=>E.mt(c,{em:e,fill:0,rim:[0,0,0]}),bl=E.mt([.80,.85,.95],{fill:.16,bl:.4}),lz=[mb([.35,.95,1]),mb([1,.35,.78]),mb([1,.82,.29]),mb([.54,1,.42])],cs=['#ff7a5c','#4fb4f0','#ffc84a','#6fd07a','#f08ac0','#9a88f0'].map(h=>E.mt([1,3,5].map(i=>Math.pow(parseInt(h.substr(i,2),16)/255,2.2)),{fill:.2,bl:.4}));
 const no=new THREE.Group();no.position.set(NORIA.x,NORIA.y,NORIA.z);mo.add(no);const ru=new THREE.Group();no.add(ru);for(let i=0;i<48;i++){const a=i/48*2*PI;for(const[q,k]of[[NORIA.r,i%4],[NORIA.r-1.6,(i>>1)%4]]){const b=E.cub(1.0,1.0,.5,k===i%4&&q===NORIA.r?lz[i%4]:bl,Math.cos(a)*q,Math.sin(a)*q,0);b.rotation.z=a;ru.add(b)}}for(let i=0;i<12;i++){const a=i/12*2*PI,b=E.cub(NORIA.r,.28,.28,i%2?bl:lz[(i>>1)%4],Math.cos(a)*NORIA.r/2,Math.sin(a)*NORIA.r/2,0);b.rotation.z=a;ru.add(b)}no.add(E.cub(2.2,2.2,2,lz[2]));
 const ca=[];for(let i=0;i<12;i++){const c=new THREE.Group();c.add(E.cub(2.1,1.5,1.7,cs[i%6],0,-1.5,0),E.cub(1.8,.7,1.72,lz[(i+1)%4],0,-1.1,.02),E.cub(.2,.9,.2,bl,0,-.4,0));no.add(c);ca.push(c)}
 const tr=[];for(let i=0;i<5;i++){const c=new THREE.Group();c.add(E.cub(2.9,1.5,1.7,cs[1]),E.cub(2.6,.6,1.74,lz[2],0,.2,0),E.cub(2.95,.16,1.76,bl,0,-.45,0));if(!i)c.add(E.cub(.2,.5,1.2,lz[0],1.5,-.1,0));mo.add(c);tr.push(c)}
 const co=[];for(let i=0;i<9;i++){const c=new THREE.Group();c.add(E.cub(2.6,.7,1.3,cs[i%6]),E.cub(1.3,.6,1.1,lz[0],-.1,.6,0),E.cub(.14,.3,.9,lz[2],1.34,0,0),E.cub(.14,.3,.9,lz[1],-1.34,0,0),E.cub(2.0,.12,1.0,lz[0],0,-.44,0));mo.add(c);co.push(c)}
 // letreros de neon: los tres chistes del pueblo y, en la torre mas alta, el nombre del canal en vertical
 const LE=[['PANADERÍA',-17,6.1,16.35,6.6,NE.ro],['UVAS 24 H',17,5.6,16.35,6.4,NE.ve],['BENIDORM 2 MIN',0,17.1,-2.6,8.2,NE.ci],['T\nU\nG\nA',-11,30,-15.2,5.2,NE.ro],['PAN\nRECIÉN\nHECHO',12,27.4,-14.3,6.4,NE.am]].map(([tx,x,y,z,w,c])=>{const q=neon(E,tx,c,w);q.position.set(x,y,z);mo.add(q);return q});
 const mueve=t=>{ru.rotation.z=-t*.22;ca.forEach((c,i)=>{const a=i/12*2*PI-t*.22;c.position.set(Math.cos(a)*NORIA.r,Math.sin(a)*NORIA.r,.3)});tr.forEach((c,i)=>{const a=-(t*.34-i*.142);c.position.set(Math.cos(a)*VIA.r,VIA.y+1.35,Math.sin(a)*VIA.r);c.rotation.y=-a+PI/2});
  co.forEach((c,i)=>{const s=i%2?1:-1,v=(.20+.05*(i%3))*s,q=17+(i*7)%15,a=t*v+i*1.7,y=20+(i*11)%27;c.position.set(Math.cos(a)*q,y+Math.sin(t*1.3+i)*.6,Math.sin(a)*q*.8);c.rotation.y=-a-s*PI/2})};mueve(0);
 // motores encendidos: haces de luz hacia abajo
 const ha=new THREE.Group();g.add(ha);for(let i=0;i<7;i++){const a=(i+.5)/6*2*PI,q=i<6?18.5:0,h=haz(i<6?[.10,.50,.62]:[.12,.60,.74],i<6?2.9:3.7,i<6?6.5:9,i<6?30:34);h.position.set(Math.cos(a)*q,i<6?-20.6:-31.2,Math.sin(a)*q);ha.add(h)}
 const motores=(k,t=0)=>{ha.visible=k>.01;ha.children.forEach((h,i)=>{h.material.uniforms.uK.value=k*(.86+.14*Math.sin(t*17+i*2.1)*Math.sin(t*5.3+i));h.scale.set(1,.6+.4*k,1)})};motores(0);
 const tapado=k=>{mo.visible=agua.visible=!k};
 return{g,M,m,agua,alto,mueve,motores,tapado,letra:()=>LE.forEach(q=>q.letra()),luzEn:(x,y,z)=>m.luzEn(x-g.position.x,y-g.position.y,z-g.position.z)}}

// ---- La lona: una tela echada por encima del pueblo nuevo de verdad, asi que los bultos son los suyos. Con cintas de oro, como un regalo, y un candado con la meta ----
// letrero de neon: chapa oscura con el texto encendido (hay que llamar a letra() cuando ya este cargada la letra). w: ancho
export function neon(E,tx,col,w){const L=tx.split('\n'),cv=document.createElement('canvas'),c=cv.getContext('2d'),t=new THREE.CanvasTexture(cv);t.magFilter=THREE.NearestFilter;t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;const q=new THREE.Mesh(new THREE.PlaneGeometry(1,1),matPieza(t,{em:1.15,fill:.05,bl:.2,rim:[0,0,0]}));
 q.letra=()=>{c.font='900 40px Mont';const W=Math.ceil(Math.max(...L.map(l=>c.measureText(l).width)))+30,H=L.length*46+18;cv.width=W;cv.height=H;c.fillStyle='#120d1c';c.fillRect(0,0,W,H);c.strokeStyle=col;c.lineWidth=4;c.strokeRect(5,5,W-10,H-10);c.font='900 40px Mont';c.textAlign='center';c.textBaseline='middle';L.forEach((l,i)=>{const y=9+46*i+25;c.fillStyle=col;c.fillText(l,W/2,y);c.globalAlpha=.55;c.fillStyle='#ffffff';c.font='900 40px Mont';c.fillText(l,W/2,y-1);c.globalAlpha=1});t.dispose();t.needsUpdate=true;q.scale.set(w,w*H/W,1)};return q}
// haz de luz: un cono que solo suma, mas fuerte arriba (r0) que abajo (r1)
export function haz(c,r0,r1,h){const m=new THREE.Mesh(new THREE.CylinderGeometry(r0,r1,h,28,1,true),new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,uniforms:{uC:{value:new THREE.Vector3(...c)},uK:{value:1}},vertexShader:'varying vec2 vU;varying vec3 vN,vP;void main(){vU=uv;vec4 p=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vP=p.xyz;gl_Position=projectionMatrix*p;}',
 fragmentShader:'precision highp float;varying vec2 vU;varying vec3 vN,vP;uniform vec3 uC;uniform float uK;void main(){float f=abs(dot(normalize(vN),normalize(vP)));gl_FragColor=vec4(uC*uK*pow(vU.y,1.7)*pow(f,2.),1.);}'}));m.geometry.translate(0,-h/2,0);m.userData.sinSombra=1;m.frustumCulled=false;return m}
// soga entre dos puntos; comba: cuanto cuelga en el medio
export class Soga{constructor(E,n=14,g=.3,mt){this.g=new THREE.Group();this.s=[];const a=mt||E.mt([.62,.40,.18],{fill:.2,em:.03,rim:[.3,.2,.1],bl:.5}),b=E.mt([.44,.26,.10],{fill:.2,em:.02,rim:[.3,.2,.1],bl:.5});for(let i=0;i<n;i++){const q=E.cub(g,g,1,i&1?a:b);this.g.add(q);this.s.push(q)}}
 pon(a,b,comba=0){const n=this.s.length,p=u=>new THREE.Vector3(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u-comba*4*u*(1-u),a[2]+(b[2]-a[2])*u);this.g.visible=true;this.s.forEach((q,i)=>{const A=p(i/n),B=p((i+1)/n);q.position.copy(A).add(B).multiplyScalar(.5);q.scale.z=A.distanceTo(B)*1.02;q.lookAt(B)});return this}}
export const LONA={pie:-10,r:RI+2.6};
export function lona(E,PN,meta='1.000'){const N=84,o=-42,m=new Mundo(N,100,N,o,-16,o),H=new Float32Array(N*N).fill(-99),r=rng(31);const id=(x,z)=>x<o||z<o||x>=o+N||z>=o+N?-1:(x-o)+N*(z-o);
 const PU=[...PN.alto].map(([k,y])=>[...k.split(',').map(Number),y]).filter(([x,z])=>((x+z)&1)===0||1);const caja={};for(const[x,z,y]of PU){const k=(x>>1)+','+(z>>1);if(!(caja[k]?.[2]>=y))caja[k]=[x,z,y]}const PI_=Object.values(caja).sort((a,b)=>b[2]-a[2]);
 const an=(x,z)=>Math.atan2(z+.5,x+.5),pli=(x,z)=>Math.sin(an(x,z)*30)>0?1:0;
 for(let x=o;x<o+N;x++)for(let z=o;z<o+N;z++){const d=Math.hypot(x+.5,z+.5);if(d>LONA.r+pli(x,z)*.9)continue;let h=2;for(const[a,b,y]of PI_){if(y<=h)break;const v=y-1.35*Math.hypot(a-x,b-z);if(v>h)h=v}h=Math.min(h,4+(LONA.r+1.5-d)*3.4);H[id(x,z)]=Math.round(h+1.2+pli(x,z)*(d>9?.9:0))}
 const en=(x,z)=>{const i=id(x,z);return i<0?-99:H[i]};const RO=['#e0405a','#c02c48','#d2364f'];const par=[];for(let i=0;i<26;i++)par.push([r()*6.28,-6+r()*48,.10+r()*.09,3+r()*3.5,['#f0a03c','#5a8ae0','#e87aa8','#58b088'][i%4]]);
 for(let x=o;x<o+N;x++)for(let z=o;z<o+N;z++){const y1=en(x,z);if(y1<-50)continue;let y0=y1;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])y0=Math.min(y0,en(x+a,z+b));const fuera=y0<-50;if(fuera)y0=LONA.pie+(Math.floor((an(x,z)+4)*30/PI)%3);const cinta=Math.abs(x+.5)<1.6||Math.abs(z+.5)<1.6,p=pli(x,z);
  for(let y=Math.min(y0+(fuera?0:1),y1);y<=y1;y++){const q=par.find(q=>Math.abs(Math.atan2(Math.sin(an(x,z)-q[0]),Math.cos(an(x,z)-q[0])))<q[2]&&Math.abs(y-q[1])<q[3]);m.set(x,y,z,q?{all:'lonap',tint:q[4]}:{all:'lona',tint:p?RO[(y>>2)&1?0:2]:RO[1]})}
  if(cinta){for(let y=Math.min(y0+1,y1);y<=y1;y++)m.set(x,y,z,OR);if(m.get(x,y1+1,z)===0)m.set(x,y1+1,z,OR)}
  if(fuera)for(const y of[-3,-2])for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(en(x+a,z+b)<-50)m.set(x+a,y,z+b,OR)}
 // luz de los focos de abajo, y la de dentro que se escapa por el borde
 for(let i=0;i<36;i++){const a=i/36*2*PI,co=Math.cos(a),se=Math.sin(a);for(let y=-5;y<82;y+=9){let q=40;while(q>0&&en(Math.floor(co*q),Math.floor(se*q))<y)q--;m.luz(co*(q+3.5),y+1,se*(q+3.5),13)}}
 for(let i=0;i<60;i++){const a=i/60*2*PI,q=LONA.r-1.6;m.box(Math.cos(a)*q-.8,LONA.pie-.6,Math.sin(a)*q-.8,Math.cos(a)*q+.8,LONA.pie+1.4,Math.sin(a)*q+.8,bo([NE.ci,NE.ro,NE.am][(i>>1)%3],2.6))}
 m.propagar();const g=new THREE.Group();g.add(new THREE.Mesh(m.malla(),matMundo(E.arr)));
 // candado: arriba el arco y, en el cuerpo, la meta
 const yc=9;let zf=LONA.r;for(let z=0;z<40;z++)if(en(0,z)>=yc)zf=z+1;const ca=new THREE.Group();ca.position.set(0,yc,zf+2.6);const oro=E.mt([.95,.56,.10],{fill:.22,em:.10,rim:[.6,.4,.1],bl:.5}),os=E.mt([.55,.30,.05],{fill:.12,em:.03,rim:[.4,.25,.1],bl:.4}),pl=E.mt([.72,.78,.90],{fill:.2,em:.05,bl:.5}),neg=E.mt([.03,.02,.05],{fill:.02,bl:.1,rim:[0,0,0]});
 ca.add(E.cub(13,9.6,3.4,oro,0,-1.4,0),E.cub(13.8,1.2,3.8,os,0,3.2,0),E.cub(13.8,1.2,3.8,os,0,-6.0,0));const arco=new THREE.Group();arco.position.set(3.6,3.6,0);arco.add(E.cub(1.7,5.4,1.7,pl,0,2.7,0),E.cub(1.7,5.4,1.7,pl,-7.2,2.7,0),E.cub(8.9,1.7,1.7,pl,-3.6,6.1,0));ca.add(arco);ca.add(E.cub(1.9,1.9,.3,neg,0,-3.2,1.72),E.cub(.9,2.2,.3,neg,0,-4.4,1.72));
 const cv=document.createElement('canvas');cv.width=192;cv.height=64;const c=cv.getContext('2d'),tx=new THREE.CanvasTexture(cv);tx.magFilter=THREE.NearestFilter;const rot=new THREE.Mesh(new THREE.PlaneGeometry(12,4),matPieza(tx,{fill:.4,em:.25,bl:.5,rim:[0,0,0]}));rot.position.set(0,.55,1.75);ca.add(rot);g.add(ca);
 const letra=()=>{c.clearRect(0,0,192,64);c.font='900 60px Mont';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#3a1408';c.fillText(meta,96,36);tx.needsUpdate=true};
 return{g,candado:ca,arco,letra,en,zf}}

// ---- La lona por dentro: dos hojas de tela que se abren por el medio, otra por abajo, y la noche detras. Origen: el suelo de la raja; la camara va en z>0 ----
export function raja(E){const g=new THREE.Group(),H=[],RO=['#d2364f','#8e1c34','#c02c48','#a8243c'],W=.24;const malla=f=>{const m=new Mundo(2,2,2,0,0,0);f((...a)=>m.box(...a));m.propagar();const q=new THREE.Mesh(m.malla(),matMundo(E.arr));q.frustumCulled=false;return q};
 for(const s of[-1,1]){const n=22,q=malla(B=>{for(let i=0;i<n;i++){const x=s*i*W,a=Math.min(x,x+s*W),z=[0,.10,.16,.08][i&3]+Math.sin(i*1.9)*.04,pa=i>9&&i<15;if(!i)B(a+(s>0?0:W-.09),-3,-.04,a+(s>0?.09:W),7,.26,OR);B(a,-3,z-.10,a+W,7,z+.06,{all:pa?'lonap':'lona',tint:pa?(s<0?'#5a8ae0':'#f0a03c'):RO[i&3]})}}),e=new THREE.Group();q.position.x=-s*n*W;e.position.x=s*n*W;e.add(q);g.add(e);H.push(e)}
 const ba=malla(B=>{for(let i=-20;i<20;i++){const z=[.30,.38,.44,.36][i&3],y=1.02+.05*Math.sin(i*.8);B(i*W,-3,z-.06,i*W+W,y,z+.06,{all:'lona',tint:RO[(i+1)&3]});B(i*W,y,z-.09,i*W+W,y+.10,z+.10,OR)}});g.add(ba);
 // abre: cuanto se separa cada hoja del centro (en bloques); baja: cuanto cae la de abajo
 const abre=(k,b=0)=>{H.forEach((e,i)=>{e.scale.x=1-k/(22*W)*(i?1:.94);e.rotation.z=(i?-1:1)*.012*k});ba.position.y=-b};return{g,abre}}
// cartel del alcalde, con la misma pinta que la cinta
export function cartel(E,tx,w=1.9,h=.66){const cv=document.createElement('canvas');cv.width=456;cv.height=158;const c=cv.getContext('2d'),t=new THREE.CanvasTexture(cv);t.magFilter=THREE.NearestFilter;t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;const g=new THREE.Group(),q=new THREE.Mesh(new THREE.PlaneGeometry(w,h),matPieza(t,{em:.10,fill:.22,bl:.5,rim:[0,0,0]}));q.position.z=.035;g.add(q,E.cub(w,h,.06,E.mt([.50,.30,.05],{fill:.2,bl:.4})));
 g.letra=()=>{c.fillStyle='#ffd23e';c.fillRect(0,0,456,158);c.fillStyle='#15111c';for(const y of[0,134])for(let x=-20;x<470;x+=40){c.beginPath();c.moveTo(x,y);c.lineTo(x+20,y);c.lineTo(x+32,y+24);c.lineTo(x+12,y+24);c.closePath();c.fill()}c.font='900 72px Mont';c.textAlign='center';c.textBaseline='middle';c.fillText(tx,228,84,432);t.needsUpdate=true};return g}
