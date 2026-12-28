// El Farolero: mas alto que la iglesia, flaco como un poste, con abrigo largo, chistera y un farol encendido donde tendria que tener la cabeza. Origen entre los pies, mira a +z; mide unos 42 bloques.
import * as THREE from 'three';
const gr=(...m)=>{const g=new THREE.Group();g.add(...m);return g};
export class Farolero{constructor(E){const c=E.cub,mt=E.mt,A1=mt([.045,.055,.110],{fill:.26,rim:[.35,.45,.9]}),A2=mt([.075,.085,.165],{fill:.26,rim:[.35,.45,.9]}),A3=mt([.022,.026,.058],{fill:.2,rim:[.3,.35,.8]}),PA=mt([.13,.11,.17],{fill:.22,rim:[.3,.35,.7]}),ZA=mt([.06,.03,.03],{fill:.24,rim:[.5,.4,.6]}),HI=mt([.035,.035,.05],{fill:.3,rim:[.6,.5,.4],bl:.5}),OR=mt([.92,.55,.10],{fill:.28,bl:.5}),RO=mt([.75,.06,.07],{fill:.3}),GU=mt([.86,.84,.80],{fill:.3}),NG=mt([.004,.001,.0005],{fill:0,bl:0,rim:[0,0,0]});
 this.ma=mt([1,.52,.12],{em:.5,fill:.4,rim:[0,0,0]});this.mb=mt([1,.80,.36],{em:1.0,fill:.5,rim:[0,0,0]});this.mc=mt([1,.90,.60],{em:1.3,fill:.5,rim:[0,0,0]});
 const g=this.g=new THREE.Group(),cad=this.cad=gr();g.add(cad);
 // piernas de zancudo con pantalon de raya y zapatos de punta
 const pierna=s=>{const pie=gr(c(2.2,1.2,4.4,ZA,0,-8.7,1.0),c(1.8,.8,1.6,ZA,0,-8.4,3.7),c(1.9,.7,2.0,OR,0,-7.8,0)),k=gr(c(1.5,8,1.5,PA,0,-4,0),c(.34,8,1.56,A2,0,-4,0),c(1.8,1.6,1.8,A1,0,0,0),pie);k.position.y=-8.4;const h=gr(c(1.7,8.6,1.7,PA,0,-4.1,0),c(.36,8.6,1.76,A2,0,-4.1,0),k);h.position.set(s*1.5,17.6,0);cad.add(h);return{h,k,pie}};this.pi=pierna(1);this.pd=pierna(-1);
 // abrigo: tronco estrecho, solapas, botones y dos colas largas
 const tor=this.tor=gr();tor.position.y=17.2;cad.add(tor);for(let i=0;i<6;i++){const w=4.4+i*.34;tor.add(c(w,2.0,3.2+i*.10,i&1?A1:A2,0,1.0+i*1.95,0))}tor.add(c(7.2,1.6,3.6,A2,0,12.3,0),c(8.0,.7,3.2,A1,0,12.9,0));for(const s of[-1,1])tor.add(c(1.1,6.4,.5,A3,s*1.15,9.0,2.0),c(.5,6.4,.4,RO,s*.45,9.0,1.95),c(1.6,.5,2.4,OR,s*3.5,13.3,0));for(let i=0;i<4;i++)tor.add(c(.6,.6,.4,OR,.9,1.6+i*1.5,2.0));tor.add(c(4.7,.6,3.5,OR,0,.2,0));
 this.co=[-1,1].map(s=>{const q=gr(...[0,1,2,3,4].map(i=>c(2.2-i*.12,2.5,2.6-i*.3,i&1?A1:A2,0,-1.2-i*2.4,-.2)),...[-.7,0,.7].map((x,i)=>c(.6,1.2+(i&1)*.9,1.0,A3,x,-13.4,-.2)));q.position.set(s*1.5,.2,-.7);tor.add(q);return q});
 // bufanda larga y el farol
 tor.add(c(3.4,1.3,3.4,RO,0,13.8,0),c(3.6,.4,3.6,OR,0,13.8,0));const cb=this.cab=gr();cb.position.y=14.6;tor.add(cb);
 const lu=this.lu=gr(c(3.6,4.6,3.6,this.ma,0,3.2,0));lu.children[0].userData.sinSombra=1;cb.add(lu,c(1.4,1.0,1.4,HI,0,.1,0),c(5.2,.7,5.2,HI,0,.75,0),c(4.4,.4,4.4,OR,0,1.2,0),c(5.4,.6,5.4,HI,0,5.9,0),c(4.4,.6,4.4,HI,0,6.5,0),c(3.4,.6,3.4,HI,0,7.0,0));for(const x of[-2.2,2.2])for(const z of[-2.2,2.2])cb.add(c(.45,5.0,.45,HI,x,3.4,z));for(const z of[-2.25,2.25])cb.add(c(.18,4.6,.18,HI,0,3.4,z*1.0));cb.children.at(-1).visible=false;
 // la llama, con dos ojos: dentro del cristal se ve por delante
 const fl=this.fl=gr(c(2.3,1.6,.3,this.mb,0,0,0),c(1.8,1.5,.3,this.mb,0,1.2,0),c(1.2,1.1,.3,this.mb,.1,2.2,0),c(.6,.8,.3,this.mb,-.1,2.95,0),c(1.4,1.2,.2,this.mc,0,.1,.12),c(.8,.9,.2,this.mc,0,1.1,.12));fl.position.set(0,2.0,1.92);cb.add(fl);this.ojos=[-.48,.48].map(x=>{const o=c(.46,1.15,.26,NG,x,.75,.36);fl.add(o);return o});this.bo=c(.9,.16,.22,NG,0,-.35,.34);fl.add(this.bo);
 // la chistera, que se quita
 const som=this.som=gr(c(6.6,.5,6.6,A3,0,0,0),c(4.2,1.0,4.2,RO,0,.7,0),c(4.0,4.4,4.0,A1,0,3.0,0),c(4.4,.5,4.4,A2,0,5.3,0),c(.5,1.0,.2,OR,1.0,.7,2.15));cb.add(som);
 const brazo=s=>{const ma=gr(c(1.5,1.7,1.0,GU,0,-.8,0),...[-.55,-.18,.18,.55].map((x,i)=>c(.30,1.6+(i%3?.3:0),.4,GU,x,-2.3,.1)),c(.36,1.3,.4,GU,-s*.95,-1.1,.2));ma.position.y=-6.6;const e=gr(c(1.3,6.0,1.3,A1,0,-2.8,0),c(1.9,1.2,1.9,A2,0,-5.7,0),c(2.0,.34,2.0,OR,0,-6.3,0),ma);e.position.y=-6.6;const h=gr(c(1.5,6.8,1.5,A2,0,-3.2,0),e);h.position.set(s*3.9,12.2,0);tor.add(h);return{h,e,ma}};this.bi=brazo(1);this.bd=brazo(-1);
 // el apagavelas (en el mundo, no en la mano: vara() lo lleva de la mano al sitio) y la campana
 this.palo=c(1,1,1,HI);this.cam=gr();for(let i=0;i<5;i++)this.cam.add(c(.62+i*.34,.36,.62+i*.34,i&1?OR:HI,0,-i*.34,0));this.cam.add(c(.3,.7,.3,OR,0,.5,0));this.vara_=gr(this.palo,this.cam);this.pose({});this.luz(1)}
 // luz: 0 apagado, 1 encendido
 luz(k,t=0){const q=k*(1+.10*Math.sin(t*13)+.06*Math.sin(t*29));this.ma.uniforms.uEm.value=.03+.42*q;this.mb.uniforms.uEm.value=.62*q;this.mc.uniforms.uEm.value=.85*q;this.fl.scale.set(1+.05*Math.sin(t*9),1+.10*Math.sin(t*11+1),1);return this}
 // ojos: 0 cerrados, 1 abiertos; mx,my: mirada; boca: 1 sonrisa, -1 triste, 0 recta
 mira({ab=1,mx=0,my=0,boca=0}={}){this.ojos.forEach((o,i)=>{o.scale.y=Math.max(.14,ab);o.position.x=(i?.48:-.48)+mx*.2;o.position.y=.75+my*.2});this.bo.scale.set(1,boca?1.4:1,1);this.bo.position.set(mx*.2,-.35,.34);return this}
 // y: cadera; inc, giro, lad: tronco; cab; pi/pd: [cadera, rodilla]; bi/bd: [x,z,codo,muneca]; col: vuelo de las colas
 pose(o={}){this.cad.position.y=o.y||0;this.tor.rotation.set(o.inc||0,o.giro||0,o.lad||0);const[x=0,y=0,z=0]=o.cab||[];this.cab.rotation.set(x,y,z);for(const n of['pi','pd']){const[q=0,k=0]=o[n]||[];this[n].h.rotation.x=q;this[n].k.rotation.x=k;this[n].pie.rotation.x=-(q+k)*.6}for(const n of['bi','bd']){const s=n==='bi'?1:-1,[q=0,w=.08,e=.12,m=0]=o[n]||[];this[n].h.rotation.set(q,0,s*w,'YXZ');this[n].e.rotation.x=-e;this[n].ma.rotation.x=m}this.co.forEach((q,i)=>{q.rotation.x=(o.col??.10)+(i?.05:-.05)});return this}
 en(x,y,z,ry=0,s=1){this.g.visible=true;this.g.position.set(x,y,z);this.g.rotation.set(0,ry,0);this.g.scale.setScalar(s);this.s=s;this.som.visible=true;return this}
 andar(f,a=.42,o={}){const s=Math.sin(f),k=Math.cos(f);return this.pose({pi:[-s*a,Math.max(0,-k)*a*1.7],pd:[s*a,Math.max(0,k)*a*1.7],bi:[s*a*.8,.10,.2],bd:[-s*a*.6-.5,.12,.7],y:-Math.abs(s)*1.0,inc:.08,col:.14+.10*Math.sin(f*2),...o})}
 punto(o){this.g.updateMatrixWorld(true);const v=new THREE.Vector3();o.getWorldPosition(v);return v}
 cabeza(){return this.punto(this.lu.children[0])}
 // la vara, de la mano (b) hasta poner la campana en p, colgando derecha
 vara(p,b='bd',k=1){const a=this.punto(this[b].ma),q=new THREE.Vector3(...p),d=a.clone().sub(q),l=d.length()*1.22;d.normalize();this.vara_.visible=true;this.palo.position.copy(q).addScaledVector(d,l/2);this.palo.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d);this.palo.scale.set(.34*k,l,.34*k);this.cam.position.copy(q);this.cam.scale.setScalar(k);return this}}
