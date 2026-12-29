// EL CUARTO DE TURBO: el suelo es una pista de atletismo, hay trofeos, zapatillas y una pizarra grande donde apunta a los que comentan. Sale al final de todos los videos (motor/cierre.js).
// Hasta cinco comentarios de verdad (con cuatro o cinco, tarjetas mas bajas; «imagen»: el dibujo que mando con el comentario, hecho a mano aqui) («comentarios»: de, dice, foto, letra) van en tarjetas; uno solo («comentario»: de, dice) va pegado como una captura; o una lista de nombres. Se ponen en pizarra.json antes de cada render (los pasa el canal: nunca se inventan). Sin nombres, salen la abuela y Bruno. Origen: suelo, centro; camara por +z.
import * as THREE from 'three';import {Mundo} from './mundo.js';import {matMundo,matPieza} from './luz.js';import {R} from './personajes.js';import {rng} from './texturas.js';import LISTA from './pizarra.json';
const LA=(c,e=0)=>({all:'lana',tint:c,emis:e}),MC=c=>({all:'tablasc',tint:c}),MA={all:'tablas'},OR={all:'oro',emis:.15},BO=(c,e=2.4)=>({all:'bombilla',tint:c,emis:e});
export const PARED=-5,PIZ={x:0,y:3.75,w:4.9,h:3.5};
export function cuartoTurbo(E){const m=new Mundo(14,11,20,-7,-1,-7),B=(...a)=>m.box(...a),r=rng(17);
 // la pista: calles rojas con rayas blancas que llevan a la pizarra
 for(let x=-6;x<6;x++)for(let z=-6;z<12;z++)m.set(x,-1,z,LA((x+z)&1?'#c8503c':'#bf4a38'));for(let x=-4;x<=4;x+=2)B(x-.06,0,-4.9,x+.06,.02,12,LA('#fff6ee'));B(-5,0,-3.3,5,.021,-3.05,LA('#fff6ee'));
 // paredes: azules, con una franja de cuadros de meta
 for(let y=0;y<9;y++){for(let x=-6;x<6;x++)m.set(x,y,-6,{all:'yeso',tint:y===8?'#fff2dc':'#4f93d8'});for(let z=-6;z<12;z++)for(const x of[-6,5])m.set(x,y,z,{all:'yeso',tint:'#4585c8'})}
 for(let x=-10;x<10;x++)for(let j=0;j<2;j++)B(x*.5,6.35+j*.5,-5,x*.5+.5,6.85+j*.5,-4.93,LA((x+j)&1?'#20202c':'#fff6ee'));
 B(-5,0,-5,5,.35,-4.85,MA);
 // marco de la pizarra y repisa con tizas
 {const{x,y,w,h}=PIZ,a=w/2,b=h/2;B(x-a-.2,y-b-.2,-5,x+a+.2,y-b,-4.74,MA);B(x-a-.2,y+b,-5,x+a+.2,y+b+.2,-4.74,MA);for(const s of[-1,1])B(x+s*(a+.1)-.1,y-b,-5,x+s*(a+.1)+.1,y+b,-4.74,MA);B(x-a,y-b-.3,-4.95,x+a,y-b-.18,-4.45,MA);[['#ffffff',-1.6],['#ffd23e',-1.2],['#ff7ac0',-.8]].forEach(([c,q])=>B(q,y-b-.18,-4.7,q+.28,y-b-.08,-4.6,LA(c,.2)))}
 // zapatillas en fila, debajo de la pizarra
 [['#ff5a4a',-2.2],['#3fc8e8',-1.4],['#ffd23e',-.6],['#5fc86a',.2],['#ff7ac0',1.0],['#a070e8',1.8]].forEach(([c,q])=>{for(const d of[0,.32]){B(q+d,.0,-4.6,q+d+.24,.09,-4.0,LA('#ffffff'));B(q+d,.09,-4.6,q+d+.24,.28,-4.1,LA(c));B(q+d,.28,-4.6,q+d+.24,.42,-4.35,LA(c))}});
 // estanteria de trofeos a la derecha, cartel y cama con forma de coche a la izquierda
 for(const s of[-1,1])for(const y of[1.6,3.4])for(let z=-3.6;z<3;z+=1.6){const x=s*4.6;B(x-.4,y-.12,z-.8,x+.4,y,z+.8,MA);B(x-.22,y,z-.22,x+.22,y+.1,z+.22,MA);B(x-.06,y+.1,z-.06,x+.06,y+.35,z+.06,OR);B(x-.24,y+.35,z-.24,x+.24,y+.85,z+.24,OR);for(const q of[-1,1])B(x-.05,y+.45,z+q*.34-.08,x+.05,y+.75,z+q*.34+.08,OR)}
 // luces de camerino alrededor de la pizarra
 for(let i=0;i<=10;i++){const x=-2.5+i*.5;B(x-.08,PIZ.y+PIZ.h/2+.24,-4.9,x+.08,PIZ.y+PIZ.h/2+.40,-4.74,BO(['#ffd84a','#fff2c0'][i&1]))}
 for(const x of[-3,0,3]){m.luz(x,6,-3,14);m.luz(x,3,1,13);m.luz(x,5,6,12)}m.propagar();
 const M=new THREE.Mesh(m.malla(),matMundo(E.arr)),g=new THREE.Group();g.add(M);
 const cv=document.createElement('canvas');cv.width=980;cv.height=700;const c=cv.getContext('2d'),t=new THREE.CanvasTexture(cv);t.magFilter=THREE.LinearFilter;t.generateMipmaps=false;const pl=new THREE.Mesh(new THREE.PlaneGeometry(PIZ.w,PIZ.h),matPieza(t,{em:.20,fill:.35,bl:.3,rim:[0,0,0]}));pl.position.set(PIZ.x,PIZ.y,-4.90);g.add(pl);
 let kk=-1;const polvo=(n,col,s)=>{const q=rng(s);c.fillStyle=col;for(let i=0;i<n;i++)c.fillRect(q()*980,q()*700,2+q()*5,2+q()*3)};
 const tx=(s,x,y,z,col,al='left',mx=900)=>{c.font=`900 ${z}px Mont`;c.textAlign=al;c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y,mx)};
 // k (0..1): cuanto se ha escrito ya de «TÚ»
 return{g,M,luzEn:(x,y,z)=>m.luzEn(x,y,z),pinta(k){k=Math.round(k*12)/12;if(k===kk)return;kk=k;R(c,'#1f4a3a',0,0,980,700);polvo(500,'rgba(255,255,255,.045)',4);
  tx('HAN COMENTADO',490,78,92,'#ffffff','center');c.fillStyle='#ffffff';c.fillRect(60,134,860,8);const L=LISTA.nombres.slice(0,8);
  const VC=LISTA.comentarios||[],Q=LISTA.comentario;
  // vacia: esta vez no ha comentado nadie; solo una telaraña y el hueco para quien quiera estrenarla (motor/pizarra.json, "vacia": true)
  if(LISTA.vacia){c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=4;for(const[X,s]of[[980,-1],[0,1]]){const o=s<0?700:700;for(let i=0;i<5;i++){const a=i/4*1.5708;c.beginPath();c.moveTo(X,o);c.lineTo(X+s*Math.cos(a)*190,o-Math.sin(a)*190);c.stroke()}for(let q=1;q<4;q++){c.beginPath();for(let i=0;i<5;i++){const a=i/4*1.5708,R_=q*50*(i&1?.90:1);i?c.lineTo(X+s*Math.cos(a)*R_,o-Math.sin(a)*R_):c.moveTo(X+s*Math.cos(a)*R_,o-Math.sin(a)*R_)}c.stroke()}}
   if(k>0){c.save();c.beginPath();c.rect(0,170,170+k*700,530);c.clip();tx('TÚ',490,430,400,'#ffe04a','center');c.restore()}polvo(1100,'rgba(31,74,58,.55)',9);t.needsUpdate=true;return}
  // varios comentarios de verdad: hasta tres tarjetas, con su foto (color y letra), torcidas y con celo
  const MU=VC.length>3;
  if(MU)VC.slice(0,5).forEach((q,i)=>{const h=74,W=920;c.save();c.translate(490,188+i*83);c.rotate([-.006,.007,-.005,.006,-.006][i]);c.fillStyle='rgba(0,0,0,.35)';c.fillRect(-W/2+6,-h/2+6,W,h);c.fillStyle='#14141a';c.fillRect(-W/2,-h/2,W,h);c.strokeStyle='#ffffff';c.lineWidth=4;c.strokeRect(-W/2,-h/2,W,h);c.fillStyle=q.foto||'#333';c.beginPath();c.arc(-W/2+46,0,28,0,7);c.fill();c.strokeStyle='#5a5a66';c.lineWidth=3;c.stroke();if(q.letra)tx(q.letra,-W/2+46,2,34,'#ffffff','center');
   tx(q.de,-W/2+90,-19,26,'#c6cad8','left',800);tx(q.dice,-W/2+90,13,42,'#ffffff','left',810);c.fillStyle='rgba(255,226,120,.92)';for(const s of[-1,1]){c.save();c.translate(s*(W/2-8),-h/2+2);c.rotate(s*.6);c.fillRect(-26,-9,52,18);c.restore()}c.restore();
   if(q.imagen==='pi'){c.save();c.translate(800,604);c.rotate(.05);c.fillStyle='#ffffff';c.fillRect(-90,-88,180,176);const G=c.createRadialGradient(0,-10,10,0,0,120);G.addColorStop(0,'#8a3410');G.addColorStop(1,'#2a0a04');c.fillStyle=G;c.fillRect(-82,-80,164,160);c.fillStyle='#b8701c';c.beginPath();c.arc(-36,-22,25,0,7);c.fill();tx('π',-36,-22,40,'#1a0a04','center');c.fillStyle='#6a6a70';c.strokeStyle='#ffffff';c.lineWidth=4;c.beginPath();c.moveTo(-62,40);c.lineTo(62,40);c.lineTo(78,78);c.lineTo(-78,78);c.closePath();c.fill();c.stroke();tx('<265>',0,61,30,'#4be03a','center');c.restore()}});
  else if(VC.length)VC.slice(0,3).forEach((q,i)=>{c.save();c.translate(490,202+i*108);c.rotate([-.014,.012,-.009][i]);c.fillStyle='rgba(0,0,0,.35)';c.fillRect(-418,-42,850,98);c.fillStyle='#14141a';c.fillRect(-425,-49,850,98);c.strokeStyle='#ffffff';c.lineWidth=5;c.strokeRect(-425,-49,850,98);c.fillStyle=q.foto||'#333';c.beginPath();c.arc(-368,0,36,0,7);c.fill();c.strokeStyle='#5a5a66';c.lineWidth=3;c.stroke();
   if(q.letra==='mariposa'){c.fillStyle='#b01040';for(const s of[-1,1]){c.fillRect(-368+(s<0?-23:4),-16,19,17);c.fillRect(-368+(s<0?-17:4),2,13,13)}c.fillStyle='#2a0a14';c.fillRect(-370,-18,4,34)}else if(q.letra)tx(q.letra,-368,2,42,'#ffffff','center');
   tx(q.de,-312,-22,34,'#c6cad8','left',715);tx(q.dice,-312,19,q.dice.length>26?40:50,'#ffffff','left',725);c.fillStyle='rgba(255,226,120,.92)';for(const s of[-1,1]){c.save();c.translate(s*415,-46);c.rotate(s*.6);c.fillRect(-32,-11,64,22);c.restore()}c.restore()});
  else if(Q){c.save();c.translate(490,272);c.rotate(-.025);c.fillStyle='rgba(0,0,0,.35)';c.fillRect(-422,-104,860,248);c.fillStyle='#14141a';c.fillRect(-430,-112,860,248);c.strokeStyle='#ffffff';c.lineWidth=7;c.strokeRect(-430,-112,860,248);c.fillStyle='#000';c.beginPath();c.arc(-345,10,60,0,7);c.fill();c.strokeStyle='#5a5a66';c.lineWidth=5;c.stroke();tx(Q.de,-262,-44,62,'#d6d9e4','left',670);tx(Q.dice,-262,46,84,'#ffffff','left',670);c.fillStyle='rgba(255,226,120,.92)';for(const s of[-1,1]){c.save();c.translate(s*400,-104);c.rotate(s*.6);c.fillRect(-60,-19,120,38);c.restore()}c.restore()}
  else if(L.length)L.forEach((n,i)=>tx(n.toUpperCase(),i%2?510:60,196+(i>>1)*62,50,['#ffffff','#ffd9ec','#d8f2ff','#e6ffd0'][i%4],'left',415));else{tx('LA ABUELA (9 VECES)',60,216,66,'#ffd9ec');tx('BRUNO: «36, 38...»',60,318,66,'#d8f2ff')}
  if(k>0){c.save();c.beginPath();c.rect(0,MU?560:VC.length?475:400,120+k*500,300);c.clip();tx('TÚ',150,MU?640:VC.length?592:556,MU?118:VC.length?215:270,'#ffe04a');c.restore()}else{c.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<9;i++)c.fillRect(150+i*52,640,34,8)}
  polvo(1500,'rgba(31,74,58,.55)',9);t.needsUpdate=true}}}
