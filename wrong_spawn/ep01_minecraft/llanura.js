// La llanura donde te despiertas: hierba, robles y abedules como los del juego, una charca y colinas al fondo. Y la casa de tierra, bloque a bloque.
import {RV,suave as S} from '../motor/mc/mundo.js';import {rng} from '../motor/azar.js';
export const ARB=[6,-2],ARB2=[-1,-13],CASA=[-9,-8],LAGO=[-20,5,5.5];
const agua=(x,z)=>{const d=Math.hypot(x-LAGO[0],(z-LAGO[1])*1.2)-(LAGO[2]+RV(x,z,3)*2.4-1.2);return d<-1.6?2:d<0?1:0};
const alto=(x,z)=>{const d=Math.hypot(x+1,z);if(d<20||Math.hypot(x-LAGO[0],z-LAGO[1])<12)return 0;const a=S((d-20)/22),b=S((d-44)/40);return Math.max(0,Math.round(a*(RV(x,z,13)*4.4-1.2)+b*(RV(x+40,z,24)*17-2)))};
const arboles=[[...ARB,6,3,'roble'],[...ARB2,5,8,'roble']];{const r=rng(21);for(let k=0;k<1500&&arboles.length<210;k++){const a=r()*6.283,d=19+Math.sqrt(r())*88,x=Math.round(Math.cos(a)*d),z=Math.round(Math.sin(a)*d),f=RV(x+20,z+70,20);if(Math.abs(x)>107||Math.abs(z)>107||agua(x,z)||agua(x+3,z)||agua(x-3,z)||agua(x,z+3)||agua(x,z-3)||r()>(f>.5?1:.16)||arboles.some(([p,q])=>Math.hypot(p-x,q-z)<3.6))continue;arboles.push([x,z,4+(r()*3|0),k,r()<.12?'abedul':'roble'])}}
export const TERRENO={alto,agua,arboles,libre:(x,z)=>(Math.abs(x-6)<2&&Math.abs(z+1.5)<3)||(x>=-13&&x<=-4&&z>=-13&&z<=7)||(x>=0&&x<=8&&z>=-7&&z<=0)||(x>-4&&x<6&&z>0&&z<12)};
// 4x4 por fuera, 2x2 por dentro, dos de alto y techo. El hueco de la puerta mira a +z
export const PUERTA=[2,3],BLOQUES=[];for(let y=0;y<2;y++){const V=[];for(let x=0;x<4;x++)V.push([x,y,3]);for(let z=2;z>=0;z--)V.push([3,y,z]);for(let x=2;x>=0;x--)V.push([x,y,0]);for(let z=1;z<3;z++)V.push([0,y,z]);BLOQUES.push(...V.filter(([x,,z])=>!(x===PUERTA[0]&&z===PUERTA[1])))}export const PAREDES=BLOQUES.length;for(let z=0;z<4;z++)for(let x=0;x<4;x++)BLOQUES.push([x,2,z]);
export const casa=(n=BLOQUES.length)=>{const e={};for(let i=0;i<n;i++){const[x,y,z]=BLOQUES[i];e[[CASA[0]+x,y,CASA[1]+z].join()]='tierra'}return e};
