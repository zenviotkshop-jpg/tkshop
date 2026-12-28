// La aldea: llegar, que nadie quiera nada con un extraño en pijama, la segunda noche, Norm y el clerigo. rueda(1) llega hasta «and it has wings»; rueda(2) sigue tras el dragon. Los planos cuelgan de la voz.
import {juego} from '../motor/mc/juego.js';import {TERRENO,CASAS,puertaDe,CAMPANA} from './aldea_mapa.js';import {cl,L,V,S,sal,ent,tramo,reb} from '../motor/montaje.js';import {rng} from '../motor/azar.js';
const PI=Math.PI,sin=Math.sin,cos=Math.cos,mirar=(x,z,X,Zz)=>Math.atan2(X-x,Zz-z),SU=-1/16;
export const rueda=async parte=>{const J=await juego(TERRENO),{campana,B,T:TX,M,H,Z,yo,bicho,ini,fin,libre,primera,pieza,objeto,lleva,puerta,humea,plano,ev,VZ}=J;const D=(id,n,a=.08)=>ini(id,n)-a,tit=(x,q,o)=>Z.hud.push(c=>H.titulo(c,x,q,o)),dice=(x,o)=>Z.hud.push(c=>H.subt(c,x,o));
// ---- reparto ----
const al=o=>bicho(M.modelos.aldeano,TX['ald_'+o],{esc:.9375}),NO=al('nitwit'),CA=al('butcher'),CL=al('cleric'),GR=al('farmer'),LI=al('librarian'),PA=al('shepherd'),HE=al('weaponsmith'),MA=al('cartographer'),FL=al('fletcher'),VEC=[GR,LI,PA,HE,MA,FL],ZO=[...Array(7)].map(()=>bicho(M.modelos.zombi,TX.zombi,{esc:.9375})),CR=bicho(M.modelos.creeper,TX.creeper),EN=bicho(M.modelos.enderman,TX.enderman);
const chico=(x,y,z,ry,T,o={})=>B.humano(yo.en(x,y,z,ry),{T,...o}),vil=(b,x,z,ry,o={},y=SU)=>B.aldeano(b.en(x,y,z,ry),o),zom=(i,x,z,ry,T,o={})=>B.zombi(ZO[i].en(x,0,z,ry),{T:T+i*1.7,...o}),alt=(x,z)=>TERRENO.alto(Math.floor(x),Math.floor(z)),suelo=(x,z)=>L(alt(x,z-.12),alt(x,z+.12),.5);
const NC=CASAS.norm,PT=puertaDe('norm'),COGE=ini('b17',1)+.05,PRECIO=ini('k5',2)-.05;
const mia=T=>{Object.assign(Z.pan,{inv:[null,T>=COGE&&T<ini('b19')+.25?['patata',1]:null],vida:20,hambre:Math.round(L(1,1,0)),golpe:false,sel:1,salto:T>=COGE&&T<COGE+.25?[1,(T-COGE)/.25]:null});Z.nubes=(T-20)*.6;const w=CAMP.filter(t=>T>=t).at(-1),q=T-w;campana(CAMPANA[0],0,CAMPANA[1],w!=null?Math.sin(q*9)*.75*Math.exp(-q*1.6):0)};const CAMP=[D('c15')+.15,D('c18',3)+.1,D('c18',3)+.75,D('c18',3)+1.35];
const hoy=(h=6200)=>{Z.hora=h},cierra=()=>{},gente=(T,s=0)=>{vil(GR,18.5,6.2,.3+.3*sin(T),{f:T*3,a:.3});vil(LI,-4.5,-3.5+sin(T*.4+s),.2+sin(T*.6),{f:T*4,a:.4});vil(PA,4.6,-6,-1.2,{cab:[0,.3*sin(T*1.3),0]});vil(HE,1.5+sin(T*.35),6.5,1.4,{f:T*4,a:.35});vil(MA,-4.2,16,PI*.9,{f:T*4,a:.35});vil(FL,3.6,20,-.4,{cab:[0,.2*sin(T),0]})};
if(parte===1){
// ===== La aldea, detras de la colina =====
{const A1=D('c14',9,.06),A2=D('c14',12),A3=D('c15'),A4=D('c15',2),A5=D('c15',3),A6=D('c15',4),A7=ini('c15',6)-.10,A8=D('c16');
plano(A1,(t,u,d,T)=>{hoy();const z=L(61.5,57.2,sal(u)*.4+u*.6),y=suelo(.5,z);chico(.5,y,z,PI,T,{f:z*4,a:.9*(1-S(tramo(u,.75,1))),cab:[-.1,0,0]});libre([1.8,alt(.5,53)+.75,L(53.6,53.2,u)],[.45,L(alt(.5,60)+1.2,y+1.35,u),z],60)});for(let i=0;i<4;i++)ev(A1+.05+i*.25,'paso_hierba',.9);
plano(A2,(t,u,d,T)=>{hoy();gente(T);const y=alt(.5,56);chico(.5,y,56.6,PI,T,{cab:[0,.12*sin(t*3),0]});const k=S(cl(t/(d*.95)));libre(V([1.5,y+1.9,59.2],[2.6,y+7.6,63.5],k),V([.2,y+1.2,50],[0,1.2,14],k),L(56,60,k))});ev(A2+.02,'aldea',1);
plano(A3,(t,u,d,T)=>{hoy();gente(T);libre(V([15,13,36],[11,10.5,29],S(u)),V([-1,1.5,3],[-1,1,1],u),62)});ev(A3+.15,'campana',.9);
plano(A4,(t,u,d,T)=>{hoy();gente(T);libre(V([-1.6,1.5,18.5],[-1.4,1.6,16.6],u),[-9,2.6,8.5],66)});
plano(A5,(t,u,d,T)=>{hoy();vil(GR,20.5,6.0,.1,{cab:[.25,0,0]});libre(V([22.6,1.2,16.6],[22.2,1.3,16.0],u),[19.6,.4,8.4],58)});
plano(A6,(t,u,d,T)=>{hoy();gente(T);vil(HE,1.0,7.4,PI,{});const z=L(12.4,10.0,u);primera([1.0,SU,z],[1.0,1.35,7.4],{d:z*.6,k:.06,sinMano:0,fov:66,sinMira:1})});ev(A6+.1,'paso_tierra',.8);ev(A6+.4,'paso_tierra',.8);
const cara=(T,k,no=0)=>{gente(T);vil(HE,1.0,7.4,L(PI,0,S(cl(k))),{cab:[no,0,0]})};
plano(A7,(t,u,d,T)=>{hoy();cara(T,t/.28);primera([1.0,SU,L(9.8,9.3,u)],[1.0,1.5,7.4],{fov:L(56,48,sal(u)),sinMano:1,sinMira:1})});ev(A7+.10,'susto',.7);
plano(A8,(t,u,d,T)=>{hoy();const q=fin('c16')+.10-A8,h=S(tramo(t,q,q+.15))-S(tramo(t,q+.4,q+.6));cara(T,1,.0+.22*h);libre(V([1.0,1.62,9.05],[1.0,1.60,8.62],S(u)),[1.0,1.56,7.4],38);if(t>q)dice('Hrmm.')});ev(fin('c16')+.10,'hrmm',1.1)}
// ===== El carnicero =====
{const B1=D('b14'),B2=D('b14',4),B3=D('k1',0,.06),B4=D('b15'),B5=D('b15',2,.05),B6=D('k2',0,.05),B7=fin('k2')+.06;const X=-6.05,ZZ=10.5,CX=-4.35,abre='s';const ab=()=>{hoy(7400);puerta(-7,0,10,abre)},ent2=(T,o={})=>vil(CA,X,ZZ,PI/2,o,0);
plano(B1,(t,u,d,T)=>{ab();ent2(T,{cab:[0,.05*sin(t*2),0]});chico(CX,SU,ZZ,-PI/2,T,{cab:[-.05,0,.05*sin(t*8)],bd:t<.9?[-2.75,0,-.25+.38*sin(t*16)]:undefined});libre(V([-3.7,1.55,13.9],[-3.95,1.5,13.4],u),[-5.25,1.2,10.4],56);dice("Hi! I'm really hungry.")});
plano(B2,(t,u,d,T)=>{ab();ent2(T);chico(CX,SU,ZZ,-PI/2,T,{cab:[-.05,.08*sin(t*5),0]});libre(V([-5.75,1.62,11.55],[-5.6,1.6,11.4],u),[CX,1.42,10.5],50);dice('How much is dinner?')});
plano(B3,(t,u,d,T)=>{ab();ent2(T,{cab:[.05+.10*S(tramo(t,.1,.25))-.1*S(tramo(t,.4,.6)),0,0]});lleva(CA,'filete',{e:.6});libre(V([-4.0,1.55,10.2],[-4.25,1.55,10.25],u),[X,1.42,ZZ],46);dice('One diamond.')});ev(B3+.02,'hrmm2',.35);
plano(B4,(t,u,d,T)=>{ab();ent2(T);chico(CX,SU,ZZ,-PI/2,T,{cab:[.42*S(tramo(t,.1,.35)),.08*sin(t*6),0],bd:[-1.0,0,.45],bi:[-1.0,0,-.45]});libre(V([-5.8,1.5,11.4],[-5.7,1.45,11.2],u),[CX,1.25,10.5],52);dice("I've got...")});
plano(B5,(t,u,d,T)=>{ab();ent2(T);chico(CX,SU,ZZ,-PI/2,T,{cab:[-.08,0,.14*S(tramo(t,.1,.3))],bd:[-.55,0,-.75],bi:[-.55,0,.75]});libre(V([-4.9,1.5,7.5],[-4.95,1.45,7.9],u),[-5.15,1.15,10.5],54);dice('...pajamas?')});
plano(B6,(t,u,d,T)=>{ab();const g=reb(tramo(t,0,.18));B.aldeano(CA.en(X+.12*g,0,ZZ,PI/2),{cab:[.12+.05*sin(t*40),0,0]});libre([L(-4.4,-4.75,g),1.58,10.3],[X,1.45,ZZ],L(50,42,g),.05*sin(t*45)*(1-u));dice('GET OUT!',{s:10})});ev(B6,'hrmm_no',.45);
plano(B7,(t,u,d,T)=>{hoy(7400);const c=t>.07;if(!c){ab();ent2(T)}else puerta(-7,0,10,'e');const g=c?Math.exp(-(t-.07)*14)*.05:0;primera([-4.7,SU,10.5],[-7,1.3+g*sin(t*90),10.5],{fov:62,sinMano:1,sinMira:1,rz:g*sin(t*70)})});ev(B7+.07,'portazo',1.2)}
// ===== Puerta tras puerta =====
{const P=[['c17',0,'biblio',LI],['c17',2,'sastre',PA],['c17',4,'granja',GR]],C1=D('c17',5,.06),C2=D('c17',8);
P.forEach(([id,n,casa,b],i)=>{const[x,,z]=puertaDe(casa),l=CASAS[casa].puerta[0],s=l==='e'?1:-1,t0=ini(id,n)-.06,sl=.24;plano(t0,(t,u,d,T)=>{hoy(9000+i*700);const X=x+.5,Zc=z+.5;if(t<sl){puerta(x,0,z,l==='e'?'s':'n');vil(b,X,Zc,s*PI/2,{no:1},0);b.h.head.rotation.x=.05}else puerta(x,0,z,l);const g=t>sl?Math.exp(-(t-sl)*14)*.05:0;primera([X+s*L(2.0,1.9,u),SU,Zc+.1],[X,1.35+g*sin(t*90),Zc],{fov:64,sinMano:1,sinMira:1,rz:g*sin(t*70)})});ev(t0+sl,'portazo',1.0)});
plano(C1,(t,u,d,T)=>{hoy(11300);const z=L(17.0,14.4,u);chico(.2,SU,z,PI,T,{f:z*3.4,a:.55,cab:[.55,0,0]});vil(HE,-3.6,12.6,mirar(-3.6,12.6,.2,z),{});vil(FL,3.7,13.4,mirar(3.7,13.4,.2,z),{});vil(MA,4.4,9.0,mirar(4.4,9,.2,z),{});libre([1.0,1.35,z-4.3],[.1,1.2,z],58)});for(let i=0;i<4;i++)ev(C1+.05+i*.33,'paso_tierra',.8);
plano(C2,(t,u,d,T)=>{hoy(11500);chico(.2,SU,14.2,PI,T,{cab:[.55,0,0],f:0});[[HE,-1.5,12.6],[FL,1.9,12.4],[MA,.2,11.3]].forEach(([b,x,z],i)=>vil(b,x,z,mirar(x,z,.2,14.2),{no:t>.15+i*.07?1:0}));libre(V([.9,1.75,16.9],[.8,1.7,16.4],u),[.15,1.35,12.6],58)});ev(C2+.15,'hrmm_no',1);ev(C2+.42,'hrmm_no2',.9)}
// ===== Se va el sol, otra vez =====
{const E1=D('c18'),E2=D('c18',3),E3=D('c18',8,.06),E4=D('b16'),E5=D('b16',4,.06),E6=D('c19'),E7=D('c19',4),E8=ini('c19',7)-.10,E9=fin('c19')+.12;
plano(E1,(t,u,d,T)=>{hoy(12100);chico(-3.1,SU,.6,.5,T,{cab:[.45-.5*S(tramo(t,.45,.7)),.3*S(tramo(t,.5,.8)),0]});libre(V([-1.7,1.6,3.6],[-1.9,1.55,3.2],u),[-3.0,1.2,.5],56)});
plano(E2,(t,u,d,T)=>{const k=S(u);Z.hora=L(12500,13750,k);Z.nubes=-10+t*14;[[HE,-3,9,-6.4,10.4],[FL,3,17,6.2,11],[MA,2,24,7.4,23.4],[LI,-2,4,-6.6,-6.8]].forEach(([b,x,z,X,Q])=>{vil(b,L(x,X,u),L(z,Q,u),mirar(x,z,X,Q),{f:t*16,a:.8})});libre(V([6.5,6.4,33],[4.5,7.4,34],k),V([-6,3.5,0],[-9,4.6,0],k),64)});ev(E2+.1,'campana',1);ev(E2+.75,'campana',.9);ev(E2+1.35,'campana',.8);
const acecho=(T,k,q=1)=>{[[-3.2,31],[-1.2,33],[1.2,31.6],[3.4,33.4],[0,35.4]].forEach(([x,z],i)=>zom(i,x,z-k*3,PI,T,{f:T*4+i,a:.5*q}))};
plano(E3,(t,u,d,T)=>{Z.hora=14300;acecho(T,u*.35);B.cuadrupedo(CR.en(-4.8,0,29.4,PI-.2),{});libre(V([.8,1.2,21.0],[.7,1.25,21.6],u),[-.2,1.5,33],46)});ev(E3+.1,'zombi1',.8);
plano(E4,(t,u,d,T)=>{Z.hora=14300;acecho(T,.4);chico(.2,SU,18.2,PI-.0,T,{cab:[0,.5*sin(t*13),0],bd:[-.9,0,-.35+.3*sin(t*20)],bi:[-.9,0,.35-.3*sin(t*20)]});yo.g.rotation.y=L(0,PI,S(tramo(t,.55,.8)));libre(V([.7,1.7,15.2],[.6,1.65,15.4],u),[.15,1.4,19],58);dice('No. No, no, no!')});
plano(E5,(t,u,d,T)=>{Z.hora=14300;const z=L(6,-1.5,u);chico(3.4,SU,z,PI,T,{f:z*4,a:1.1,cab:[-.05,.4*sin(t*9),0]});[0,1,2].forEach(i=>zom(i,2.4+i*1.1,z+5.2+i*.7,PI,T,{f:z*4+i,a:.9}));libre([3.9,1.5,z-3.8],[3.3,1.3,z],66);dice('Not again!')});for(let i=0;i<5;i++)ev(E5+.03+i*.18,'paso_tierra',1);ev(E5+.25,'zombi2',.7);
plano(E6,(t,u,d,T)=>{Z.hora=14600;const z=L(-7.0,-13.5,u);chico(0,SU,z,PI,T,{f:z*4,a:1.1});libre([.9,2.0,z+3.6],[-.1,1.35,z-6],66)});for(let i=0;i<7;i++)ev(E6+.03+i*.2,'paso_tierra',.9);
plano(E7,(t,u,d,T)=>{Z.hora=14700;const z=L(-14.5,-18.4,sal(u));chico(.2,SU,z,PI,T,{f:z*4,a:1-S(u)});libre(V([3.6,2.2,-11.5],[3.0,2.1,-12.6],u),[-.3,1.7,-25],56)});
const norma=(T,o={},y=0)=>vil(NO,.5,PT[2]+.45,0,o,y);
plano(E8,(t,u,d,T)=>{Z.hora=14700;const ab=ini('c19',8)-.02-E8;if(t>=ab){puerta(...PT,'o');norma(T,{cab:[0,.08*sin(t*3),0]});NO.fuego=.8}primera([.5,SU,L(-19.6,-20.0,u)],[.5,1.35,-23],{fov:L(58,48,S(u)),sinMano:1,sinMira:1})});ev(ini('c19',8)-.02,'puerta_abre',1.2);
plano(E9,(t,u,d,T)=>{Z.hora=14700;puerta(...PT,'o');NO.fuego=.85;const q=ini('n1')-E9,h=S(tramo(t,q,q+.14))-S(tramo(t,q+.3,q+.5));norma(T,{cab:[.22*h,.30*S(tramo(t,.1,.35))*(1-S(tramo(t,q-.15,q))),0]});libre(V([.95,1.62,-20.9],[.8,1.6,-21.15],S(u)),[.5,1.46,-22.55],42);if(t>q-.03)dice('Hmm.')});ev(ini('n1')-.02,'hrmm_suave',.35)}
// ===== Norm =====
const dentro=(h=15200)=>{Z.hora=h};
const NX=-.62,NZ=-26.35,BX=.75,BZ=-25.3;
{const F1=D('c20'),F2=D('c20',3),F3=D('c20',7),F4=D('c20',12),F5=D('n2'),F6=D('b17'),F7=D('b17',2),F8=D('c21'),F8b=D('c21',4),F9=D('c21',8),FA=fin('c21')+.06,FB=D('b18');
plano(F1,(t,u,d,T)=>{dentro();vil(NO,NX,NZ,mirar(NX,NZ,.9,-24.4),{cab:[0,0,.05*sin(t*2)]},0);NO.fuego=.8;libre(V([.95,1.6,-24.5],[.7,1.55,-24.75],S(u)),[NX+.1,1.32,NZ],46);tit('NORM',t-.18,{y:610,s:20,sub:'the only one who opened',scol:'#ffd95e'})});ev(F1+.2,'titulo',1);
plano(F2,(t,u,d,T)=>{dentro();vil(NO,NX,NZ,mirar(NX,NZ,BX,BZ),{cab:[0,.1*sin(t*1.5),0]},0);chico(BX,0,BZ,mirar(BX,BZ,NX,NZ),T,{cab:[-.05,.1*sin(t*4),.1*S(tramo(t,.5,.8))]});libre(V([1.6,1.75,-27.6],[1.5,1.7,-27.4],u),[-.3,1.15,-25.7],62);if(t>.25)dice('...')});
const da=(T,k)=>{vil(NO,NX,NZ,mirar(NX,NZ,BX,BZ),{cab:[.18*S(k),0,0]},0);if(k>.12)lleva(NO,'patata',{e:.55*reb(cl((k-.1)/.5))})};
plano(F3,(t,u,d,T)=>{dentro();da(T,t/.7);chico(BX,0,BZ,mirar(BX,BZ,NX,NZ),T,{cab:[.1,0,0]});libre(V([1.7,1.6,-26.9],[1.35,1.5,-26.7],S(u)),[-.55,1.15,-25.95],54)});ev(F3+.12,'pop',.9);
plano(F4,(t,u,d,T)=>{dentro();da(T,2);libre(V([.42,1.62,-24.85],[.25,1.52,-25.1],S(u)),[NX+.16,1.24,NZ+.1],42);NO.fuego=.8});
plano(F5,(t,u,d,T)=>{dentro();const h=Math.abs(sin(t*9))*(t<.7?1:0);da(T,2);NO.h.head.rotation.x=.2*h;NO.fuego=.8;libre(V([.25,1.62,-25.15],[.15,1.6,-25.25],u),[NX+.05,1.42,NZ],44);dice('Hmm, hmm.')});
const come=(k,T,t)=>({bd:[L(-1.0,-1.72,k)+.03*sin(t*22),0,L(.12,.46,k)]});
plano(F6,(t,u,d,T)=>{dentro();if(T<COGE)da(T,2);else vil(NO,NX,NZ,mirar(NX,NZ,BX,BZ),{},0);chico(BX,0,BZ,mirar(BX,BZ,NX,NZ),T,{cab:[.25*(1-S(tramo(t,.5,.8))),0,0],bd:[-1.05*S(tramo(T,COGE-.25,COGE)),0,.12]});if(T>=COGE)lleva(yo,'patata',{e:.5});libre(V([-1.25,1.6,-24.6],[-1.05,1.55,-24.7],u),[BX,1.32,BZ],50);dice('A potato?')});ev(COGE,'pop',1.3);
plano(F7,(t,u,d,T)=>{dentro();vil(NO,NX,NZ,mirar(NX,NZ,BX,BZ),{cab:[.15*Math.abs(sin(t*8)),0,0]},0);NO.fuego=.8;primera([BX,0,BZ],[NX,1.42,NZ],{obj:'patata',eq:1-sal(tramo(t,0,.2)),fov:60,sinMira:1});dice('For me?')});
plano(F8,(t,u,d,T)=>{dentro();vil(NO,NX,NZ,mirar(NX,NZ,BX,BZ),{},0);chico(BX,0,BZ,mirar(BX,BZ,NX,NZ)+.25,T,{cab:[.12,0,0],...come(S(u)*.55,T,0)});lleva(yo,'patata',{e:.5});libre(V([-.9,1.5,-24.35],[-.55,1.5,-24.45],S(u)),[BX,1.35,BZ],50)});
plano(F8b,(t,u,d,T)=>{dentro();chico(BX,0,BZ,-.5,T,{cab:[-.12*S(u),0,0],...come(L(.55,.92,S(u)),T,0)});lleva(yo,'patata',{e:.45});libre(V([1.42,1.5,-24.06],[1.32,1.48,-24.18],S(u)),[BX-.15,1.42,BZ+.1],46)});
plano(F9,(t,u,d,T)=>{dentro();const k=S(tramo(t,.28,.5));vil(NO,NX,NZ,mirar(NX,NZ,BX,BZ),{cab:[0,-.55*k,0]},0);chico(BX,0,BZ,-1.1,T,{cab:[-.1,1.0*k,0],...come(L(1.05,.6,k),T,0)});lleva(yo,'patata',{e:.5});libre(V([.2,1.5,-23.45],[.15,1.48,-23.6],u),[-.2,1.3,-26],58)});
const TOC=[0,.24,.48].map(k=>FA+.06+k),tiembla=T=>TOC.reduce((a,s)=>a+(T>s?Math.exp(-(T-s)*16)*sin((T-s)*95):0),0);
plano(FA,(t,u,d,T)=>{dentro();const g=tiembla(T);libre([L(.45,.48,u),1.45+.012*g,L(-26.6,-26.2,S(u))],[.5+.01*g,1.05,-22.6],50,.006*g)});TOC.forEach((t,i)=>ev(t,'toc',1.1+.1*i));
plano(FB,(t,u,d,T)=>{dentro();vil(NO,-.42,-26.75,.15,{cab:[0,.1*sin(t*2),0]},0);const as=S(tramo(t,0,.3));chico(.02+.06*as,0,-27.4,-.05,T,{cab:[.02,0,-.12],agacha:1});lleva(yo,'patata',{e:.5});NO.fuego=.8;yo.fuego=.8;libre(V([.25,1.55,-24.3],[.2,1.5,-24.6],S(u)),[-.22,1.2,-27],48);dice("Creepers don't knock... right?")})}
// ===== El clerigo =====
{const ABRE=fin('b18')+.22,G1=fin('b18')+.10,G2=D('k3'),G3=D('k4',0,.06),G4=D('k4',3,.05);
const cl_=(T,z,o={},y=0)=>{vil(CL,.5,z,0+PI,o,y);CL.fuego=o.fu??.55};
plano(G1,(t,u,d,T)=>{dentro(16500);const ab=ABRE-G1;puerta(...PT,t>=ab?'o':'s');if(t>=ab){cl_(T,-21.9,{fu:.25},SU)}libre(V([.35,1.35,-26.7],[.4,1.4,-26.2],S(u)),[.5,1.25,-22.5],52)});ev(ABRE,'puerta_abre',1.2);ev(ABRE+.05,'misterio',.9);
plano(G2,(t,u,d,T)=>{dentro(16500);puerta(...PT,'o');cl_(T,L(-22.2,-23.0,S(u)),{f:t*8,a:.35*(1-u),fu:.75});libre(V([.2,1.25,-25.6],[.25,1.3,-25.2],S(u)),[.5,1.5,-22.8],46);dice('You want to go home.')});ev(G2+.2,'paso_madera',.8);
plano(G3,(t,u,d,T)=>{dentro(16500);puerta(...PT,'o');cl_(T,-23.4,{fu:.8});vil(NO,-.85,-25.6,.75,{cab:[0,0,.06*sin(t*3)]},0);chico(.12,0,-26.75,.12,T,{cab:[-.05,0,0]});lleva(yo,'patata',{e:.5});libre(V([1.75,1.95,-27.7],[1.7,1.9,-27.55],u),[.05,1.12,-24.6],62);dice('There is only one way out...')});
plano(G4,(t,u,d,T)=>{dentro(16500);puerta(...PT,'o');cl_(T,-23.4,{fu:.8,cab:[.10*S(u),0,0]});libre(V([.42,1.62,-24.75],[.48,1.60,-24.35],ent(u)*.6+u*.4),[.5,1.52,-23.4],42);dice('There is only one way out...')});}
J.arranca({mia,T0:D('c14',9,.06),T1:ini('k4',6)-.06})}
else{
// ===== El precio =====
const K1=ini('k5')-.10,K2=D('k5',2,.06),K3=D('b19'),K4=D('b19',2,.04),K5=fin('b19')+.05,abre=()=>{Z.hora=16500;puerta(...PT,'o')},NE=Math.max(0,0);
const clerigo=(T,o={})=>{vil(CL,.5,-23.8,PI,o,0);CL.fuego=.8};const cae=T=>{const q=T-ini('b19')-.22;if(q<0)lleva(yo,'patata',{e:.5});else{const y=Math.max(.16,1.05-5.2*q*q);objeto('patata',-.05,y-.3>0?y-.25:-.02,-26.55,T)}};
plano(K1,(t,u,d,T)=>{abre();clerigo(T,{cab:[.05,0,0]});libre(V([.1,1.6,-25.6],[.18,1.58,-25.4],u),[.5,1.45,-23.8],42);dice('The price?')});
plano(K2,(t,u,d,T)=>{abre();clerigo(T,{cab:[.12,0,0]});const g=reb(tramo(t,.02,.3));const q=pieza('gema',.5,1.18+.05*sin(t*3),-24.45,{ry:PI+t*1.6,e:.62*g});q.material.uniforms.uL.value.set(.6,1.3);libre(V([.12,1.5,-25.75],[.3,1.42,-25.2],S(u)),[.5,1.32,-23.9],46);dice('One million diamonds.')});ev(K2+.02,'gloria',.9);
plano(K3,(t,u,d,T)=>{abre();clerigo(T);chico(-.35,0,-27.0,.25,T,{cab:[-.05,0,.05*sin(t*30)*(1-u)],bd:t>.2?[-.7,0,-.55]:undefined,bi:t>.2?[-.7,0,.55]:undefined});cae(T);yo.fuego=.85;libre(V([.45,1.6,-24.6],[.25,1.55,-25.0],sal(u)),[-.33,1.38,-27],46);dice('One million...')});
plano(K4,(t,u,d,T)=>{abre();clerigo(T);chico(-.35,0,-27.0,.25,T,{cab:[-.12,.05*sin(t*40),0],bd:[-2.72,0,.22],bi:[-2.72,0,-.22]});cae(T);yo.fuego=.85;const g=reb(tramo(t,0,.16));libre([.2,1.5,L(-24.7,-25.2,g)],[-.33,1.62,-27],L(54,48,g));dice('...WHAT?!',{s:10})});
plano(K5,(t,u,d,T)=>{abre();vil(CL,.35,-24.5,PI-.15,{cab:[.05,0,0]},0);CL.fuego=.8;chico(-.35,0,-27.0,.25,T,{cab:[-.05,0,0],bd:[-2.72,0,.22],bi:[-2.72,0,-.22]});vil(NO,-1.15,-25.62,.75,{cab:[0,L(0,.55,S(tramo(t,.15,.35)))-L(0,.9,S(tramo(t,.5,.72))),0]},0);cae(T);libre(V([1.75,1.85,-24.15],[1.65,1.8,-24.3],u),[-.55,1.12,-26.9],66)});
J.arranca({mia,T0:K1,T1:VZ.dur,encima:(c,T)=>{const q=T-PRECIO;if(q>0)H.jefe(c,0,{k:S(q/.25)});const n=S(tramo(T,VZ.dur-.42,VZ.dur-.04));if(n>0){c.fillStyle=`rgba(0,0,0,${n})`;c.fillRect(0,0,1920,1080)}}})}
return true};
