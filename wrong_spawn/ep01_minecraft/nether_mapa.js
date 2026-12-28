// El Nether: una meseta con el portal al sur, el mar de lava al norte, techo de roca con piedra luminosa, cascadas de lava y una fortaleza al fondo.
import {RV,ID,suave as S} from '../motor/mc/mundo.js';import {rng} from '../motor/azar.js';
export const PORTAL={x:-2,z:9},CAMA=[-9,2];
const orilla=(x,z)=>z+7.5+Math.abs(x)*.16+(RV(x,z,6)-.5)*5; // <0: lava
const alto=(x,z)=>{const o=orilla(x,z);if(o<0&&z>-70)return-3;const d=Math.hypot(x*.9,z-3);if(d<17)return 0;const a=S((d-17)/14);return Math.max(0,Math.round(a*(RV(x+9,z,10)*13-2.5)*S(o/7)))};
export const TERRENO={nether:1,alto,agua:()=>0,arboles:[],libre:()=>true,capa:(y,h,x,z)=>{if(y!==h-1)return ID.infierno;const o=orilla(x,z),r=RV(x+50,z+20,5),q=RV(x*7,z*7,3);if(o>0&&o<2.2&&q>.42)return ID.magma;if(r>.74)return ID.alma;if(Math.hypot(x+14,z-9)<5+3*q)return ID.carmesi;return ID.infierno},
construye:(pon,m)=>{const N=108;for(let x=-N;x<N;x++)for(let z=-N;z<N;z++){if(alto(x,z)===-3){pon(x,-1,z,'lava');pon(x,-2,z,'lava')}const c=Math.round(19+RV(x,z,13)*12-RV(x+30,z,5)*4);for(let y=c;y<c+5;y++)pon(x,y,z,'infierno')}
 const col=(X,Z,R)=>{for(let x=-R-2;x<=R+2;x++)for(let z=-R-2;z<=R+2;z++)for(let y=-3;y<34;y++){const k=Math.abs(y-11)/14,r=R*(.62+.75*k*k)+(RV((X+x)*3+y,(Z+z)*3-y,4)-.5)*1.6;if(Math.hypot(x,z)<r)pon(X+x,y,Z+z,'infierno')}};col(-19,-17,4);col(23,-24,5);col(15,14,3);col(-24,12,4);col(3,-52,6);col(-40,-38,6);col(38,-6,5);
 // piedra luminosa colgada del techo
 const r=rng(12);for(const[X,Z,Y,n]of[[-7,-9,13,26],[8,-3,14,24],[-13,5,13,20],[1,6,16,16],[14,-14,15,28],[-28,-28,15,30],[10,-34,16,30],[30,2,15,20],[-6,-40,15,34],[5,20,15,20]]){let x=X,y=Y,z=Z;for(let i=0;i<n;i++){pon(x,y,z,'luminosa');const q=r()*6|0;x+=q===0?1:q===1?-1:0;z+=q===2?1:q===3?-1:0;y+=q===4?1:q===5?-1:0;if(Math.abs(x-X)>2)x=X;if(Math.abs(z-Z)>2)z=Z;if(y<Y-1)y=Y+2}for(let k=Y+1;k<30&&!(m.get(X,k,Z)===ID.infierno);k++)pon(X,k,Z,'luminosa')}
 // cascadas de lava
 for(const[X,Z,w]of[[-11,-21,2],[12,-29,3],[-31,-20,2],[27,-13,2],[-3,-46,3],[24,8,1]])for(let a=0;a<w;a++)for(let y=-1;y<32;y++){if(m.get(X+a,y,Z)===ID.infierno&&y>12)break;pon(X+a,y,Z,'lava_x')}
 // la fortaleza: un puente de ladrillo con arcos
 for(let x=-60;x<=60;x++)for(let z=0;z<5;z++){pon(x,10,-40-z,'ladinf');if(z===0||z===4){pon(x,11,-40-z,'ladinf');if((x+60)%4<2)pon(x,12,-40-z,'ladinf')}const k=((x+60)%14)-7;if(Math.abs(k)>=5)for(let y=-3;y<10;y++)pon(x,y,-40-z,'ladinf');else if(Math.abs(k)>=3)pon(x,9,-40-z,'ladinf')}
 for(let x=8;x<=20;x++)for(let z=-46;z<=-36;z++)for(let y=10;y<20;y++){const b=x===8||x===20||z===-46||z===-36;if(b&&!(y>13&&y<16&&(x+z)%3===0))pon(x,y,z,'ladinf')}
 // el portal, encendido
 for(let i=0;i<4;i++)for(let j=0;j<5;j++)pon(PORTAL.x+i,j-1,PORTAL.z,i===0||i===3||j===0||j===4?'obsidiana':'portal_x')}};
