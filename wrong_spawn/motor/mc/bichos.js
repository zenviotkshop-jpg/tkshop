// Personajes y monstruos con los modelos y texturas oficiales, y los movimientos del juego: nada de codos, ni caras que cambian. Delante es +z.
import * as THREE from 'three';import {DIRS} from './mundo.js';import {U,GLUZ} from './luz.js';import {texSuelta} from './cielo.js';
const PI=Math.PI,sin=Math.sin,cos=Math.cos;
// uMano: lo que se lleva en la mano en primera persona; va pegado a la camara, siempre por delante, y coge la luz del sitio donde se esta
export const GMANO=`uniform float uMano;uniform mat4 uP2,uGi;`,GPOSV=`if(uMano>.5){gl_Position=uP2*w;gl_Position.z=gl_Position.z*.01-.99*gl_Position.w;p=(uGi*w).xyz;n=mat3(uGi)*n;}else gl_Position=projectionMatrix*viewMatrix*w;`;export const UM={uP2:{value:new THREE.Matrix4()},uGi:{value:new THREE.Matrix4()}};
const VS=`in vec2 aV;out vec2 v;out vec3 n;out vec3 p;${GMANO}void main(){v=aV;vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;n=normalize(mat3(modelMatrix)*normal);${GPOSV}}`;
const FS=`precision highp float;uniform sampler2D t;uniform vec2 uL;uniform vec4 uTi;uniform float uFijo,uMano;in vec2 v;in vec3 n;in vec3 p;out vec4 o;${GLUZ}void main(){vec4 c=texture(t,v);if(c.a<.1)discard;if(uPaso>.5){o=vec4(0.);return;}vec3 N=normalize(gl_FrontFacing?n:-n),a=mix(lineal(c.rgb),uTi.rgb,uTi.a),q;if(c.a>.7&&c.a<.9)q=lineal(c.rgb)*(1.2+3.*uFijo);else q=alumbra(a,N,p,uL.x,.92,.7,0.)+a*uTi.a*.25*(uAmA+uSolC*.3);o=vec4(uMano>.5?q:bruma(q,p),1.);}`;
export const matBicho=(t,o={})=>new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:VS,fragmentShader:FS,side:THREE.DoubleSide,uniforms:{...U,...UM,t:{value:t},uL:{value:new THREE.Vector2(1,0)},uTi:{value:new THREE.Vector4(1,0,0,0)},uMano:{value:0},uFijo:{value:1}},...o});
// una caja con el desplegado de piel de Minecraft. o,s: origen y tamaño en pixeles (coordenadas de los archivos: delante es -z); aqui se le da la vuelta
export const caja=(o,s,uv,W,H,{inf=0,mir=false}={})=>{const[w,h,d]=s,[u,v]=uv,a=[o[0]-inf,o[1]-inf,-(o[2]+d)-inf],b=[o[0]+w+inf,o[1]+h+inf,-o[2]+inf],P=[],V=[],Nn=[],I=[];const F=Math.floor;const D=F(d),WW=F(w),HH=F(h);
 const q=(vs,n,u0,v0,du,dv)=>{const k=P.length/3,U0=mir?u0+du:u0,U1=mir?u0:u0+du;vs.forEach((e,i)=>{P.push(e[0]?b[0]:a[0],e[1]?b[1]:a[1],e[2]?b[2]:a[2]);Nn.push(...n);V.push((i<2?U0:U1)/W,(i===0||i===3?v0:v0+dv)/H)});I.push(k,k+1,k+2,k,k+2,k+3)};
 const R=[u,v+D],L=[u+D+WW,v+D],[r,l]=mir?[L,R]:[R,L];
 q([[0,1,0],[0,1,1],[1,1,1],[1,1,0]],[0,1,0],u+D,v,WW,D);q([[0,0,0],[0,0,1],[1,0,1],[1,0,0]],[0,-1,0],u+D+WW,v,WW,D);
 q([[0,1,1],[0,0,1],[1,0,1],[1,1,1]],[0,0,1],u+D,v+D,WW,HH);q([[1,1,0],[1,0,0],[0,0,0],[0,1,0]],[0,0,-1],u+2*D+WW,v+D,WW,HH);
 q([[0,1,0],[0,0,0],[0,0,1],[0,1,1]],[-1,0,0],...r,D,HH);q([[1,1,1],[1,0,1],[1,0,0],[1,1,0]],[1,0,0],...l,D,HH);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(Nn,3));g.setAttribute('aV',new THREE.Float32BufferAttribute(V,2));g.setIndex(I);return g};
export class Bicho{
 constructor(mod,tex,{esc=1}={}){this.g=new THREE.Group();this.m=matBicho(tex);this.h={};const raiz=new THREE.Group();raiz.scale.setScalar(esc/16);this.r=raiz;this.g.add(raiz);const piv={};
  for(const b of mod.bones){const p=b.pivot||[0,0,0];piv[b.name]=[p[0],p[1],-p[2]];const o=new THREE.Group();this.h[b.name]=o}
  for(const b of mod.bones){const o=this.h[b.name],p=piv[b.name],pp=b.parent&&piv[b.parent]||[0,0,0];o.position.set(p[0]-pp[0],p[1]-pp[1],p[2]-pp[2]);o.userData.p=o.position.clone();(b.parent&&this.h[b.parent]||raiz).add(o);if(b.neverRender)continue;
   for(const c of b.cubes||[]){const gm=caja(c.origin,c.size,c.uv,mod.w,mod.h,{inf:c.inflate??b.inflate??0,mir:c.mirror??b.mirror??false});const me=new THREE.Mesh(gm,this.m);me.frustumCulled=false;if(c.rotation){const q=c.pivot||b.pivot,Q=[q[0],q[1],-q[2]],s=new THREE.Group();s.position.set(Q[0]-p[0],Q[1]-p[1],Q[2]-p[2]);s.rotation.set(c.rotation[0]*PI/180,-c.rotation[1]*PI/180,-c.rotation[2]*PI/180);me.position.set(-Q[0],-Q[1],-Q[2]);s.add(me);o.add(s)}else{me.position.set(-p[0],-p[1],-p[2]);o.add(me)}}}
  this.limpia()}
 limpia(){for(const n in this.h){const o=this.h[n];o.rotation.set(0,0,0);o.position.copy(o.userData.p)}this.r.rotation.set(0,0,0);this.r.position.set(0,0,0);this.m.uniforms.uTi.value.w=0;this.g.visible=false}
 en(x,y,z,ry=0){this.g.position.set(x,y,z);this.g.rotation.set(0,ry,0);this.g.visible=true;return this}
 rot(n,x,y=0,z=0){this.h[n]?.rotation.set(x,y,z);return this}
 daño(k){this.m.uniforms.uTi.value.set(1,.02,.02,.5*k);return this}}
// ---- movimientos del juego. f: lo andado (fase), a: cuanto mueve las extremidades (0 quieto, 1 corriendo), cab:[pitch,yaw] ----
const G=.6662;
export const humano=(b,{f=0,a=0,cab=[0,0,0],T=0,golpe=-1,agacha=0,bd,bi}={})=>{const h=b.h;h.rightLeg.rotation.x=-cos(f*G)*1.4*a;h.leftLeg.rotation.x=-cos(f*G+PI)*1.4*a;h.rightArm.rotation.x=-cos(f*G+PI)*a;h.leftArm.rotation.x=-cos(f*G)*a;const z=cos(T*20*.09)*.05+.05,x=sin(T*20*.067)*.05;h.rightArm.rotation.z=-z;h.leftArm.rotation.z=z;h.rightArm.rotation.x-=x;h.leftArm.rotation.x+=x;h.head.rotation.set(cab[0],cab[1],cab[2]||0,'YXZ');h.body.rotation.set(0,0,0);
 if(golpe>=0&&golpe<1){const s=golpe,by=sin(Math.sqrt(s)*PI*2)*.2;const e=1-Math.pow(1-s,4),k=sin(e*PI),m=sin(s*PI)*(.7-cab[0])*.75;h.rightArm.rotation.x-=k*1.2+m;h.rightArm.rotation.y=-by*2;h.rightArm.rotation.z+=sin(s*PI)*.4}
 if(bd)h.rightArm.rotation.set(...bd);if(bi)h.leftArm.rotation.set(...bi);
 if(agacha){h.body.rotation.x=.5*agacha;const p=h.body.userData.p;h.body.position.set(p.x,p.y-3.2*agacha,p.z);h.head.position.y=h.head.userData.p.y-4.2*agacha;h.rightArm.rotation.x-=.1*agacha;h.leftArm.rotation.x-=.1*agacha;for(const l of['rightLeg','leftLeg']){h[l].position.z=h[l].userData.p.z-4*agacha;h[l].position.y=h[l].userData.p.y-.2*agacha}}
 return b};
// zombi: los brazos al frente
export const zombi=(b,{f=0,a=0,cab=[0,0,0],T=0,golpe=0,ataca=0}={})=>{humano(b,{f,a,cab,T});const s=sin(golpe*PI),s1=sin((1-(1-golpe)*(1-golpe))*PI),x=-PI/(ataca?1.5:2.25),zz=cos(T*20*.09)*.05+.05,xx=sin(T*20*.067)*.05,h=b.h;const rx=x+s*1.2-s1*.4;h.rightArm.rotation.set(rx-xx,.1-s*.6,-zz);h.leftArm.rotation.set(rx+xx,-(.1-s*.6),zz);return b};
export const cuadrupedo=(b,{f=0,a=0,cab=[0,0,0]}={})=>{const h=b.h,p=['leg0','leg1','leg2','leg3'];h[p[0]].rotation.x=-cos(f*G)*1.4*a;h[p[1]].rotation.x=-cos(f*G+PI)*1.4*a;h[p[2]].rotation.x=-cos(f*G+PI)*1.4*a;h[p[3]].rotation.x=-cos(f*G)*1.4*a;h.head.rotation.set(cab[0],cab[1],cab[2]||0,'YXZ');return b};
export const arana=(b,{f=0,a=0,cab=[0,0]}={})=>{const h=b.h,Z=[-PI/4,PI/4,-.58119464,.58119464,-.58119464,.58119464,-PI/4,PI/4],Y=[PI/4,-PI/4,PI/8,-PI/8,-PI/8,PI/8,-PI/4,PI/4],fa=[0,0,PI,PI,PI/2,PI/2,PI*1.5,PI*1.5];for(let i=0;i<8;i++){const s=i%2?-1:1,q=fa[i],y=-cos(f*G*2+q)*.4*a,z=Math.abs(sin(f*G+q)*.4)*a;h['leg'+i].rotation.set(0,-(Y[i]+y*s),-(Z[i]+z*s),'YXZ')}h.head.rotation.set(cab[0],cab[1],0,'YXZ');return b};
export const enderman=(b,o={})=>{humano(b,o);const h=b.h;for(const n of['rightArm','leftArm','rightLeg','leftLeg']){h[n].rotation.x*=.5;h[n].rotation.x=Math.max(-.4,Math.min(.4,h[n].rotation.x))}return b};
export const pececillo=(b,{T=0}={})=>{for(let i=0;i<7;i++){const o=b.h['bodyPart_'+i];if(!o)continue;o.rotation.y=cos(T*20*.9+i*.15*PI)*PI*.05*(1+Math.abs(i-2))}return b};
// modelo del jugador: cabeza, cuerpo, brazos y piernas, con su segunda capa
export const JUGADOR={w:64,h:64,bones:[{name:'body',pivot:[0,24,0],cubes:[{origin:[-4,12,-2],size:[8,12,4],uv:[16,16]},{origin:[-4,12,-2],size:[8,12,4],uv:[16,32],inflate:.25}]},{name:'head',pivot:[0,24,0],cubes:[{origin:[-4,24,-4],size:[8,8,8],uv:[0,0]},{origin:[-4,24,-4],size:[8,8,8],uv:[32,0],inflate:.5}]},
 {name:'rightArm',parent:'body',pivot:[-5,22,0],cubes:[{origin:[-8,12,-2],size:[4,12,4],uv:[40,16]},{origin:[-8,12,-2],size:[4,12,4],uv:[40,32],inflate:.25}]},{name:'leftArm',parent:'body',pivot:[5,22,0],cubes:[{origin:[4,12,-2],size:[4,12,4],uv:[32,48]},{origin:[4,12,-2],size:[4,12,4],uv:[48,48],inflate:.25}]},{name:'rightLeg',pivot:[-1.9,12,0],cubes:[{origin:[-3.9,0,-2],size:[4,12,4],uv:[0,16]},{origin:[-3.9,0,-2],size:[4,12,4],uv:[0,32],inflate:.25}]},{name:'leftLeg',pivot:[1.9,12,0],cubes:[{origin:[-.1,0,-2],size:[4,12,4],uv:[16,48]},{origin:[-.1,0,-2],size:[4,12,4],uv:[0,48],inflate:.25}]}]};
export {texSuelta};
