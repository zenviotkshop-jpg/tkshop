// Lo que comparten la foto de perfil y el banner
import * as THREE from 'three';import * as P from '../motor/personajes.js';
// sonrisa grande, pintada en el hocico despues de cara(); h = hocico, o = nariz
export function feliz(p,h='#6ceabb',o='#1c6b4d'){const g=p.hocico.userData.reg.f;p.at.pinta(...g,c=>{P.ruido(c,g[1],g[2],h,.04);const n='#3a0d14';P.R(c,o,3,0,2,1);P.R(c,o,9,0,2,1);P.R(c,n,3,2,1,2);P.R(c,n,10,2,1,2);P.R(c,'#fff',4,3,6,1);P.R(c,n,4,4,6,1);P.R(c,n,5,5,4,1);P.R(c,'#ff6b80',6,4,2,1);P.R(c,'#ff8a9a',6,5,2,1)});p._k=null}
// caparazon para retratos: el mismo dibujo que lleva a la espalda, mas ancho y redondeado, para que se lea de frente
const placa=(L,A,B,C)=>(c,w,h,f)=>{P.ruido(c,w,h,B,.09);if(f!=='f')return P.ruido(c,w,h,A,.09);P.R(c,L,0,0,w,1);P.R(c,L,0,0,1,h);P.R(c,L,w-1,0,1,h);P.R(c,L,0,h-1,w,1);for(let x=(w/2|0)%9;x<w;x+=9){P.R(c,L,x,0,2,h);P.R(c,C,x+3,2,3,1)}for(let y=9;y<h;y+=9){P.R(c,L,0,y,w,2);for(let x=(w/2|0)%9;x<w;x+=9)P.R(c,C,x+3,y+3,3,1)}};
export function caparazonGrande(p,[L,A,B,C]=['#5f3417','#a4642f','#c98343','#e8ab66']){const g=new THREE.Group();[[23,11,-4.2],[20,16,-3.6],[15.5,19.5,-3]].forEach(([w,h,z])=>g.add(p.K([w,h,3],[-w/2,5.6-h/2,z-3],placa(L,A,B,C))));p.torso.add(g);return g}
