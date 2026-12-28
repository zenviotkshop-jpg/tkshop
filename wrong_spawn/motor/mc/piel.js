// La piel del chico, 64x64, como la de cualquier jugador: pijama de rayas, antifaz en la frente, el boli de su madre en el bolsillo y tinta en la mano.
import {rng} from '../azar.js';
export const pielChico=()=>{const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d'),r=rng(5);const px=(x,y,h,v=.06)=>{const n=parseInt(h.slice(1),16),k=1+(r()-.5)*2*v;q.fillStyle=`rgb(${[n>>16,n>>8&255,n&255].map(e=>Math.max(0,Math.min(255,e*k|0))).join()})`;q.fillRect(x,y,1,1)},re=(x,y,w,h,f,v)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=typeof f==='function'?f(i,j):f;if(k)px(x+i,y+j,k,v)}};
 const PE='#6a4128',PO='#54321d',CA='#e0a785',CO='#c98d6b',BL='#e4ecf8',BS='#c4d2ea',AZ='#4f9be6',AS='#3f82c8',VI='#6b46d8',VO='#5233b0';
 // cabeza: arriba, abajo, derecha, frente, izquierda, detras
 re(8,0,8,8,()=>r()<.3?PO:PE);re(16,0,8,8,CO);const lado=(m)=>(i,j)=>{const x=m?7-i:i;return j<3||(j<5&&x<6)||(j<7&&x<4)?(r()<.3?PO:PE):(j===4&&x===5||j===5&&x===5?CO:CA)};re(0,8,8,8,lado(0));re(16,8,8,8,lado(1));re(24,8,8,8,(i,j)=>j<7?(r()<.3?PO:PE):CO);
 re(8,8,8,8,(i,j)=>j<2||(j===2&&(i<2||i>5||i===3))||(j===3&&(i===0||i===7))?(r()<.3?PO:PE):CA,.04);px(9,12,'#ffffff',0);px(10,12,'#3a5fc4',0);px(13,12,'#3a5fc4',0);px(14,12,'#ffffff',0);px(11,13,CO,.02);px(12,13,CO,.02);re(10,14,4,1,'#6e3428',.03);px(9,13,'#e89a86',.02);px(14,13,'#e89a86',.02);
 // segunda capa de la cabeza: el antifaz y los mechones
 for(const[x,w]of[[32,8],[40,8],[48,8],[56,8]])re(x,9,w,2,(i,j)=>x===40?(j?VO:VI):(j===0?VO:VI),.05);px(41,10,'#efe9ff',0);px(42,10,'#efe9ff',0);px(45,10,'#efe9ff',0);px(46,10,'#efe9ff',0);re(40,0,8,8,(i,j)=>((i*7+j*5)%4===0||(i+j)%5===0)?PE:null);for(const[x,m]of[[40,[1,0,1,1,0,1,0,1]],[32,[1,1,0,1,0,1,1,0]],[48,[0,1,1,0,1,0,1,1]],[56,[1,0,1,0,1,1,0,1]]])m.forEach((e,i)=>e&&px(x+i,8,PE));
 // cuerpo de rayas
 const ra=(i,j)=>i%2?(j%5===4?AS:AZ):(j%5===4?BS:BL);const cu=(x,w,h,o=0)=>re(x,20,w,h,(i,j)=>ra(i+o,j),.03);cu(16,4,12);cu(20,8,12);cu(28,4,12);cu(32,8,12);re(20,16,8,4,BL,.03);re(28,16,8,4,AZ,.03);
 re(20,20,8,1,(i)=>i===3||i===4?CA:'#f6f9ff',.02);px(22,21,'#f6f9ff',0);px(25,21,'#f6f9ff',0);for(const j of[22,25,28])px(23,j,'#f0c23a',0);re(25,23,2,3,'#f2f6ff',.01);px(26,21,'#f0c23a',0);px(26,22,'#ec5f8f',0);px(26,23,'#ec5f8f',0);
 // brazos: manga y mano
 const br=(x,y,tinta)=>{re(x+4,y,4,4,(i)=>ra(i,0),.03);re(x+8,y,4,4,CO,.03);re(x,y+4,16,12,(i,j)=>j<8?ra(i,j):j===8?AS:(j===11?CO:CA),.035);if(tinta){for(const[a,b]of[[4,9],[5,10],[6,9],[7,10],[8,9],[9,10]])px(x+a,y+4+b,'#2f4fb0',.05)}};br(40,16,0);br(32,48,1);
 const pi=(x,y)=>{re(x+4,y,4,4,(i)=>ra(i,0),.03);re(x+8,y,4,4,CO,.03);re(x,y+4,16,12,(i,j)=>j<9?ra(i,j):j===9?AS:(j===11&&i%2?CO:CA),.035)};pi(0,16);pi(16,48);return c};
