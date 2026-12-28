// El cielo, el sol y la luna cuadrados, las nubes, las chispas y la luz de cada hora. El suelo lo pone cada mundo.
import * as THREE from 'three';import {rng,makeArray} from './texturas.js';import {matMundo,matPieza,matCielo,G} from './luz.js';import {R,ruido} from './personajes.js';
const mix=(a,b,k)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*k):a+(b-a)*k;
export const HORAS={ // cielo alto, medio, horizonte; luz
 dia:{A:[.03,.20,.80],B:[.14,.48,1.0],C:[.62,.86,1.0],sun:[-.5,.75,.6],sunC:[1.62,1.36,.96],sky:[.44,.56,.82],gnd:[.30,.30,.22],torch:[.4,.24,.1],fog:[.46,.70,.96],fd:.0052,star:0,glow:[.30,.24,.10],luna:0,sol:1,nub:[.95,.97,1]},
 ocaso:{A:[.12,.09,.42],B:[.80,.24,.42],C:[1.45,.62,.16],sun:[.6,.30,-.5],sunC:[2.0,.80,.30],sky:[.46,.32,.60],gnd:[.30,.18,.20],torch:[1.3,.68,.28],fog:[.72,.32,.26],fd:.0075,star:.25,glow:[.9,.40,.10],luna:0,sol:1,nub:[1,.52,.50]},
 noche:{A:[.004,.012,.075],B:[.016,.034,.19],C:[.09,.085,.30],sun:[-.45,.72,.55],sunC:[.36,.52,1.12],sky:[.120,.165,.44],gnd:[.075,.065,.14],torch:[2.1,1.02,.40],fog:[.045,.055,.20],fd:.0115,star:1.7,glow:[.10,.13,.32],luna:1,sol:0,nub:[.10,.14,.40]}};
export class Escena{
 constructor(){this.s=new THREE.Scene();this.arr=makeArray();
  this.cielo=new THREE.Mesh(new THREE.BoxGeometry(150,150,150),matCielo());this.cielo.userData.sinSombra=1;this.cielo.frustumCulled=false;this.cielo.renderOrder=10;this.s.add(this.cielo);
  const cv=document.createElement('canvas');cv.width=cv.height=16;ruido(cv.getContext('2d'),16,16,'#ffffff',.05,2);this.bt=new THREE.CanvasTexture(cv);this.bt.magFilter=THREE.NearestFilter;
  const mt=(c,o)=>matPieza(this.bt,{col:c,...o});this.mt=mt;const cub=(w,h,d,mat,x=0,y=0,z=0)=>{const g=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);g.position.set(x,y,z);return g};this.cub=cub;
  const astro=(m)=>{const q=new THREE.Mesh(new THREE.PlaneGeometry(1,1),m);q.userData.sinSombra=1;q.renderOrder=11;this.s.add(q);return q};
  this.luna=astro(new THREE.MeshBasicMaterial({map:this.texLuna(),color:new THREE.Color(1.25,1.35,1.6)}));this.sol=astro(new THREE.MeshBasicMaterial({map:this.texSol(),color:new THREE.Color(2.6,2.2,1.5)}));
  this.nubes=new THREE.Group();const r=rng(21);this.nm=mt([.34,.38,.62],{fill:.1,bl:0,rim:[0,0,0]});for(let i=0;i<26;i++){const x=-95+r()*190,y=34+r()*9,z=-95+r()*150;for(let k=0;k<4;k++)this.nubes.add(cub(5+(r()*3|0)*3,2,5+(r()*2|0)*3,this.nm,x+(r()*3-1|0)*3,y+(k===3?2:0),z+(r()*3-1|0)*3))}this.nubes.traverse(o=>o.userData.sinSombra=1);this.s.add(this.nubes);
  const inst=(n,mat,sz)=>{const q=new THREE.InstancedMesh(new THREE.BoxGeometry(sz,sz,sz),mat,n);q.frustumCulled=false;q.userData.sinSombra=1;this.s.add(q);return q};
  this.chis=inst(900,mt([1,1,1],{em:.35,fill:.2,rim:[0,0,0]}),1);this.bri=inst(500,mt([1,1,1],{em:2.4,fill:0,rim:[0,0,0]}),1);for(const q of[this.chis,this.bri])for(let i=0;i<q.count;i++)q.setColorAt(i,new THREE.Color(1,1,1));this.cubo=new THREE.Object3D()}
 texLuna(){const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d');ruido(x,16,16,'#f4f6ff',.03,1);for(const[a,b,w,h]of[[3,4,4,3],[10,8,3,3],[5,11,3,2],[11,2,2,2]])R(x,'#c3cbe8',a,b,w,h);const t=new THREE.CanvasTexture(c);t.magFilter=THREE.NearestFilter;return t}
 texSol(){const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d');R(x,'#ffd24a',0,0,16,16);R(x,'#ffe681',1,1,14,14);R(x,'#fff6c8',3,3,10,10);const t=new THREE.CanvasTexture(c);t.magFilter=THREE.NearestFilter;return t}
 malla(m){const q=new THREE.Mesh(m.malla(),matMundo(this.arr));q.visible=false;this.s.add(q);return q}
 // lista [x,y,z,tam,[r,g,b],giro]; con brilla, luz propia
 puntos(q,L){const o=this.cubo,c=new THREE.Color(),n=Math.min(q.instanceMatrix.count,L.length);q.visible=n>0;for(let i=0;i<n;i++){const[x,y,z,s,k,g=0]=L[i];o.position.set(x,y,z);o.rotation.set(g,g*1.3,g*.4);o.scale.setScalar(s);o.updateMatrix();q.setMatrixAt(i,o.matrix);c.setRGB(...k);q.setColorAt(i,c)}q.count=n;q.instanceMatrix.needsUpdate=true;q.instanceColor.needsUpdate=true}
 hora(n,o={}){let q=HORAS[n];if(o.a)q=Object.fromEntries(Object.keys(q).map(k=>[k,mix(q[k],HORAS[o.a][k],o.k)]));if(o.sun)q={...q,sun:o.sun};
  const u=this.cielo.material.uniforms;u.uA.value.set(...q.A);u.uB.value.set(...q.B);u.uC.value.set(...q.C);u.uStar.value=q.star;u.uGlow.value.set(...q.glow);u.uGP.value=o.gp||7;
  G.uSun.value.set(...q.sun).normalize();G.uSunC.value.set(...q.sunC);G.uSky.value.set(...q.sky);G.uGnd.value.set(...q.gnd);G.uTorch.value.set(...q.torch);G.uFogC.value.set(...q.fog);G.uFogD.value=o.fd??q.fd;this.nm.uniforms.uCol.value.set(...q.nub);this.nm.uniforms.uEm.value=.05+.35*q.sol;this.q=q}
 // el sol y la luna, en su direccion vistos desde la camara
 astros(cam,{sol,luna,ts=11,tl=9}={}){const p=(q,d,s)=>{q.visible=!!d;if(!d)return;const v=new THREE.Vector3(...d).normalize();q.position.copy(cam.position).addScaledVector(v,70);q.scale.setScalar(s);q.up.set(0,1,0);q.lookAt(cam.position)};p(this.sol,sol,ts);p(this.luna,luna,tl);const g=sol||luna||[0,0,-1];this.cielo.material.uniforms.uGDir.value.set(...g)}
 sombra(cam,cx,cz,R0=16){cam.left=cam.bottom=-R0;cam.right=cam.top=R0;cam.near=1;cam.far=140;const d=G.uSun.value;cam.position.set(cx+d.x*70,d.y*70,cz+d.z*70);cam.lookAt(cx,1.5,cz);cam.updateProjectionMatrix();cam.updateMatrixWorld();G.uShM.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)}
}
