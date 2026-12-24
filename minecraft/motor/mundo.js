// Mundo de bloques: mallado con caras ocultas, oclusion por vertice y luz de antorcha propagada (como el juego)
import * as THREE from 'three';import {LAY,hex} from './texturas.js';
const FACES=[ // n, 4 esquinas, uv
 {n:[1,0,0],c:[[1,0,1],[1,0,0],[1,1,0],[1,1,1]]},{n:[-1,0,0],c:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]},
 {n:[0,1,0],c:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]]},{n:[0,-1,0],c:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},
 {n:[0,0,1],c:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{n:[0,0,-1],c:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]}];
const UV=[[0,0],[1,0],[1,1],[0,1]];
export class Mundo{
 constructor(W,H,D,ox,oy,oz){Object.assign(this,{W,H,D,ox,oy,oz});this.b=new Uint16Array(W*H*D);this.l=new Uint8Array(W*H*D);this.defs=[null];this.key={};this.boxes=[];this.lamps=[]}
 // def: {all|top|side|bottom: textura, tint, cut, emis, luz}
 def(d){const k=JSON.stringify(d);if(!this.key[k]){this.key[k]=this.defs.length;const t=d.tint?hex(d.tint).map(v=>(v/255)):[1,1,1];
  this.defs.push({...d,t,f:[d.side||d.all,d.side||d.all,d.top||d.all,d.bottom||d.top||d.all,d.front||d.side||d.all,d.back||d.side||d.all].map(n=>LAY[n])})}return this.key[k]}
 i(x,y,z){x-=this.ox;y-=this.oy;z-=this.oz;return x<0||y<0||z<0||x>=this.W||y>=this.H||z>=this.D?-1:x+this.W*(z+this.D*y)}
 set(x,y,z,d){const i=this.i(x,y,z);if(i>=0)this.b[i]=d?(typeof d==='number'?d:this.def(d)):0}
 get(x,y,z){const i=this.i(x,y,z);return i<0?0:this.b[i]}
 solid(x,y,z){const d=this.defs[this.get(x,y,z)];return d&&!d.cut}
 fill(x0,y0,z0,x1,y1,z1,d){const k=d?(typeof d==='number'?d:this.def(d)):0;for(let y=Math.min(y0,y1);y<=Math.max(y0,y1);y++)for(let z=Math.min(z0,z1);z<=Math.max(z0,z1);z++)for(let x=Math.min(x0,x1);x<=Math.max(x0,x1);x++)this.set(x,y,z,k)}
 box(x0,y0,z0,x1,y1,z1,d){this.boxes.push([x0,y0,z0,x1,y1,z1,this.defs[this.def(d)]])}
 luz(x,y,z,v){this.lamps.push([Math.floor(x),Math.floor(y),Math.floor(z),v])}
 propagar(){const q=[];for(let i=0;i<this.b.length;i++){const d=this.defs[this.b[i]];if(d&&d.luz){this.l[i]=d.luz;q.push(i)}}
  for(const[x,y,z,v]of this.lamps){const i=this.i(x,y,z);if(i>=0&&this.l[i]<v){this.l[i]=v;q.push(i)}}
  const W=this.W,WD=this.W*this.D;for(let h=0;h<q.length;h++){const i=q[h],v=this.l[i]-1;if(v<=0)continue;const x=i%W,z=(i/W|0)%this.D,y=i/WD|0;
   for(const[dx,dy,dz]of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const X=x+dx,Y=y+dy,Z=z+dz;if(X<0||Y<0||Z<0||X>=W||Y>=this.H||Z>=this.D)continue;const j=X+W*(Z+this.D*Y);const d=this.defs[this.b[j]];if(d&&!d.cut)continue;if(this.l[j]<v){this.l[j]=v;q.push(j)}}}}
 luzEn(x,y,z){ // trilineal
  x-=.5;y-=.5;z-=.5;const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z);let s=0,w=0;for(let a=0;a<8;a++){const i=a&1,j=a>>1&1,k=a>>2;const ww=(i?x-X:1-x+X)*(j?y-Y:1-y+Y)*(k?z-Z:1-z+Z);if(this.solid(X+i,Y+j,Z+k))continue;const id=this.i(X+i,Y+j,Z+k);s+=ww*(id<0?0:this.l[id]);w+=ww}return w>.05?s/w/15:0}
 malla(){const P=[],NN=[],U=[],L=[],C=[],A=[],I=[];let v=0;
  const push=(p,n,uv,lay,t,ao,bl,em)=>{P.push(...p);NN.push(...n);U.push(uv[0],uv[1]);L.push(lay);C.push(...t);A.push(ao,bl,em)};
  for(let y=0;y<this.H;y++)for(let z=0;z<this.D;z++)for(let x=0;x<this.W;x++){const id=this.b[x+this.W*(z+this.D*y)];if(!id)continue;const d=this.defs[id],X=x+this.ox,Y=y+this.oy,Z=z+this.oz;
   for(let f=0;f<6;f++){const F=FACES[f],[nx,ny,nz]=F.n;const nb=this.get(X+nx,Y+ny,Z+nz);if(nb){const nd=this.defs[nb];if(!nd.cut||(d.cut&&nb===id&&ny!==1))continue}
    if(Y===this.oy&&ny<0)continue;
    const aos=[];for(let k=0;k<4;k++){const c=F.c[k];const o=[0,1,2].map(a=>F.n[a]?F.n[a]:c[a]?1:-1);const ax=[0,1,2].filter(a=>!F.n[a]);
     const cell=(m)=>{const q=[X,Y,Z];for(let a=0;a<3;a++)if(F.n[a])q[a]+=F.n[a];if(m&1)q[ax[0]]+=o[ax[0]];if(m&2)q[ax[1]]+=o[ax[1]];return q};
     const s1=this.solid(...cell(1)),s2=this.solid(...cell(2)),s3=this.solid(...cell(3));const ao=(s1&&s2)?0:3-(s1+s2+s3);
     let bl=0,bn=0;for(const m of[0,1,2,3]){if(m===3&&s1&&s2)continue;const q=cell(m);if(this.solid(...q))continue;const j=this.i(...q);if(j>=0){bl+=this.l[j];bn++}}
     aos.push(ao);push([X+c[0],Y+c[1],Z+c[2]],F.n,UV[k],d.f[f],d.t,[.42,.62,.82,1][ao],d.luz?1:bn?bl/bn/15:0,d.emis||0)}
    if(aos[0]+aos[2]>=aos[1]+aos[3])I.push(v,v+1,v+2,v,v+2,v+3);else I.push(v+1,v+2,v+3,v+1,v+3,v);v+=4}}
  const nb=I.length/6; // hasta aqui, bloques; a partir de aqui, cajas sueltas
  for(const[x0,y0,z0,x1,y1,z1,d]of this.boxes)for(let f=0;f<6;f++){const F=FACES[f];for(let k=0;k<4;k++){const c=F.c[k],p=[c[0]?x1:x0,c[1]?y1:y0,c[2]?z1:z0];
    const uv=F.n[0]?[F.n[0]>0?-p[2]:p[2],p[1]]:F.n[1]?[p[0],-p[2]]:[F.n[2]>0?p[0]:-p[0],p[1]];
    const s=[p[0]+(c[0]?-.05:.05)+F.n[0]*.4,p[1]+(c[1]?-.05:.05)+F.n[1]*.4,p[2]+(c[2]?-.05:.05)+F.n[2]*.4];
    push(p,F.n,uv,d.f[f],d.t,1,d.luz?1:this.luzEn(...s),d.emis||0)}I.push(v,v+1,v+2,v,v+2,v+3);v+=4}
  const g=new THREE.BufferGeometry();const at=(n,a,s)=>g.setAttribute(n,new THREE.Float32BufferAttribute(a,s));at('position',P,3);at('normal',NN,3);at('uv',U,2);at('capa',L,1);at('tinte',C,3);at('luces',A,3);g.setIndex(I);g.userData.mundo=nb;g.computeBoundingSphere();return g}
}
