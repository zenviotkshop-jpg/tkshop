// Cadenas de eslabones para agarrar, colgar y arrastrar: cada fotograma se pide un tramo por una curva y se reparten los eslabones de una misma reserva.
import * as THREE from 'three';
export class Cadena{constructor(E,max=900){const mat=this.mat=E.mt([.42,.47,.60],{fill:.20,bl:.35,rim:[.9,1.0,1.5]}),q=this.g=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),mat,max);q.frustumCulled=false;this.max=max;this.o=new THREE.Object3D();this.n=0;for(let i=0;i<max;i++)q.setColorAt(i,new THREE.Color(1,1,1))}
 nada(){this.n=0;this.g.count=0;this.g.visible=false;this.mat.uniforms.uDul.value=-999}
 // de a a b (vectores [x,y,z]); g: grosor; cae: cuanto cuelga en el centro; onda: [amplitud, vueltas, fase]
 tira(a,b,{g=.16,cae=0,onda=null}={}){const P=u=>{const y=onda?Math.sin(u*Math.PI*2*onda[1]+(onda[2]||0))*onda[0]*Math.sin(u*Math.PI):0;return new THREE.Vector3(a[0]+(b[0]-a[0])*u+y*.6,a[1]+(b[1]-a[1])*u-Math.sin(u*Math.PI)*cae+y,a[2]+(b[2]-a[2])*u)};
  const l=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])+cae*1.2+(onda?onda[0]*onda[1]*2:0),n=Math.max(1,Math.min(160,Math.ceil(l/(g*2.6)))),Y=new THREE.Vector3(0,1,0),q=new THREE.Quaternion(),t=new THREE.Quaternion();
  for(let i=0;i<n;i++){const p=P((i+.5)/n),d=P((i+1)/n).sub(P(i/n)),h=d.length();q.setFromUnitVectors(Y,d.normalize());t.setFromAxisAngle(Y,(i&1)*Math.PI/2);q.multiply(t);for(const s of[-1,1]){this.pieza(p,q,s*g*.52,0,g*.34,h*1.22,g*.42)}for(const s of[-1,1])this.pieza(p,q,0,s*h*.50,g*1.30,g*.36,g*.44)}}
 pieza(p,q,x,y,w,h,d){if(this.n>=this.max)return;const o=this.o,v=new THREE.Vector3(x,y,0).applyQuaternion(q);o.position.copy(p).add(v);o.quaternion.copy(q);o.scale.set(w,h,d);o.updateMatrix();this.g.setMatrixAt(this.n++,o.matrix);this.g.count=this.n;this.g.visible=true;this.g.instanceMatrix.needsUpdate=true}
 // vueltas alrededor de algo que esta en [x,y,z]
 lia([x,y,z],R0=.42,vu=2,g=.12,alto=.5){const n=Math.round(vu*8);let a=null;for(let i=0;i<=n;i++){const q=i/8*Math.PI*2,b=[x+Math.cos(q)*R0,y+(i/n-.5)*alto,z+Math.sin(q)*R0*.8];if(a)this.tira(a,b,{g});a=b}}}
