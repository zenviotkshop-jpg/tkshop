// El principio en 2D de todos los videos: el chico se va a dormir y nada mas (o1), y al empezar «woke» (o2) ya esta en el otro mundo. Los planos cuelgan de la voz.
import {AN,AL} from '../motor/rotulos.js';import {cl,L,V,S,sal,ent,tramo,reb} from '../motor/montaje.js';import {TINTA as K,svg,pasa,cam,brazo,mano,luz,cuadritos,acaba} from '../motor/dos_d.js';import {CAMA,VENT,LAMP,PUERTA,enCama,ventana,mesilla,pared,hoja,chico} from '../motor/cuarto.js';
const VZ=window.VOZ,LN=VZ.lineas,ini=(id,n=0)=>LN[id].w[n][1],fin=id=>LN[id].b,suena=(T,id)=>LN[id].w.some(w=>T>=w[1]-.02&&T<w[2]+.03),habla=(T,id,cal='linea',ab='habla')=>suena(T,id)?(Math.sin(T*26)>.1?ab:'o'):cal;
const out=document.getElementById('out').getContext('2d',{willReadFrequently:true});const PL=[],EV=[],plano=(t0,fn)=>PL.push({t0,fn}),ev=(t,n,g=1)=>EV.push([+t.toFixed(3),n,g]);const D=(id,n,a=.08)=>ini(id,n)-a;
let F={};const cuarto=(o={})=>pared(o)+ventana(o)+mesilla(o);
const NOCHE='#5a6fc4',luces=(C,{lamp=1,tinte,pasillo=0}={})=>{const[x,y]=C.p(LAMP[0],LAMP[1]),z=C.z;F.luz={velo:lamp?'rgba(40,70,190,.05)':'rgba(26,40,160,.30)',tinte:tinte||(lamp?'#bcc6f4':'#7f8edc'),focos:[...(lamp?[[x,y,900*z,'rgba(255,214,140,.75)']]:[]),...(pasillo?[[...C.p(PUERTA[0],560),760*z,`rgba(255,200,120,${.8*pasillo})`]]:[]),...(lamp?[]:[[...C.p(VENT[0]-120,VENT[1]+260),900*z,'rgba(110,140,255,.40)']])],brillos:lamp?[[x,y,330*z,'rgba(255,220,140,.45)']]:[[...C.p(VENT[0]+62,VENT[1]-88),300*z,'rgba(200,216,255,.55)']]}};
const DUERME=(t,k,o={})=>chico({dy:16+6*Math.sin(t*2.2),c:{boca:k>=1?'o':'sonrisa',parp:k<.5?.45:1,ant:k,...o}});
// ===== El chico se va a dormir, y ya esta =====
const A=D('o1',2,.10),B=D('o1',4,.06),C0=fin('o1')+.04,C1=fin('o1')+.52,TF=ini('o2',1)-.10,APAGA=ini('o1',3)+.02;
// bosteza y se estira
plano(0,(t,u,d,T)=>{const k=S(tramo(t,0,.32)),C=cam(L(985,965,u),L(560,585,u),L(1.12,1.30,S(u))),b=Math.sin(t*9)*3;F.svg=C.g(cuarto({t})+chico({manos:false,dy:-10*k,gi:-3*k,c:{boca:'o',miraX:0,miraY:-6,parp:L(.45,1,k)},detras:brazo([[-280,430],[-470,300],[-400,40-70*k+b]],{g:15,a:92})+mano(-398,14-70*k+b,-12,{g:15,e:1.25})+brazo([[280,430],[470,300],[400,40-70*k-b]],{g:15,a:92})+mano(398,14-70*k-b,12,{g:15,e:1.25,s:-1})}));luces(C)});ev(.03,'bostezo',1);
// apaga la lampara
plano(A,(t,u,d,T)=>{const on=T<APAGA,k=S(tramo(t,0,APAGA-A)),C=cam(L(1090,1100,u),580,L(1.18,1.26,u));const hx=L(420,690,k),hy=L(330,96,k)+(on?0:20*Math.exp(-(T-APAGA)*12));F.svg=C.g(cuarto({t,on})+chico({manos:false,gi:4*k,c:{boca:'sonrisa',miraX:22,miraY:-2,parp:.42},encima:mano(-176,426,0,{g:15,e:1.1})+brazo([[300,470],[520,470],[hx,hy+20]],{g:15,a:92})+mano(hx,hy,-20,{g:15,e:1.15})}));luces(C,{lamp:on})});ev(APAGA,'clic',1.1);
// se baja el antifaz y se queda frito
plano(B,(t,u,d,T)=>{const k=reb(tramo(t,.10,.36)),C=cam(960,L(560,575,u),L(1.55,1.74,S(u)));F.svg=C.g(cuarto({t,on:0})+DUERME(t,Math.min(1.08,k)));luces(C,{lamp:0});F.z=t>.40?[C,t-.40]:null});ev(B+.12,'goma',1);
// la luna se vuelve cuadrada
plano(C0,(t,u,d,T)=>{const sq=reb(tramo(t,.16,.38)),C=cam(L(1636,1650,u),L(300,280,u),L(2.35,2.62,S(u)));F.svg=C.g(cuarto({t,on:0,cuad:Math.min(1.1,sq)}));luces(C,{lamp:0,tinte:'#8a98e2'})});ev(C0+.18,'cuadrado',1);
// y el cuarto se hace cubos
plano(C1,(t,u,d,T)=>{const q=u,C=cam(960,L(560,585,q),L(1.15,2.7,ent(q)),L(0,5,ent(q)));F.svg=C.g(cuarto({t,on:0,cuad:1})+DUERME(t,1));luces(C,{lamp:0,tinte:'#96a4ea'});F.cuad=[8,14,22,34,50,72,100,140][Math.min(7,Math.floor(q*8.2))];F.neg=0;F.blan=S(tramo(q,.80,1));F.temb=q*14});ev(C1,'pixeles',1);
window.TF=TF;
PL.sort((a,b)=>a.t0-b.t0);PL.forEach((p,i)=>p.t1=PL[i+1]?.t0??window.TF);window.T0=0;window.DUR=window.TF;window.PLANOS=PL.map(p=>[p.t0,p.t1]);window.EVENTOS=EV.sort((a,b)=>a[0]-b[0]);
window.pinta=async T=>{const p=PL.find(p=>T>=p.t0&&T<p.t1)||PL.at(-1),t=T-p.t0,d=p.t1-p.t0;F={};p.fn(t,cl(t/d),d,T);out.save();out.setTransform(1,0,0,1,0,0);out.fillStyle='#120a22';out.fillRect(0,0,AN,AL);if(F.temb)out.translate(Math.sin(T*80)*F.temb,Math.cos(T*70)*F.temb);await pasa(out,svg(F.svg));
 if(F.luz)luz(out,F.luz);
 if(F.z){const[C,q]=F.z;out.save();out.font='400 90px Gochi';out.fillStyle='#e8f0ff';out.strokeStyle=K;out.lineWidth=12;out.lineJoin='round';for(let i=0;i<3;i++){const a=q-i*.32;if(a<0)continue;const[x,y]=C.p(1085+i*34,470-i*46);out.save();out.translate(x+Math.sin(q*3+i)*8,y-a*18);out.scale(.7+i*.3,.7+i*.3);out.strokeText('Z',0,0);out.fillText('Z',0,0);out.restore()}out.restore()}
 out.restore();if(F.cuad)cuadritos(out,F.cuad);acaba(out,T,{vin:F.vin??.62});if(F.blan){out.fillStyle=`rgba(255,250,235,${F.blan*.9})`;out.fillRect(0,0,AN,AL)}if(F.neg){out.fillStyle=`rgba(18,10,34,${F.neg})`;out.fillRect(0,0,AN,AL)}};
window.listo=(async()=>{await Promise.all([document.fonts.load('800 40px Baloo'),document.fonts.load('400 40px Dela'),document.fonts.load('400 40px Gochi')]);await window.pinta(0);return true})();
