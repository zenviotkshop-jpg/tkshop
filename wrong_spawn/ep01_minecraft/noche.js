// La primera noche y el hambre: el creeper que no llama a la puerta, la pantalla de muerte, volver sin nada, la torre de tierra, la araña, el amanecer y la vaca. Los planos cuelgan de la voz.
import {cl,L,V,S,sal,ent,tramo,reb} from '../motor/montaje.js';import {rng} from '../motor/azar.js';import {casa,LAGO} from './llanura.js';
const PI=Math.PI,sin=Math.sin,cos=Math.cos;
export function primeraNoche(J,K){const{B,M,H,Z,yo,ini,fin,libre,primera,objeto,pieza,contorno,grieta,rompe,pica,arde,explota,humea,lleva,plano,ev}=J,{NO,chico,lavaca,vaca,zom,ZO,ES,CR,AR,EN,D,golpes,mirar,tit,dice,dia,noche}=K;
const BOOM=fin('c2')+1.08,CLIC=ini('c4',8)+.10,NACE=D('c4',11,.04),TX=2,TZ=9; // la torre
NO.muere=BOOM;
// ---- lo que queda de la casa ---- 
const CR0=[-6.5,.4,-3.7],HUECO={};{const r=rng(8);for(let x=-10;x<=-3;x++)for(let y=-2;y<=2;y++)for(let z=-8;z<=0;z++){const d=Math.hypot(x+.5-CR0[0],(y+.5-CR0[1])*1.15,z+.5-CR0[2]);if(d<2.75+r()*.75)HUECO[x+','+y+','+z]='aire'}}
const ruina=()=>Object.assign(Z.ed,casa(),HUECO);
// las cosas que llevaba, tiradas alrededor del agujero
const TIRADO=[['tierra',-7.6,-1,-3.1],['tierra',-5.2,-1,-3.0],['tronco',-6.2,-1,-2.6],['tierra',-6.9,-1,-1.9],['amapola',-5.6,0,-.9],['tierra',-8.4,0,-1.2]],tirado=(T,n=TIRADO.length)=>TIRADO.slice(0,n).forEach(([k,x,y,z],i)=>objeto(k,x,Math.max(y,-1),z,T+i*1.3));
// la fila de fuera, ya de todos los sitios, alrededor de un punto
const corro=(T,x,z,R,n,o={})=>{for(let i=0;i<n;i++){const a=(o.a0||0)+i/n*(o.arco||2*PI)+(i%3)*.13,q=R+(i*7%5)*.34,X=x+sin(a)*q,Zz=z+cos(a)*q;zom(i,X,Zz,mirar(X,Zz,x,z),T,{f:T*(o.v||0)*5+i*2,a:o.v?.6:0,ataca:1,cab:[o.arriba?-.75:0,.1*sin(T*2+i),0]})}};
const torre=n=>{for(let y=0;y<n;y++)Z.ed[TX+','+y+','+TZ]='tierra'};
NO.mia=T=>{if(T<BOOM)return;ruina();const hy=ini('c5',-2)-.05,q=T<hy?[['tronco',2],['tierra',4],['amapola',1]]:[null,null,null];if(T>=CAVO[0]){const n=CAVO.filter(t=>T>=t+.1).length*3-PON.filter(t=>T>=t).length;q[1]=n>0&&T<ini('b12')+.55?['tierra',T<ini('b12')+.2?n:1]:null}Z.pan.inv=q;Z.pan.salto=null;Z.pan.vida=T<CLIC+.05?0:20;Z.pan.golpe=false;Z.pan.sel=1;const h0=ini('c11',5),hf=ini('c11',-1);Z.pan.hambre=T<h0?20:Math.round(L(17,1,S(tramo(T,h0,hf))))};
// ===== El creeper =====
{const A1=D('c1'),A2=D('c1',7,.10),A3=D('c2'),A4=fin('c2')+.10,A5=BOOM;
plano(A1,(t,u,d,T)=>{NO.dentro();NO.cola(t,T);const k=S(u);libre([L(-9.6,-9.0,k),L(1.15,1.35,k),L(4.4,-1.5,k)],[-6.4,1.15,L(2.4,-3.0,k)],62)});ev(A1+.2,'esqueleto',.7);ev(A1+.9,'zombi2',.55);
plano(A2,(t,u,d,T)=>{NO.dentro();NO.cola(t,T);const c=CR;c.en(-6.5,0,-3.95,PI);primera([-6.5,0,-6.15],[-6.5,1.35,-4.6],{fov:L(74,56,sal(cl(t/.35))),sinMano:1})});ev(A2+.02,'susto',1);
plano(A3,(t,u,d,T)=>{NO.dentro();CR.en(-6.5,0,-3.7,PI);B.cuadrupedo(CR,{cab:[0,.25*sin(t*2.4),.22*S(tramo(t,.3,.8))]});chico(-6.5,0,-6.1,0,T,{cab:[0,0,-.22*S(tramo(t,.55,1.0))]});Z.ed['-6,0,-5']='aire';libre(V([-3.6,1.45,-3.4],[-3.8,1.4,-3.7],u),[-6.6,1.2,-5.0],62);for(const y of[0,1,2])for(const z of[-5,-6])Z.ed['-6,'+y+','+z]=y===2&&z===-6?'aire':'aire'});
plano(A4,(t,u,d,T)=>{NO.dentro();const f=((t*(6+7*u))|0)%2===0;B.cuadrupedo(CR.en(-6.5,0,-3.95,PI),{});CR.m.uniforms.uTi.value.set(1,1,1,f?.6:0);const k=1+S(u)*.22+.02*sin(t*70)*u;CR.r.scale.set(k/16,(1+S(u)*.10)/16,k/16);const j=.015*u;primera([-6.5+j*sin(t*83),0,-6.2],[-6.5+j*sin(t*61),1.28,-4.6],{fov:L(60,50,u),sinMano:1});if(t>.45)dice('Uh-oh.')});ev(A4,'mecha',1);
plano(A5,(t,u,d,T)=>{noche();ruina();const s=.30*Math.exp(-t*4.2);explota(t,-6.5,.2,-3.6,{r:2.9});tirado(T,t>.35?6:0);const r=rng(3);for(let i=0;i<26;i++){const a=r()*6.28,v=2+r()*4.5,w=5+r()*4,x=-6.5+cos(a)*v*t,z=-3.6+sin(a)*v*t,y=.6+w*t-9*t*t;if(y>.1)pieza('tierra',x,y,z,{e:.5+r()*.3,ry:t*6+i,rx:t*5})}
 [[-9.6,1.6],[-3.4,1.2],[-6.4,3.4]].forEach(([x,z],i)=>{const q=Math.min(1,t*2.2);zom(i,-6.5+(x+6.5)*(1+q*.5),z+q*1.8,PI,T,{});ZO[i].g.position.y=Math.max(0,3.4*t-7*t*t)});libre([1.2+s*sin(t*70),2.5+s*sin(t*57),4.6],V([-6.2,1.5,-4],[-6.2,1.0,-4],u),60,s*.12*sin(t*43));const w=Math.max(0,1-t/.22);if(w>0)Z.hud.push(c=>{c.fillStyle=`rgba(255,250,232,${w*w})`;c.fillRect(0,0,1920,1080)});Z.pan.vida=0});ev(A5,'explota',1.2);ev(A5+.05,'daño',.6)}
// ===== «You Died!» =====
{const A1=D('c3'),A2=D('c3',5,.06),A3=D('b8'),A4=D('c4'),A5=NACE,A6=D('c4',12),A7=D('c4',14),A8=D('c4',16);const caido=(T,k=0)=>{noche();ruina();tirado(T);humea(T,-6.5,-.6,-3.6,{n:16,sube:2.4,e:.2,sd:4,l:.8});zom(0,-7.6,-6.3,.5,T,{cab:[.3,0,0]});primera([-3.6,0,.2],[-7.2,.75+k,-4.6],{ojos:.55,rz:-.42,sinMano:1,fov:66,sinMira:1})},MO='PajamaKid was blown up by Creeper';
plano(A1,(t,u,d,T)=>{caido(T,.02*sin(t*2))});
plano(A2,(t,u,d,T)=>{caido(T);Z.sinPan=true;Z.hud.push(c=>H.muerte(c,t,{motivo:MO}))});ev(A2,'golpe_grave',1);
plano(A3,(t,u,d,T)=>{caido(T);Z.sinPan=true;Z.hud.push(c=>H.muerte(c,9,{motivo:MO}));dice("I'm WHAT?!",{y:940})});
const raton=T=>{const k=S(tramo(T,A4+.5,CLIC-.22));return[L(1330,960,k),L(900,664,k)-sin(k*PI)*60]};
plano(A4,(t,u,d,T)=>{caido(T);Z.sinPan=true;const r=raton(T);Z.hud.push(c=>H.muerte(c,9,{motivo:MO,raton:r,encima:r[1]<735&&Math.abs(r[0]-960)<600&&T>CLIC-.4}))});ev(CLIC,'boton',1.6);
const nace=(T,t)=>{const j=Math.max(0,.55-2.6*t*t*4);return[0,j,8]};
plano(A5,(t,u,d,T)=>{noche();Z.sinPan=true;const p=nace(T,t);chico(...p,.15,T,{cab:[0,.6*sin(t*5),0]});libre(V([2.3,1.7,12.4],[2.0,1.6,11.8],u),[0,1.15,8],62)});ev(A5,'pop',1.3);
plano(A6,(t,u,d,T)=>{noche();Z.sinPan=true;chico(0,0,8,.4,T,{cab:[-.1,.4*sin(t*4),0]});libre(V([-5.4,2.6,15.6],[-5.0,2.5,15.0],u),[1.2,1.7,4],66);tit('SAME FIELD',t,{y:220,s:14})});ev(A6,'titulo',.8);
plano(A7,(t,u,d,T)=>{noche(15500);Z.sinPan=true;const so=J.sitioSol(15500).multiplyScalar(-10);J.cam.up.set(0,1,0);primera([0,0,8],[so.x,1.0+so.y,8+so.z],{fov:58,sinMano:1,sinMira:1});tit('SAME NIGHT',t,{y:220,s:14})});ev(A7,'titulo',.9);
plano(A8,(t,u,d,T)=>{noche();Z.sinPan=true;chico(0,0,8,.1,T,{cab:[.75*S(tramo(t,0,.2)),0,0]});libre(V([.7,1.35,10.3],[.55,1.3,10.0],u),[0,1.05,8],58);tit('SAME PAJAMAS',t,{y:220,s:14})});ev(A8,'titulo',1)}
// ===== Los bolsillos =====
{const A1=D('c5'),A2=D('c5',4),A3=ini('c5',-2)-.05,A4=D('b9'),A5=D('c6'),A6=D('c6',3);
plano(A1,(t,u,d,T)=>{noche();chico(0,0,8,.35,T,{cab:[-.05,.35*sin(t*2.6),0]});libre(V([1.5,1.65,10.7],[1.25,1.6,10.2],u),[0,1.35,8],58)});
const barra=(T,t)=>{noche();primera([0,0,8],[.4,.35,6.9],{fov:62,sinMira:1});const q=tramo(T,A3,A3+.35);Z.sinPan=true;Z.hud.push(c=>{H.pantalla(c,Z.pan);const e=1.9,X=960,Y=1036;c.save();c.imageSmoothingEnabled=false;const im=c.canvas;c.fillStyle='rgba(0,0,0,.42)';c.fillRect(0,0,1920,1080);c.drawImage(im,592,988,736,92,960-368*e,520-46*e,736*e,92*e);c.restore();if(q>0&&q<1)[0,1,2].forEach(i=>{const x=960-368*e+(i*20+11)*4*e,y=520;c.fillStyle=`rgba(235,235,235,${1-q})`;for(let k=0;k<10;k++){const a=k/10*6.28+i,r=20+80*q;c.fillRect(Math.round(x+cos(a)*r)-9,Math.round(y+sin(a)*r)-9,18,18)}})})};
plano(A2,(t,u,d,T)=>barra(T,t));plano(A3,(t,u,d,T)=>barra(T,t));for(const i of[0,1,2])ev(A3+i*.07,'nada',1-.1*i);
plano(A4,(t,u,d,T)=>{noche();ruina();tirado(T,5);zom(0,-4.2,.3,mirar(-4.2,.3,-1.4,3.4),T,{cab:[.5*S(tramo(t,.1,.35))-.5*S(tramo(t,.75,1.0)),0,0]});if(t>.12)lleva(ZO[0],'tierra');libre(V([-1.2,1.7,3.7],[-1.7,1.6,3.0],S(u)),[-4.3,1.15,0],56);dice('My dirt!')});ev(A4+.14,'pop',1.2);ev(A4+.55,'zombi1',.6);
const G=[[-1.6,-1.2],[1.4,-2.2],[-4.4,-2.6],[4.2,-1.6],[-.2,-4.6],[6.4,-4]];
const gente=(T,k)=>{G.forEach(([x,z],i)=>zom(i,x,z,L(PI*.9+i*.5,mirar(x,z,0,8),S(cl(k*1.5-i*.08))),T,{f:k>1?T*4+i:0,a:k>1?.4:0}));B.humano(ES[0].en(2.8,0,-3.4,L(2.6,-.22,S(k))),{T});B.arana(AR.en(-3,0,-4.6,L(-2,.24,S(k))),{});B.enderman(EN.en(7.6,0,-7.4,-.45),{T})};
plano(A5,(t,u,d,T)=>{noche();gente(T,0);libre(V([1.8,1.9,5.2],[1.4,1.8,4.4],u),[0,1.3,-3],62)});ev(A5+.3,'zombi3',.5);
plano(A6,(t,u,d,T)=>{noche();gente(T,tramo(T,ini('c6',-1)-.05,ini('c6',-1)+.35));primera([0,0,8],[.4,1.45,-3],{fov:L(56,44,S(u)),sinMano:1})});ev(ini('c6',-1)+.05,'susto',.9);ev(ini('c6',-1)+.35,'zombi1',1)}
// ===== La torre de tierra =====
const CAVO=[.25,.55,.85].map(k=>L(ini('c7',8),fin('c7',11),k)),PIE=ini('c7',21),OTRA=[ini('c7',22),ini('c7',24),ini('c7',26)],PON=[PIE,OTRA[0]+.08,OTRA[1]-.08,OTRA[1]+.26,OTRA[2]+.02,OTRA[2]+.34,fin('c7')+.12];
{const A1=D('c7'),A2=D('c7',8),A3=D('c7',12),A4=D('c7',22),A5=D('c7',24),A6=D('c7',26);
const horda=(T,x,z,ry,f)=>{const R=(a,b)=>[x+a*cos(ry)+b*sin(ry),z-a*sin(ry)+b*cos(ry)];for(let i=0;i<7;i++){const[a,b]=R(((i*37)%7-3)*.62,-1.0*(i%3)-i*.35);zom(i,a,b,ry,T,{f:f+i*2,a:.8,ataca:1})}const[a,b]=R(1.9,-1.4);B.arana(AR.en(a,0,b,ry),{f:f*1.3,a:1});const[e,g]=R(-2,-1.7);B.humano(ES[0].en(e,0,g,ry),{f,a:.9,T})};
plano(A1,(t,u,d,T)=>{noche();const x=L(-9,-1.5,u);chico(x,0,9.4,PI/2,T,{f:x*4,a:1,cab:[0,-.9*Math.abs(sin(t*3)),0]});horda(T,x-3.1,9.4,PI/2,x*4);libre([x+1.0,1.7,13.9],[x-1.1,1.1,9.2],68);if(t<1.4)tit('THE DUMBEST, SMARTEST IDEA EVER',t,{s:8,y:190,col:'#ffff55'})});for(let i=0;i<7;i++)ev(A1+.05+i*.2,'paso_hierba',1);ev(A1+.3,'zombi2',.6);
const HOYO=[[1,-1,9],[0,-1,9],[1,-1,8]];
plano(A2,(t,u,d,T)=>{noche();const i=Math.min(2,CAVO.filter(s=>T>=s).length),b=HOYO[i],an=i?CAVO[i-1]:A2,k=(T-an)/(CAVO[i]-an);CAVO.forEach((s,j)=>{if(T>=s)Z.ed[HOYO[j].join()]='aire'});primera([2.4,0,10.4],[b[0]+.5,0,b[2]+.5],{g:golpes(t*1.4)});if(T<CAVO[2]){contorno(...b);grieta(...b,k);pica(T-an,...b,[0,1,0],'tierra',i+60,0)}CAVO.forEach((s,j)=>{rompe(T-s,...HOYO[j],'tierra',61+j,{suelo:-1})})});CAVO.forEach(s=>{ev(s,'rompe_tierra',1);ev(s+.1,'pop',.8)});
const hoyo=()=>HOYO.forEach(h=>Z.ed[h.join()]='aire');
// altura de los pies: cada bloque se pone debajo en mitad de un salto
const sube=T=>{const n=PON.filter(t=>T>=t).length,s=PON.find(t=>T<t&&t-T<.24);let y=n;if(s!=null){const q=(T-(s-.24))/.24;y=n+1.22*sin(q*PI*.5)}else{const u=PON[n-1];if(u!=null&&T-u<.10)y=n+.22*(1-(T-u)/.10)}return[n,y]};
const enTorre=(T,ry,o={})=>{const[n,y]=sube(T);torre(n);hoyo();chico(TX+.5,y,TZ+.5,ry,T,{cab:[.9,0,0],golpe:PON.some(t=>T>=t&&T<t+.25)?cl((T-PON.filter(t=>T>=t).at(-1))/.25):-1,...o});return[n,y]};
plano(A3,(t,u,d,T)=>{noche();enTorre(T,-.5);corro(T,TX+.5,TZ+.5,L(6.2,2.9,u),7,{v:1,a0:2.2,arco:3.4});libre(V([5.4,1.0,13.2],[5.0,1.1,12.6],u),[TX+.5,1.3,TZ+.5],60)});ev(PIE-.24,'pasos_uno',1);ev(PIE,'pon_tierra',1.1);
const otra=(A,p,a,fv,w)=>plano(A,(t,u,d,T)=>{noche();const[,y]=enTorre(T,-.5+w);corro(T,TX+.5,TZ+.5,1.55,7,{v:.4,a0:.4});libre([p[0],y+p[1],p[2]],[TX+.5,y+a,TZ+.5],fv)});
otra(A4,[5.6,.2,12.9],.7,62,0);otra(A5,[-1.7,3.4,12.9],-.5,64,1);otra(A6,[4.6,-1.6,13.4],.9,72,-1);PON.slice(1).forEach((t,i)=>ev(t,'pon_tierra',1+.05*i))}
// ===== Alli arriba =====
const ALTO=PON.length;const hoyo2=()=>{for(const h of['1,-1,9','0,-1,9','1,-1,8'])Z.ed[h]='aire'};
{const A1=D('c8'),A2=D('c8',7),A3=D('c8',10),A4=D('c8',12),A5=D('b10'),A6=D('c9'),A7=D('c9',2);const arriba=()=>{noche();torre(ALTO);hoyo2()},TT=TX+.5,TT2=TZ+.5;
plano(A1,(t,u,d,T)=>{arriba();chico(TT,ALTO,TT2,.3,T,{cab:[.35,.5*sin(t*2),0]});corro(T,TT,TT2,1.6,8,{v:.35,arriba:1});B.humano(ES[0].en(5.4,0,12.2,-2.4),{T,cab:[-.8,0,0]});libre(V([5.4,ALTO+4.2,13.6],[5.9,ALTO+5.4,14.2],S(u)),[TT,ALTO-2.6,TT2],70)});ev(A1+.4,'zombi2',.6);
plano(A2,(t,u,d,T)=>{arriba();chico(TT,ALTO,TT2,PI*.9,T,{cab:[.6,0,0]});corro(T,TT,TT2,1.5,8,{v:.5,arriba:1});libre(V([3.7,.9,7.3],[3.5,1.0,7.6],u),[TT,4.6,TT2],82)});ev(A2+.1,'zombi1',.8);
plano(A3,(t,u,d,T)=>{arriba();chico(TT,ALTO,TT2,PI*.2,T,{cab:[.5,0,0]});B.humano(ES[0].en(4.6,0,12.4,-2.55),{T,cab:[-.85,.1*sin(t*6),0]});B.humano(ES[1].en(6.2,0,11.7,-2.3),{T,cab:[-.7,0,.12*sin(t*5)]});libre(V([6.4,1.2,14.6],[6.2,1.3,14.2],u),[4.6,2.1,11.6],62)});ev(A3+.1,'esqueleto',.9);
const ara=(T,y,cara=0)=>{B.arana(AR.en(TT,y,TT2+1.05,PI),{f:T*7,a:1,cab:[-.5,0]});AR.luz=.9};
plano(A4,(t,u,d,T)=>{arriba();chico(TT,ALTO,TT2,PI,T,{cab:[.1,.3*sin(t*3),0]});ara(T,L(2.4,3.8,u));libre(V([4.7,3.0,13.2],[4.5,4.3,13.0],u),[TT,L(3.6,5.0,u),TT2+.4],62)});ev(A4+.02,'arana',.9);ev(A4+.25,'arana_pasos',1);
plano(A5,(t,u,d,T)=>{arriba();ara(T,L(4.9,5.5,u));chico(TT,ALTO,TT2,L(PI*.8,.15,S(tramo(t,0,.25))),T,{cab:[L(.2,.95,S(tramo(t,.1,.35))),0,0]});libre(V([4.6,ALTO+2.3,11.9],[4.3,ALTO+2.1,11.7],u),[TT,ALTO+.7,TT2+.2],62);dice('Spiders can CLIMB?!')});
plano(A6,(t,u,d,T)=>{arriba();ara(T,L(3.2,4.9,u));corro(T,TT,TT2,2.4,8,{v:.4,arriba:1,a0:.3});primera([TT,ALTO,TT2+.28],[TT+.1*sin(t*9),ALTO-3,TT2+1.25],{fov:L(72,58,S(u)),sinMano:1,sinMira:1})});ev(A6+.05,'arana',1);ev(A6+.5,'arana_pasos',1.2);
plano(A7,(t,u,d,T)=>{arriba();ara(T,L(5.1,6.78,S(u)));primera([TT,ALTO,TT2-.12],[TT,L(ALTO-1.9,ALTO+.42,S(u)),TT2+1.2],{fov:L(58,50,u),sinMano:1,sinMira:1,rz:.03*sin(t*20)})});ev(A7+.1,'arana',1.1)}
// ===== Sale el sol =====
{const A1=D('c10'),A2=D('c10',6,.10),A3=ini('c10',9)-.12,A4=ini('c10',9)+.62,A5=D('b11');const TT=TX+.5,TT2=TZ+.5,base=()=>{torre(ALTO);hoyo2()};
plano(A1,(t,u,d,T)=>{const k=S(u);Z.hora=L(22500,23480,k);Z.nubes=-20+t*9;base();chico(TT,ALTO,TT2,PI/2,T,{cab:[-.05,0,0]});B.arana(AR.en(TT-.1,L(6.0,4.4,S(tramo(t,.8,2.2))),TT2+1.05,PI),{});corro(T,TT,TT2,2.2,8,{v:.2});libre(V([-6.6,ALTO+2.0,14.6],[-7.2,ALTO+2.3,14.0],u),V([TT+2,ALTO+.6,TT2],[TT+4,ALTO+1.3,TT2],k),62)});ev(A1+.3,'amanece',1);
plano(A2,(t,u,d,T)=>{Z.hora=L(23600,23800,u);base();corro(T,TT,TT2,2.3,8,{});ZO.slice(0,8).forEach(b=>b.h.head.rotation.x=L(0,-.35,S(tramo(t,.1,.4))));libre(V([-3.0,1.5,13.6],[-2.6,1.5,13.2],u),[TT+.4,1.35,TT2],60)});
const quema=(T,t0,i,b,o={})=>{const k=T-t0-(o.r??.05)*i;if(k<0)return;const p=b.g.position;arde(p.x,p.y,p.z,T,{sd:i});b.fuego=.9;b.daño((k*2.2%1)<.28?.8:0)};
plano(A3,(t,u,d,T)=>{Z.hora=23850;base();chico(TT,ALTO,TT2,.4,T,{cab:[.5,0,0]});corro(T,TT,TT2,2.5,8,{v:.8});B.humano(ES[0].en(6.6,0,12.8,-2.2),{T,f:T*8,a:.7});ZO.forEach((b,i)=>quema(T,A3+.10,i,b,{r:.03}));quema(T,A3+.2,2,ES[0]);libre(V([-3.6,3.2,16.2],[-4.4,4.0,17.0],S(u)),[TT+.2,2.4,TT2],66)});ev(A3+.1,'prende',1.1);ev(A3+.15,'fuego',1);ev(A3+.4,'zombi_ay',.8);
plano(A4,(t,u,d,T)=>{Z.hora=23900;const x=L(-2,1.2,u);zom(0,x,11.5,PI/2+.3*sin(t*5),T,{f:t*22,a:1,ataca:1,cab:[0,.5*sin(t*9),0]});quema(T,A4-1,0,ZO[0]);zom(1,x-2.3,12.6,PI/2,T,{f:t*20,a:1,ataca:1});quema(T,A4-1,1,ZO[1]);base();libre([x+1.6,1.5,15.0],[x+.2,1.15,11.5],58)});ev(A4+.1,'zombi_ay',1);
plano(A5,(t,u,d,T)=>{Z.hora=L(23950,24100,u);base();const g=[.0,.24,.48].some(k=>t>.15+k&&t<.15+k+.13)?1:0;chico(TT,ALTO,TT2,.25,T,{agacha:g,cab:[g?.1:0,0,0]});corro(T,TT,TT2,3.2,5,{v:.7});ZO.slice(0,5).forEach((b,i)=>quema(T,A5-1,i,b));const q=T-A5-.5;if(q>0)for(const i of[1,3]){const p=ZO[i].g.position;humea(q+3,p.x,1,p.z,{n:10,sube:1.2,e:.2,sd:i})}libre(V([5.8,ALTO+2.5,14.0],[5.5,ALTO+2.3,13.6],u),[TT-.1,ALTO-.4,TT2],64);dice('Good morning, neighbors!')});ev(A5+.02,'fuego',.8)}
// ===== Segundo dia: el hambre =====
{const A1=D('c11'),A2=D('c11',2),A3=D('c11',9,.10),A4=D('c12'),A5=D('c12',4),A6=D('b12'),A7=D('c13'),A8=D('c13',5),A9=D('c13',9),AA=fin('c13')+.10,AB=D('b13'),AC=D('c14');
const resto=()=>{torre(ALTO);hoyo2()};
plano(A1,(t,u,d,T)=>{dia(1200);resto();chico(-1.5,0,10.6,.5,T,{cab:[-.2,.5*sin(t*2),0]});libre(V([1.2,1.2,17.5],[.4,1.6,16.2],S(u)),[-1.2,2.0,8],64);tit('DAY 2',t,{y:330,s:26})});ev(A1,'gallo',1);
const zoom=(T,t,k)=>{Z.sinPan=true;Z.hud.push(c=>{H.pantalla(c,Z.pan);const e=L(1,3.4,k),sx=960+36,sy=916,w=332,h=40,tiem=.6+Z.pan.hambre<5?9:3;c.save();c.imageSmoothingEnabled=false;c.fillStyle=`rgba(0,0,0,${.45*k})`;c.fillRect(0,0,1920,1080);const X=L(sx,960-w*e/2,k)+Math.sin(T*50)*tiem*k*.5,Y=L(sy,520-h*e/2,k)+Math.sin(T*61)*tiem*k*.5;c.drawImage(c.canvas,sx,sy,w,h,X,Y,w*e,h*e);c.restore()})};
plano(A2,(t,u,d,T)=>{dia(1400);resto();primera([-1.5,0,10.6],V([-1.2,1.4,4],[-.9,.6,6.5],S(u)),{sinMira:1});zoom(T,t,S(tramo(t,d*.35,d*.62)))});ev(L(A2,A3,.55),'tripas',1);
plano(A3,(t,u,d,T)=>{dia(1500);resto();chico(-1.5,0,10.6,.35,T,{cab:[.45,.1*sin(t*30),0],bd:[-.75,0,.55],bi:[-.75,0,-.55]});libre(V([-.5,1.7,13.5],[-.7,1.6,13.0],sal(cl(t/.3))),[-1.5,1.15,10.6],56);tit('STARVING!',t-(ini('c11',9)-A3),{y:70,s:18,col:'#ff5555'})});ev(ini('c11',9),'tripas',1.2);
plano(A4,(t,u,d,T)=>{dia(1800);resto();primera([-3.4,0,11.6],V([-3.0,1.1,8],[-3.0,1.0,8],u),{obj:'amapola',eq:1-sal(tramo(t,0,.2)),g:0});tit('NO',t-(ini('c12',3)-A4),{y:330,s:26,col:'#ff5555'})});ev(ini('c12',3),'titulo',.9);
plano(A5,(t,u,d,T)=>{dia(1800);resto();primera([-3.4,0,11.6],V([-3.0,1.0,8],[-3.0,.9,8],u),{obj:'tierra',eq:1-sal(tramo(t,0,.2)),g:0});tit('ALSO NO',t-(ini('c12',7)-A5),{y:330,s:24,col:'#ff5555'})});ev(ini('c12',7),'titulo',1);
plano(A6,(t,u,d,T)=>{dia(1800);resto();chico(-3.4,0,11.6,.12,T,{cab:[t>.75?0:.05,0,0],bd:[-1.3,0,.38]});lleva(yo,'tierra');for(let i=0;i<7;i++){const q=rng(i+4),f=(t*1.4+q())%1;J.mota(-3.4+.12+(q()-.5)*.2,1.42-f*.9*f,11.95+q()*.1,.028,M.capas.tierra,q()*.7,q()*.7,1,1)}libre(V([-3.1,1.62,13.8],[-3.15,1.6,13.5],u),[-3.4,1.42,11.6],52);if(t<fin('b12')-A6+.3)dice('I checked.')});ev(A6-.02,'come',.9);
const VX=1.6,VZ=6.0;
plano(A7,(t,u,d,T)=>{dia(3000);resto();lavaca(VX,VZ,-.5,{cab:[.55+.08*sin(t*7),0,0]});libre(V([-1.9,1.35,9.9],[-1.3,1.25,9.1],S(u)),[VX-.1,.9,VZ],56)});ev(A7+.3,'come_hierba',.7);
plano(A8,(t,u,d,T)=>{dia(3000);resto();lavaca(VX,VZ,mirar(VX,VZ,-1.6,8.6),{});chico(-1.6,0,8.6,mirar(-1.6,8.6,VX,VZ),T,{cab:[.12,0,0]});libre(V([.5,1.5,7.0],[.2,1.45,7.2],u),[-1.6,1.42,8.6],L(48,40,u))});
plano(A9,(t,u,d,T)=>{dia(3000);resto();lavaca(VX,VZ,mirar(VX,VZ,-1.6,8.6),{cab:[0,0,.16*S(tramo(t,.5,.9))]});primera([-.6,0,7.7],[VX-.35,1.18,VZ+.25],{fov:L(56,42,S(u)),sinMano:1})});
plano(AA,(t,u,d,T)=>{dia(3000);resto();const m=ini('b13')-.55-AA,k=tramo(t,m-.05,m+.5);lavaca(VX,VZ,mirar(VX,VZ,-1.6,8.6),{cab:[-.2*sin(k*PI),0,.16]});primera([-.6,0,7.7],[VX-.35,1.2,VZ+.25],{fov:42,sinMano:1});if(k>.05)dice('Moo.')});ev(ini('b13')-.58,'mu',1.1);
plano(AB,(t,u,d,T)=>{dia(3000);resto();const w=fin('b13')-AB-.25;lavaca(VX,VZ,mirar(VX,VZ,-1.6,8.6),{});const g=S(tramo(t,w*.55,w+.1)),a=mirar(-1.6,8.6,VX,VZ);chico(-1.6-.5*tramo(t,w,d),0,8.6+1.2*tramo(t,w,d),a+PI*g*.95,T,{cab:[0,t<w*.5?.4*sin(t*11):0,0],f:t*9,a:t>w?.7:0});libre(V([1.0,1.75,4.6],[1.2,1.8,4.4],u),[-1.3,1.25,8.4],58);dice("Nope. Can't do it.")});
// a andar
const W=n=>ini('c14',n)-.06;
plano(AC,(t,u,d,T)=>{dia(4200);resto();const z=L(9,12.4,u);chico(-1.8,0,z,.15,T,{f:z*4,a:.9});libre([.9,1.5,z+4.2],[-1.6,1.3,z],62);});for(let i=0;i<3;i++)ev(AC+.1+i*.3,'paso_hierba',1);
plano(W(3),(t,u,d,T)=>{dia(5200);const x=L(-10.6,-14.4,u);chico(x,0,-2.6,-PI/2,T,{f:x*4,a:.9});libre([x-1.6,1.2,L(-7.8,-8.2,u)],[x-1.9,1.0,2.5],66)});for(let i=0;i<4;i++)ev(W(3)+.05+i*.26,'paso_hierba',.9);
plano(W(6),(t,u,d,T)=>{dia(7000);const z=L(41,37.4,u),x=BX,y=J.mundo.d.alto(Math.floor(x),Math.floor(z));Z.rayos=2;chico(x,alturaL(J,x,z),z,PI,T,{f:z*4,a:.9});libre([x+3.3,alturaL(J,x,z)+1.5,z+3.0],[x-.3,alturaL(J,x,z)+1.5,z-1.2],66)});for(let i=0;i<4;i++)ev(W(6)+.05+i*.26,'paso_hierba',.9)}
}
const BX=26.5,alturaL=(J,x,z)=>{const h=a=>J.mundo.d.alto(Math.floor(x),a),f=Math.floor(z),q=z-f;return h(f)};
