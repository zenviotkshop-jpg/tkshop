// El Reloj de la torre como personaje: cara con expresiones (96x96, la misma esfera que dibujaReloj) y lengua larguisima en 3D
import * as THREE from 'three';import {R} from './personajes.js';
const M='#3a1810',cx=47.5;
// min,hor,seg: agujas | ojos 0..1 abiertos | mira [x,y] | pup tamano del iris | bizco 0..1 | ceja -1 triste..1 enfadado | boca 0..1 abierta | curva -1 triste..1 sonrisa
// cara 0: un reloj normal | soplo 0..1 boquita redonda y mofletes | lengua 0..1 colgando | relame [x -1..1] lengua por el labio | turron 0..1 | masca -1..1 | rojo venas | lagrima 0..1 | sudor 0..1 | feliz ojos cerrados en arco
export function caraReloj(c,o={}){const n=96,{min=60,hor=12,seg=null,ojos=1,mira=[0,0],pup=1,bizco=0,ceja=0,cejaY=0,boca=0,curva=0,soplo=0,lengua=0,lenX=0,relame=null,turron=0,masca=0,rojo=0,lagrima=0,sudor=0,feliz=0,guino=0,tiembla=0,moflete=0,cara=1}=o;c.clearRect(0,0,n,n);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const d=Math.hypot(x-cx,y-cx);if(d>47)continue;const e=((x>>1)*7+(y>>1)*13)%5;c.fillStyle=d>44?'#c98a2c':d>41?'#fff3cf':['#ffe7ae','#ffe2a2','#ffeab8','#ffdf9a','#ffe6aa'][e];c.fillRect(x,y,1,1)}
 for(let i=0;i<12;i++){const a=i/12*6.283,big=i%3===0,w=big?6:4;R(c,'#5a2a1c',Math.round(cx+Math.sin(a)*36-w/2),Math.round(cx-Math.cos(a)*36-w/2),w,w)}
 const tx=Math.round(tiembla);if(cara){
 // mofletes
 const mo=Math.max(moflete,soplo*.9);if(mo>.02)for(const s of[-1,1]){const w=Math.round(8+mo*8),h=Math.round(7+mo*8);R(c,'#f0a060',(s<0?20:76)-w/2|0,60-h/2+masca*2|0,w,h);R(c,'#ff9a7a',(s<0?20:76)-w/2+2|0,60-h/2+2+masca*2|0,w-4,h-5)}
 // ojos
 for(const s of[-1,1]){const x=(s<0?22:56)+tx,y=30,w=18,h=18;R(c,M,x-2,y-2,w+4,h+4);
  if(feliz||(guino&&s>0)){R(c,'#ffe2a2',x,y,w,h);for(let i=0;i<w;i++){const k=(i-8.5)/8.5;R(c,M,x+i,Math.round(y+6+k*k*7),1,4)}}
  else{R(c,rojo>.4?'#ffe6d8':'#fffdf0',x,y,w,h);if(rojo>0){const q=[[0,3,5],[0,9,4],[0,14,6],[17,2,-5],[17,8,-4],[17,13,-6],[4,0,3],[13,17,-3]];q.forEach(([a,b,l],i)=>{if(i/q.length<rojo)for(let k=0;k<Math.abs(l)+rojo*2;k++)R(c,'#e0483a',x+a+Math.sign(l)*k,y+cl(b+(k%2),0,17),1,1)})}
   const mx=mira[0]*(1-bizco)-s*bizco*1.05,my=mira[1]*(1-bizco*.4)+bizco*.25,iw=Math.max(4,Math.round(10*pup)),ih=Math.max(5,Math.round(12*pup)),px=x+Math.round((w-iw)/2+mx*(w-iw)/2),py=y+Math.round((h-ih)/2+my*(h-ih)/2);c.save();c.beginPath();c.rect(x,y,w,h);c.clip();R(c,'#b02412',px-1,py-1,iw+2,ih+2);R(c,'#e23a1c',px,py,iw,ih);const q=pup<.6?1:2;R(c,'#1a0808',px+q,py+q-1,Math.max(2,iw-2*q),Math.max(3,ih-2*q+2));R(c,'#fff',px+q,py+q,2,2);
   const k=Math.round((1-ojos)*h);if(k>0){R(c,'#e8b45a',x,y,w,k);R(c,'#c98a2c',x,y+k-2,w,2);R(c,M,x,y+k-1,w,1)}c.restore();
   if(lagrima>0){R(c,'#6fc4ff',x,y+h-4,w,4);R(c,'#d8f2ff',x+2,y+h-4,5,1);if(lagrima>.3){const f=(lagrima*1.7+(s>0?.45:0))%1;R(c,'#6fc4ff',x+(s<0?3:w-7),y+h+2+f*22|0,4,6);R(c,'#e8f8ff',x+(s<0?4:w-6),y+h+3+f*22|0,1,2)}}}
  for(let i=0;i<22;i++){const u=(s<0?i:21-i)/21;R(c,M,x-2+i,Math.round(y-8-cejaY*5+(ceja>=0?u*ceja*8:(1-u)*-ceja*8)),1,Math.abs(ceja)>.05||cejaY?4:0)}}
 // boca
 const bx=26,bw=44,cy=62+masca*1.6;
 if(soplo>.05){const w=Math.round(L(30,13,soplo)),h=Math.round(L(6,15,soplo));R(c,M,48-w/2-2|0,68-h/2-2|0,w+4,h+4);R(c,'#7a1410',48-w/2|0,68-h/2|0,w,h);R(c,'#4a0a0a',48-w/2+3|0,68-h/2+3|0,Math.max(1,w-6),Math.max(1,h-6));for(const[a,b]of[[-w/2-2,-h/2-2],[w/2+1,-h/2-2],[-w/2-2,h/2+1],[w/2+1,h/2+1]])R(c,'#ffe2a2',48+a|0,68+b|0,1,1)}
 else{const bh=4+boca*20,y0=u=>cy+curva*(7*(1-(2*u-1)**2)-4)+masca*1.2*Math.sin(u*9),hh=u=>Math.max(3,bh*(1-Math.pow(Math.abs(2*u-1),4)*.45));
  for(let i=-2;i<bw+2;i++){const u=cl(i/bw,0,1);R(c,M,bx+i,Math.round(y0(u)-2),1,Math.round(hh(u)+4))}
  for(let i=0;i<bw;i++){const u=i/bw,y=Math.round(y0(u)),h=Math.round(hh(u));R(c,boca>.25?'#7a1410':M,bx+i,y,1,h);if(i%4<3){R(c,'#fffbe8',bx+i,y,1,Math.min(h,4));if(boca>.2)R(c,'#fffbe8',bx+i,y+h-3,1,3)}}
  for(const q of[0,1]){R(c,M,q?bx+bw+1:bx-6,Math.round(y0(q)-3-curva*2),5,5)}
  if(turron>0){const w=Math.round(30*turron),h=Math.round(Math.max(9,bh+3)),y=Math.round(cy-1+masca);R(c,'#8a5a2a',48-w/2-1|0,y-1,w+2,h+2);R(c,'#eac98a',48-w/2|0,y,w,h);R(c,'#fbeac0',48-w/2|0,y,w,2);for(let i=0;i<9;i++){const a=48-w/2+2+((i*11)%Math.max(1,w-5)),b=y+2+((i*7)%Math.max(1,h-4));R(c,'#a8642a',a|0,b|0,4,3);R(c,'#fff2d8',(a|0)+1,(b|0)+1,2,1)}for(let i=0;i<bw;i++)if(i%4<3&&Math.abs(i-22)<w/2+2){const u=i/bw;R(c,'#fffbe8',bx+i,Math.round(y0(u)),1,4);R(c,'#fffbe8',bx+i,Math.round(y0(u)+hh(u)-1),1,3)}}
  if(relame!=null){const X=48+relame*17,y=Math.round(y0(cl((X-bx)/bw,0,1)));R(c,M,X-7|0,y-7,14,10);R(c,'#e2566a',X-6|0,y-6,12,9);R(c,'#ff8a98',X-4|0,y-5,4,2);R(c,'#b83a50',X-1|0,y-3,2,6)}
  if(lengua>0){const X=48+lenX*12,y=Math.round(y0(.5)+4),h=Math.round(lengua*27);R(c,M,X-8|0,y,16,h+1);R(c,'#e2566a',X-7|0,y,14,h);R(c,'#ff8a98',X-5|0,y+h-5,4,2);R(c,'#b83a50',X-1|0,y,2,Math.max(1,h-5));R(c,'#ffe2a2',X-8|0,y+h,2,1);R(c,'#ffe2a2',X+6|0,y+h,2,1)}}
 }if(sudor>0)for(const[a,b,q]of[[14,26,0],[80,32,.4],[17,46,.7]]){const f=(sudor+q)%1;R(c,'#5fc0ff',a,b+f*14|0,4,6);R(c,'#e8f8ff',a+1,b+1+f*14|0,1,2)}
 const mano=(a,l,w,col,a0=-6)=>{for(let k=a0;k<l;k++){const x=cx+Math.sin(a)*k,y=cx-Math.cos(a)*k;R(c,col,Math.round(x-w/2),Math.round(y-w/2),w,w)}};mano(hor/12*6.283,22,5,'#2a1010');mano(min/60*6.283,33,3,'#2a1010');if(seg!==null)mano(seg/60*6.283,36,2,'#d8322e',-10);R(c,'#c23018',45,45,6,6)}
const cl=(x,a,b)=>Math.max(a,Math.min(b,x)),L=(a,b,k)=>a+(b-a)*k;
export const BOCA=[0,13.15,-26.7]; // de aqui sale la lengua cuando el Reloj esta en la torre
// lengua: cadena de bloques sobre una curva de Bezier (p0 en la boca, p3 en la punta)
export class Lengua{constructor(mt,n=30){this.n=n;const g=this.g=new THREE.Group(),a=mt([.72,.13,.17],{fill:.24,rim:[.5,.2,.25],bl:.4,em:.05}),b=mt([.46,.055,.09],{fill:.2,rim:[.3,.1,.15],bl:.35,em:.03}),l=mt([1,.42,.46],{fill:.3,rim:[.5,.3,.3],bl:.4,em:.1});this.s=[];
  for(let i=0;i<n;i++){const q=new THREE.Group();q.add(new THREE.Mesh(new THREE.BoxGeometry(1,1,1),a));const m=new THREE.Mesh(new THREE.BoxGeometry(.16,1.06,1.01),b);q.add(m);if(i===n-1||i===n-2){const h=new THREE.Mesh(new THREE.BoxGeometry(.3,1.08,.5),l);h.position.x=-.24;q.add(h)}g.add(q);this.s.push(q)}}
 // k: cuanto ha salido (0..1); w ancho, h grueso
 pon(P,k=1,w=1.7,h=.5){const n=this.n,g=this.g;g.visible=k>.01;if(!g.visible)return this;const p=u=>[0,1,2].map(a=>{const q=1-u;return q*q*q*P[0][a]+3*q*q*u*P[1][a]+3*q*u*u*P[2][a]+u*u*u*P[3][a]});const A=new THREE.Vector3(),B=new THREE.Vector3();
  for(let i=0;i<n;i++){const u0=i/n*k,u1=(i+1)/n*k;A.set(...p(u0));B.set(...p(u1));const s=this.s[i],len=A.distanceTo(B);s.position.copy(A).add(B).multiplyScalar(.5);s.up.set(0,1,0);if(Math.abs(B.x-A.x)+Math.abs(B.z-A.z)<1e-3)B.z+=1e-2;s.lookAt(B);const f=(i+1)/n,e=f>.88?1-Math.pow((f-.88)/.12,2)*.55:1;s.scale.set(w*e*(1-.18*(1-f)),h*(f>.9?1.25:1),len+.09)}this.punta=p(k);return this}}
