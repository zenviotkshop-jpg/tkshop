// LA CUEVA DE KRAMPUS: la montana esta hueca. Cascadas de chocolate que salen de rosquillas gigantes, un lago de caramelo hirviendo, bastones como columnas, cristales de azucar
// y, colgado del techo, un arbol de Navidad boca abajo; los adornos son vecinos convertidos en caramelo. Debajo de la punta, en la isla, duerme el.
// Se entra por el balcon: suelo en y=0, z de 6 a 16, mirando a -z.
import * as THREE from 'three';import {Mundo} from '../motor/mundo.js';import {rng} from '../motor/texturas.js';import {matMundo,G} from '../motor/luz.js';
const h2=(a,b)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5453;return v-Math.floor(v)};
const LA=(c,e=0)=>({all:'lana',tint:c,emis:e}),BOM=(c,e=2)=>({all:'bombilla',tint:c,emis:e}),YE=c=>({all:'yeso',tint:c}),TR=c=>({all:'tronco',tint:c||'#ffffff'}),OBL=c=>({all:'tablas',tint:c}),FAR={all:'farol',emis:2.6,luz:1},ME={all:'piedra',tint:'#aeb8d8'};
export const ISLA=[0,-4,-36],PUNTA=[0,13,-36],LAGO=-13; // donde duerme Krampus, la punta del arbol y la altura del caramelo
export const PALOS=[['#e8202c','#fff1ea'],['#1f9a4c','#f4fff0'],['#ff4f9a','#fff0f6'],['#2a7fe8','#eef8ff'],['#ff8a1e','#fff4e0']];
export function gigacueva(E){
 const m=new Mundo(84,100,112,-42,-20,-86),r=rng(77),C=[0,26,-34];
 // ---- la roca: capas como de tarta, con glaseado que gotea ----
 const RO=['#4a3570','#5d3f86','#43306a','#6a4690'].map(c=>m.def({all:'piedra',tint:c})),GL=m.def({all:'yeso',tint:'#ff9ac6'}),GL2=m.def({all:'yeso',tint:'#ffe9d6'}),CH=m.def({all:'piedra',tint:'#5a3226'}),LG=m.def(BOM('#ff8420',.62)),LG2=m.def(BOM('#ffb340',.95)),CO=m.def({all:'piedra',tint:'#7a3f1c'});
 const ang=(x,z)=>Math.atan2(z-C[2],x-C[0]),dentro=(x,y,z)=>{const a=ang(x,z),b=Math.floor((y+20)/5),q=Math.sin(b*2.4)*.055+Math.sin(a*5+b*1.7)*.05+Math.sin(a*11-b)*.028;const e=Math.hypot((x-C[0])/37,(z-C[2])/43)**2+((y-C[1])/(y>C[1]?47:56))**2;return e<1-q};
 for(let x=-42;x<42;x++)for(let y=-20;y<80;y++)for(let z=-86;z<26;z++){if(dentro(x+.5,y+.5,z+.5)&&y>=LAGO)continue;const b=Math.floor((y+20)/5),h=(y+20)%5;
  if(y<LAGO){if(y===LAGO-1)m.set(x,y,z,(h2(x>>1,z>>1)<.13?CO:h2(x,z*3+7)<.24?LG2:LG));continue}
  // el glaseado: el canto de cada tercera capa, con chorretones
  const g=b%3===1&&h>=4-((x*5+z*3)&3?0:2)-((x+z*2)%5===0?1:0);m.set(x,y,z,g?(b%2?GL:GL2):RO[(b+((x+y+z)%7===0?1:0))%4])}
 const libre=(x,y,z)=>!m.get(x,y,z);
 // ---- el tunel y el balcon ----
 m.fill(-4,0,8,3,6,25,0);m.fill(-10,-6,5,9,-1,20,m.def({all:'piedra',tint:'#6b4c94'}));m.fill(-9,-1,5,8,-1,20,m.def({all:'losa',tint:'#c9a8e8'}));m.fill(-10,0,5,9,9,18,0);for(let z=-6;z<15;z++){const k=Math.max(0,(14-z)/14);m.fill(-11-Math.round(k*5),0,z,10+Math.round(k*5),10+Math.round(k*20),z,0)}
 for(const s of[-1,1])for(let i=0;i<14;i++)m.box(s*4.6-.45,i*.55,17.4,s*4.6+.45,i*.55+.55,18.2,LA(i&1?'#fff1ea':'#e8202c'));
 for(let x=-10;x<10;x++){if(Math.abs(x+.5)<2)continue;m.box(x+.35,0,5.1,x+.65,1.0,5.4,ME);m.box(x,1.0,5.0,x+1,1.22,5.5,ME)}for(const x of[-9.4,-2.4,2.4,9.4]){m.box(x-.16,0,5.0,x+.16,2.9,5.4,TR());m.box(x-.42,2.9,4.8,x+.42,3.7,5.6,FAR);m.luz(x,3.2,6,15)}
 // ---- la isla y su cama de envoltorios ----
 for(let x=-15;x<15;x++)for(let z=-51;z<-21;z++){const d=Math.hypot(x+.5,z+.5-ISLA[2]),a=ang(x,z);for(let y=LAGO-1;y<ISLA[1];y++){const R0=11.5+(ISLA[1]-y)*.34+Math.sin(a*7+y*.8)*.8;if(d<R0)m.set(x,y,z,y===ISLA[1]-1?GL2:y>ISLA[1]-3-((x*3+z*7)&1)-((x+z)%5===0?2:0)?GL:CH)}}
 for(let i=0;i<70;i++){const a=r()*6.28,R0=6.6+r()*4,x=Math.cos(a)*R0,z=ISLA[2]+Math.sin(a)*R0;if(Math.abs(x)<2.6&&z>ISLA[2]+4)continue;const c=PALOS[r()*5|0],s=.35+r()*.5,y=ISLA[1];m.box(x-s,y,z-s,x+s,y+s*1.3,z+s,LA(c[0],.12));m.box(x-s*1.7,y+s*.4,z-s*.25,x+s*1.7,y+s*.9,z+s*.25,LA(c[1],.1))}
 // ---- la pasarela de barquillo, del balcon a la isla ----
 const PZ0=5,PZ1=ISLA[2]+11.6,py=u=>u*ISLA[1]-Math.sin(u*Math.PI)*2.6;const N=34;for(let i=0;i<N;i++){const u=(i+.5)/N,z=PZ0+(PZ1-PZ0)*u,y=py(u);m.box(-1.8,y-.32,z-.42,1.8,y,z+.42,OBL(i&1?'#ffc98a':'#e8a45e'));for(const s of[-1,1]){m.box(s*1.75-.08,y+1.05,z-.5,s*1.75+.08,y+1.2,z+.5,ME);if(i%4===1){for(let k=0;k<5;k++)m.box(s*1.75-.13,y+k*.28,z-.13,s*1.75+.13,y+k*.28+.28,z+.13,LA(k&1?'#fff1ea':'#e8202c'));if(i%8===1){m.box(s*1.75-.3,y+1.4,z-.3,s*1.75+.3,y+2.0,z+.3,FAR);m.luz(s*1.75,y+1.8,z,14)}}}}
 // ---- bastones de caramelo gigantes: columnas que salen del lago ----
 const baston=(x,z,y0,H,w,c,s)=>{let n=0;const cu=(a,b,q,A,B,Q)=>{const e=(n&1)*.035;m.box(a-e,b-e*.5,q-e,A+e,B+e*.5,Q+e,LA(c[n++&1],.10))};for(let y=y0;y<y0+H;y+=w*.9)cu(x-w,y,z-w,x+w,y+w*.9,z+w);const R0=w*3.2;for(let i=0;i<=10;i++){const a=Math.PI*(1-i/10*1.12),X=x+s*(R0+Math.cos(a)*R0),Y=y0+H+Math.sin(a)*R0;cu(X-w*.98,Y-w*.9,z-w,X+w*.98,Y+w*.9,z+w)}};
 baston(-22,-20,LAGO,24,1.5,PALOS[0],1);baston(23,-26,LAGO,31,1.7,PALOS[2],-1);baston(20,-64,LAGO,26,1.5,PALOS[3],-1);baston(-13,-2,LAGO,9,.9,PALOS[4],1);baston(14,-4,LAGO,12,1.0,PALOS[0],-1);
 // ---- estalactitas y estalagmitas banadas en chocolate ----
 for(let i=0;i<64;i++){const a=r()*6.28,q=10+r()*26,x=Math.round(Math.cos(a)*q),z=Math.round(C[2]+Math.sin(a)*q*1.1);let y=78;while(y>20&&!libre(x,y,z))y--;if(y<40)continue;const l=5+r()*13|0;for(let k=0;k<l;k++){const w=Math.round((1-k/l)*(l>10?2:1));m.fill(x-w,y-k,z-w,x+w,y-k,z+w,k<l*.35?RO[1]:k>l-3?GL2:CH)}}
 // ---- cristales de azucar que alumbran, en las repisas ----
 const CR=['#57e6ff','#ff6ad8','#ffd84a','#8affb0','#b48aff'],repisas=[];for(let i=0;i<900&&repisas.length<74;i++){const x=-38+r()*76|0,z=-78+r()*86|0,y=-12+r()*62|0;if(!libre(x,y,z)||libre(x,y-1,z)||y-1<LAGO||Math.hypot(x,z-ISLA[2])<17||Math.abs(x)<11&&z>3)continue;if(repisas.some(p=>Math.hypot(p[0]-x,p[1]-y,p[2]-z)<6))continue;repisas.push([x,y,z])}
 repisas.forEach(([x,y,z],i)=>{const c=CR[i%5];if(i%4===3){// piruleta plantada
   const h=3+r()*3,R0=1.5+r(),q=PALOS[i%5];m.box(x-.16,y,z-.16,x+.16,y+h,z+.16,LA('#ffffff'));for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++){const d=Math.hypot(a,b);if(d>3.4)continue;const e=R0/3.4,k=(Math.atan2(b,a)/6.283*3+d*.24+4)%1<.5;m.box(x+(a-.5)*e,y+h+R0+(b-.5)*e,z-.25,x+(a+.5)*e,y+h+R0+(b+.5)*e,z+.25,LA(k?q[0]:q[1],.4))}m.luz(x,y+h+R0,z+1,10);return}
  for(let k=0;k<5;k++){const a=k*1.3+i,d=k?.9+r()*.5:0,w=.5+r()*.5-(k?.12:0),h=(k?1.6:4.2)+r()*3,X=x+Math.cos(a)*d,Z=z+Math.sin(a)*d;m.box(X-w,y-.3,Z-w,X+w,y+h,Z+w,BOM(c,.85));m.box(X-w*.6,y+h,Z-w*.6,X+w*.6,y+h+w,Z+w*.6,BOM('#ffffff',.9))}m.luz(x,y+2,z,13)});
 // ---- el arbol boca abajo ----
 const HO=m.def({all:'hojas',tint:'#3fae8c'}),HO2=m.def({all:'hojas',tint:'#2f8f86'}),TX=PUNTA[0],TZ=PUNTA[2],rad=y=>{const k=(y-PUNTA[1])/47,f=((y-PUNTA[1])%7.8)/7.8;return(1.2+k*17)*(.60+.46*f)};
 for(let y=PUNTA[1];y<PUNTA[1]+47;y++){const R0=rad(y);for(let x=-19;x<19;x++)for(let z=-19;z<19;z++){const d=Math.max(Math.hypot(x+.5,z+.5),(Math.abs(x+.5)+Math.abs(z+.5))*.74);if(d<R0&&d>R0-3.2)m.set(TX+x,y,TZ+z,((x*3+y*5+z)&3)?HO:HO2)}}
 m.fill(TX-2,PUNTA[1]+44,TZ-2,TX+1,79,TZ+1,m.def(TR('#b08a6a')));for(let i=0;i<8;i++){const a=i*.785;for(let k=0;k<11;k++){const x=TX+Math.cos(a)*(2+k),z=TZ+Math.sin(a)*(2+k),y=68+k*.45;m.box(x-.9,y-.6,z-.9,x+.9,y+1.4,z+.9,TR('#b08a6a'))}}
 const LUC=['#ff4b4b','#ffd84a','#4ad0ff','#ff7ad0','#8aff6a'];for(let j=0;j<5;j++)for(let i=0;i<150;i++){const u=i/150,y=PUNTA[1]+1.5+u*45,a=u*30+j*1.257,R0=rad(Math.floor(y))+.34,x=TX+Math.cos(a)*R0,z=TZ+Math.sin(a)*R0;m.box(x-.2,y-.2,z-.2,x+.2,y+.2,z+.2,BOM(LUC[(i+j)%5],3.2));if(i%13===0)m.luz(x+Math.cos(a)*.8,y,z+Math.sin(a)*.8,7)}
 // la estrella de la punta
 {const[x,y,z]=[TX,PUNTA[1]-1.1,TZ];for(const[w,h]of[[2.0,.45],[.45,2.0],[1.1,1.1]])m.box(x-w,y-h,z-.4,x+w,y+h,z+.4,BOM('#ffcf3a',3.2));m.luz(x,y-2,z+1,15)}
 // ---- los adornos: vecinos de caramelo colgados con cadenas (los de lejos son de cajas; los de cerca, personajes) ----
 const cad=(x,y0,y1,z)=>{for(let y=y0;y<y1;y+=.42)m.box(x-(((y/.42)|0)&1?.13:.05),y,z-(((y/.42)|0)&1?.05:.13),x+(((y/.42)|0)&1?.13:.05),y+.36,z+(((y/.42)|0)&1?.05:.13),ME)};
 const muneco=(x,y,z,c,k=1)=>{const b=(a0,b0,a1,b1,d,q)=>m.box(x+a0*k,y+b0*k,z-d*k,x+a1*k,y+b1*k,z+d*k,LA(q,.16));for(let i=0;i<4;i++)b(-.28,.75+i*.19,.28,.94+i*.19,.16,c[i&1]);for(let i=0;i<4;i++)for(const s of[-1,1]){b(s*.15-.12,i*.19,s*.15+.12,i*.19+.19,.13,c[(i+1)&1]);b(s*.42-.11,1.0+i*.19,s*.42+.11,1.19+i*.19,.11,c[i&1])}for(let i=0;i<3;i++)b(-.27,1.52+i*.18,.27,1.70+i*.18,.27,c[i&1]);for(const s of[-1,1])m.box(x+s*.13*k-.05,y+1.78*k,z+.27*k,x+s*.13*k+.05,y+1.92*k,z+.29*k,LA('#1a0a14'));m.box(x-.09*k,y+1.58*k,z+.27*k,x+.09*k,y+1.7*k,z+.29*k,LA('#1a0a14'))};
 const adornos=[];for(let p=0;p<6;p++){const y=PUNTA[1]+7+p*7.8,R0=rad(y-.5)*.95,n=5+p*3;for(let i=0;i<n;i++){const a=i/n*6.283+p*.7,x=TX+Math.cos(a)*(R0+.5),z=TZ+Math.sin(a)*(R0+.5),l=1.6+((i*7+p*3)%5)*.65,k=1.15;cad(x,y-l,y-.4,z);if((i+p)%5===4){const c=LUC[(i+p)%5];m.box(x-.8,y-l-1.6,z-.8,x+.8,y-l,z+.8,LA(c,.5));m.box(x-.3,y-l,z-.3,x+.3,y-l+.3,z+.3,{all:'oro',emis:.4})}else{muneco(x,y-l-2.1*k,z,PALOS[(i*3+p)%5],k);adornos.push([x,y-l-2.1*k,z])}}}
 // cadenas sueltas con faroles por toda la cueva
 for(const[x,z,y]of[[-15,-10,16],[17,-14,20],[-28,-38,14],[29,-42,24],[-9,-66,12],[9,-70,18],[-7,4,22],[8,0,27]]){let t=78;while(t>y&&!libre(x,t,z))t--;cad(x+.5,y+.9,t,z+.5);m.box(x-.1,y,z-.1,x+1.1,y+1.1,z+1.1,FAR);m.luz(x,y-1,z,15);m.luz(x+1,y+1,z+2,14)}
 for(let x=-34;x<34;x+=7)for(let z=-70;z<4;z+=7)if(libre(x,LAGO,z))m.luz(x,LAGO,z,13);
 // ---- las rosquillas de las que salen las cascadas ----
 const CAS=[[-26,34,-56,6,.55],[24,26,-60,5,-.5],[-31,20,-30,5,1.1],[31,38,-36,5,-1.15],[4,44,-73,7,0]].map(([x,y,z,w,a])=>{const nx=Math.sin(a),nz=Math.cos(a),R0=w*.95;for(let i=0;i<40;i++){const q=i/40*6.283;for(const[rr,c]of[[R0*.86,'#c98a4e'],[R0*1.16,'#d99a58']]){const A=Math.cos(q)*rr,B=Math.sin(q)*rr;m.box(x+A*nz-1.0,y+B-1.0,z-A*nx-1.0,x+A*nz+1.0,y+B+1.0,z-A*nx+1.0,YE(c));m.box(x+A*nz+nx*.9-.95,y+B-.95,z-A*nx+nz*.9-.95,x+A*nz+nx*.9+.95,y+B+.95,z-A*nx+nz*.9+.95,{...YE('#ff6fb4'),emis:.42});if(i%2)m.box(x+A*nz+nx*1.8-.22,y+B-.22,z-A*nx+nz*1.8-.22,x+A*nz+nx*1.8+.22,y+B+.22,z-A*nx+nz*1.8+.22,LA(LUC[i%5],.4))}}m.luz(x+nx*3,y,z+nz*3,13);return{x:x+nx*1.6,y,z:z+nz*1.6,w:w*1.15,a}});
 m.propagar();const g=new THREE.Group();const M=new THREE.Mesh(m.malla(),matMundo(E.arr));g.add(M);
 // cascadas de chocolate: salen de la rosquilla, saltan por los escalones de la roca y acaban en un charco con fresas y nubes. Antes eran tiras de arriba abajo y parecian un tronco:
 // ahora son filas de bloques que bajan todas a la vez, con bultos, vetas de chocolate con leche y un hilo de nata que serpentea
 const cub=new THREE.BoxGeometry(1,1,1),mch=E.mt([1,1,1],{bl:.30,fill:.22,rim:[.95,.80,.72]}),NC=9,MC=4,PA_=.82,VC=12,TAU=6.2832,o=new THREE.Object3D(),kol=new THREE.Color();o.rotation.order='YXZ';
 const NEG=[.050,.019,.010],CHO=[.092,.038,.019],LEC=[.195,.090,.045],NAT=[.82,.68,.52],BRI=[.46,.30,.21];
 const filas=CAS.map((c,j)=>{const nx=Math.sin(c.a),nz=Math.cos(c.a),lx=nz,lz=-nx,V=[[-1.4,c.y+.3],[1.5,c.y+.3]];let d0=1.9; // V: por donde baja [hacia fuera, altura]
  for(let y=Math.floor(c.y)-1;y>=LAGO;y--){let q=d0;for(const s of[-.5,-.25,0,.25,.5])for(let d=d0;d<34;d+=.5)if(libre(Math.floor(c.x+lx*s*c.w+nx*d),y,Math.floor(c.z+lz*s*c.w+nz*d))){q=Math.max(q,d);break}if(q>d0){V.push([d0+.9,y+1.9],[q+.9,y+1.9]);d0=q}}
  const fin=d0+.9;V.push([fin,LAGO-3]);const R0=[];for(let i=1;i<V.length;i++){const[a,b]=V[i-1],[p,q]=V[i],n=Math.max(1,Math.round(Math.hypot(p-a,q-b)*4));for(let k=0;k<n;k++)R0.push([a+(p-a)*k/n,b+(q-b)*k/n])}
  const via=R0.map((_,i)=>{let a=0,b=0;for(let k=-5;k<=5;k++){const p=R0[Math.min(R0.length-1,Math.max(0,i+k))];a+=p[0]/11;b+=p[1]/11}return[a,b]}),largo=via.length/4,n=Math.ceil(largo/PA_),K=q=>Math.max(1,Math.round(n*q/TAU))*TAU/n,ka=K(.59),kb=K(.29),kc=K(.12);
  const bul=(i,k)=>.6*Math.sin(i*ka+k*.75+j)+.4*Math.sin(i*kb-k*1.35+j*2),q=new THREE.InstancedMesh(cub,mch,n*NC);q.frustumCulled=false;
  for(let i=0;i<n;i++)for(let k=0;k<NC;k++){const b=bul(i,k),v=Math.abs(k-MC-2.4*Math.sin(i*kc+j)-.8*Math.sin(i*kb))<.55,z=.88+.24*h2(i,k+j*9);q.setColorAt(i*NC+k,kol.setRGB(...(v?NAT:b>.80?BRI:b>.42?LEC:b>-.25?CHO:NEG).map(w=>w*z)))}g.add(q);
  // el charco
  const X0=c.x+nx*fin,Z0=c.z+nz*fin,RP=c.w*1.25,ce=[];for(let a=-RP;a<=RP;a+=1.1)for(let b=-RP;b<=RP;b+=1.1){const r0=Math.hypot(a,b),an=Math.atan2(b,a);if(r0<RP*(.86+.14*Math.sin(an*5+j))&&libre(Math.floor(X0+a),LAGO,Math.floor(Z0+b)))ce.push([a,b,r0,an])}
  const ch=new THREE.InstancedMesh(cub,mch,Math.max(1,ce.length));ch.frustumCulled=false;for(let i=0;i<ce.length;i++)ch.setColorAt(i,kol.setRGB(...CHO));g.add(ch);return{...c,nx,nz,lx,lz,via,largo,n,bul,q,X0,Z0,RP,ce,ch}});
 // fresas y nubes de azucar flotando en los dos charcos que se ven de cerca, medio banadas
 const mz=(c,f=.24)=>E.mt(c,{fill:f,rim:[.7,.5,.5]}),ROJ=mz([.80,.030,.045]),VER=mz([.12,.48,.10]),BLA=mz([.94,.88,.84]),ROS=mz([.98,.46,.62]),PEP=mz([.98,.74,.26]),CHM=mz([.095,.040,.020]);
 const fresa=()=>{const q=new THREE.Group();q.add(E.cub(2.1,1.1,2.1,ROJ,0,1.35,0),E.cub(1.7,.9,1.7,ROJ,0,.45,0),E.cub(2.4,.30,.8,VER,0,2.0,0),E.cub(.8,.30,2.4,VER,0,2.0,0),E.cub(.32,.8,.32,VER,0,2.4,0),E.cub(1.86,.62,1.86,CHM,0,.20,0));for(const[a,b]of[[-.55,1.55],[.35,1.25],[.7,1.65],[-.15,1.1]])q.add(E.cub(.17,.24,.06,PEP,a,b,1.06),E.cub(.06,.24,.17,PEP,1.06,b,a),E.cub(.06,.24,.17,PEP,-1.06,b,-a));return q},
  nube=()=>{const q=new THREE.Group();q.add(E.cub(2.0,1.7,2.0,BLA,0,.75,0),E.cub(2.05,.42,2.05,ROS,0,.95,0),E.cub(2.1,.55,2.1,CHM,0,.08,0));return q};
 const flota=[];[0,1].forEach(j=>[[.2,.62],[1.1,.80],[2.0,.66],[2.9,.84],[-.75,.78],[-1.7,.70]].forEach(([a,r0],i)=>{const q=i%2?nube():fresa(),c=filas[j];q.userData={x:c.X0+(c.nx*Math.cos(a)+c.lx*Math.sin(a))*c.RP*r0,z:c.Z0+(c.nz*Math.cos(a)+c.lz*Math.sin(a))*c.RP*r0,i};if(libre(Math.floor(q.userData.x),LAGO,Math.floor(q.userData.z))){g.add(q);flota.push(q)}}));
 // el rayo de luna que entra por un agujero
 const ray=new THREE.Group(),mr=new THREE.MeshBasicMaterial({color:new THREE.Color(.30,.34,.62),transparent:true,opacity:.055,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});for(let i=0;i<5;i++){const q=new THREE.Mesh(new THREE.PlaneGeometry(3.5+i*1.6,84),mr);q.userData.sinSombra=1;q.position.set(-19+i*1.1,24,-24-i*2);q.rotation.set(0,.25*i-.5,-.50);ray.add(q)}g.add(ray);
 g.visible=false;return{g,M:g,m,adornos,CAS,luzEn:(x,y,z)=>m.luzEn(x-g.position.x,y-g.position.y,z-g.position.z),
  anda(t,L){const p=g.position;filas.forEach((c,j)=>{const N=c.via.length-1;
    for(let i=0;i<c.n;i++){const s=(i*PA_+t*VC)%(c.n*PA_),f=Math.min(N-1.001,s*4),e=Math.floor(f),A=c.via[e],B=c.via[e+1],d=A[0]+(B[0]-A[0])*(f-e),y=A[1]+(B[1]-A[1])*(f-e),l=Math.hypot(B[0]-A[0],B[1]-A[1])||1,Td=(B[0]-A[0])/l,Ty=(B[1]-A[1])/l,w=c.w/NC*(1+.25*s/c.largo);
     for(let k=0;k<NC;k++){const b=c.bul(i,k),u=.75*Math.cos((k-MC)*.34)-.4+.45*b,D=d-Ty*u,x=(k-MC)*w,ya=Math.abs(k-MC)===MC&&b<-.05?.01:1;o.position.set(c.x+c.lx*x+c.nx*D,y+Td*u,c.z+c.lz*x+c.nz*D);o.rotation.set(Math.atan2(-Td,-Ty),c.a,0);o.scale.set(w*1.05*ya,PA_*1.3,1.5*ya);o.updateMatrix();c.q.setMatrixAt(i*NC+k,o.matrix)}}
    c.q.instanceMatrix.needsUpdate=true;o.rotation.set(0,0,0);
    c.ce.forEach(([a,b,r0,an],i)=>{const h=Math.sin(r0*1.25-t*8),v=((an/TAU*2+r0*.15-t*.5)%1+1)%1<.15&&r0>1.6;o.position.set(c.X0+a,LAGO+.10+.20*h*Math.exp(-r0*.09),c.Z0+b);o.scale.set(1.12,.5,1.12);o.updateMatrix();c.ch.setMatrixAt(i,o.matrix);c.ch.setColorAt(i,kol.setRGB(...(v?NAT:h>.93?BRI:h>.55?LEC:h>-.3?CHO:NEG)))});c.ch.instanceMatrix.needsUpdate=true;c.ch.instanceColor.needsUpdate=true;
    if(L)for(let i=0;i<16;i++){const u=(t*1.5+i/16)%1,a=i*2.4;L.push([p.x+c.X0+Math.cos(a)*(1.2+u*4),p.y+LAGO+Math.sin(u*3.14)*(1.8+i%3*.8),p.z+c.Z0+Math.sin(a)*(1.2+u*4),.40*(1-u*.6),i%5?[.22,.10,.05]:[.9,.72,.55],i])}});
   flota.forEach(q=>{const{x,z,i}=q.userData;q.position.set(x,LAGO+.10+.22*Math.sin(t*3.1+i*1.7),z);q.rotation.set(.16*Math.sin(t*2.3+i),i*1.1+t*.25,.16*Math.cos(t*2.7+i*2))});
   if(L)for(let i=0;i<46;i++){const u=(t*.05+i*.618)%1,a=i*2.4,R0=6+(i*13%26);L.push([p.x+Math.cos(a+t*.05)*R0,p.y+LAGO+u*46,p.z+C[2]+Math.sin(a+t*.05)*R0,.10+.07*(i%3),i%3?[.9,.42,.10]:[.75,.42,.85],t+i])}}}}
// luz de la cueva: morada por arriba y naranja desde el lago
export function luzCueva(X,GC,t,o={}){const{E,F,G,Z}=X,{x=0,y=0,z=0,k=1}=o;E.malla.visible=E.esfera.visible=E.camp.visible=E.nubes.visible=false;E.luna.visible=false;GC.g.visible=true;GC.g.position.set(-x,-y,-z);Z.act=GC;Z.nieva=0;E.amb('noche');E.luna.visible=false;G.uTorch.value.set(2.2,1.12,.52);G.uSky.value.set(.30*k,.20*k,.52*k);G.uGnd.value.set(.62*k,.24*k,.07*k);G.uSunC.value.multiplyScalar(.22);G.uFogC.value.set(.17,.065,.20);G.uFogD.value=.0062;F.expo.value=1.08;GC.anda(t,Z.fx)}
