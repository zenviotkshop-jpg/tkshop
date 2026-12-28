// La aldea del dia 3 en adelante: el huertecito de Norm, sin plantar (ahi va el campo de patatas), el sotano del clerigo con los cascos, el sitio del puesto y el horno viejo.
import {TERRENO as BASE} from './aldea_mapa.js';import {rng} from '../motor/azar.js';
export const HOYO=[7,-22],CAMPO={x:[6,7,8,9,11,12,13,14],z:[-26,-25,-24,-23,-22,-21,-20,-19,-18,-17],agua:10},PUESTO={x:-2,z:-17,n:4},HORNO=[-6,-25],JR=[4,-20];
// el sotano: 14 columnas x 3 filas de marcos en la pared del norte; 41 cascos y un hueco, el ultimo de la fila de en medio
export const SOT={x:8,z:-36,y:-8,w:14,d:7,h:4};const TIPOS=['casco_h','casco_c','casco_h','casco_m','casco_h','casco_o','casco_c','casco_h','casco_d','casco_m'];
export const CASCOS=[];{const r=rng(41);for(let i=0;i<SOT.w;i++)for(let j=0;j<3;j++){if(i===SOT.w-1&&j===1)continue;CASCOS.push([SOT.x+i,SOT.y+1+j,i===9&&j===1?'casco_t':TIPOS[r()*TIPOS.length|0],(r()-.5)*.5])}}
export const HUECO=[SOT.x+SOT.w-1+.5,SOT.y+2.5,SOT.z+.06];
export const TERRENO={...BASE,libre:(x,z)=>BASE.libre(x,z)||(x>4&&x<16&&z>-31&&z<-15)||(x>-4&&x<4&&z>-23&&z<-12),construye:(pon,m)=>{BASE.construye(pon,m);
 for(let x=5;x<=15;x++)for(let z=-30;z<=-15;z++){pon(x,0,z,0);pon(x,1,z,0);pon(x,-1,z,'cesped');pon(x,-2,z,'tierra')}
 const{x:X,z:Zs,y:Y,w,d,h}=SOT;for(let x=-1;x<=w;x++)for(let z=-1;z<=d;z++)for(let y=-1;y<=h;y++){const b=x<0||x===w||z<0||z===d||y<0||y===h;pon(X+x,Y+y,Zs+z,!b?0:y<0?'empedrado':z<0&&x>=0&&x<w&&y<h?(y===0?'ladrillo':'oscuro'):(x*5+y*3+z*7)%9===0?'musgo':'ladrillo')}
 for(let i=0;i<w;i++)for(let j=1;j<4;j++)pon(X+i,Y+j,Zs,'marco_n');for(const i of[1,5,9])pon(X+i,Y,Zs,'farol');for(const i of[2,7,11])pon(X+i,Y+2,Zs+d-1,'antorcha_n');for(let i=3;i<6;i++)for(let j=0;j<3;j++)pon(X+i,Y+j,Zs+d-1,'libros');for(let j=0;j<4;j++){pon(X+9,Y+j,Zs+d-1,'libros');pon(X+8,Y+j,Zs+d-1,'libros')}pon(X+w-1,Y+2,Zs+3,'antorcha_o');
 pon(HORNO[0],0,HORNO[1],'horno_s');pon(HORNO[0],-1,HORNO[1],'empedrado');pon(HORNO[0]-1,0,HORNO[1],'musgo');for(const[x,z]of[[-1,1],[1,1],[2,0]])if(!m.get(HORNO[0]+x,0,HORNO[1]+z))pon(HORNO[0]+x,0,HORNO[1]+z,'hierba')}};
