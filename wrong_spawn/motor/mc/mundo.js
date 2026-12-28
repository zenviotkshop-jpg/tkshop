// El mundo de bloques como lo pinta Minecraft: texturas oficiales de 16x16, sombra fija por cara, esquinas oscurecidas (luz suave), luz del cielo que se propaga de bloque en bloque, y niebla.
// y=0 es el suelo. Los cambios (romper, colocar) se piden con estado({'x,y,z':'aire'}) y solo se rehace lo que toca.
import * as THREE from 'three';import {rng} from '../azar.js';import {U,GLUZ,GOLA} from './luz.js';
export const N=224,MED=N/2,H=58,BASE=14,CH=16;const C=()=>window.MC.capas;
export const ID={aire:0,piedra:1,tierra:2,cesped:3,tronco:4,hoja:5,abedul:6,hoja_ab:7,arena:8,agua:9,hierba:10,amapola:11,diente:12,aciano:13,margarita:14,alta_b:15,alta_a:16,tablon:17,grava:18};
const TIPO=[0,1,1,1,1,2,1,2,1,4,3,3,3,3,3,3,3,1,1]; // 1 cubo, 2 hoja, 3 planta en cruz, 4 agua
const OPACO=TIPO.map(t=>t===1),PLENO=TIPO.map(t=>t===1||t===2),AT=TIPO.map(t=>t===2||t===4?1:0);
const caras=()=>{const c=C(),d=(a,b,l)=>[c[a],c[b],c[l]];return[null,d('piedra','piedra','piedra'),d('tierra','tierra','tierra'),d('cesped','tierra','cesped_lado'),d('tronco_tapa','tronco_tapa','tronco'),d('hoja','hoja','hoja'),d('abedul_tapa','abedul_tapa','abedul'),d('hoja_ab','hoja_ab','hoja_ab'),d('arena','arena','arena'),d('agua0','agua0','agua0'),...['hierba','amapola','diente','aciano','margarita','alta_b','alta_a'].map(n=>d(n,n,n)),d('tablon','tablon','tablon'),d('grava','grava','grava')]};
export const DIRS=[{n:[0,1,0],s:1,c:0,v:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{n:[0,-1,0],s:.5,c:1,v:[[0,0,1],[0,0,0],[1,0,0],[1,0,1]]},{n:[0,0,1],s:.8,c:2,v:[[0,1,1],[0,0,1],[1,0,1],[1,1,1]]},{n:[0,0,-1],s:.8,c:2,v:[[1,1,0],[1,0,0],[0,0,0],[0,1,0]]},{n:[1,0,0],s:.6,c:2,v:[[1,1,1],[1,0,1],[1,0,0],[1,1,0]]},{n:[-1,0,0],s:.6,c:2,v:[[0,1,0],[0,0,0],[0,0,1],[0,1,1]]}];
const UVQ=[[0,0],[0,1],[1,1],[1,0]],ix=(i,j,k)=>(j*N+k)*N+i;
// ---- textura de capas ----
export const cargaImg=b=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src='data:image/png;base64,'+b});
export const capasTex=async()=>{const im=await cargaImg(window.MC.tira),n=im.height/16,c=document.createElement('canvas');c.width=16;c.height=im.height;const q=c.getContext('2d',{willReadFrequently:true});q.drawImage(im,0,0);const d=q.getImageData(0,0,16,im.height).data;
 const t=new THREE.DataArrayTexture(new Uint8Array(d.buffer),16,16,n);t.format=THREE.RGBAFormat;t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestMipmapLinearFilter;t.generateMipmaps=true;t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;t.needsUpdate=true;return t};
// ---- material de los bloques ---- aL: luz del cielo, codigo (cara + 10*viento: 1 hoja, 2 y 3 planta, 4 pie de planta) y rincones
const VM=`in vec3 aUV;in vec3 aL;out vec3 vUV;out vec3 vL;out vec3 vP;out vec3 vN;out float vT;${GOLA}void main(){vUV=aUV;vL=aL;float k=floor(aL.y/10.+.01);int f=int(aL.y-k*10.+.5);vN=f==0?vec3(0.,1.,0.):f==1?vec3(0.,-1.,0.):f==2?vec3(0.,0.,1.):f==3?vec3(0.,0.,-1.):f==4?vec3(1.,0.,0.):vec3(-1.,0.,0.);vT=k<.5?0.:k<1.5?.55:.8;vec4 w=modelMatrix*vec4(position,1.);w.xyz=ola(w.xyz,k>3.5?0.:k);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FM=`precision highp float;precision highp sampler2DArray;uniform sampler2DArray uT;in vec3 vUV;in vec3 vL;in vec3 vP;in vec3 vN;in float vT;out vec4 o;${GLUZ}void main(){vec4 c=texture(uT,vUV);if(uPaso>.5){if(c.a<.4)discard;o=vec4(0.);return;}vec2 dx=dFdx(vUV.xy)*16.,dy=dFdy(vUV.xy)*16.;float lod=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy))));if(c.a*(1.+min(lod,4.)*.28)<.5)discard;o=vec4(bruma(alumbra(lineal(c.rgb),normalize(vN),vP,vL.x,vL.z,.78,vT),vP),1.);}`;
const mat=(o={})=>new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:VM,fragmentShader:FM,uniforms:{...U},...o});
// ---- terreno ----
const S=k=>{k=Math.max(0,Math.min(1,k));return k*k*(3-2*k)};
const RV=(()=>{const q=rng(77),n=64,a=[...Array(n*n)].map(()=>q()),v=(x,z)=>a[((z%n+n)%n)*n+((x%n+n)%n)];return(x,z,e)=>{x=x/e+300;z=z/e+300;const X=Math.floor(x),Z=Math.floor(z),u=S(x-X),w=S(z-Z);return(v(X,Z)*(1-u)+v(X+1,Z)*u)*(1-w)+(v(X,Z+1)*(1-u)+v(X+1,Z+1)*u)*w}})();
export class Mundo{
 // d: {alto(x,z), agua(x,z), arboles:[[x,z,h,semilla,'roble'|'abedul']], libre(x,z): sin plantas}
 constructor(d,tex,agua){U.uT.value=tex;this.b=new Uint8Array(N*N*H);this.s=new Uint8Array(N*N*H);this.g=new THREE.Group();this.ga=new THREE.Group();this.ca=caras();this.ma=mat();this.mw=agua;this.ed={};this.k='';this.tr={};this.d=d;this.genera(d);this.lumina(0,N-1,0,N-1);for(let a=0;a<N/CH;a++)for(let c=0;c<N/CH;c++)this.trozo(a,c)}
 en(x,y,z){const i=x+MED,j=y+BASE,k=z+MED;return i<0||j<0||k<0||i>=N||j>=H||k>=N?-1:ix(i,j,k)}
 get(x,y,z){const i=this.en(x,y,z);return i<0?0:this.b[i]}
 pon(x,y,z,id){const i=this.en(x,y,z);if(i>=0)this.b[i]=id}
 // luz del cielo (0..1) en un punto, para alumbrar a los personajes
 luz(x,y,z){const i=this.en(Math.floor(x),Math.floor(y),Math.floor(z));return i<0?1:this.s[i]/15}
 roble(x,y,z,h,sd,T=ID.tronco,F=ID.hoja){const r=rng(sd*31+3);this.pon(x,y-1,z,ID.tierra);for(let j=0;j>=-3;j--){const R=j>-2?1:2;for(let a=-R;a<=R;a++)for(let c=-R;c<=R;c++){if(Math.abs(a)===R&&Math.abs(c)===R&&(j===0||r()<.5))continue;if(!this.get(x+a,y+h+j,z+c))this.pon(x+a,y+h+j,z+c,F)}}for(let j=0;j<h;j++)this.pon(x,y+j,z,T)}
 genera(d){for(let x=-MED;x<MED;x++)for(let z=-MED;z<MED;z++){const h=d.alto(x,z),w=d.agua(x,z);if(w){for(let y=-BASE;y<-3;y++)this.pon(x,y,z,ID.piedra);this.pon(x,-3,z,ID.arena);this.pon(x,-2,z,w>1?ID.agua:ID.arena);this.pon(x,-1,z,ID.agua);continue}
   const or=d.agua(x+1,z)||d.agua(x-1,z)||d.agua(x,z+1)||d.agua(x,z-1)||d.agua(x+2,z)||d.agua(x-2,z)||d.agua(x,z+2)||d.agua(x,z-2);for(let y=-BASE;y<h;y++)this.pon(x,y,z,y===h-1?(or?ID.arena:ID.cesped):y>h-5?(or?ID.arena:ID.tierra):ID.piedra)}
  for(const[x,z,h,s,t]of d.arboles)this.roble(x,d.alto(x,z),z,h,s,t==='abedul'?ID.abedul:ID.tronco,t==='abedul'?ID.hoja_ab:ID.hoja);
  const r=rng(9);for(let x=-MED;x<MED;x++)for(let z=-MED;z<MED;z++){const p=r(),q=r(),h=d.alto(x,z);if(this.get(x,h,z)||this.get(x,h-1,z)!==ID.cesped||d.libre?.(x,z))continue;const m=RV(x,z,7),f=RV(x+90,z-40,11);if(p<.02+.22*S((m-.45)/.3)){if(q<.10&&!this.get(x,h+1,z)){this.pon(x,h,z,ID.alta_b);this.pon(x,h+1,z,ID.alta_a)}else this.pon(x,h,z,ID.hierba)}else if(p>.985||(f>.66&&p>.86))this.pon(x,h,z,[ID.amapola,ID.diente,ID.diente,ID.aciano,ID.margarita][q*5|0])}}
 // luz del cielo: baja a 15 hasta el primer bloque y desde ahi se reparte perdiendo 1 por bloque
 lumina(x0,x1,z0,z1){const{b,s}=this,Q=[];x0=Math.max(0,x0);z0=Math.max(0,z0);x1=Math.min(N-1,x1);z1=Math.min(N-1,z1);const top=new Int16Array((x1-x0+1)*(z1-z0+1)),W=x1-x0+1;
  for(let k=z0;k<=z1;k++)for(let i=x0;i<=x1;i++){let j=H-1;for(;j>=0;j--){const c=ix(i,j,k);if(OPACO[b[c]]||AT[b[c]])break;s[c]=15}top[(k-z0)*W+i-x0]=j+1;for(;j>=0;j--)s[ix(i,j,k)]=0}
  const T=(i,k)=>i<x0||i>x1||k<z0||k>z1?0:top[(k-z0)*W+i-x0];
  for(let k=z0;k<=z1;k++)for(let i=x0;i<=x1;i++){const t=T(i,k),m=Math.max(t+1,T(i+1,k),T(i-1,k),T(i,k+1),T(i,k-1));for(let j=t;j<Math.min(H,m);j++)Q.push(ix(i,j,k))}
  // lo que entra por los bordes de la zona
  if(x0>0||x1<N-1||z0>0||z1<N-1)for(let j=0;j<H;j++){for(let k=z0;k<=z1;k++){if(x0>0&&s[ix(x0-1,j,k)]>1)Q.push(ix(x0-1,j,k));if(x1<N-1&&s[ix(x1+1,j,k)]>1)Q.push(ix(x1+1,j,k))}for(let i=x0;i<=x1;i++){if(z0>0&&s[ix(i,j,z0-1)]>1)Q.push(ix(i,j,z0-1));if(z1<N-1&&s[ix(i,j,z1+1)]>1)Q.push(ix(i,j,z1+1))}}
  for(let q=0;q<Q.length;q++){const c=Q[q],l=s[c];if(l<2)continue;const i=c%N,k=(c/N|0)%N,j=c/(N*N)|0;const ve=(a,d,e)=>{if(a<x0||a>x1||e<z0||e>z1||d<0||d>=H)return;const n=ix(a,d,e);if(OPACO[b[n]])return;const v=l-1;if(v>s[n]){s[n]=v;Q.push(n)}};ve(i+1,j,k);ve(i-1,j,k);ve(i,j+1,k);ve(i,j-1,k);ve(i,j,k+1);ve(i,j,k-1)}}
 trozo(a,c){const{b,s,ca}=this,P=[],V=[],Lz=[],I=[],Pw=[],Vw=[],Lw=[],Iw=[];const op=(i,j,k)=>i<0||k<0||i>=N||k>=N?false:j<0?true:j>=H?false:PLENO[b[ix(i,j,k)]],nl=(i,j,k)=>i<0||k<0||i>=N||k>=N||j>=H?15:j<0?0:s[ix(i,j,k)];const lej=Math.hypot(a*CH+8-MED,c*CH+8-MED)>62;
  for(let k=c*CH;k<c*CH+CH;k++)for(let i=a*CH;i<a*CH+CH;i++)for(let j=0;j<H;j++){const id=b[ix(i,j,k)];if(!id)continue;const t=TIPO[id],x=i-MED,y=j-BASE,z=k-MED;
   if(t===3){const h=((x*3129871)^(z*116129781))>>>0,ox=(((h>>4)&15)/15-.5)*.5,oz=(((h>>12)&15)/15-.5)*.5,l=s[ix(i,j,k)]/15,L=ca[id][0];for(const[p,q]of[[[.05,.05],[.95,.95]],[[.05,.95],[.95,.05]]]){const n=P.length/3;for(const[e,yy,u,v]of[[p,1,0,0],[p,0,0,1],[q,0,1,1],[q,1,1,0]]){P.push(x+e[0]+ox,y+yy,z+e[1]+oz);V.push(u,v,L);const al=id===ID.alta_a;Lz.push(l,yy?(al?30:20):(al?20:40),yy||al?1:.62)}I.push(n,n+1,n+2,n,n+2,n+3,n,n+2,n+1,n,n+3,n+2)}continue}
   if(t===4){if(j+1<H&&b[ix(i,j+1,k)]!==id){const n=Pw.length/3,l=nl(i,j+1,k)/15;DIRS[0].v.forEach((e,m)=>{Pw.push(x+e[0],y+.875,z+e[2]);Vw.push(...UVQ[m],ca[id][0]);Lw.push(l,0,1)});Iw.push(n,n+1,n+2,n,n+2,n+3)}continue}
   for(const D of DIRS){const[p,q,r]=D.n,I2=i+p,J=j+q,K=k+r;if(I2<0||K<0||I2>=N||K>=N||J<0)continue;const o=J>=H?0:b[ix(I2,J,K)];if(OPACO[o]||(lej&&t===2&&TIPO[o]===2))continue;
    const n=P.length/3,l0=nl(I2,J,K),A=[],lu=[];D.v.forEach((e,m)=>{P.push(x+e[0],y+e[1],z+e[2]);V.push(...UVQ[m],ca[id][D.c]);const sx=e[0]*2-1,sy=e[1]*2-1,sz=e[2]*2-1;let u1,u2;if(p){u1=[0,sy,0];u2=[0,0,sz]}else if(q){u1=[sx,0,0];u2=[0,0,sz]}else{u1=[sx,0,0];u2=[0,sy,0]}
      const c1=[I2+u1[0],J+u1[1],K+u1[2]],c2=[I2+u2[0],J+u2[1],K+u2[2]],o1=op(...c1),o2=op(...c2),c3=o1&&o2&&OPACO[b[ix(Math.max(0,Math.min(N-1,c1[0])),Math.min(H-1,Math.max(0,c1[1])),Math.max(0,Math.min(N-1,c1[2])))]]?c1:[c1[0]+u2[0],c1[1]+u2[1],c1[2]+u2[2]],o3=op(...c3);
      const ao=((op(I2,J,K)?.2:1)+(o1?.2:1)+(o2?.2:1)+(o3?.2:1))/4,f=v=>v||l0,L=(l0+f(nl(...c1))+f(nl(...c2))+f(nl(...c3)))/60;A.push(ao);lu.push(L);Lz.push(L,DIRS.indexOf(D)+(t===2?10:0),ao)});
    if(A[0]*lu[0]+A[2]*lu[2]>A[1]*lu[1]+A[3]*lu[3])I.push(n,n+1,n+2,n,n+2,n+3);else I.push(n+1,n+2,n+3,n+1,n+3,n)}}
  const id=a+','+c;this.tr[id]?.forEach(m=>{m.parent.remove(m);m.geometry.dispose()});const mk=(P,V,L,I,mt)=>{if(!I.length)return null;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('aUV',new THREE.Float32BufferAttribute(V,3));g.setAttribute('aL',new THREE.Float32BufferAttribute(L,3));g.setIndex(I);g.computeBoundingSphere();const m=new THREE.Mesh(g,mt);(mt===this.mw?this.ga:this.g).add(m);return m};
  const w=mk(Pw,Vw,Lw,Iw,this.mw);this.tr[id]=[mk(P,V,Lz,I,this.ma),w].filter(Boolean)}
 // deja el mundo como al principio mas estos cambios
 estado(e={}){const k=JSON.stringify(e);if(k===this.k)return;this.k=k;const cam=[],vi=this.ed;for(const q in vi)if(!(q in e)){const c=q.split(',').map(Number);this.pon(...c,vi[q]);cam.push(c);delete vi[q]}for(const q in e){const c=q.split(',').map(Number),i=this.en(...c),v=ID[e[q]];if(i<0)continue;if(!(q in vi))vi[q]=this.b[i];if(this.b[i]!==v){this.b[i]=v;cam.push(c)}}
  if(!cam.length)return;const X=cam.map(c=>c[0]+MED),Z=cam.map(c=>c[2]+MED),x0=Math.min(...X)-15,x1=Math.max(...X)+15,z0=Math.min(...Z)-15,z1=Math.max(...Z)+15,vieja=this.s.slice();this.lumina(x0,x1,z0,z1);const toca=new Set();for(const[x,,z]of cam)for(const p of[-1,1])for(const r of[-1,1])toca.add(((x+MED+p)/CH|0)+','+((z+MED+r)/CH|0));
  for(let i=Math.max(0,x0);i<=Math.min(N-1,x1);i++)for(let kk=Math.max(0,z0);kk<=Math.min(N-1,z1);kk++)for(let j=0;j<H;j++){const q=ix(i,j,kk);if(this.s[q]!==vieja[q]){toca.add(((i+1)/CH|0)+','+((kk+1)/CH|0));toca.add(((i-1)/CH|0)+','+((kk-1)/CH|0));break}}
  for(const t of toca){const[a,c]=t.split(',').map(Number);if(a>=0&&c>=0&&a<N/CH&&c<N/CH)this.trozo(a,c)}}
}
export {RV,S as suave,OPACO,U,GLUZ};
