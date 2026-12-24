// Plaza del pueblo en Nochevieja: casas, torre del reloj, arbol, guirnaldas, farolas y nieve
import * as THREE from 'three';import {Mundo} from './mundo.js';import {rng,makeArray} from './texturas.js';import {matMundo,matPieza,matCielo,G} from './luz.js';import {R,ruido} from './personajes.js';
const MAD={all:'tablas'},LOG={all:'tronco'};
function casa(m,lado,a0,len,o){const r=rng(o.s*131+7),H=o.pisos*4;
 const X=d=>lado==='W'?-9-d:lado==='E'?9+d:null;const cel=(d,y,a,t)=>lado==='W'?m.set(-10-d,y,a,t):lado==='E'?m.set(9+d,y,a,t):m.set(a,y,-28-d,t);
 const box=(d0,y0,b0,d1,y1,b1,t)=>{const s=(p,q)=>[Math.min(p,q),Math.max(p,q)];if(lado==='N'){const z=s(-27-d0,-27-d1);m.box(b0,y0,z[0],b1,y1,z[1],t)}else{const x=s(X(d0),X(d1));m.box(x[0],y0,b0,x[1],y1,b1,t)}};
 const luz=(d,y,a,v)=>lado==='N'?m.luz(a,y,-27-d,v):m.luz(X(d),y,a,v);const wall={all:'yeso',tint:o.col};
 for(let d=0;d<7;d++)for(let a=a0;a<a0+len;a++)for(let y=0;y<H;y++){if(d>0&&d<6&&a>a0&&a<a0+len-1&&y>0)continue;cel(d,y,a,y===0?{all:'piedra'}:wall)}
 for(let y=0;y<H;y++)for(const a of[a0,a0+len-1])cel(0,y,a,LOG);for(let p=0;p<o.pisos;p++)for(let a=a0;a<a0+len;a++)cel(0,p*4+3,a,MAD);
 const cont=o.cont||'#2f6fd0';const vent=(a,y)=>{const on=r()<.86;for(const j of[0,1])cel(0,y+j,a,on?{all:'ventana',emis:1.5}:{all:'ventanao'});if(on)luz(-.5,y,a+.5,8);box(-.14,y,a-.62,0,y+2,a-.04,{all:'tablasc',tint:cont});box(-.14,y,a+1.04,0,y+2,a+1.62,{all:'tablasc',tint:cont});box(-.45,y-.42,a-.2,0,y-.05,a+1.2,MAD);box(-.42,y-.05,a-.1,-.05,y+.28,a+1.1,{all:'hiedra',cut:1});box(-.5,y+.28,a-.1,-.02,y+.34,a+1.1,{all:'nieve'})};
 const pu=a0+1+(r()*(len-3)|0);cel(0,1,pu,{all:'puertaa',emis:1.2});cel(0,0,pu,{all:'puertab'});box(-.5,2.2,pu-.3,0,2.4,pu+1.3,{all:'teja'});box(-.52,2.4,pu-.32,0,2.5,pu+1.32,{all:'nieve'});
 box(-.55,2.45,pu+1.35,-.15,2.95,pu+1.75,{all:'farol',emis:2.4,luz:1});luz(-.6,2,pu+1.5,13);
 for(let a=a0+1;a<a0+len-1;a++)if(Math.abs(a-pu)>1&&(a-a0)%3===(pu-a0+2)%3)vent(a,1);
 for(let p=1;p<o.pisos;p++){for(let a=a0+1+(len%3===0?0:len%3-1);a<a0+len-1;a+=3)vent(a,p*4+1);if(p===1&&o.balcon){box(-1.1,p*4-.1,a0+.5,0,p*4+.12,a0+len-.5,MAD);for(let a=a0+.6;a<a0+len-.5;a+=.5)box(-1.05,p*4+.1,a,-.95,p*4+.85,a+.12,LOG);box(-1.12,p*4+.85,a0+.5,-.88,p*4+1,a0+len-.5,MAD);box(-1.14,p*4+1,a0+.5,-.86,p*4+1.07,a0+len-.5,{all:'nieve'})}}
 const T={all:'teja',tint:o.teja||'#ffffff'};for(let i=0;i<9;i++){const w=i*.5,y=H+i*.5;if(-.7+w>=7.7-w)break;box(-.7+w,y,a0-.35,7.7-w,y+.5,a0+len+.35,T);box(-.74+w,y+.5,a0-.38,-.2+w+.1,y+.6,a0+len+.38,{all:'nieve'});box(7.2-w,y+.5,a0-.38,7.74-w,y+.6,a0+len+.38,{all:'nieve'})}box(3.1,H+4.4,a0-.38,3.9,H+4.62,a0+len+.38,{all:'nieve'});
 const ch=a0+1+r()*(len-3);box(1.6,H+1.5,ch,2.6,H+5,ch+1,{all:'piedra'});box(1.5,H+5,ch-.1,2.7,H+5.3,ch+1.1,{all:'nieve'});
 if(o.toldo){for(let i=0;i<len-2;i++)box(-1.5,2.55,a0+1+i,0,2.75,a0+2+i,{all:'lana',tint:i%2?'#f4f0e6':o.toldo})}
}
// la torre del Reloj; sola sirve para verla de lejos desde otros decorados
function torre(m){
 m.fill(-5,0,-38,4,25,-28,{all:'piedra'});m.fill(-4,1,-37,3,24,-29,0);for(const x of[-5,4])for(const z of[-38,-28])m.fill(x,0,z,x,25,z,{all:'piedrac'});
 for(const y of[8,21,25]){m.box(-5.4,y,-38.4,5.4,y+.6,-26.6,{all:'piedrac'});m.box(-5.45,y+.6,-38.45,5.45,y+.74,-26.55,{all:'nieve'})}
 m.box(-6,-0.01,-28,6,.5,-25.6,{all:'piedrac'});m.box(-5,.5,-28,5,1,-26.3,{all:'piedrac'});m.fill(-1,1,-28,0,3,-28,{all:'tablas'});m.box(-1.4,1,-27.1,1.4,4.6,-26.92,{all:'oro'});m.box(-1.05,1,-27.05,1.05,4.2,-26.86,{all:'puertab'});
 for(const x of[-3,3]){m.box(x-.4,3.2,-27.1,x+.4,4.1,-26.4,{all:'farol',emis:2.4,luz:1});m.luz(x,3.6,-26,15)}
 for(const x of[-3,2])for(const y of[5]){m.set(x,y,-28,{all:'ventana',emis:1.5});m.set(x,y+1,-28,{all:'ventana',emis:1.5});m.luz(x,y,-26.5,9)}
 for(let i=0;i<32;i++){const a=i/32*Math.PI*2;const x=Math.cos(a)*4.75,y=15.2+Math.sin(a)*4.75;m.box(x-.42,y-.42,-27.1,x+.42,y+.42,-26.35,{all:'oro',emis:.15})}for(let x=-4;x<5;x+=2)for(let y=11;y<20;y+=2)m.luz(x,y,-25.5,13);
 for(const x of[-5,4])for(const z of[-38,-28])m.fill(x,26,z,x,31,z,{all:'piedrac'});m.box(-5,25.6,-38,5,26.1,-27,{all:'piedrac'});m.box(-5.5,31.8,-38.5,5.5,32.5,-26.5,{all:'piedrac'});m.luz(0,28,-32,14);
 for(let i=0;i<13;i++){const w=6-i*.47;m.box(-w,32.5+i,-32.5-w,w,33.5+i,-32.5+w,{all:'teja',tint:'#5a86ff'});m.box(-w-.05,33.5+i,-32.5-w-.05,w+.05,33.62+i,-32.5+w+.05,{all:'nieve'})}m.box(-.25,45.5,-32.75,.25,47.4,-32.25,{all:'oro'});m.box(-.8,47.4,-32.8,.8,49,-32.2,{all:'bombilla',tint:'#ffb02a',emis:3});m.box(-1.3,47.9,-32.8,1.3,48.5,-32.2,{all:'bombilla',tint:'#ffb02a',emis:3});}
export function torreSola(arr){const m=new Mundo(18,54,18,-9,-2,-41);torre(m);m.propagar();return new THREE.Mesh(m.malla(),matMundo(arr))}
export function construye(o={}){const m=new Mundo(72,50,92,-36,-2,-56);if(o.sinNavidad){const b=m.box.bind(m);m.box=(...a)=>a[6]?.all==='nieve'?0:b(...a)} // sinNavidad: el mismo pueblo sin nieve ni arbol, para lo que tiene que durar todo el ano
 m.fill(-36,-1,-56,35,-1,35,{all:'adoquin'});for(let z=-27;z<35;z++){for(const x of[-9,8])m.set(x,-1,z,{all:'losa'});if((z+100)%8===0)for(let x=-8;x<8;x++)m.set(x,-1,z,{all:'losa'})}
 for(let x=-9;x<9;x++)for(let z=-18;z<2;z++){const d=Math.hypot(x+.5,z+8);if(d<7.4&&d>6.2)m.set(x,-1,z,{all:'losa'});else if(d<6.2&&d>5)m.set(x,-1,z,{all:'mosaico'});else if(d<=5)m.set(x,-1,z,{all:(x+z)&1?'losa':'adoquin'});if(d<1.6)m.set(x,-1,z,{all:'mosaico'})}
 const C=['#e9674f','#3f9fd8','#f2bb3f','#5fb768','#e77fb0','#8a78d8','#f08a3c','#49bdb4'],V=['#2f6fd0','#d8432f','#1f8a5a','#f0c040','#7a3fc0'];let s=1;
 for(const[l,z,n,p,b]of[['W',9,7,2,1],['W',1,8,3,0],['W',-7,8,2,1],['W',-15,8,3,1],['W',-23,8,2,0],['E',8,8,3,1],['E',1,7,2,0],['E',-7,8,3,1],['E',-14,7,2,0],['E',-23,9,3,1],['W',16,8,3,0],['E',16,8,2,0]]){casa(m,l,z,n,{s,pisos:p,col:C[(s*3)%8],cont:V[s%5],balcon:b,teja:['#ffffff','#ffd0b0','#e0b0ff'][s%3],toldo:s%3===1?V[(s+1)%5]:0});s++}
 for(const[a,n,p]of[[-22,8,3],[-14,8,2],[6,8,2],[14,8,3]]){casa(m,'N',a,n,{s,pisos:p,col:C[(s*3)%8],cont:V[s%5],balcon:s&1});s++}
 torre(m);
 // arbol de navidad
 const r=rng(5);const tx=-6,tz=-20;if(!o.sinNavidad){m.fill(tx,0,tz,tx,1,tz,LOG);for(let y=0;y<9;y++){const R0=3.3-(y%3)*.75-(y/3|0)*.75;for(let x=-4;x<=4;x++)for(let z=-4;z<=4;z++){const d=Math.hypot(x,z);if(d<=R0)m.set(tx+x,y+2,tz+z,{all:'hojasn',cut:1})}for(let k=0;k<8;k++){const a=k/8*6.28+y,c=['#ff4b4b','#ffd84a','#4ad0ff','#ff7ad0','#8aff6a'][(k+y)%5],x=tx+.5+Math.cos(a)*(R0+.45),z=tz+.5+Math.sin(a)*(R0+.45);m.box(x-.17,y+2.2,z-.17,x+.17,y+2.54,z+.17,{all:'bombilla',tint:c,emis:3})}m.luz(tx+3,y+2,tz+2,8)}m.box(tx+.1,11,tz+.1,tx+.9,11.8,tz+.9,{all:'bombilla',tint:'#ffb02a',emis:4})}
 // farolas
 for(const z of[12,4,-5,-13,-22])for(const x of[-7.6,7.6]){m.box(x-.14,0,z-.14,x+.14,4,z+.14,{all:'tronco',tint:'#5a5a78'});m.box(x-.32,0,z-.32,x+.32,.4,z+.32,{all:'tronco',tint:'#5a5a78'});m.box(x-.36,4,z-.36,x+.36,4.72,z+.36,{all:'farol',emis:2.6,luz:1});m.box(x-.46,4.72,z-.46,x+.46,4.86,z+.46,{all:'tronco',tint:'#4a4a68'});m.box(x-.4,4.86,z-.4,x+.4,4.98,z+.4,{all:'nieve'});m.luz(x,4.3,z,15)}
 // guirnaldas
 const F=['#ff5148','#ffd23e','#36b6ff','#5fd35c','#ff7fc4','#ff9a3a'];let q=0;for(const[z,y]of o.guirnaldas||[[9,9.6],[1,9.2],[-13,6.6],[-20,8.1]]){let pv=null;for(let i=0;i<=44;i++){const u=i/44,x=-9+18*u,yy=y-Math.sin(u*Math.PI)*1.5;if(pv)m.box(pv[0],Math.min(pv[1],yy)-.02,z-.03,x,Math.max(pv[1],yy)+.03,z+.03,{all:'tronco',tint:'#404058'});pv=[x,yy];if(i%2===1){const c=F[q++%6];m.box(x-.22,yy-.62,z-.03,x+.22,yy-.03,z+.03,{all:'lana',tint:c})}else if(i%4===2)m.box(x-.1,yy-.24,z-.1,x+.1,yy-.03,z+.1,{all:'bombilla',tint:'#ffcf8a',emis:3})}m.luz(-4,y-1,z,7);m.luz(4,y-1,z,7);m.luz(0,y-1.5,z,7)}
 // nieve amontonada, bancos y puesto de uvas
 for(let i=0;i<70;i++){const l=r()<.5?-1:1,x=l*(7.4+r()*1.4),z=-26+r()*46,w=.4+r()*1.1;m.box(x-w/2,0,z-w/2,x+w/2,.06+r()*.2,z+w/2+r(),{all:'nieve'})}
 m.propagar();return m}
export function dibujaReloj(c,o){const n=96,{min=59,hor=11.98,ojos=1,boca=0,mira=[0,0],enfado=0,diente=1}=o;c.clearRect(0,0,n,n);const cx=47.5;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const d=Math.hypot(x-cx,y-cx);if(d>47)continue;const e=((x>>1)*7+(y>>1)*13)%5;c.fillStyle=d>44?'#c98a2c':d>41?'#fff3cf':['#ffe7ae','#ffe2a2','#ffeab8','#ffdf9a','#ffe6aa'][e];c.fillRect(x,y,1,1)}
 const rr=(a,rad,w,h,col)=>{const x=Math.round(cx+Math.sin(a)*rad-w/2),y=Math.round(cx-Math.cos(a)*rad-h/2);R(c,col,x,y,w,h)};for(let i=0;i<12;i++){const big=i%3===0;rr(i/12*6.283,36,big?6:4,big?6:4,'#5a2a1c')}
 // cara
 for(const s of[-1,1]){const x=s<0?22:56,y=30,w=18;const h=Math.max(2,Math.round(18*ojos));R(c,'#3a1810',x-2,y-2+(18-h)/2,w+4,h+4);if(ojos>.15){R(c,'#fffdf0',x,y+(18-h)/2,w,h);const px=x+5+Math.round(mira[0]*5),py=y+4+Math.round(mira[1]*4);c.save();c.beginPath();c.rect(x,y+(18-h)/2,w,h);c.clip();R(c,'#e23a1c',px-1,py-1,10,12);R(c,'#1a0808',px+1,py,6,10);R(c,'#fff',px+2,py+1,2,2);c.restore()}
  if(enfado)for(let i=0;i<22;i++){const k=(s<0?i:21-i)/21*enfado*8;R(c,'#3a1810',x-2+i,y-9+k,1,4)}}
 const bh=Math.round(4+boca*20),bw=44,bx=26,by=62;R(c,'#3a1810',bx-2,by-2,bw+4,bh+4);R(c,boca>.3?'#7a1410':'#3a1810',bx,by,bw,bh);if(diente)for(let i=0;i<11;i++){R(c,'#fffbe8',bx+i*4,by,3,Math.min(bh,4));if(boca>.2)R(c,'#fffbe8',bx+i*4+1,by+bh-3,3,3)}R(c,'#3a1810',bx-6,by-4,5,5);R(c,'#3a1810',bx+bw+1,by-4,5,5);
 const mano=(a,l,w,col)=>{for(let k=-6;k<l;k++){const x=cx+Math.sin(a)*k,y=cx-Math.cos(a)*k;R(c,col,Math.round(x-w/2),Math.round(y-w/2),w,w)}};mano(hor/12*6.283,22,5,'#2a1010');mano(min/60*6.283,33,3,'#2a1010');R(c,'#c23018',45,45,6,6)}
export class Escena{
 constructor(o){this.s=new THREE.Scene();this.m=construye(o);this.arr=makeArray();const M=this.malla=new THREE.Mesh(this.m.malla(),matMundo(this.arr));this.s.add(M);
  this.cielo=new THREE.Mesh(new THREE.BoxGeometry(150,150,150),matCielo());this.cielo.userData.sinSombra=1;this.cielo.frustumCulled=false;this.cielo.renderOrder=10;this.s.add(this.cielo);
  const cv=document.createElement('canvas');cv.width=cv.height=96;this.rc=cv.getContext('2d');this.rt=new THREE.CanvasTexture(cv);this.rt.magFilter=THREE.NearestFilter;this.reloj({});this.esfera=new THREE.Mesh(new THREE.PlaneGeometry(9.2,9.2),matPieza(this.rt,{em:.72,fill:0,rim:[0,0,0],bl:.2}));this.esfera.position.set(0,15.2,-26.9);this.s.add(this.esfera);
  const blanco=document.createElement('canvas');blanco.width=blanco.height=16;const bc=blanco.getContext('2d');ruido(bc,16,16,'#ffffff',.05,2);this.bt=new THREE.CanvasTexture(blanco);this.bt.magFilter=THREE.NearestFilter;
  const mt=(c,o)=>matPieza(this.bt,{col:c,...o});this.mt=mt;const cub=(w,h,d,mat,x=0,y=0,z=0)=>{const g=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);g.position.set(x,y,z);return g};this.cub=cub;
  // campana
  const oro=mt([.90,.46,.07],{fill:.12,em:.02,rim:[.6,.35,.1],bl:.25});const oro2=mt([.62,.27,.035],{fill:.1,em:0,rim:[.5,.3,.1],bl:.2});this.camp=new THREE.Group();this.camp.position.set(0,31.4,-32.5);[[4.1,.5,-4.75],[3.6,.4,-4.3],[3.1,1.7,-3.25],[2.7,.8,-2.0],[1.9,.4,-1.4],[.7,1.2,-.6]].forEach(([w,h,y],i)=>this.camp.add(cub(w,h,w,i%2?oro2:oro,0,y,0)));this.bad=cub(.7,1.4,.7,mt([.12,.07,.06]),0,-5.4,0);this.camp.add(this.bad);this.s.add(this.camp);
  // luna, sol y nubes
  this.luna=new THREE.Mesh(new THREE.PlaneGeometry(9,9),new THREE.MeshBasicMaterial({map:this.texLuna(),fog:false}));this.luna.userData.sinSombra=1;this.s.add(this.luna);this.luna.position.set(-22,44,-70);
  this.sol=new THREE.Mesh(new THREE.PlaneGeometry(9,9),new THREE.MeshBasicMaterial({color:new THREE.Color(2.2,1.7,.7)}));this.sol.userData.sinSombra=1;this.sol.visible=false;this.s.add(this.sol);
  this.nubes=new THREE.Group();const r=rng(21);this.nm=mt([.34,.38,.62],{fill:.1,bl:0,rim:[0,0,0]});for(let i=0;i<16;i++){const x=-60+r()*120,y=40+r()*16,z=-75+r()*30;for(let k=0;k<3;k++)this.nubes.add(cub(5+r()*9,1.4,4+r()*6,this.nm,x+r()*7,y+(k===2?1.4:0),z+r()*4))}this.nubes.traverse(o=>o.userData.sinSombra=1);this.s.add(this.nubes);
  // particulas
  const inst=(n,mat,sz)=>{const q=new THREE.InstancedMesh(new THREE.BoxGeometry(sz,sz,sz),mat,n);q.frustumCulled=false;q.userData.sinSombra=1;this.s.add(q);return q};
  this.nev=inst(520,mt([1,1,1],{em:.35,fill:.3,rim:[0,0,0]}),.07);this.chis=inst(900,mt([1,1,1],{em:2.2,fill:0,rim:[0,0,0]}),1);for(let i=0;i<900;i++)this.chis.setColorAt(i,new THREE.Color(1,1,1));this.cubo=new THREE.Object3D();
  this.gente=[]}
 texLuna(){const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d');ruido(x,16,16,'#f4f6ff',.03,1);for(const[a,b,w,h]of[[3,4,4,3],[10,8,3,3],[5,11,3,2],[11,2,2,2]])R(x,'#c3cbe8',a,b,w,h);const t=new THREE.CanvasTexture(c);t.magFilter=THREE.NearestFilter;return t}
 reloj(o){const k=JSON.stringify(o);if(k===this._rk)return;this._rk=k;dibujaReloj(this.rc,o);this.rt.needsUpdate=true}
 nieve(t,cx,cy,cz,on=1,cp=null,min=2.4){this.nev.visible=!!on;if(!on)return;const r=rng(3),o=this.cubo,W=22;for(let i=0;i<520;i++){const a=r(),b=r(),c=r(),v=.9+r()*1.1,ph=r()*6.28;const f=(q,ctr)=>ctr+(((q*W-ctr)%W+W*1.5)%W)-W/2;o.position.set(f(a+Math.sin(t*.7+ph)*.02+t*.015,cx),cy+((((b*W-t*v-cy)%W)+W)%W)-W/2,f(c,cz));o.rotation.set(t+ph,t*.7+ph,0);const es=.7+r()*.9;o.scale.setScalar(cp&&o.position.distanceTo(cp)<min?.0001:es);o.updateMatrix();this.nev.setMatrixAt(i,o.matrix)}this.nev.instanceMatrix.needsUpdate=true}
 chispas(L){ // lista [x,y,z,tam,[r,g,b],giro,estirada en vertical (lluvia)]
  const o=this.cubo,c=new THREE.Color();this.chis.visible=L.length>0;for(let i=0;i<Math.min(900,L.length);i++){const[x,y,z,s,k,g=0,ra=1]=L[i];o.position.set(x,y,z);o.rotation.set(g,g*1.3,g*.4);o.scale.set(s,s*ra,s);o.updateMatrix();this.chis.setMatrixAt(i,o.matrix);c.setRGB(...k);this.chis.setColorAt(i,c)}this.chis.count=Math.min(900,L.length);this.chis.instanceMatrix.needsUpdate=true;this.chis.instanceColor.needsUpdate=true}
 cohete(L,t,x,y,z,col,sd){if(t<0||t>1.5)return;const r=rng(sd);for(let i=0;i<70;i++){const a=r()*6.28,b=Math.acos(2*r()-1),v=(5+r()*3)*(1-Math.exp(-t*2.6));const k=Math.max(0,1-t/1.5);L.push([x+Math.sin(b)*Math.cos(a)*v,y+Math.cos(b)*v-t*t*1.6,z+Math.sin(b)*Math.sin(a)*v,.42*k+.03,col.map(q=>q*(.6+k*1.6)),t*3+i])}}
 amb(n,o={}){const P={ // cielo alto, medio, horizonte; luz
   noche:{A:[.004,.010,.060],B:[.014,.022,.15],C:[.15,.055,.24],sun:[-.45,.8,.55],sunC:[.30,.42,.95],sky:[.115,.15,.40],gnd:[.075,.055,.12],torch:[2.1,1.02,.40],fog:[.06,.045,.17],fd:.0095,star:1.7,glow:[.32,.10,.10],luna:1,sol:0,nub:[.13,.15,.42]},
   dia:{A:[.05,.22,.78],B:[.17,.47,.95],C:[.62,.80,.98],sun:[-.5,.75,.6],sunC:[1.45,1.2,.85],sky:[.42,.54,.8],gnd:[.30,.27,.26],torch:[.4,.24,.1],fog:[.40,.60,.92],fd:.004,star:0,glow:[.12,.09,.03],luna:0,sol:1,nub:[.95,.97,1]},
   ocaso:{A:[.12,.10,.42],B:[.75,.22,.45],C:[1.25,.58,.18],sun:[.6,.42,.6],sunC:[1.7,.75,.32],sky:[.45,.32,.62],gnd:[.30,.18,.20],torch:[1.3,.68,.28],fog:[.60,.27,.24],fd:.006,star:.25,glow:[.45,.2,.05],luna:0,sol:1,nub:[1,.55,.55]}};
  const mix=(a,b,k)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*k):a+(b-a)*k;let q=P[n];if(o.a){const b=P[o.a];q=Object.fromEntries(Object.keys(q).map(k=>[k,mix(q[k],b[k],o.k)]))}
  const u=this.cielo.material.uniforms;u.uA.value.set(...q.A);u.uB.value.set(...q.B);u.uC.value.set(...q.C);u.uStar.value=q.star;u.uGlow.value.set(...q.glow);u.uGDir.value.set(0,-.02,-1);u.uGP.value=5;
  G.uSun.value.set(...q.sun).normalize();G.uSunC.value.set(...q.sunC);G.uSky.value.set(...q.sky);G.uGnd.value.set(...q.gnd);G.uTorch.value.set(...q.torch);G.uFogC.value.set(...q.fog);G.uFogD.value=o.fd??q.fd;this.luna.visible=q.luna>.5;this.sol.visible=q.sol>.5;this.nm.uniforms.uCol.value.set(...q.nub);this.nm.uniforms.uEm.value=n==='noche'?.05:.35;this.esfera&&(this.esfera.material.uniforms.uEm.value=.2+.52*q.star/1.7)}
 sombra(cam,cx,cz,R0=16){cam.left=cam.bottom=-R0;cam.right=cam.top=R0;cam.near=1;cam.far=120;const d=G.uSun.value;cam.position.set(cx+d.x*60,d.y*60,cz+d.z*60);cam.lookAt(cx,1.5,cz);cam.updateProjectionMatrix();cam.updateMatrixWorld();G.uShM.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)}
}
