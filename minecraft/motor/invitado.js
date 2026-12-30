// EL INVITADO: un gigante educadisimo que termina tus frases. Barriga redonda con un boton de oro por cada vecino que se ha comido, chaleco, servilleta, bigote, chistera y una boca que se abre hasta la nuca.
// Origen: la base de la barriga, en el centro; mira a +z. Mide unos 21 bloques con la chistera. pose({boca,parp,lx,ly,ceja,cx,cy,bi:[adelante,abre,codo],bd:[...],n botones,late,tenedor,sonrie})
import * as THREE from 'three';
const NB=[[-1.0,1.4],[1.0,1.4],[-1.05,3.1],[1.05,3.1],[-1.05,5.0],[1.05,5.0],[-1.05,6.9],[1.05,6.9],[-3.0,4.2],[3.0,4.2],[-3.0,6.2],[3.0,6.2]]; // x,y de cada boton
export class Invitado{constructor(E){const g=this.g=new THREE.Group(),c=E.cub.bind(E),mt=E.mt,A=(p,...m)=>{p.add(...m);return p},gr=(p,x,y,z)=>{const q=new THREE.Group();q.position.set(x,y,z);p.add(q);return q};
 const CH=mt([.50,.05,.13],{fill:.24,rim:[.9,.3,.5]}),CH2=mt([.40,.035,.10],{fill:.22,rim:[.8,.3,.5]}),FR=mt([.06,.05,.13],{fill:.26,rim:[.5,.4,1.1]}),CA=mt([.93,.90,.95],{fill:.3}),PI_=mt([.36,.30,.62],{fill:.26,rim:[.7,.5,1.3]}),PI2=mt([.27,.21,.50],{fill:.24,rim:[.6,.4,1.1]}),BL=mt([1,1,1],{fill:.5,em:.12}),NG=mt([.03,.02,.05],{fill:.1}),RO=mt([.75,.04,.08],{fill:.3}),BO=mt([.16,.01,.04],{fill:.25}),LE=mt([.85,.22,.32],{fill:.35}),OR=mt([.95,.58,.08],{fill:.3,em:.14,rim:[1,.8,.4],bl:.4}),OR2=mt([.60,.32,.04],{fill:.25,rim:[1,.7,.3]}),AM=mt([1,.72,.06],{fill:.5,em:.7,rim:[0,0,0]}),PLA=mt([.72,.78,.92],{fill:.32,em:.04,rim:[.8,.9,1.2],bl:.4}),DI=mt([.96,.93,.80],{fill:.42,em:.05});
 // barriga: capas octogonales
 const b=this.barr=gr(g,0,0,0),R=y=>6.6*Math.sqrt(Math.max(.05,1-Math.pow((y-4.7)/6.4,2))),oct=(p,y,h,R_,m,kz=.86,z=0)=>A(p,c(R_*2,h,R_*2*kz*.42,m,0,y,z),c(R_*2*.42,h,R_*2*kz,m,0,y,z),c(R_*2*.72,h,R_*2*kz*.72,m,0,y,z),c(R_*2*.90,h,R_*2*kz*.56,m,0,y,z),c(R_*2*.56,h,R_*2*kz*.90,m,0,y,z));this.R=R;
 for(let i=0;i<11;i++){const y=.0+i*.98;oct(b,y,1.0,R(y),i&1?CH:CH2)}
 // el frac por detras y a los lados
 for(let i=0;i<11;i++){const y=i*.98,q=R(y);A(b,c(q*2+.7,1.0,q*.80,FR,0,y,-q*.52),c(q*1.5+.7,1.0,q*1.5,FR,0,y,-q*.30));for(const s of[-1,1])A(b,c(.5,1.0,q*.7,FR,s*(q+.05),y,-.1*q))}
 for(const s of[-1,1])for(let i=0;i<5;i++)A(b,c(1.3,.95,.6,FR,s*(3.5+i*.10),7.0+i*.9,R(7+i*.9)*.74-.1*i));
 // pechera, pajarita y servilleta
 this.cue=gr(g,0,10.6,0);A(this.cue,c(5.4,1.6,4.6,CA,0,-.2,0),c(2.4,1.4,.6,CA,0,-1.2,2.9));this.paj=gr(this.cue,0,-.1,2.9);A(this.paj,c(.8,.9,.7,RO,0,0,.1),c(1.5,1.4,.5,RO,-1.1,0,0),c(1.5,1.4,.5,RO,1.1,0,0));
 this.ser=gr(this.cue,0,-.2,3.2);for(let i=0;i<4;i++)for(let j=0;j<4;j++)A(this.ser,c(1.3,1.25,.25,(i+j)&1?RO:CA,-1.95+i*1.3,-.5-j*1.22,.35+j*.52));this.ser.visible=false;
 // botones
 this.bo=NB.map(([x,y])=>{const z=Math.sqrt(Math.max(0,1-Math.pow(x/(R(y)+.4),2)))*R(y)*.86+.12,q=gr(b,x,y,z);q.rotation.y=Math.atan2(x,z)*.8;q.rotation.x=-(y-4.7)*.05;A(q,c(1.5,.9,.4,OR,0,0,0),c(.9,1.5,.4,OR,0,0,0),c(1.24,1.24,.36,OR,0,0,0),c(.9,.9,.5,OR2,0,0,0),c(.2,.2,.56,NG,-.18,.12,0),c(.2,.2,.56,NG,.18,.12,0),c(.2,.2,.56,NG,-.18,-.16,0),c(.2,.2,.56,NG,.18,-.16,0));return q});
 // cabeza: la mandibula se queda y el craneo se abre hacia atras
 const h=this.cab=gr(g,0,11.2,0),j=this.man=gr(h,0,1.1,-2.4);A(j,c(8.0,1.5,6.4,PI_,0,-.2,2.6),c(7.0,.8,5.6,PI2,0,-1.1,2.5),c(6.9,.3,5.2,BO,0,.62,2.7),c(3.2,.36,3.6,LE,0,.84,3.0));
 for(let i=0;i<8;i++)A(j,c(.72,i%7?.85:1.2,.6,DI,-2.95+i*.843,.95,5.35));for(const s of[-1,1])for(let i=0;i<4;i++)A(j,c(.55,.7,.72,DI,s*3.35,.9,1.6+i*.95));
 const k=this.cra=gr(h,0,1.1,-2.4);A(k,c(8.4,3.6,6.4,PI_,0,2.9,2.6),c(7.4,.9,5.6,PI_,0,5.0,2.5),c(8.0,.3,6.0,BO,0,1.02,2.6),c(6.6,.5,.6,PI_,0,1.25,5.7));for(let i=0;i<8;i++)A(k,c(.76,i===2||i===5?1.3:.85,.6,DI,-2.95+i*.843,i===2||i===5?.45:.62,5.45));
 for(const s of[-1,1]){for(let i=0;i<4;i++)A(k,c(.55,.7,.72,DI,s*3.45,.65,1.6+i*.95));A(k,c(1.0,1.6,1.2,PI2,s*4.5,2.9,2.4))}
 A(k,c(1.7,1.5,1.5,mt([.55,.30,.58],{fill:.3}),0,2.6,6.2)); // nariz
 for(const s of[-1,1])A(k,c(2.0,.55,.5,NG,s*1.3,1.75,6.15),c(1.2,.55,.5,NG,s*2.9,1.95,6.0),c(.6,1.1,.5,NG,s*3.65,2.45,5.9),c(.8,.4,.5,NG,s*3.3,3.0,5.9)); // bigote de caracol
 this.oj=[-1,1].map(s=>{const o=gr(k,s*2.0,4.0,5.7);A(o,c(2.3,2.0,.9,BL,0,0,0),c(1.9,2.4,.9,BL,0,0,0));const p=gr(o,0,0,.36);A(p,c(1.1,1.1,.3,AM,0,0,0),c(.5,.72,.36,NG,0,0,0),c(.2,.2,.42,BL,.2,.24,0));const t=gr(o,0,1.2,.08);A(t,c(2.5,2.5,1.05,PI2,0,-1.25,0));const w=gr(o,0,1.75,.35);A(w,c(2.6,.6,.7,NG,0,0,0));return{o,p,t,w}});
 const mo=gr(k,-2.0,4.0,6.35);for(let i=0;i<16;i++){const a=i/16*6.283;A(mo,c(.42,.42,.2,OR,Math.cos(a)*1.5,Math.sin(a)*1.5,.1))}A(k,c(.12,4,.12,OR,-3.7,2.0,6.2)); // monoculo
 this.chi=gr(k,0,5.4,2.3);A(this.chi,c(8.2,.5,7.4,FR,0,.1,0),c(5.6,4.4,5.2,FR,0,2.5,0),c(5.8,1.0,5.4,RO,0,.95,0),c(6.2,.5,5.8,FR,0,4.8,0));this.chi.rotation.z=-.08;
 // brazos: hombro, codo y guante
 this.br=[-1,1].map(s=>{const a=gr(g,s*5.4,9.0,-.4);A(a,c(2.5,5.2,2.5,FR,0,-2.2,0),c(2.9,1.6,2.9,FR,0,0,0));const e=gr(a,0,-4.7,0);A(e,c(2.2,4.6,2.2,FR,0,-2.1,0),c(2.6,.9,2.6,CA,0,-4.3,0));const m=gr(e,0,-5.2,0);A(m,c(2.6,1.9,1.7,BL,0,-.7,0));for(let i=0;i<3;i++)A(m,c(.74,1.8,.9,BL,-.86+i*.86,-2.3,.2));A(m,c(.8,1.5,.9,BL,-s*1.55,-1.0,.3));return{a,e,m}});
 // el tenedor, en la mano derecha del que mira (this.br[1])
 const f=this.ten=new THREE.Group();A(f,c(.7,9.5,.5,PLA,0,0,0),c(1.0,2.4,.7,OR,0,-4.6,0),c(3.6,.9,.6,PLA,0,5.0,0));for(let i=0;i<4;i++)A(f,c(.5,4.4,.5,PLA,-1.55+i*1.033,7.4,0),c(.3,.8,.3,PLA,-1.55+i*1.033,9.9,0));this.ten.position.set(0,-1.4,1.0);this.ten.rotation.x=1.35;this.br[1].m.add(f);
 this.pose()}
 pose(o={}){const B=o.boca||0;this.cra.rotation.x=-B*.62;this.man.rotation.x=B*.30;this.cab.rotation.set(o.cx||0,o.cy||0,o.cz||0);this.oj.forEach(({p,t,w},i)=>{p.position.x=(o.lx||0)*.55;p.position.y=(o.ly||0)*.55;t.scale.y=Math.max(.02,o.parp??.22);w.rotation.z=(i?1:-1)*(o.ceja??.25);w.position.y=1.75-(o.cejaY||0)});
  [[o.bi,0],[o.bd,1]].forEach(([q=[],i])=>{const s=i?1:-1,[x=.0,z=.12,k=-.35]=q,h=this.br[i];h.a.rotation.set(x,0,s*z);h.e.rotation.set(k,0,0);h.m.rotation.set(q[3]||0,q[4]||0,0)});
  const n=o.n??12;this.bo.forEach((q,i)=>{const v=Math.max(0,Math.min(1,n-i));q.visible=v>0;q.scale.setScalar((v<1?v*(1+1.2*(1-v)):1)*(1+.10*(o.late||0)*Math.max(0,Math.sin((o.t||0)*9+i*2.1))))});
  const l=1+(o.infla||0);this.barr.scale.set(l,1,l);this.ten.visible=!!o.tenedor;this.ser.visible=!!o.servi;this.paj.visible=!o.servi;return this}}
