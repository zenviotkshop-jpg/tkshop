// La aldea: casas de llanura como las del juego (empedrado, troncos en las esquinas, tablones, tejado de escaleras de roble), plaza con pozo y campana, huertos, caminos, farolas y la casa de Norm al final.
import {RV,suave as S} from '../motor/mc/mundo.js';import {rng} from '../motor/azar.js';
const r2=(x,z)=>Math.hypot(x,z*.92);
const alto=(x,z)=>{const d=r2(x,z);if(d<31)return 0;const a=S((d-31)/16),b=S((d-52)/40),q=S((z-34)/18)*S(1-Math.abs(x)/34);return Math.max(0,Math.round(a*(RV(x+5,z,15)*5-.8)+b*(RV(x+40,z,24)*17-2)+q*5.2))};
// casas: x,z esquina; w,d tamaño; h altura de pared; eje del tejado; puerta [lado, posicion a lo largo]
export const CASAS={carnicero:{x:-13,z:7,w:7,d:7,h:3,eje:'z',puerta:['e',3]},granja:{x:7,z:8,w:7,d:6,h:3,eje:'z',puerta:['o',3]},biblio:{x:-15,z:-11,w:9,d:9,h:5,eje:'x',puerta:['e',4]},sastre:{x:7,z:-10,w:7,d:8,h:3,eje:'x',puerta:['o',5]},alta:{x:-14,z:20,w:7,d:8,h:4,eje:'x',puerta:['e',3]},vieja:{x:8,z:20,w:7,d:7,h:3,eje:'z',puerta:['o',3]},norm:{x:-3,z:-29,w:7,d:7,h:3,eje:'x',puerta:['s',3],pobre:1}};
// donde esta el hueco de la puerta de cada casa, y hacia donde mira
const puertaDe0=c=>{const[l,p]=c.puerta;return l==='e'?[c.x+c.w-1,0,c.z+p]:l==='o'?[c.x,0,c.z+p]:l==='s'?[c.x+p,0,c.z+c.d-1]:[c.x+p,0,c.z]};export const puertaDe=n=>puertaDe0(CASAS[n]);
const casa=(pon,c)=>{const x1=c.x+c.w-1,z1=c.z+c.d-1,h=c.h,base=c.pobre?'musgo':'empedrado',par='tablon';for(let x=c.x-1;x<=x1+1;x++)for(let z=c.z-1;z<=z1+1;z++)for(let y=0;y<h+8;y++)pon(x,y,z,0);
 for(let x=c.x;x<=x1;x++)for(let z=c.z;z<=z1;z++){pon(x,-1,z,x===c.x||x===x1||z===c.z||z===z1?'empedrado':'tablon');const bx=x===c.x||x===x1,bz=z===c.z||z===z1;if(!bx&&!bz)continue;for(let y=0;y<h;y++)pon(x,y,z,bx&&bz?'tronco':y===0||(c.pobre&&(x*7+z*5+y*3)%4===0)?base:par);
  // ventanas: cada tres bloques, y nunca en una esquina
  const t=bx?z-c.z:x-c.x,l=bx?c.d:c.w;if(!(bx&&bz)&&t>1&&t<l-2&&(l-1)%2===0?t%2===0:t===2||t===l-3)for(let y=1;y<h-(h>3?0:1);y+=3)if(!(bx&&bz))pon(x,y,z,bx?'cristal_z':'cristal_x')}
 // tejado a dos aguas con alero
 const X=c.eje==='z',A0=X?c.x:c.z,A1=X?x1:z1,B0=X?c.z:c.x,B1=X?z1:x1,p=(a,y,b,n)=>X?pon(a,y,b,n):pon(b,y,a,n);for(let k=0;;k++){const a=A0-1+k,q=A1+1-k;if(a>q)break;for(let b=B0-1;b<=B1+1;b++){if(a===q)p(a,h-1+k,b,'losa');else{p(a,h-1+k,b,X?'esc_e':'esc_s');p(q,h-1+k,b,X?'esc_o':'esc_n')}}}
 for(let a=A0;a<=A1;a++){const k=Math.min(a-A0+1,A1+1-a);for(const b of[B0,B1])for(let y=h;y<h-1+k;y++)p(a,y,b,'tablon')}{const m=(A0+A1)/2;if(Number.isInteger(m)&&A1-A0>5)for(const b of[B0,B1])p(m,h,b,X?'cristal_x':'cristal_z')}
 // puerta, escalon de camino y antorchas
 const[l]=c.puerta,[px,,pz]=puertaDe0(c),[ox,oz]={e:[1,0],o:[-1,0],s:[0,1],n:[0,-1]}[l];pon(px,0,pz,'puerta_ab_'+l);pon(px,1,pz,'puerta_ar_'+l);pon(px,2,pz,par);pon(px+ox,2,pz+oz,'antorcha_'+l);pon(px+ox,-1,pz+oz,'camino');pon(px-ox,2,pz-oz,'antorcha_'+{e:'o',o:'e',s:'n',n:'s'}[l]);pon(c.x+2,2,c.z+1,'antorcha_s')};
const huerto=(pon,x0,z0,w,d,que)=>{for(let x=x0;x<x0+w;x++)for(let z=z0;z<z0+d;z++){pon(x,0,z,0);pon(x,1,z,0);const b=x===x0||x===x0+w-1||z===z0||z===z0+d-1,m=x===x0+(w>>1);if(b)pon(x,-1,z,'tronco');else if(m){pon(x,-1,z,'agua');pon(x,-2,z,'tierra')}else{pon(x,-1,z,'labranza');pon(x,0,z,que[(x<x0+(w>>1)?0:1)%que.length])}}};
const farola=(pon,x,z)=>{for(let y=0;y<3;y++)pon(x,y,z,'valla');pon(x,3,z,'pelado');for(const[n,a,b]of[['e',1,0],['o',-1,0],['s',0,1],['n',0,-1]])pon(x+a,3,z+b,'antorcha_'+n)};
export const CAMPANA=[4,3];
const camino=(x,z)=>{const j=RV(x*3,z*3,2)-.5;if(Math.abs(x)<1.6+j*.9&&z>-23&&z<40)return 1;if(Math.abs(z-1)<1.6+j&&Math.abs(x)<26)return 1;if(Math.hypot(x,z-1)<7.2+j*2)return 1;for(const n in CASAS){const[px,,pz]=puertaDe(n),l=CASAS[n].puerta[0];if((l==='e'||l==='o')&&Math.abs(z-pz)<1.1+j&&Math.abs(x)<=Math.abs(px)&&x*px>0)return 1}return 0};
const arboles=[[-22,-24,5,4,'roble'],[24,-24,6,9,'roble'],[-25,17,5,13,'roble'],[27,24,6,17,'roble'],[-9,-24,5,23,'roble']];{const r=rng(33);for(let k=0;k<1500&&arboles.length<190;k++){const a=r()*6.283,d=35+Math.sqrt(r())*72,x=Math.round(Math.cos(a)*d),z=Math.round(Math.sin(a)*d),f=RV(x+20,z+70,20);if(Math.abs(x)>107||Math.abs(z)>107||(Math.abs(x)<13&&z>28&&z<74)||r()>(f>.5?1:.16)||arboles.some(([p,q])=>Math.hypot(p-x,q-z)<3.6))continue;arboles.push([x,z,4+(r()*3|0),k,r()<.12?'abedul':'roble'])}}
export const TERRENO={alto,agua:()=>0,arboles,libre:(x,z)=>!!camino(x,z)||(Math.abs(x)<4&&z>40&&z<62),construye:(pon,m)=>{
 for(let x=-30;x<=30;x++)for(let z=-30;z<=42;z++)if(camino(x,z)){const y=alto(x,z);if(!m.get(x,y,z)||m.get(x,y,z)>9)pon(x,y,z,0);pon(x,y-1,z,'camino')}
 huerto(pon,16,7,9,8,['patatas3','trigo']);huerto(pon,-27,4,9,8,['trigo','zanahoria']);huerto(pon,17,-9,7,9,['zanahoria','patatas3']);
 for(const n in CASAS)casa(pon,CASAS[n]);
 // plaza: pozo y campana
 for(let x=-2;x<=2;x++)for(let z=-5;z<=-1;z++){const b=Math.abs(x)===2||z===-5||z===-1;pon(x,-1,z,b?'empedrado':'agua');pon(x,-2,z,'empedrado');if(b)pon(x,0,z,'empedrado')}for(const x of[-2,2])for(const z of[-5,-1]){pon(x,1,z,'valla');pon(x,2,z,'valla')}for(let x=-2;x<=2;x++)for(let z=-5;z<=-1;z++)pon(x,3,z,'losa');pon(0,2,-3,'farol');
 pon(CAMPANA[0],0,CAMPANA[1],'soporte');
 for(const[x,z]of[[-5,14],[5,-13],[-5,-16],[5,18],[5,30],[-5,30],[14,3],[-15,-1]])farola(pon,x,z);
 for(const[x,y,z]of[[15,0,16],[16,0,16],[15,0,17],[15,1,16],[-17,0,13],[-18,0,13],[-17,0,14],[15,0,-1],[16,0,-1]])pon(x,y,z,'heno');
 // torre del clerigo: empedrado, con almenas y luz arriba
 {const X=17,Z=-27;for(let y=0;y<13;y++)for(let x=0;x<5;x++)for(let z=0;z<5;z++){const b=x===0||x===4||z===0||z===4;pon(X+x,y,Z+z,b?((x*3+z*5+y*7)%6===0?'musgo':'empedrado'):y===12||y===0?'empedrado':0)}for(const y of[4,8])for(const[x,z,n]of[[2,4,'cristal_x'],[0,2,'cristal_z'],[4,2,'cristal_z']])pon(X+x,y,Z+z,n);for(let x=0;x<5;x++)for(let z=0;z<5;z++)if((x===0||x===4||z===0||z===4)&&(x+z)%2===0)pon(X+x,13,Z+z,'empedrado');pon(X+2,13,Z+2,'antorcha');pon(X+2,0,Z+4,'puerta_ab_s');pon(X+2,1,Z+4,'puerta_ar_s');pon(X+1,2,Z+5,'antorcha_s');pon(X+3,2,Z+5,'antorcha_s');pon(X+2,5,Z+1,'antorcha_s');pon(X+2,9,Z+1,'antorcha_s')}
 // dentro de la casa de Norm: su cama, una mesa, y poco mas. Un huertecito al lado
 {const c=CASAS.norm;pon(c.x+1,0,c.z+1,'cama_cab');pon(c.x+1,0,c.z+2,'cama_pie');pon(c.x+5,0,c.z+1,'mesa');pon(c.x+4,0,c.z+1,'mesita');huerto(pon,7,-29,7,6,['patatas2','patatas1'])}
 pon(CASAS.carnicero.x+1,0,CASAS.carnicero.z+1,'ahumador')}};
