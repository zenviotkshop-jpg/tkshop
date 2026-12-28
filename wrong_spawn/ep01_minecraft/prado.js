// El prado donde te despiertas, los arboles, y la casa de tierra.
import {Mundo} from '../motor/mundo.js';import {rng} from '../motor/texturas.js';
const HI={all:'prado',top:'prado',side:'pradol',bottom:'tierra'},TI={all:'tierra'},TR={side:'corteza',top:'anillos',bottom:'anillos',all:'corteza'},HO={all:'roble',cut:1};
const S=k=>{k=Math.max(0,Math.min(1,k));return k*k*(3-2*k)};
const RV=(()=>{const q=rng(77),n=64,a=[...Array(n*n)].map(()=>q()),v=(x,z)=>a[((z%n+n)%n)*n+((x%n+n)%n)];return(x,z,e)=>{x=x/e+300;z=z/e+300;const X=Math.floor(x),Z=Math.floor(z),u=S(x-X),w=S(z-Z);return(v(X,Z)*(1-u)+v(X+1,Z)*u)*(1-w)+(v(X,Z+1)*(1-u)+v(X+1,Z+1)*u)*w}})();
export const alto=(x,z)=>{const d=Math.hypot(x,z);if(d<15)return 0;const a=S((d-15)/16),b=S((d-32)/22);return Math.round(a*(RV(x,z,9)*4.2-.9)+b*(6+RV(x+40,z,14)*11))};
export const LAGO=[-17,-13,6.2]; // x, z, radio
const agua=(x,z)=>Math.hypot(x-LAGO[0],(z-LAGO[1])*1.25)<LAGO[2]+RV(x,z,3)*1.6-.8;
// tronco y copa. quita: bloques de tronco que faltan, contando desde abajo
export const arbol=(m,x,y,z,h=5,sd=1,quita=[])=>{const r=rng(sd*31+3);for(let j=0;j<h;j++)if(!quita.includes(j))m.set(x,y+j,z,TR);for(let j=h-2;j<h+2;j++){const R0=j<h?2:1;for(let a=-R0;a<=R0;a++)for(let b=-R0;b<=R0;b++){if(Math.abs(a)===R0&&Math.abs(b)===R0&&(j===h+1||r()<.55))continue;if(a===0&&b===0&&j<h)continue;m.set(x+a,y+j,z+b,HO)}}};
export const BOSQUE=[];{const r=rng(12);for(let k=0;k<260&&BOSQUE.length<64;k++){const a=r()*6.283,d=17+r()*34,x=Math.round(Math.cos(a)*d),z=Math.round(Math.sin(a)*d);if(agua(x,z)||agua(x+3,z)||agua(x-3,z)||BOSQUE.some(([p,q])=>Math.hypot(p-x,q-z)<4.5))continue;BOSQUE.push([x,z,4+(r()*3|0),k])}}
export function prado({hoyos=[]}={}){const m=new Mundo(116,44,116,-58,-6,-58),r=rng(4),qu=new Set(hoyos.map(h=>h.join()));
 for(let x=-58;x<58;x++)for(let z=-58;z<58;z++){const h=alto(x,z);if(agua(x,z)){m.fill(x,-4,z,x,-3,z,{all:'arena'});m.set(x,-2,z,{all:'agua'});continue}const or=agua(x+1,z)||agua(x-1,z)||agua(x,z+1)||agua(x,z-1);m.fill(x,Math.max(-6,h-6),z,x,h-2,z,TI);if(!qu.has([x,z].join()))m.set(x,h-1,z,or?{all:'arena'}:HI)}
 for(const[x,z,h,s]of BOSQUE)arbol(m,x,alto(x,z),z,h,s);
 // hierba alta y flores
 const F=['#ff5a4d','#ffd23f','#ffffff','#ff8ac4','#8a7dff'];for(let k=0;k<900;k++){const a=r()*6.283,d=2+Math.sqrt(r())*40,x=Math.round(Math.cos(a)*d),z=Math.round(Math.sin(a)*d);if(agua(x,z)||agua(x+1,z)||agua(x,z+1)||agua(x-1,z)||agua(x,z-1)||m.get(x,alto(x,z),z)||qu.has([x,z].join())||(Math.abs(x-6.5)<2&&Math.abs(z+1.5)<2)||(x>-14&&x<-1&&z>-12&&z<3))continue;const y=alto(x,z);if(r()<.72){const g={all:'briznas',cut:1};m.box(x,y,z+.48,x+1,y+1,z+.52,g);m.box(x+.48,y,z,x+.52,y+1,z+1,g)}else flor(m,x+.5,y,z+.5,F[r()*5|0])}
 m.propagar();return m}
export const flor=(m,x,y,z,col)=>{m.box(x-.05,y,z-.05,x+.05,y+.5,z+.05,{all:'follaje',tint:'#58a83e'});m.box(x-.16,y+.42,z-.16,x+.16,y+.68,z+.16,{all:'lana',tint:col});m.box(x-.07,y+.68,z-.07,x+.07,y+.74,z+.07,{all:'lana',tint:'#ffd23f'})};
export const soloArbol=(h,sd,quita)=>{const m=new Mundo(9,14,9,-4,-1,-4);arbol(m,0,0,0,h,sd,quita);m.propagar();return m};
// la casa: 4x4 por fuera, 2x2 por dentro, dos de alto y techo. El hueco de la puerta mira a +z, en x=2
export const PUERTA=[2,3],BLOQUES=[];for(let y=0;y<2;y++){const V=[];for(let x=0;x<4;x++)V.push([x,y,3]);for(let z=2;z>=0;z--)V.push([3,y,z]);for(let x=2;x>=0;x--)V.push([x,y,0]);for(let z=1;z<3;z++)V.push([0,y,z]);BLOQUES.push(...V.filter(([x,,z])=>!(x===PUERTA[0]&&z===PUERTA[1])))}export const PAREDES=BLOQUES.length;for(let z=0;z<4;z++)for(let x=0;x<4;x++)BLOQUES.push([x,2,z]);
export const casa=()=>{const m=new Mundo(8,7,8,-2,-1,-2);BLOQUES.forEach(([x,y,z])=>m.set(x,y,z,TI));m.propagar();return m};
// un bloque suelto, centrado en su sitio
export const bloque=(d,{mitad=.5}={})=>{const m=new Mundo(3,4,3,-1,-2,-1);m.set(0,0,0,d);const g=m.malla();delete g.userData.mundo;g.translate(-mitad,-mitad,-mitad);return g};
export {HI,TI,TR,HO};
