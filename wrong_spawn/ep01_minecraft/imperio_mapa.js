// La aldea el dia 17: la calle de las tiendas (al sur de la plaza, sin farolas), el portal al Nether y sitio para el monton de diamantes.
import {TERRENO as BASE} from './puesto_mapa.js';
export const PORTAL={x:-14,z:-18},MONTON=[-22,-16];
export const TERRENO={...BASE,libre:(x,z)=>BASE.libre(x,z)||(Math.abs(x)<7&&z>5&&z<32)||(x>-17&&x<-7&&z>-21&&z<-10)||(Math.abs(x-MONTON[0])<8&&Math.abs(z-MONTON[1])<8)||(z>-15&&z<-6&&x>-7),arboles:BASE.arboles.filter(([x,z])=>Math.hypot(x-MONTON[0],z-MONTON[1])>9),construye:(pon,m)=>{BASE.construye(pon,m);
 for(const[x,z]of[[-5,14],[5,18],[5,30],[-5,30],[5,-13],[-5,-16]])for(let y=0;y<4;y++)for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])pon(x+a,y,z+b,0);}};
