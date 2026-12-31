// LISTO: el mamut de Tuga. Ciego desde el incendio, con el flequillo tapandole los ojos. Unos 7 bloques de alto. Origen: el suelo, entre las patas; mira a +z.
// pose({f,an: fase y amplitud del paso, cab:[x,y,z], tb,tc,ty: trompa (alza, curva, lado), fle: 0 flequillo caido..1 levantado, ciego, parp, boca, ore: orejas, cola, sen: 0 de pie..1 sentado, ech: 0..1 echado, sal: altura})   alcanza(V3): lleva la punta de la trompa a un punto del mundo   pov(1): solo la trompa, para ver por sus ojos
import * as THREE from 'three';import {rng} from './texturas.js';
const N=11,LS=.78; // tramos de la trompa y lo que mide cada uno
export class Listo{constructor(E){const g=this.g=new THREE.Group(),c=E.cub.bind(E),mt=E.mt,A=(p,...m)=>{p.add(...m);return p},gr=(p,x,y,z)=>{const q=new THREE.Group();q.position.set(x,y,z);p.add(q);return q};
 const P1=mt([.25,.105,.042],{fill:.30,rim:[.40,.24,.13]}),P2=mt([.36,.165,.065],{fill:.31,rim:[.42,.26,.14]}),P3=mt([.155,.062,.026],{fill:.28,rim:[.28,.16,.10]}),P4=mt([.60,.28,.085],{fill:.34,rim:[.45,.28,.14]}),P5=mt([.46,.215,.075],{fill:.32,rim:[.42,.26,.14]}),PZ=mt([.40,.24,.17],{fill:.32}),MA=mt([.84,.76,.60],{fill:.36}),MA2=mt([.74,.63,.44],{fill:.34}),BL=mt([.86,.86,.88],{fill:.46}),IR=mt([.34,.15,.05],{fill:.5}),NG=mt([.02,.012,.02],{fill:.1,rim:[0,0,0]}),LU=mt([1,1,1],{fill:1,em:1.2,rim:[0,0,0]}),CI=mt([.42,.55,.70],{fill:.45}),CI2=mt([.62,.74,.84],{fill:.5}),RS=mt([1,.45,.52],{fill:.45}),RO=mt([.50,.10,.14],{fill:.3}),PEL=[P1,P2,P3,P5,P1,P3,P2];
 const b=this.cu=gr(g,0,0,0),r=rng(7);
 A(b,c(4.4,3.5,5.8,P1,0,4.4,-.3),c(3.7,.7,4.9,P2,0,6.4,-.3),c(3.0,.9,2.4,P1,0,6.95,1.1),c(2.1,.5,1.6,P2,0,7.55,1.2),c(3.9,.8,5.2,P3,0,2.5,-.3));
 // lana: mechones que cuelgan, en dos pisos
 for(let k=0;k<3;k++)for(let i=0;i<64;i++){const u=i/64*4,l=u|0,q=u-l+.03,W=2.26+k*.13,D=2.96+k*.13,x=l===0?-W+q*2*W:l===1?W:l===2?W-q*2*W:-W,z=(l===0?D:l===1?D-q*2*D:l===2?-D:-D+q*2*D)-.3,h=[1.7,1.5,1.3][k]+r()*1.0,w=.30+r()*.12;A(b,c(l&1?.24:w,h,l&1?w*1.3:.24,PEL[r()*7|0],x,[3.4,4.9,6.3][k]-h/2,z),c(l&1?.20:w*.55,.35,l&1?w*.7:.20,P3,x,[3.4,4.9,6.3][k]-h-.12,z))}
 // patas
 this.pa=[[-1.35,1.5],[1.35,1.5],[-1.35,-2.1],[1.35,-2.1]].map(([x,z],i)=>{const p=gr(b,x,2.9,z);A(p,c(1.45,2.5,1.45,P3,0,-1.2,0),c(1.62,1.0,1.62,P1,0,-1.75,0),c(1.72,.55,1.72,PZ,0,-2.62,0),...[-.5,0,.5].map(q=>c(.36,.30,.14,MA2,q,-2.72,.88)));return p});
 const co=this.co=gr(b,0,5.4,-3.2);A(co,c(.36,1.9,.36,P3,0,-.9,0),c(.6,.8,.6,P2,0,-2.0,0));
 // la cabeza
 const h=this.cab=gr(b,0,5.9,2.7),m=this.cm=gr(h,0,0,0);A(m,c(3.3,3.1,2.8,P1,0,.2,1.0),c(2.7,.8,2.3,P2,0,2.05,.8),c(1.7,.8,1.5,P4,0,2.75,.7),c(.8,.7,.8,P2,.25,3.35,.6),c(2.5,1.2,.5,P2,0,-.55,2.45),c(3.5,.9,1.6,P3,0,-1.1,.3));
 for(let i=0;i<24;i++)A(m,c(.24,1.1+r()*1.1,.26,PEL[r()*7|0],(i&1?1:-1)*(1.70+r()*.1),-.7-r()*.4,-.2+(i>>1)*.24));
 for(const s of[-1,1])A(m,c(.5,.32,.1,RS,s*1.25,-.42,2.72));
 this.oj=[-1,1].map(s=>{const o=gr(m,s*.95,.55,2.42);A(o,c(.98,1.06,.12,BL,0,0,0),c(.80,1.18,.12,BL,0,0,0));const v=gr(o,0,0,.07),w=gr(o,0,0,.07),p=gr(o,0,0,.10);A(v,c(.66,.78,.10,IR,0,-.02,0),c(.40,.50,.14,NG,0,-.02,0),c(.20,.20,.18,LU,-s*.02+.14,.18,0),c(.11,.11,.18,LU,-.14,-.18,0));A(w,c(.66,.78,.10,CI,0,-.02,0),c(.34,.40,.13,CI2,0,-.02,0));A(p,c(1.02,1.2,.16,P2,0,0,0),c(.9,.10,.2,NG,0,-.38,0));const ce=gr(m,s*.95,1.35,2.52);A(ce,c(1.15,.30,.24,P3,0,0,0));const la=gr(o,-.0,-.7,.1);A(la,c(.18,.40,.10,mt([.45,.8,1],{fill:.6,em:.3}),0,0,0),c(.28,.22,.12,mt([.55,.88,1],{fill:.6,em:.3}),0,-.18,0));la.visible=false;return{o,v,w,p,ce,la,s}});
 const F=this.fle=gr(m,0,1.72,2.40);for(let i=0;i<13;i++){const x=-1.56+i*.26,l=1.55+r()*.55,q=gr(F,x,0,(i&1)*.10);A(q,c(.27,l,.26,[P4,P5,P4,P2,P5][i%5],0,-l/2,.12),c(.17,.32,.20,P5,0,-l-.10,.12))};A(m,this.fl2=c(3.4,.42,.7,P4,0,1.86,2.2));this.gom=A(gr(m,0,2.3,2.2),c(.9,.34,.9,mt([1,.25,.35],{fill:.5}),0,0,0));this.gom.visible=false;
 this.or=[-1,1].map(s=>{const o=gr(m,s*1.65,.9,.2);A(o,c(1.5,1.9,.34,P2,s*.75,-.75,-.1),c(1.05,.7,.38,P3,s*.80,-1.85,-.1),c(1.6,.4,.4,P3,s*.75,.25,-.1),c(1.0,1.3,.12,RS,s*.80,-.80,.10));o.s=s;return o});
 for(const s of[-1,1]){let q=gr(m,s*1.05,-1.05,2.25);[[.62,1.0,-.35],[.56,1.0,-.50],[.48,1.0,-.55],[.38,.9,-.50],[.26,.7,-.35]].forEach(([w,l,a],i)=>{q.rotation.x=i?a:-.75;q.rotation.z=i?0:s*.22;A(q,c(w,l+.1,w,i&1?MA:MA2,0,-l/2,0));if(i<4)q=gr(q,0,-l,0)})}
 const J=this.boc=gr(m,0,-1.15,1.5);A(J,c(1.5,.42,1.3,P3,0,-.25,.35),c(1.1,.16,1.2,RS,0,-.02,.45));A(m,c(1.3,.6,.4,RO,0,-1.15,1.9));
 // la trompa
 const R=this.tr=gr(h,0,-.35,2.75);R.rotation.order='YXZ';this.ts=[];let q=R;for(let i=0;i<N;i++){const s=i?gr(q,0,-LS,0):gr(R,0,0,0),w=1.12-i*.060;A(s,c(w,LS*1.12,w,i&1?P1:P2,0,-LS/2,0),c(w*1.08,.16,w*1.08,P3,0,-LS*.5,0));this.ts.push(s);q=s}this.pun=gr(q,0,-LS,0);A(this.pun,c(.62,.20,.62,PZ,0,0,0),c(.18,.28,.24,PZ,0,-.14,.20));
 // para el alcance: distancia raiz-punta segun la curva
 this.tab=[];for(let k=-40;k<=40;k++){const tc=k*.0125;let x=0,y=0;for(let i=0;i<N;i++){x+=LS*Math.sin(i*tc);y-=LS*Math.cos(i*tc)}this.tab.push([tc,Math.hypot(x,y),Math.atan2(x,-y)])}
 this.pose()}
 trompa(tb,tc,ty=0,tq=tc){this.tr.rotation.set(-tb,ty,0);this.ts.forEach((s,i)=>{s.rotation.x=i?-(i>5?tq:tc):0})}
 alcanza(p,sg=1){this.g.updateMatrixWorld(true);const v=this.cab.worldToLocal(p.clone()).sub(this.tr.position),d=Math.hypot(v.x,v.z),R=Math.hypot(d,v.y);let b=null;for(const q of this.tab)if(q[0]*sg>=0&&(!b||Math.abs(q[1]-R)<Math.abs(b[1]-R)))b=q;this.trompa(Math.atan2(d,-v.y)-b[2],b[0],Math.atan2(v.x,v.z));return this}
 punta(v=new THREE.Vector3()){this.g.updateMatrixWorld(true);return this.pun.getWorldPosition(v)}
 pov(k){this.cu.children.forEach(m=>{if(m!==this.cab)m.visible=!k});this.cm.visible=!k}
 pose(o={}){const f=o.f||0,a=o.an||0,s=o.sen||0,e=o.ech||0,[cx,cy,cz]=o.cab||[0,0,0];this.pov(0);this.cu.position.set(0,-s*1.1-e*2.35+Math.abs(Math.cos(f))*a*.22+(o.sal||0),0);this.cu.rotation.set(-.34*s+(o.inc||0),0,Math.sin(f)*a*.05);this.pa.forEach((p,i)=>{const F=f+[0,PI_,PI_,0][i];p.rotation.x=Math.sin(F)*a*.62-(i>1?1.25:-.34)*s;p.position.y=2.9+Math.max(0,Math.cos(F))*a*.30;p.scale.y=1-.80*e});
  this.cab.rotation.set(cx+.34*s+Math.sin(f*2)*a*.05,cy,cz);this.cab.position.y=5.9-e*1.0;if(o.raw)this.trompa(o.tb,o.tc,o.ty||0);else this.trompa(o.tb===undefined?.10+.10*Math.sin(f)*a:o.tb*.32,(o.tc??.05)*.35,o.ty||0,o.tq??(.40+.06*Math.sin(f+1)*a));const k=o.fle||0;this.fle.rotation.x=-2.75*k+.05*Math.sin(f*2)*a;this.fle.scale.x=1-.45*k;this.gom.visible=!!o.goma;const ci=o.ciego??1;this.oj.forEach(({v,w,p,ce,la,s:q})=>{v.visible=!ci;w.visible=!!ci;v.position.x=(o.lx||0)*.14;v.position.y=(o.ly||0)*.16;p.visible=!!o.parp;ce.rotation.z=q*(o.ceja??-.25);la.visible=!!o.llora});
  this.boc.rotation.x=(o.boca||0)*.6;this.boc.position.y=-1.15-(o.boca||0)*.35;this.or.forEach(x=>{x.rotation.z=x.s*(.12+(o.ore||0)+.10*Math.abs(Math.sin(f))*a);x.rotation.y=-x.s*(o.ore||0)*.5});this.co.rotation.set(-.25,0,(o.cola||0))}}
const PI_=Math.PI;
