// La aldea con la mansion al final de la calle (mira al norte, hacia la plaza), y el mismo solar vacio, donde al final solo queda la casa de tierra.
import {TERRENO as BASE,MONTON} from './imperio_mapa.js';import {suave as S} from '../motor/mc/mundo.js';
export {MONTON};export const MA={x0:-10,x1:9,z0:44,z1:58},BLO=[];
const alto=(x,z)=>{const b=BASE.alto(x,z);if(z<10||!b)return b;const d=Math.hypot(Math.max(0,Math.abs(x)-17),Math.max(0,z-66));return Math.round(b*S(d/10))};
const solar=(x,z)=>Math.abs(x)<19&&z>30&&z<69;
export const terreno=(con=1)=>({...BASE,alto,arboles:BASE.arboles.filter(([x,z])=>!solar(x,z)).map(a=>a),libre:(x,z)=>BASE.libre(x,z)||(con?Math.abs(x)<13&&z>34&&z<61:Math.abs(x)<4&&z>36&&z<54),construye:(pon,m)=>{BASE.construye(pon,m);for(let x=-1;x<=1;x++)for(let z=28;z<(con?41:40);z++){pon(x,0,z,0);pon(x,-1,z,'camino')}if(!con)return;BLO.length=0;
 const p=(x,y,z,n)=>{pon(x,y,z,n);if(y>=0&&n)BLO.push([x,y,z])},{x0,x1,z0,z1}=MA;for(let x=x0-1;x<=x1+1;x++)for(let z=z0-5;z<=z1+1;z++)for(let y=0;y<6;y++)pon(x,y,z,0);
 for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){const bx=x===x0||x===x1,bz=z===z0||z===z1;p(x,-1,z,(x+z)%2?'cuarzo':'columna');p(x,4,z,(x===-6||x===5)&&(z===48||z===54)||(x===-1||x===0)&&z===51?'luminosa':bx||bz?'oro':'cuarzo');p(x,9,z,(x===-7||x===5||x===-1)&&(z===48||z===54)?'luminosa':bx||bz?'oro':'cuarzo');if(!bx&&!bz)continue;const k=bx?z-z0:x-x0,l=bx?z1-z0:x1-x0,pil=(bx&&bz)||(bx?k%3===0:[3,7,12,16].includes(k));
  for(let y=0;y<9;y++){if(y===4)continue;const puerta=z===z0&&(x===-1||x===0)&&y<2,w=!pil&&(y===1||y===2||y===6||y===7)&&!(z===z0&&x>=-2&&x<=1&&y<4);if(puerta)continue;p(x,y,z,w?(bx?'cristal_z':'cristal_x'):pil?'columna':(z===z0&&y===2&&(x===-1||x===0))?'oro':'cuarzo')}if((x+z)%2===0)p(x,10,z,'oro')}
 // entrada: explanada, columnas y dintel de oro
 for(let x=-6;x<=5;x++)for(let z=z0-3;z<z0;z++)p(x,-1,z,x===-6||x===5||z===z0-3?'oro':'cuarzo');for(const x of[-6,-3,2,5]){for(let y=0;y<6;y++)p(x,y,z0-3,'columna');p(x,6,z0-3,'oro')}for(let x=-6;x<=5;x++)p(x,6,z0-3,'oro');for(const x of[-4,-5,3,4])p(x,5,z0-3,'esccu_'+(x<0?(x===-5?'o':'e'):(x===3?'o':'e')));for(const x of[-2,1])p(x,3,z0-1,'antorcha_n');for(const x of[-9,8])p(x,3,z0-1,'antorcha_n');
 // la patata de oro del tejado
 for(let x=-6;x<=5;x++)for(let y=10;y<=17;y++)for(let z=45;z<=49;z++){const q=Math.hypot((x+.5)/5.2,(y-13.4)/3.3+(x+.5)*.05,(z-47)/2.2);if(q<1)p(x,y,z,'oro')}
 // salon: alfombra, faroles y pedestales
 for(let z=45;z<=57;z++)for(const x of[-1,0])p(x,0,z,'alfombra');for(const[x,z]of[[-9,46],[8,46],[-9,57],[8,57]]){p(x,0,z,'oro');p(x,1,z,'farol')}
 // dormitorio, arriba: cama y bañera de oro
 for(let x=-8;x<=-3;x++){p(x,5,45,'oro');if(x>-8&&x<-3)p(x,6,45,'oro')}for(const x of[-6,-5]){p(x,5,46,'camao_cab');p(x,5,47,'camao_pie')}for(const x of[-8,-3]){p(x,5,46,'oro');p(x,6,46,'farol')}
 for(let x=2;x<=6;x++)for(let z=51;z<=54;z++){const b=x===2||x===6||z===51||z===54;p(x,5,z,b?'oro':'agua')}}});
export const CASITA=[-2,46],HU=[1,1]; // casa de tierra: 4x4, la entrada (sin puerta) al este
export const LADO=[];{const[X,Z]=CASITA;for(let y=0;y<2;y++){for(let z=0;z<4;z++)LADO.push([X,y,Z+z]);for(let x=1;x<4;x++)LADO.push([X+x,y,Z+3]);for(let z=2;z>=0;z--)if(z!==HU[1])LADO.push([X+3,y,Z+z]);for(let x=2;x>0;x--)LADO.push([X+x,y,Z])}for(let z=0;z<4;z++)for(let x=0;x<4;x++)LADO.push([X+x,2,Z+z])}
