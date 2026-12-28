// Lo que comparten los tramos del minuto 5 en adelante: el reparto, moverse, particulas, el puesto y las tiendas, y el marcador de diamantes con la mochila.
import {cl,L,V,S,sal,ent,tramo,reb} from '../motor/montaje.js';import {rng} from '../motor/azar.js';
export const PI=Math.PI,sin=Math.sin,cos=Math.cos,mirar=(x,z,X,Zz)=>Math.atan2(X-x,Zz-z);
export const TIENDAS=[];for(const z of[26,22,18,14,10])for(const s of[1,-1])TIENDAS.push([s,z]); // de la mas cercana a la camara a la mas lejana
export const ayudas=async(J,{gente=0,plano=0}={})=>{const{cartel,enPantalla,B,T:TX,M,H,Z,yo,bicho,mundo,ini,fin,pieza,objeto,mota,VZ}=J,{ID}=await import('../motor/mc/mundo.js');
const K={PI,sin,cos,mirar};K.D=(id,n,a=.08)=>ini(id,n)-a;K.tit=(x,q,o)=>Z.hud.push(c=>H.titulo(c,x,q,o));K.dice=(x,o)=>Z.hud.push(c=>H.subt(c,x,o));const capa=K.capa=n=>M.capas[n];
K.al=o=>bicho(M.modelos.aldeano,TX['ald_'+o],{esc:.9375});const OF=['librarian','shepherd','weaponsmith','farmer','cartographer','fletcher','butcher','cleric'];K.G=[...Array(gente)].map((_,i)=>K.al(OF[i%7]));
// los pies: el camino y la tierra labrada son un dieciseisavo mas bajos
const ras=K.ras=(x,z)=>{if(plano)return 0;const k=[Math.floor(x),-1,Math.floor(z)].join(),i=Z.ed[k]?ID[Z.ed[k]]:mundo.get(Math.floor(x),-1,Math.floor(z));return i===ID.labranza||i===ID.camino?-1/16:0};
K.chico=(x,z,ry,T,o={},y)=>B.humano(yo.en(x,y??ras(x,z),z,ry),{T,...o});K.vil=(b,x,z,ry,o={},y)=>B.aldeano(b.en(x,y??ras(x,z),z,ry),o);
K.ARR={bd:[-2.86,0,-.03],bi:[-2.86,0,.03]};K.DA={bd:[-1.35,0,.05]}; // brazos arriba; brazo al frente, ofreciendo algo
// estrellitas, corazones, enfados
const chispas=K.chispas=(t,x,y,z,n,cp,{r=.5,r0=0,sube=.6,vida=.9,e=.11,sd=1,cada=.03,em=0}={})=>{for(let i=0;i<n;i++){const q=rng(sd*53+i*11),k=(t-i*cada)/vida;const a=r0?(i%2?0:PI)+(q()-.5)*.8:q()*6.28,R=r0?L(r0,r0+.35,q()):r*Math.sqrt(q()),h=q()*.7;if(k<0||k>=1)continue;mota(x+cos(a)*R,y+h+k*sube,z+sin(a)*R,e*(k>.8?(1-k)*5:1),capa(cp),0,0,1,1,{du:1,bl:.7,em})}};
K.salta=(n,t,x0,z0,x1,z1,{h=.7,v=.45,y=.0,e=.5}={})=>{const k=cl(t/v);if(t<0)return;if(k>=1)objeto(n,x1,y,z1,t+x1*3,{e});else pieza(n,L(x0,x1,k),y+.2+4*h*k*(1-k),L(z0,z1,k),{ry:t*9,e})};
// migas de lo que se come, desde la boca
K.migas=(q,x,y,z,ry,n,cada=.105,tot=30)=>{for(let i=0;i<tot;i++){const r=rng(i*7+2),s=(i%10)*cada,k=q-s,vi=.35+r()*.2;if(k<0||k>vi)continue;const a=ry+(r()-.5)*2.2;mota(x+sin(a)*(.3+.9*k),y+.7*k*r()-2.2*k*k,z+cos(a)*(.3+.9*k),.03,capa(n),.3+r()*.3,.3+r()*.3,1,1)}};
// vapor o humo claro de la comida caliente
K.vapor=(T,x,y,z,{n=5,sube=.9,e=.07,sd=1}={})=>{for(let i=0;i<n;i++){const q=rng(sd*31+i*7),k=(T/(.9+q()*.7)+q())%1;mota(x+(q()-.5)*.3+.1*sin(T*2+i),y+k*sube,z+(q()-.5)*.3,e*(.7+k),capa('humo'+Math.max(0,7-(k*8|0))),0,0,1,1.5,{du:1,bl:.5})}};
// un cartel que se puede repetir: mismo dibujo en todas las tiendas
K.letrero=(t,ic,n=1)=>[...Array(n)].map(()=>cartel((c,e)=>{H.texto(c,t,ic?9.2*e:12*e,(ic?3.1:2.6)*e,{s:t.length>6?6:9,col:'#1c1408',sombra:0});if(ic)H.icono(c,ic,17.4*e,2.6*e,6)}));
// ---- las tiendas de la calle ---- [lado, z]: mostrador hacia la calle y toldo a rayas. k: 0..1, sube desde el suelo
K.tienda=([s,z],n=3)=>{const pon=(x,y,zz,b)=>Z.ed[x+','+y+','+zz]=b,X=a=>s>0?a:-a-1;for(const d of[-1,0,1]){pon(X(3),0,z+d,'tablon');if(n>1&&d){pon(X(3),1,z+d,'valla');pon(X(5),0,z+d,'valla');pon(X(5),1,z+d,'valla')}if(n>2)for(const a of[3,4,5])pon(X(a),2,z+d,d?'toldo':'toldo_b')}};
K.genero=([s,z],q='fritas',n=4)=>{for(let i=0;i<n;i++)pieza(q,s*3.5+.0,1.24,z+.5-.95+i*.62,{ry:s>0?-PI/2:PI/2,e:.46})};
K.dueno=(b,[s,z],T,o={})=>K.vil(b,s*4.45,z+.5,s>0?-PI/2:PI/2,{cab:[.05*sin(T*2+z),.2*sin(T*1.2+z*1.7),0],...o},0);
// ---- marcador ---- cuando sube y cuanto
const HAY=[['s1',0,40],['s1',12,64],['k10',2,120],['s3',12,260],['s3',14,430],['s3',16,800],['s4',2,1000],['s4',4,10000],['s4',7,100000],['s8',7,140000],['s10',1,200000],['s10',3,300000],['s10',5,400000],['b39',0,400000],['b39',1,0]].map(([i,n,v])=>[VZ.lineas[i]?ini(i,n):1e9,v]);
K.dia=T=>{let v=40;for(const[t,n]of HAY)if(T>=t)v=L(v,n,sal(cl((T-t)/(n?.45:1.3))));return Math.round(v)};
K.marcador=(c,T)=>H.jefe(c,K.dia(T),{k:1});
// ---- mochila ---- lo que lleva: [[desde, casilla, que, cuantos]...]
K.mochila=(T,L_,o={})=>{const q=[];for(const[t,i,n,c]of L_)if(T>=t)q[i]=n?[n,c]:null;const g=Math.min(64,K.dia(T));if(!o.sinDia)q[8]=g?['gema',g]:null;Object.assign(Z.pan,{inv:q,vida:20,hambre:20,golpe:false,sel:0,salto:null,...o})};
return K};
