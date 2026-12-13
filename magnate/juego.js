// ================================================================
//  MAGNATE · el imperio
//  Juego de negocios en tiempo real. Un minuto real es un día del juego.
//  Cada negocio se gestiona: compras furgonetas, coches o locales,
//  pones precios, haces mejoras que tardan días y lidias con problemas
//  (averías, inspecciones, competencia, bajas…).
//  Además: rivales con nombre y OPAs, proveedores propios,
//  una ciudad que se conquista barrio a barrio, bolsa y dilemas.
// ================================================================
{
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const KEY='magnate-empresas-v1';
const rnd=Math.random, clamp=(v,a,b)=>v<a?a:v>b?b:v, pick=a=>a[Math.floor(rnd()*a.length)], unif=(a,b)=>a+rnd()*(b-a);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf=d=>new Intl.NumberFormat('es-ES',{maximumFractionDigits:d,minimumFractionDigits:0,useGrouping:'always'});
const NF0=nf(0),NF1=nf(1),NF2=nf(2);
function eur(n){const a=Math.abs(n),s=n<0?'−':'';
  if(a>=1e12)return s+NF2.format(a/1e12)+' billones €';
  if(a>=1e9)return s+NF2.format(a/1e9)+' mil M €';
  if(a>=1e6)return s+NF2.format(a/1e6)+' M €';
  return s+(a<1000?NF1:NF0).format(a)+' €'}
const eurS=n=>(n>=0?'+':'')+eur(n);
const pct=n=>(n>=0?'+':'')+NF1.format(n*100)+' %';
const cap=s=>s[0].toUpperCase()+s.slice(1);
// un día del juego dura un minuto real
const DIA=60;
function dur(sec){const d=Math.max(0,sec)/DIA;if(d<1){const h=Math.max(1,Math.ceil(d*24));return h+' h'}const r=d<10?Math.round(d*10)/10:Math.round(d);return NF1.format(r)+(r===1?' día':' días')}
function tiempo(s){s=Math.max(0,Math.round(s));if(s<60)return s+' s';if(s<3600)return Math.floor(s/60)+' min';const h=Math.floor(s/3600);return h+' h'+(s%3600>=60?' '+Math.floor(s%3600/60)+' min':'')}
const FECHA=new Intl.DateTimeFormat('es-ES',{day:'numeric',month:'short',year:'numeric'});
const fecha=t=>FECHA.format(new Date(2027,0,1+Math.floor(t/DIA)));
const redondo=x=>{const p=Math.pow(10,Math.max(0,Math.floor(Math.log10(x))-1));return Math.round(x/p)*p};

// ---------------- negocios ----------------
// [id, nombre, activo, plural, género, licencia, coste del activo, días que tarda en llegar,
//  días en pagarse, margen, demanda base (cuántos activos pide el mercado), proveedores, mejoras]
const NEGS=[
 ['foodtruck','Food trucks','furgoneta','furgonetas','f',2000,8000,1,12,.45,4,['granja'],[
   ['Redes sociales','Fotos y vídeos de tus platos en Instagram y TikTok.',{dem:.25,rat:.2}],
   ['Licencia para festivales','Puedes ir a conciertos y ferias, donde se vende el triple.',{dem:.4}],
   ['Carta gourmet','Hamburguesas de autor, más caras.',{rev:.25,rat:.2}],
   ['Cocinas nuevas','Gastan menos gas y electricidad.',{cost:.15}]]],
 ['taxi','Taxis','coche','coches','m',12000,22000,1,16,.4,8,[],[
   ['App de reservas','Tus clientes piden el taxi desde el móvil.',{dem:.35}],
   ['Flota híbrida','Gastas mucha menos gasolina.',{cost:.25}],
   ['Seguro a todo riesgo','Accidentes y averías te cuestan la mitad.',{seg:1}],
   ['Licencia del aeropuerto','Carreras más largas y mejor pagadas.',{rev:.3}]]],
 ['granja','Granja','nave','naves','f',25000,60000,3,20,.4,6,[],[
   ['Ordeño automático','Robots que ordeñan solos.',{cost:.2}],
   ['Veterinario propio','Menos enfermedades y sustos.',{seg:1}],
   ['Venta directa online','Vendes a tiendas y particulares sin intermediarios.',{dem:.3}],
   ['Certificado ecológico','Vendes más caro.',{rev:.3,rat:.3}]]],
 ['cafeteria','Cafeterías','local','locales','m',30000,90000,4,24,.35,5,['granja'],[
   ['Cafetera profesional','El café sale mucho mejor.',{rev:.1,rat:.5}],
   ['Terraza','Más mesas y más clientes.',{dem:.35}],
   ['Carta de brunch','Más gasto por cliente los fines de semana.',{rev:.25}],
   ['App de pedidos','Pide y recoge sin hacer cola.',{dem:.2,rat:.2}]]],
 ['gimnasio','Gimnasios','centro','centros','m',100000,300000,6,30,.4,4,[],[
   ['Clases dirigidas','Spinning, yoga y crossfit.',{dem:.3,rat:.2}],
   ['Acceso 24 h con tarjeta','Menos personal en recepción.',{cost:.2}],
   ['Zona de spa','Cuota premium más cara.',{rev:.3}],
   ['App de entrenamiento','Rutinas personalizadas para cada socio.',{dem:.25,rat:.2}]]],
 ['restaurante','Restaurantes','restaurante','restaurantes','m',150000,450000,6,36,.35,5,['granja'],[
   ['Servicio a domicilio','Repartos con tus propios riders.',{dem:.35}],
   ['Reforma del comedor','Más bonito y más cómodo.',{dem:.15,rat:.4}],
   ['Bodega propia','Los vinos dejan mucho margen.',{rev:.15}],
   ['Chef con estrella','Un chef famoso firma tu carta.',{rev:.4,rat:.5}]]],
 ['transporte','Transportes','camión','camiones','m',400000,120000,2,42,.35,12,[],[
   ['Rastreo GPS','Sabes dónde está cada camión: menos robos y retrasos.',{seg:1,rat:.2}],
   ['Almacén propio','Dejas de pagar alquiler a otros.',{cost:.2}],
   ['Contrato con grandes superficies','Carga asegurada todo el año.',{dem:.4}],
   ['Camiones eléctricos','Casi no gastas combustible.',{cost:.2}]]],
 ['super','Supermercados','supermercado','supermercados','m',1500000,2500000,10,50,.3,6,['granja','transporte'],[
   ['Cajas de autocobro','Necesitas menos cajeros.',{cost:.2}],
   ['Marca blanca','Productos propios con más margen.',{rev:.25}],
   ['Compra online','Reparto a domicilio.',{dem:.35}],
   ['Panadería propia','Pan recién hecho todo el día.',{dem:.15,rat:.4}]]],
 ['constructora','Constructora','cuadrilla','cuadrillas','f',5000000,4000000,5,60,.3,6,['transporte'],[
   ['Maquinaria propia','Grúas y excavadoras tuyas: no las alquilas.',{cost:.2}],
   ['Certificación ISO','Menos accidentes laborales y multas.',{seg:1,rat:.2}],
   ['Concursos públicos','Obras para el Ayuntamiento y el Estado.',{dem:.4}],
   ['Promoción de viviendas','Construyes y vendes tus propios pisos.',{rev:.35}]]],
 ['hotel','Hoteles','hotel','hoteles','m',20000000,30000000,20,70,.35,4,['constructora'],[
   ['Web de reservas propia','Te ahorras las comisiones de las plataformas.',{cost:.15}],
   ['Acuerdos con agencias','Grupos y congresos todo el año.',{dem:.35}],
   ['Spa y restaurante','Más gasto por huésped.',{rev:.3}],
   ['Reforma de cinco estrellas','Suites, piscina en la azotea y mayordomo.',{rev:.25,rat:.5}]]],
 ['software','Software','equipo','equipos','m',40000000,15000000,8,80,.45,8,['energia'],[
   ['Servidores en la nube','Pagas solo lo que usas.',{cost:.2}],
   ['Equipo de ciberseguridad','Los hackeos te afectan mucho menos.',{seg:1}],
   ['Versión premium','Funciones de pago para empresas.',{rev:.4}],
   ['Expansión a Estados Unidos','Un mercado diez veces más grande.',{dem:.5}]]],
 ['energia','Energía solar','parque solar','parques solares','m',100000000,80000000,25,95,.55,6,[],[
   ['Paneles bifaciales','Captan luz por las dos caras.',{rev:.2}],
   ['Mantenimiento con drones','Revisan los paneles sin técnicos.',{cost:.2}],
   ['Baterías de almacenamiento','Vendes la energía de noche, cuando es más cara.',{rev:.3}],
   ['Contrato a 20 años','Una eléctrica te compra todo lo que produces.',{dem:.3,seg:1}]]],
 ['aerolinea','Aerolínea','avión','aviones','m',500000000,120000000,15,110,.25,12,[],[
   ['Aviones de nueva generación','Un 25 % menos de queroseno.',{cost:.25}],
   ['Clase business','Billetes mucho más caros.',{rev:.3}],
   ['Rutas a América','Vuelos largos llenos todo el año.',{dem:.45}],
   ['Programa de fidelidad','Los clientes vuelven.',{dem:.15,rat:.4}]]],
 ['banco','Banco','país','países','m',3000000000,2000000000,30,130,.4,8,['software'],[
   ['Banca móvil','Cierras sucursales y todo va por la app.',{cost:.25}],
   ['Ciberseguridad bancaria','Los ataques te cuestan mucho menos.',{seg:1}],
   ['Gestión de patrimonios','Clientes ricos con comisiones altas.',{rev:.35}],
   ['Expansión a Latinoamérica','Millones de clientes nuevos.',{dem:.5}]]],
].map(([id,n,a,ap,g,lic,ac,dias,pb,m,dem,prov,ups],i)=>{const net=ac/pb,rev=net/m;
  return{id,n,a,ap,g,lic,ac,t:dias*DIA,net,rev,cost:rev-net,dem,prov,i,
    ups:ups.map(([n,d,e],k)=>({n,d,e,c:redondo(ac*[1.2,2.5,5,10][k]),t:Math.round([2,4,7,12][k]*(1+i*.08))*DIA}))}});
const NG=Object.fromEntries(NEGS.map(b=>[b.id,b]));
NEGS.forEach(b=>b.out=NEGS.filter(x=>x.prov.includes(b.id)).map(x=>x.id));
const ART=b=>b.g==='f'?'una':'un';
const PRECIO=[{n:'Baratos',r:.9,d:1.2,rat:.3,x:'Más clientes, menos margen. Suben las valoraciones.'},{n:'Normales',r:1,d:1,rat:0,x:'El precio de la competencia.'},{n:'Caros',r:1.12,d:.78,rat:-.5,x:'Ganas más por cliente, pero vienen menos y bajan las valoraciones.'}];
const ASSET_RATE=1.1;

// ---------------- tu trabajo ----------------
// [puesto, sueldo al día, curso para llegar, coste, días]
const JOBS=[['Repartidor',90],['Camionero',160,'Carnet de camión',1500,3],['Encargado de almacén',280,'Curso de logística',6000,6],['Jefe de operaciones',500,'Máster en dirección de empresas',25000,10],['Director general',1000,'MBA en el extranjero',90000,20]];

// ---------------- rivales ----------------
// [id, nombre, grupo, sector, color, patrimonio inicial]
const RIV=[
  ['bellido','Sergio Bellido','Bellido Restauración','restaurante','#dc2626',1.2e4],
  ['ortuno','Teresa Ortuño','Ortuño Logística','transporte','#64748b',5e4],
  ['valdes','Rodrigo Valdés','Valdés Fitness','gimnasio','#7c3aed',5e5],
  ['guzman','Andrés Guzmán','Guzmán Alimentación','super','#0d9488',3.6e6],
  ['escriva','Javier Escrivá','Escrivá Construcciones','constructora','#a16207',2.6e7],
  ['ibarra','Carmen Ibarra','Ibarra Energía','energia','#0284c7',1.6e8],
  ['montenegro','Lucía Montenegro','Montenegro Hoteles','hotel','#db2777',1.1e9],
  ['lasarte','Íñigo Lasarte','Lasarte Air','aerolinea','#1e293b',1.2e10],
  ['solis','Marta Solís','Solís Tech','software','#2563eb',3e10],
  ['arriaga','Elena Arriaga','Arriaga Banca','banco','#9333ea',6e10],
].map(([id,n,g,sec,col,w0])=>({id,n,g,sec,col,w0}));
const R=Object.fromEntries(RIV.map(r=>[r.id,r]));
// Los rivales crecen deprisa al principio y más despacio después, como una empresa real.
const rivalBase=(r,t)=>r.w0*Math.sqrt(1+t/3600);

// ---------------- la ciudad ----------------
const BARRIOS=[
  ['Usera',30000],['Puente de Vallecas',45000],['Carabanchel',60000],['Latina',85000],
  ['Tetuán',130000],['Arganzuela',200000],['Moncloa',320000],['Chamartín',500000],
  ['Retiro',800000],['Chamberí',1.3e6],['Centro',2e6],['Salamanca',3.5e6]];
const LOCALES=6, ALQ=1/45; // un local paga al día 1/45 de lo que vale

// ---------------- mercado ----------------
const ACTIVOS=[['ibex','IBEX 35',11800,.00002,.003],['sp','S&P 500',6100,.00003,.0028],['oro','Oro (onza)',2650,.00002,.002],['btc','Bitcoin',92000,.00005,.009]];
const INTERES=.004, DESCUBIERTO=.01; // al día

// ---------------- lujo ----------------
const SHOP={};TIENDA.forEach(([id,cat,n,price,,,model])=>SHOP[id]={id,cat,n,price,model});
const CATS=[...new Set(TIENDA.map(t=>t[1]))];
const VAL_H={car:-.06,classic:.03,house:.025,boat:-.05,plane:-.05,tech:-.12,watch:.02,jewel:.005,art:.03,relic:.035,collect:.02,wine:.025,pet:0};
const COMPORTA={car:'Pierde valor',classic:'Se revaloriza',house:'Sube con el tiempo',boat:'Pierde valor',plane:'Pierde valor',tech:'Pierde valor rápido',watch:'Se revaloriza',jewel:'Mantiene su valor',art:'Sube y baja',relic:'Se revaloriza',collect:'Se revaloriza',wine:'Mejora con los años',pet:'Compañía'};

// ---------------- estado ----------------
function nuevo(){const S={v:2,money:12000,earned:0,t:0,last:Date.now(),b:{},job:0,curso:null,trabaja:true,rep:50,riesgo:0,buffs:[],stake:1,ipo:false,ghist:[],mkt:1,
  loc:BARRIOS.map(()=>Array(LOCALES).fill(null)),bp:BARRIOS.map(()=>1),debt:0,ups:0,lastBM:-1e9,
  riv:{},hold:{},fil:[],prices:{},ph:{},assets:{},own:[],uid:1,news:[],dil:null,nextDil:5*DIA,nextOpa:25*DIA,nextRivLoc:90,jail:0,metas:[],seen:{},cool:{},mods:{}};
  RIV.forEach(r=>{S.riv[r.id]={m:1,out:false};S.hold[r.id]=0});
  ACTIVOS.forEach(([id,,p])=>{S.prices[id]=p;S.ph[id]=[p];S.assets[id]=0});
  RIV.forEach((r,i)=>{for(let k=0;k<2;k++){const b=Math.min(BARRIOS.length-1,Math.floor(i*1.2)+k);const f=S.loc[b].lastIndexOf(null);if(f>=0)S.loc[b][f]=r.id}});
  return S}
function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&d.v===2){d.dil=null;return d}}catch(e){}return nuevo()}
let S=load();
const UI={tab:'inicio',cat:'Coches',barrio:null,neg:null,bolsa:'grupo',todos:false,modalOn:null,sim:false};
function save(){if(UI.sim)return;S.last=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}

// ---------------- cálculos ----------------
const ids=()=>Object.keys(S.b);
const rivW=id=>{const s=S.riv[id];return s.out?0:rivalBase(R[id],S.t)*s.m};
const repF=()=>.75+S.rep/200;
const dominados=()=>S.loc.filter(l=>l.every(o=>o==='yo')).length;
function buffMult(id){let m=1;for(const f of S.buffs)if(f.until>S.t&&(f.s==='all'||f.s===id))m*=f.m;return m}
const preso=()=>S.jail>S.t;
function globalMult(){return repF()*(1+.05*dominados())*(S.trabaja?1:1.1)*(preso()?0:1)}
function upE(id){const s=S.b[id],e={rev:0,cost:0,dem:0,seg:0,rat:0};NG[id].ups.forEach((u,k)=>{if(s.up[k])for(const x in u.e)e[x]+=u.e[x]});return e}
function fxM(s,k){let m=1;for(const f of s.fx)if(f.k===k&&f.until>S.t)m*=f.m;return m}
function offN(s){let o=0;for(const f of s.fx)if(f.k==='off'&&f.until>S.t)o+=f.m;return Math.min(o,s.n)}
const provOwn=b=>b.prov.filter(p=>S.b[p]&&S.b[p].n>0);
function calc(id){const b=NG[id],s=S.b[id],e=upE(id),p=PRECIO[s.pr],act=s.n-offN(s);
  const D=b.dem*(1+e.dem)*(s.abs?1.5:1)*p.d*(.7+.1*s.rat)*fxM(s,'dem')*S.mkt;
  const util=act>0?Math.min(1,D/act):0;
  const rev=act*util*b.rev*p.r*(1+e.rev)*fxM(s,'rev')*buffMult(id)*(S.mods[id]||1)*globalMult();
  const cost=s.n*b.cost*(1-e.cost)*(1-.1*provOwn(b).length)*fxM(s,'cost')+(s.ger?rev*.06:0);
  return{act,D,util,rev,cost,net:rev-cost,e}}
const negNet=()=>ids().reduce((a,id)=>a+calc(id).net,0);
const jobDia=()=>S.trabaja?JOBS[S.job][1]:0;
const precioLocal=i=>BARRIOS[i][1]*S.bp[i];
function rentDia(){if(preso())return 0;let r=0;S.loc.forEach((l,i)=>{const n=l.filter(o=>o==='yo').length;if(n)r+=n*precioLocal(i)*ALQ*(n===LOCALES?2:1)});return r}
const filDia=()=>S.fil.reduce((s,f)=>s+f.v*.004,0);
const holdDia=()=>RIV.reduce((s,r)=>s+S.hold[r.id]*rivW(r.id)*.002,0);
const interesDia=()=>S.debt*INTERES+(S.money<0?-S.money*DESCUBIERTO:0);
const netDia=()=>negNet()*S.stake+jobDia()+rentDia()+filDia()+holdDia()-interesDia();
const precioActivo=id=>{const s=S.b[id];return NG[id].ac*Math.pow(ASSET_RATE,s.n+s.pend.length)};
const ventaActivo=id=>NG[id].ac*Math.pow(ASSET_RATE,Math.max(0,S.b[id].n-1))*.5;
function valNeg(id){const c=calc(id);return S.b[id].inv*.6+Math.max(0,c.net)*15*S.mkt}
const valGrupo=()=>ids().reduce((s,id)=>s+valNeg(id),0);
const locVal=()=>S.loc.reduce((s,l,i)=>s+l.filter(o=>o==='yo').length*precioLocal(i),0);
const assetVal=()=>ACTIVOS.reduce((s,[id])=>s+S.assets[id]*S.prices[id],0);
const holdVal=()=>RIV.reduce((s,r)=>s+S.hold[r.id]*rivW(r.id),0);
const ownVal=()=>S.own.reduce((s,o)=>s+o.val,0);
const filVal=()=>S.fil.reduce((s,f)=>s+f.v,0);
const netWorth=()=>S.money+valGrupo()*S.stake+locVal()+assetVal()+holdVal()+ownVal()+filVal()-S.debt;
const maxDeuda=()=>Math.max(15000,(netWorth()+S.debt)*.5);
const limiteRojo=()=>-Math.max(20000,valGrupo()*.15);
function ranking(){const L=RIV.filter(r=>!S.riv[r.id].out).map(r=>({id:r.id,n:r.n,g:r.g,w:rivW(r.id),col:r.col}));L.push({id:'yo',n:'Tú',g:'Tu grupo',w:netWorth(),col:'var(--verde)'});return L.sort((a,b)=>b.w-a.w)}
const miPuesto=()=>ranking().findIndex(x=>x.id==='yo')+1;

// ---------------- noticias ----------------
function news(x,k){S.news.unshift({t:S.t,x,k:k||''});if(S.news.length>40)S.news.length=40}
function hist(id,x,k){const s=S.b[id];if(!s)return;s.hist.unshift({t:S.t,x,k:k||''});if(s.hist.length>8)s.hist.length=8;news(NG[id].n+': '+x,k)}
let toastT;function toast(t){if(UI.sim)return;const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),3200)}

// ---------------- el reloj ----------------
function step(dt){S.t+=dt;const f=dt/DIA;
  for(const id of ids()){const b=NG[id],s=S.b[id];
    while(s.pend.length&&s.pend[0]<=S.t){s.pend.shift();s.n++;hist(id,`llega ${ART(b)} ${b.a} nuev${b.g==='f'?'a':'o'}. Ya tienes ${s.n}.`,'bien');toast(`${cap(b.a)} nuev${b.g==='f'?'a':'o'} en ${b.n}`)}
    if(s.obra&&s.obra.end<=S.t){const u=b.ups[s.obra.k];s.up[s.obra.k]=1;s.obra=null;S.ups++;hist(id,`termina la mejora «${u.n}».`,'bien');toast('Mejora terminada: '+u.n)}
    s.fx=s.fx.filter(x=>x.until>S.t);
    const e=upE(id),c=calc(id),tg=clamp(3.2+e.rat+PRECIO[s.pr].rat-(c.act>0&&c.D>c.act*1.3?.4:0),1,5);
    s.rat+=(tg-s.rat)*Math.min(1,f/5);
    if(S.t>=s.ev){s.ev=S.t+unif(5,11)*DIA;if(s.n>0)evento(id)}}
  const inc=netDia()*f;S.money+=inc;if(inc>0)S.earned+=inc;
  if(S.curso&&S.curso.end<=S.t){S.job=S.curso.j;S.curso=null;news(`Terminas el curso: ahora eres ${JOBS[S.job][0].toLowerCase()} y cobras ${eur(JOBS[S.job][1])} al día.`,'bien');toast('Nuevo puesto: '+JOBS[S.job][0])}
  if(S.money<limiteRojo())embargo();
  S.buffs=S.buffs.filter(x=>x.until>S.t);
  S.riesgo=Math.max(0,S.riesgo-dt/30);
  if(S.riesgo>5&&rnd()<dt*S.riesgo/25000)inspeccion();
  S.bp=S.bp.map(p=>p*(1+.004*dt/60));
  if(Math.floor(S.t/5)!==Math.floor((S.t-dt)/5))mercado();
  if(S.t>=S.nextRivLoc){S.nextRivLoc=S.t+unif(60,150);rivalCompraLocal()}
  if(!S.dil&&S.t>=S.nextDil)nuevoDilema();
  if(S.t>=S.nextOpa){S.nextOpa=S.t+unif(20,35)*DIA;opaHostil()}
  S.own.forEach(o=>{const m=SHOP[o.id].model,r=VAL_H[m]||0;o.val=Math.max(o.paid*.2,o.val*(1+r*dt/3600+(m==='art'?unif(-.0004,.0004)*dt:0)))});
  revisarMetas()}
function mercado(){S.mkt=clamp(S.mkt*Math.exp(unif(-.01,.01)),.85,1.15);
  ACTIVOS.forEach(([id,,,mu,vol])=>{S.prices[id]*=Math.exp(mu*5+vol*2.2*(rnd()+rnd()+rnd()-1.5));const h=S.ph[id];h.push(S.prices[id]);if(h.length>60)h.shift()});
  if(S.ipo){S.ghist.push(valGrupo());if(S.ghist.length>60)S.ghist.shift()}}
function rivalCompraLocal(){const libres=[];S.loc.forEach((l,i)=>l.forEach((o,j)=>{if(!o)libres.push([i,j])}));if(!libres.length)return;
  const r=pick(RIV.filter(r=>!S.riv[r.id].out));if(!r)return;const ok=libres.filter(([i])=>precioLocal(i)*15<rivW(r.id));if(!ok.length)return;
  const [i,j]=pick(ok);S.loc[i][j]=r.id;S.bp[i]*=1.03;
  if(S.loc[i].includes('yo'))news(`${r.n} compra un local en ${BARRIOS[i][0]}, donde tú también tienes.`,'riv');
  else if(S.loc[i].every(o=>o===r.id))news(`${r.g} ya domina ${BARRIOS[i][0]}.`,'riv')}
function inspeccion(){const m=Math.max(0,S.money*.3);S.money-=m;S.rep=clamp(S.rep-15,0,100);
  let x=`Te multan con ${eur(m)} y tu reputación cae 15 puntos.`;
  if(S.riesgo>=60){S.jail=S.t+3*DIA;x+=' Además te imputan: tus negocios no ingresan nada durante 3 días, pero sigues pagando los gastos.'}
  S.riesgo=Math.max(0,S.riesgo-45);news('Inspección de Hacienda. '+x,'mal');aviso('Inspección de Hacienda',x)}
// Si tus números rojos pasan del límite, el banco embarga lo más valioso.
function embargo(){const L=ids().filter(id=>S.b[id].n>0).sort((a,b)=>NG[b].ac-NG[a].ac);
  if(L.length){const id=L[0],b=NG[id],v=ventaActivo(id);S.b[id].n--;S.b[id].inv=Math.max(0,S.b[id].inv-v*2);S.money+=v;
    hist(id,`el banco te embarga ${ART(b)} ${b.a} y la subasta por ${eur(v)}.`,'mal');aviso('Embargo del banco',`Tenías demasiadas deudas. El banco se ha quedado ${ART(b)} ${b.a} de ${b.n} y la ha subastado por ${eur(v)}, la mitad de lo que vale.\n\nPara que no vuelva a pasar: pide un préstamo en Bolsa (más barato que los números rojos), vende algo o deja de perder dinero.`);return}
  const li=S.loc.findIndex(l=>l.includes('yo'));if(li>=0){const j=S.loc[li].indexOf('yo');S.loc[li][j]=null;S.money+=precioLocal(li)*.5;news(`El banco te embarga un local en ${BARRIOS[li][0]}.`,'mal');return}
  if(S.own.length){const o=S.own.shift();S.money+=o.val*.5;news(`El banco subasta tu ${SHOP[o.id].n.toLowerCase()}.`,'mal');return}
  S.money=0;S.debt=0;S.rep=clamp(S.rep-20,0,100);news('Concurso de acreedores: te perdonan las deudas, pero tu reputación cae 20 puntos.','mal');aviso('Concurso de acreedores','No te quedaba nada que embargar. El juez cancela tus deudas, pero tu reputación cae 20 puntos.')}

// ---------------- problemas y alegrías de cada negocio ----------------
const VEH=['foodtruck','taxi','transporte','aerolinea'],COMIDA=['foodtruck','cafeteria','restaurante','super','granja','hotel'],DIGI=['software','banco'];
const CLIMA={granja:'Una sequía reduce la producción de la granja',energia:'Una semana de nubes: los paneles producen la mitad',aerolinea:'Una tormenta obliga a cancelar vuelos',foodtruck:'Días de lluvia: nadie come en la calle',constructora:'Las lluvias paralizan las obras',hotel:'Una ola de calor espanta a los turistas'};
const PEDIDO={foodtruck:'Una boda te contrata para el banquete',taxi:'Una empresa contrata tus coches para un congreso',granja:'Una cadena de supermercados compra toda tu producción',cafeteria:'Una oficina de al lado encarga los desayunos de un mes',gimnasio:'Una empresa paga la cuota a toda su plantilla',restaurante:'Un rodaje reserva tu restaurante entero',transporte:'Una mudanza enorme de una multinacional',super:'Un colegio encarga los comedores del curso',constructora:'Te adjudican una obra urgente',hotel:'Un congreso médico llena el hotel',software:'Un banco compra licencias para toda su plantilla',energia:'Un pico de precios de la luz',aerolinea:'Un equipo de fútbol fleta tus aviones',banco:'Una gran empresa saca a bolsa sus acciones contigo'};
function fx(s,k,m,dias,x){s.fx.push({k,m,until:S.t+dias*DIA,x})}
const EV=[
  {bad:1,w:4,ok:id=>!DIGI.includes(id),f:(id,b,s,k)=>{const c=b.ac*.06*k,d=Math.max(1,Math.round(2.5*k*2)/2);
    return{t:`Se ha averiado ${ART(b)} ${b.a}`,x:`${cap(ART(b))} ${b.a} de ${b.n} no funciona. Puedes repararl${b.g==='f'?'a':'o'} ya pagando más, o esperar a que haya hueco en el taller.`,
      btns:[{t:'Reparar ya · '+eur(c),pri:1,fn:()=>{pagar(c);hist(id,`reparas ${ART(b)} ${b.a} averiad${b.g==='f'?'a':'o'} por ${eur(c)}.`,'mal')}},
            {t:`Esperar ${dur(d*DIA)} sin ${b.g==='f'?'ella':'él'}`,fn:()=>{fx(s,'off',1,d,`${cap(b.a)} en el taller`);hist(id,`${ART(b)} ${b.a} averiad${b.g==='f'?'a':'o'} pasa ${dur(d*DIA)} en el taller.`,'mal')}}]}}},
  {bad:1,w:2,ok:id=>VEH.includes(id),f:(id,b,s,k)=>{const c=b.ac*.15*k;pagar(c);fx(s,'off',1,2,`${cap(b.a)} accidentad${b.g==='f'?'a':'o'}`);s.rat-=.2*k;
    hist(id,`accidente con ${ART(b)} ${b.a}: pagas ${eur(c)} y está 2 días parad${b.g==='f'?'a':'o'}.`,'mal');return{t:'Accidente'}}},
  {bad:1,w:3,ok:id=>COMIDA.includes(id),f:(id,b,s,k)=>{if(rnd()<.5){hist(id,'pasas una inspección de Sanidad sin problemas.');return null}
    const c=calc(id).rev*1.5*k;pagar(c);fx(s,'rev',0,1,'Cerrado por Sanidad');hist(id,`suspendes la inspección de Sanidad: multa de ${eur(c)} y 1 día cerrado.`,'mal');return{t:'Inspección de Sanidad'}}},
  {bad:1,w:3,ok:()=>true,f:(id,b,s,k)=>{fx(s,'rev',1-.4*k,2,'Bajas de personal');hist(id,'varios empleados se ponen de baja a la vez: ingresos −'+Math.round(40*k)+' % durante 2 días.','mal');return{t:'Bajas de personal'}}},
  {bad:1,w:3,ok:()=>true,f:(id,b,s,k)=>{s.rat=clamp(s.rat-.5*k,1,5);hist(id,'una reseña muy negativa se hace viral: baja tu valoración.','mal');return{t:'Mala reseña'}}},
  {bad:1,w:3,ok:()=>true,f:(id,b,s,k)=>{const r=RIV.find(r=>r.sec===id&&!S.riv[r.id].out)||pick(RIV.filter(r=>!S.riv[r.id].out));if(!r)return null;fx(s,'dem',.75,4,'Competencia de '+r.g);
    hist(id,`${r.g} abre justo al lado: clientes −25 % durante 4 días.`,'mal');return{t:'Competencia'}}},
  {bad:1,w:2,ok:id=>NG[id].prov.length>0,f:(id,b,s,k)=>{if(provOwn(b).length===b.prov.length){hist(id,'suben los precios de los proveedores, pero como son tuyos no te afecta.','bien');return null}
    fx(s,'cost',1+.2*k,4,'Proveedores más caros');hist(id,`tus proveedores suben precios: gastos +${Math.round(20*k)} % durante 4 días. Con un proveedor propio no pasaría.`,'mal');return{t:'Suben los proveedores'}}},
  {bad:1,w:2,ok:id=>['foodtruck','cafeteria','super','taxi','transporte'].includes(id),f:(id,b,s,k)=>{const c=calc(id).rev*.6*k;pagar(c);hist(id,`te roban: pierdes ${eur(c)}.`,'mal');return{t:'Robo'}}},
  {bad:1,w:3,ok:id=>DIGI.includes(id),f:(id,b,s,k)=>{const c=Math.max(0,calc(id).rev)*2*k;pagar(c);s.rat=clamp(s.rat-.3*k,1,5);fx(s,'rev',1-.5*k,1,'Sistemas caídos');hist(id,`ciberataque: pierdes ${eur(c)} y el servicio funciona a medias 1 día.`,'mal');return{t:'Ciberataque'}}},
  {bad:1,w:2,ok:id=>id in CLIMA,f:(id,b,s,k)=>{fx(s,'rev',1-.5*k,2,'Mal tiempo');hist(id,CLIMA[id].toLowerCase()+': ingresos −'+Math.round(50*k)+' % durante 2 días.','mal');return{t:'Mal tiempo'}}},
  {bad:0,w:3,ok:()=>true,f:(id,b,s)=>{s.rat=clamp(s.rat+.3,1,5);fx(s,'dem',1.3,3,'Te has hecho viral');hist(id,'un vídeo sobre ti se hace viral: clientes +30 % durante 3 días.','bien');return{t:'¡Viral!'}}},
  {bad:0,w:3,ok:()=>true,f:(id,b,s)=>{const c=calc(id).rev*1.2;S.money+=c;hist(id,(PEDIDO[id]||'Un gran cliente te hace un pedido enorme')+': ganas '+eur(c)+'.','bien');return{t:'Gran pedido'}}},
  {bad:0,w:2,ok:()=>true,f:(id,b,s)=>{fx(s,'dem',1.3,3,'Temporada alta');hist(id,'temporada alta: clientes +30 % durante 3 días.','bien');return{t:'Temporada alta'}}},
  {bad:0,w:2,ok:()=>true,f:(id,b,s)=>{fx(s,'cost',.88,5,'Gastos renegociados');hist(id,'renegocias contratos: gastos −12 % durante 5 días.','bien');return{t:'Ahorro'}}},
];
function evento(id){const b=NG[id],s=S.b[id],e=upE(id),pBad=e.seg?.45:.6,k=(e.seg?.5:1)*(s.ger?.7:1);
  const L=EV.filter(x=>x.bad===(rnd()<pBad?1:0)&&x.ok(id));if(!L.length)return;let tw=L.reduce((a,x)=>a+x.w,0),r=rnd()*tw,ev=L[0];for(const x of L){if((r-=x.w)<0){ev=x;break}}
  const o=ev.f(id,b,s,k);if(!o)return;
  if(o.btns){const activo=!UI.sim&&!document.hidden&&!UI.modalOn&&S.t-S.lastBM>3*DIA;
    if(activo){S.lastBM=S.t;aviso(o.t+' · '+b.n,o.x,o.btns)}else o.btns[1].fn();return}
  if(ev.bad)toast(b.n+': '+o.t.toLowerCase())}

// ---------------- dilemas ----------------
const mio=()=>ids().filter(id=>S.b[id].n>0);
const rivVivo=()=>pick(RIV.filter(r=>!S.riv[r.id].out));
const enDias=d=>d*Math.max(300,netDia()); // lo que ganas en d días
const nm=id=>NG[id].n.toLowerCase();
const DILEMAS=[
  {ok:()=>mio().length,gen:()=>{const id=pick(mio()),c=enDias(2);return{t:'Huelga en '+nm(id),x:`La plantilla de tus ${nm(id)} pide subir sueldos un 8 %. Sin acuerdo, la huelga parará el negocio.`,o:[
    ['Subir sueldos','Pagas '+eur(c)+' · +5 de reputación',()=>{pagar(c);S.rep+=5}],
    ['Aguantar la huelga',NG[id].n+': ingresos a la mitad durante 3 días',()=>buff(id,.5,3*DIA)],
    ['Contratar esquiroles','Es ilegal: −10 de reputación y +20 de riesgo',()=>{S.rep-=10;S.riesgo+=20}]]}}},
  {ok:()=>S.t>8*DIA,gen:()=>{const c=enDias(3);return{t:'Un concejal te ofrece un trato',x:`Un concejal de Urbanismo puede recalificar unos terrenos que tienes en las afueras. Te pide ${eur(c)} «para la campaña».`,o:[
    ['Pagar el soborno','Ganas '+eur(c*5)+' · +30 de riesgo',()=>{pagar(c);S.money+=c*5;S.riesgo+=30}],
    ['Rechazarlo','+2 de reputación',()=>{S.rep+=2}],
    ['Denunciarlo','+8 de reputación',()=>{S.rep+=8}]]}}},
  {ok:()=>mio().length>=2,gen:()=>{const c=enDias(2),c2=enDias(.7);return{t:'Escándalo en la prensa',x:'Un periódico publica que uno de tus proveedores en el extranjero explota a sus trabajadores.',o:[
    ['Auditoría independiente','Pagas '+eur(c)+' · +6 de reputación',()=>{pagar(c);S.rep+=6}],
    ['Campaña de imagen','Pagas '+eur(c2)+' · +1 de reputación',()=>{pagar(c2);S.rep+=1}],
    ['Negarlo todo','−8 de reputación',()=>{S.rep-=8}]]}}},
  {ok:()=>negNet()>2000,gen:()=>({t:'Un asesor fiscal muy creativo',x:'Tu asesor propone llevar los beneficios a una sociedad en un paraíso fiscal. Pagarías casi nada de impuestos.',o:[
    ['Hacerlo','Ingresos +25 % durante 10 días · +35 de riesgo',()=>{buff('all',1.25,10*DIA);S.riesgo+=35}],
    ['Pagar lo que toca','+3 de reputación',()=>{S.rep+=3}]]})},
  {ok:()=>mio().length,gen:()=>{const id=pick(mio()),c=enDias(1);return{t:'Una influencer quiere colaborar',x:`Una influencer con 4 millones de seguidores quiere promocionar tus ${nm(id)}.`,o:[
    ['Pagar la campaña','Pagas '+eur(c)+' · '+NG[id].n+': ingresos ×1,6 durante 4 días',()=>{pagar(c);buff(id,1.6,4*DIA)}],
    ['No, gracias','Nada cambia',()=>{}]]}}},
  {ok:()=>S.t>15*DIA,gen:()=>{const r=rivVivo();return{t:r.n+' te propone un pacto',x:`${r.n} (${r.g}) te propone pactar precios: subís los dos a la vez y nadie compite.`,o:[
    ['Aceptar el cártel','Ingresos +20 % durante 10 días · +35 de riesgo',()=>{buff('all',1.2,10*DIA);S.riesgo+=35}],
    ['Rechazarlo','Nada cambia',()=>{}],
    ['Denunciarlo a Competencia',`${r.g} pierde un 20 % de su valor · +5 de reputación`,()=>{S.riv[r.id].m*=.8;S.rep+=5;news(`Competencia multa a ${r.g} tras tu denuncia.`,'riv')}]]}}},
  {ok:()=>S.money>2000,gen:()=>{const c=S.money*.03;return{t:'Una ONG pide ayuda',x:'Una ONG que da de comer a familias sin recursos te pide una donación.',o:[
    ['Donar '+eur(c),'+7 de reputación',()=>{pagar(c);S.rep+=7}],
    ['Ahora no','−1 de reputación',()=>{S.rep-=1}]]}}},
  {ok:()=>S.t>10*DIA&&mio().length,gen:()=>{const c=enDias(3);return{t:'Subvención europea',x:'Puedes pedir una subvención europea para modernizar tus negocios.',o:[
    ['Pedir lo que toca','Recibes '+eur(c),()=>{S.money+=c}],
    ['Inflar las facturas','Recibes '+eur(c*3)+' · +25 de riesgo',()=>{S.money+=c*3;S.riesgo+=25}]]}}},
  {ok:()=>S.riesgo>20,gen:()=>{const c=enDias(2);return{t:'Un periodista hace preguntas',x:'Un periodista de investigación está revisando tus cuentas.',o:[
    ['Dar una entrevista','+3 de reputación · −10 de riesgo',()=>{S.rep+=3;S.riesgo-=10}],
    ['Comprar el silencio del editor','Pagas '+eur(c)+' · −25 de riesgo (si se sabe, +10)',()=>{pagar(c);S.riesgo+=rnd()<.3?10:-25}],
    ['Ignorarlo','−5 de reputación',()=>{S.rep-=5}]]}}},
  {ok:()=>mio().length,gen:()=>{const id=pick(mio()),c=enDias(2);return{t:'Tu mejor encargada se quiere ir',x:`La encargada de tus ${nm(id)} tiene una oferta de la competencia.`,o:[
    ['Subirle el sueldo','Pagas '+eur(c)+' · '+NG[id].n+' +10 % de ingresos para siempre',()=>{pagar(c);S.mods[id]=(S.mods[id]||1)*1.1}],
    ['Dejarla ir',NG[id].n+': ingresos −30 % durante 5 días',()=>buff(id,.7,5*DIA)]]}}},
  {ok:()=>S.t>20*DIA,gen:()=>{const c=enDias(2);return{t:'Rumores de crisis',x:'Los analistas avisan de que viene una recesión.',o:[
    ['Recortar gastos','Ingresos −10 % durante 5 días y −3 de reputación',()=>{buff('all',.9,5*DIA);S.rep-=3}],
    ['Invertir contra corriente','Pagas '+eur(c)+' · ingresos +20 % durante 8 días',()=>{pagar(c);buff('all',1.2,8*DIA)}]]}}},
];
function pagar(c){S.money-=c}
function buff(s,m,dur){S.buffs.push({s,m,until:S.t+dur})}
let DIL_FN=null;
function nuevoDilema(){const L=DILEMAS.filter(d=>d.ok());if(!L.length){S.nextDil=S.t+2*DIA;return}const d=pick(L).gen();
  S.dil={t:d.t,x:d.x,o:d.o.map(([t,dd])=>({t,d:dd}))};DIL_FN=d.o.map(o=>o[2]);news('Nueva decisión: '+d.t+'.','dil');if(UI.tab==='inicio'&&!UI.sim)render()}
function decidir(i){if(!S.dil||!DIL_FN)return;const o=S.dil.o[i];DIL_FN[i]();S.rep=clamp(S.rep,0,100);S.riesgo=clamp(S.riesgo,0,100);
  news('Decides: '+o.t+'.','dil');S.dil=null;DIL_FN=null;S.nextDil=S.t+unif(5,9)*DIA;if(!UI.sim)render()}

// ---------------- OPAs hostiles ----------------
function opaHostil(){if(UI.modalOn)return;const C=[];
  RIV.forEach(r=>{if(S.riv[r.id].out)return;ids().forEach(id=>{if(S.b[id].n>=3&&rivW(r.id)>=valNeg(id)*1.4*3)C.push([r,id,id===r.sec?4:1])})});
  if(!C.length)return;let tw=C.reduce((a,c)=>a+c[2],0),x=rnd()*tw,ch=C[0];for(const c of C){if((x-=c[2])<0){ch=c;break}}
  const [r,id]=ch,b=NG[id],s=S.b[id],v=valNeg(id),oferta=v*1.4;
  const def=clamp(.35+S.rep/250+(S.ipo&&S.stake>=.6?.15:0),.1,.9),coste=v*.1;
  aviso(`${r.g} lanza una OPA hostil`,`${r.n} quiere quedarse con tus ${nm(id)} (${s.n} ${s.n===1?b.a:b.ap}). Te ofrece ${eur(oferta)}, un 40 % más de lo que valen.\n\nSi te defiendes, pagas ${eur(coste)} en abogados y tienes un ${Math.round(def*100)} % de ganar (depende de tu reputación). Si pierdes, te quitan la mitad.`,[
    {t:'Vender',fn:()=>{S.money+=oferta;delete S.b[id];if(UI.neg===id)UI.neg=null;S.riv[r.id].m*=1.05;news(`Vendes tus ${nm(id)} a ${r.g} por ${eur(oferta)}.`,'riv')}},
    {t:'Defenderte',pri:1,fn:()=>{pagar(coste);if(rnd()<def){S.rep=clamp(S.rep+4,0,100);news(`Ganas la batalla contra ${r.g}: la OPA fracasa.`,'bien');toast('¡La OPA fracasa!')}
      else{const q=Math.floor(s.n/2);s.n-=q;s.inv*=.5;S.money+=oferta*.35;hist(id,`${r.g} se queda con ${q} ${q===1?b.a:b.ap}.`,'mal');toast('Pierdes la mitad')}}}])}

// ---------------- objetivos ----------------
const METAS=[
  ['Tu primer negocio','Abre un food truck en Negocios.',()=>ids().length>0],
  ['Haz crecer la flota','Ten 3 furgonetas, coches o locales en un mismo negocio.',()=>ids().some(id=>S.b[id].n>=3)],
  ['Tu primera mejora','Termina una mejora en un negocio.',()=>S.ups>0],
  ['Adelanta a un rival','Supera a alguien de la lista de los más ricos.',()=>miPuesto()<=RIV.length],
  ['Proveedor propio','Ten un negocio y también su proveedor.',()=>ids().some(id=>provOwn(NG[id]).length)],
  ['Tu primer local','Compra un local en Ciudad.',()=>S.loc.some(l=>l.includes('yo'))],
  ['Millonario','Llega a 1 M € de patrimonio.',()=>netWorth()>=1e6],
  ['Domina un barrio','Ten los 6 locales de un barrio.',()=>dominados()>0],
  ['Sal a bolsa','Saca tu grupo a bolsa en Bolsa.',()=>S.ipo],
  ['Absorbe a un rival','Compra el 50 % de un rival en Bolsa y absórbelo.',()=>S.fil.length>0],
  ['Top 3 de España','Entra entre los 3 más ricos.',()=>miPuesto()<=3],
  ['Número 1','Sé la mayor fortuna de España.',()=>miPuesto()===1]];
function revisarMetas(){METAS.forEach((m,i)=>{if(!S.metas.includes(i)&&m[2]()){S.metas.push(i);toast('Objetivo cumplido: '+m[0]);news('Objetivo cumplido: '+m[0]+'.','bien')}})}

// ---------------- acciones ----------------
const falta=c=>toast('Te faltan '+eur(c-S.money));
function abrirNeg(id){const b=NG[id];if(S.b[id])return;const c=b.lic+b.ac;if(S.money<c)return falta(c);S.money-=c;
  S.b[id]={n:0,pend:[S.t+b.t],up:{},obra:null,pr:1,ger:false,rat:3,fx:[],ev:S.t+unif(4,8)*DIA,inv:c,hist:[],abs:0};
  hist(id,`abres el negocio. Tu primer${b.g==='f'?'a':''} ${b.a} llega en ${dur(b.t)}.`,'bien');UI.neg=id;UI.tab='negocios';render();if(!UI.sim)scrollTo(0,0)}
function comprarAct(id){const b=NG[id],s=S.b[id],c=precioActivo(id);if(S.money<c)return falta(c);S.money-=c;s.inv+=c;s.pend.push(S.t+b.t);s.pend.sort((a,b)=>a-b);
  toast(`${cap(b.a)} comprad${b.g==='f'?'a':'o'}: llega en ${dur(b.t)}`);render()}
function venderAct(id){const b=NG[id],s=S.b[id];if(s.n<1)return;const v=ventaActivo(id);s.n--;s.inv=Math.max(0,s.inv-v*2);S.money+=v;hist(id,`vendes ${ART(b)} ${b.a} por ${eur(v)}.`);render()}
function mejorar(id,k){const s=S.b[id],u=NG[id].ups[k];if(s.obra||s.up[k])return;if(S.money<u.c)return falta(u.c);S.money-=u.c;s.inv+=u.c;s.obra={k,end:S.t+u.t};
  hist(id,`empiezas la mejora «${u.n}». Estará lista en ${dur(u.t)}.`);render()}
function venderNeg(id){const v=valNeg(id)*.9;S.money+=v;news(`Vendes ${NG[id].n.toLowerCase()} por ${eur(v)}.`);delete S.b[id];UI.neg=null;render()}
function curso(){const j=S.job+1;if(!JOBS[j]||S.curso)return;const [,,,c,d]=JOBS[j];if(S.money<c)return falta(c);S.money-=c;S.curso={j,end:S.t+d*DIA};news(`Empiezas: ${JOBS[j][2].toLowerCase()}.`);render()}
function comprarLocal(i,j){const p=precioLocal(i);if(S.money<p)return falta(p);S.money-=p;S.loc[i][j]='yo';S.bp[i]*=1.03;
  if(S.loc[i].every(o=>o==='yo')){news(`Dominas ${BARRIOS[i][0]}: alquileres ×2 y +5 % en todos tus negocios.`,'bien');toast('¡Dominas '+BARRIOS[i][0]+'!')}render()}
function ofertaLocal(i,j){const o=S.loc[i][j],r=R[o],p=precioLocal(i)*1.6,k=i+'-'+j;if(S.money<p)return falta(p);
  if((S.cool[k]||0)>S.t)return toast(r.n+' no quiere hablar contigo todavía');
  if(rnd()<.4+S.rep/300){S.money-=p;S.loc[i][j]='yo';news(`${r.n} te vende su local en ${BARRIOS[i][0]} por ${eur(p)}.`,'bien');toast('Oferta aceptada');
    if(S.loc[i].every(x=>x==='yo')){news(`Dominas ${BARRIOS[i][0]}.`,'bien');toast('¡Dominas '+BARRIOS[i][0]+'!')}}
  else{S.cool[k]=S.t+2*DIA;toast(r.n+' rechaza tu oferta');news(`${r.n} rechaza venderte su local en ${BARRIOS[i][0]}.`,'riv')}render()}
function venderLocal(i,j){S.money+=precioLocal(i)*.9;S.loc[i][j]=null;render()}
function salirBolsa(){if(valGrupo()<5e6)return;S.ipo=true;S.ghist=[valGrupo()];news('Tu grupo sale a bolsa.','bien');
  aviso('¡Tu grupo cotiza en bolsa!','Ahora puedes vender acciones para conseguir dinero de golpe. Pero cuidado: cobras los beneficios de tus negocios según el porcentaje que conserves. Si bajas del 51 % perderías el control, así que el juego no te deja.');render()}
function venderAcc(p){if(S.stake-p<.51-1e-9)return toast('No puedes bajar del 51 %');const c=valGrupo()*p*.97;S.money+=c;S.stake-=p;toast('Recibes '+eur(c));render()}
function recomprar(p){p=Math.min(p,1-S.stake);if(p<=0)return;const c=valGrupo()*p*1.02;if(S.money<c)return falta(c);S.money-=c;S.stake+=p;render()}
function comprarRival(id,p){const r=R[id];p=Math.min(p,1-S.hold[id]);const c=rivW(id)*p;if(S.money<c)return falta(c);S.money-=c;S.hold[id]+=p;
  if(S.hold[id]>=.3&&S.hold[id]-p<.3)news(`Ya tienes el ${Math.round(S.hold[id]*100)} % de ${r.g}. ${r.n} empieza a ponerse nervioso.`,'riv');render()}
function venderRival(id){S.money+=rivW(id)*S.hold[id]*.98;S.hold[id]=0;render()}
function absorber(id){const r=R[id];if(S.hold[id]<.5)return;
  S.fil.push({id,v:rivW(id)*S.hold[id]});S.hold[id]=0;S.riv[id].out=true;
  S.loc=S.loc.map(l=>l.map(o=>o===id?'yo':o));const b=NG[r.sec];
  if(S.b[r.sec]){S.b[r.sec].n+=3;S.b[r.sec].abs=1}else S.b[r.sec]={n:3,pend:[],up:{},obra:null,pr:1,ger:true,rat:3.5,fx:[],ev:S.t+5*DIA,inv:b.ac*3,hist:[],abs:1};
  news(`Absorbes ${r.g}: te quedas sus locales y 3 ${b.ap} de ${b.n}.`,'bien');
  aviso(`Has absorbido ${r.g}`,`${r.n} sale de la lista de los más ricos. Te quedas todos sus locales de la ciudad, 3 ${b.ap} de ${b.n.toLowerCase()} con gerente incluido y +50 % de clientes en ese negocio para siempre. Su grupo pasa a ser una filial que te da dinero cada día.`);render()}
function pedir(c){c=Math.min(c,maxDeuda()-S.debt);if(c<=0)return toast('El banco no te presta más');S.debt+=c;S.money+=c;news(`Pides un préstamo de ${eur(c)}.`);render()}
function devolver(c){c=Math.min(c,S.debt,Math.max(0,S.money));if(c<=0)return;S.debt-=c;S.money-=c;if(S.debt<1)S.debt=0;render()}
function invertir(id,e){e=Math.min(e,S.money);if(e<=0)return;S.money-=e;S.assets[id]+=e/S.prices[id];render()}
function desinvertir(id){S.money+=S.assets[id]*S.prices[id];S.assets[id]=0;render()}
function comprarLujo(id){const it=SHOP[id];if(S.money<it.price)return falta(it.price);S.money-=it.price;S.own.push({u:S.uid++,id,val:it.price,paid:it.price});
  if(!S.seen['c:'+it.cat]){S.seen['c:'+it.cat]=1;S.rep=clamp(S.rep+2,0,100)}toast('Comprado: '+it.n);render()}
function venderLujo(u){const o=S.own.find(x=>x.u===u);if(!o)return;S.money+=o.val;S.own=S.own.filter(x=>x!==o);render()}

// ================================================================
//  INTERFAZ
// ================================================================
const TABS=[['inicio','Inicio','M3 11l9-7 9 7v9H3zM9 20v-6h6v6'],['negocios','Negocios','M3 21h18M5 21V9l7-5 7 5v12M9 21v-5h6v5'],['ciudad','Ciudad','M3 21V8l6-4 6 4v13M15 21V12h6v9M7 10h2M7 14h2M7 18h2'],['bolsa','Bolsa','M3 17l6-6 4 4 8-8M15 7h6v6'],['rivales','Rivales','M8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a6 6 0 0 1 12 0M17 11a3 3 0 1 0 0-6M22 21a5 5 0 0 0-5-5'],['lujo','Lujo','M5 7h14l-1 13H6zM9 7a3 3 0 0 1 6 0']];
const bar=(v,cls)=>`<span class="mbar ${cls||''}"><i style="width:${clamp(v,0,100)}%"></i></span>`;
const ini=n=>n.split(' ').map(w=>w[0]).slice(0,2).join('');
const est=r=>`<span class="stars" title="Valoración de los clientes">★ ${NF1.format(r)}</span>`;
function spark(h,w=110,hh=36){if(h.length<2)return '';const mn=Math.min(...h),mx=Math.max(...h),r=mx-mn||1;const pts=h.map((v,i)=>`${(i/(h.length-1)*w).toFixed(1)},${(hh-2-(v-mn)/r*(hh-4)).toFixed(1)}`).join(' ');
  return `<svg class="spark" viewBox="0 0 ${w} ${hh}" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts}" stroke="${h[h.length-1]>=h[0]?'var(--verde)':'var(--naranja)'}"/></svg>`}
const FOTO_N=id=>`<img src="img/n_${id}.jpg" alt="" loading="lazy">`;
const EFX={rev:v=>`+${Math.round(v*100)} % ingresos`,cost:v=>`−${Math.round(v*100)} % gastos`,dem:v=>`+${Math.round(v*100)} % clientes`,seg:()=>'Problemas a la mitad',rat:v=>`+${NF1.format(v)} ★`};
const efectos=e=>Object.entries(e).map(([k,v])=>`<span class="tag ok">${EFX[k](v)}</span>`).join('');
const cls=n=>n>=0?'pos':'neg';

function header(){$('#h-money').textContent=eur(S.money);$('#h-money').classList.toggle('neg',S.money<0);
  const n=netDia(),e=$('#h-ips');e.textContent=eurS(n)+' al día';e.className=cls(n);
  $('#h-rank').textContent='#'+miPuesto()+' de España';$('#h-date').textContent=fecha(S.t);
  const j=$('#h-jail');let x='';
  if(preso())x='Imputado: tus negocios no ingresan nada durante '+dur(S.jail-S.t);
  else if(S.money<0)x=`Números rojos: pagas un 1 % de intereses al día. Si llegas a ${eur(limiteRojo())}, el banco te embarga.`;
  j.hidden=!x;j.textContent=x}

function pasos(){const P=[];const L=ids();
  if(!L.length){const b=NEGS[0];P.push(['Abre tu primer negocio',`Un food truck cuesta ${eur(b.lic+b.ac)}: la licencia y la primera furgoneta. Tienes ${eur(S.money)}.`,'negocios']);return P}
  if(S.money<0)P.push(['Sal de los números rojos','Pide un préstamo en Bolsa (es más barato) o vende algo. Si sigues bajando, el banco te embarga.','banco']);
  for(const id of L){const b=NG[id],s=S.b[id],c=calc(id);
    if(s.n>0&&c.net<0)P.push([`${b.n} pierde dinero`,c.act>c.D*1.05?`Tienes más ${b.ap} de los que pide el mercado y las pagas igual.`:'Revisa los precios, los problemas activos o las mejoras.','neg:'+id]);
    else if(c.act>c.D*1.15&&s.n>1)P.push([`Te sobran ${b.ap} en ${b.n}`,`El mercado pide unas ${NF1.format(c.D)} y tienes ${c.act}. Están paradas pero las pagas: busca más clientes con mejoras.`,'neg:'+id])}
  for(const id of L){const b=NG[id],s=S.b[id],c=calc(id),p=precioActivo(id);
    if(c.D>s.n+s.pend.length+.7){P.push([`Compra otr${b.g==='f'?'a':'o'} ${b.a} para ${b.n}`,`Hay clientes para unas ${NF1.format(c.D)} y tienes ${s.n+s.pend.length}. Cuesta ${eur(p)}${S.money<p?` (te faltan ${eur(p-S.money)})`:''}.`,'neg:'+id]);break}}
  for(const id of L){const s=S.b[id];if(s.obra)continue;const k=NG[id].ups.findIndex((u,k)=>!s.up[k]);if(k<0)continue;const u=NG[id].ups[k];
    if(S.money>=u.c*.6){P.push([`Mejora ${NG[id].n}: ${u.n}`,`${u.d} Cuesta ${eur(u.c)} y tarda ${dur(u.t)}.`,'neg:'+id]);break}}
  const nx=NEGS.find(b=>!S.b[b.id]);if(nx&&S.money>=(nx.lic+nx.ac)*.5)P.push([`Abre ${nx.n.toLowerCase()}`,`Cuesta ${eur(nx.lic+nx.ac)} con ${ART(nx)} ${nx.a}.`,'negocios']);
  if(S.money>=precioLocal(0)*.6&&!S.loc.some(l=>l.includes('yo')))P.push(['Compra tu primer local','Los locales te pagan alquiler cada día. Si tienes los 6 de un barrio, lo dominas.','ciudad']);
  if(!S.ipo&&valGrupo()>=5e6)P.push(['Saca tu grupo a bolsa','Vende acciones para conseguir mucho dinero de golpe.','bolsa']);
  const rk=ranking(),i=rk.findIndex(x=>x.id==='yo');if(i>0&&P.length<3)P.push([`Adelanta a ${rk[i-1].n}`,`Te faltan ${eur(rk[i-1].w-rk[i].w)} de patrimonio.`,'rivales']);
  return P.slice(0,3)}
const goTab=g=>g.startsWith('neg:')?'negocios':g==='banco'?'bolsa':g;
const goName=g=>g.startsWith('neg:')?'Ir al negocio':'Ir a '+TABS.find(x=>x[0]===goTab(g))[1];

function inicio(){const nx=METAS.findIndex((m,i)=>!S.metas.includes(i)),rk=ranking(),i=rk.findIndex(x=>x.id==='yo'),n=netDia(),j=JOBS[S.job],sig=JOBS[S.job+1];
  return `${S.dil?`<section class="card dil"><small>Tienes que decidir</small><h3>${esc(S.dil.t)}</h3><p>${esc(S.dil.x)}</p><div class="opts">${S.dil.o.map((o,k)=>`<button data-a="dil" data-v="${k}"><b>${esc(o.t)}</b><small>${esc(o.d)}</small></button>`).join('')}</div></section>`:''}
  <h2 style="margin-top:4px">Qué hacer ahora</h2><section class="card guia"><ol>${pasos().map(([t,d,go])=>`<li><b>${esc(t)}</b><span>${esc(d)}</span>${go?`<button class="pri sm" data-a="tab" data-v="${go}">${goName(go)}</button>`:''}</li>`).join('')||'<li><b>Todo en marcha</b><span>Espera a que lleguen tus compras y terminen tus mejoras.</span></li>'}</ol></section>
  <div class="kpis"><div><small>Ganas al día</small><b class="${cls(n)}" data-b="net">${eurS(n)}</b></div><div><small>Patrimonio</small><b data-b="nw">${eur(netWorth())}</b></div>
    <div><small>Puesto en España</small><b>${i+1}.º de ${rk.length}</b></div><div><small>Fecha</small><b>${fecha(S.t)}</b></div></div>
  <h2>Tu trabajo</h2><section class="card job"><div class="split"><div><b>${S.trabaja?j[0]:'Te dedicas a tus negocios'}</b><small>${S.trabaja?`Cobras ${eur(j[1])} al día`:'Tus negocios ingresan un 10 % más porque estás encima'}</small></div></div>
    ${S.trabaja?(S.curso?`<p class="meta">Estudiando: ${JOBS[S.curso.j][2]} · termina en ${dur(S.curso.end-S.t)}</p>${bar((1-(S.curso.end-S.t)/(JOBS[S.curso.j][4]*DIA))*100,'o')}`
      :sig?`<p class="meta">Con «${sig[2]}» (${eur(sig[3])}, ${dur(sig[4]*DIA)}) pasarías a ${sig[0].toLowerCase()}: ${eur(sig[1])} al día.</p><div class="btns"><button class="sm" data-a="curso" data-cost="${sig[3]}">Estudiar · ${eur(sig[3])}</button></div>`:'<p class="meta">Ya estás en lo más alto.</p>'):''}
    ${ids().length?`<div class="btns">${S.trabaja?'<button class="sm ghost" data-a="dejar">Dejar el trabajo y dedicarte a tus negocios</button>':'<button class="sm ghost" data-a="volver">Volver a trabajar</button>'}</div>`:''}</section>
  <div class="kpis"><div><small>Reputación</small><b>${Math.round(S.rep)} / 100</b>${bar(S.rep)}</div><div><small>Riesgo con Hacienda</small><b class="${S.riesgo>50?'neg':''}">${Math.round(S.riesgo)} / 100</b>${bar(S.riesgo,'o')}</div></div>
  <p class="meta">La reputación multiplica lo que ingresan tus negocios (ahora ×${NF2.format(repF())}). El riesgo sube con los tratos sucios: cuanto más alto, más fácil que te inspeccione Hacienda.</p>
  ${S.buffs.length?`<div class="buffs">${S.buffs.map(f=>`<span class="tag ${f.m>=1?'ok':''}">${f.s==='all'?'Todo':NG[f.s].n} ×${NF2.format(f.m)} · ${dur(f.until-S.t)}</span>`).join('')}</div>`:''}
  <h2>Objetivos <span class="meta">· ${S.metas.length} de ${METAS.length}</span></h2>
  <section class="card metas">${nx>=0?`<div class="next"><small>Siguiente objetivo</small><b>${METAS[nx][0]}</b><span class="meta">${METAS[nx][1]}</span></div>`:'<div class="next"><b>¡Lo has conseguido todo!</b></div>'}
  <ul>${METAS.map((m,k)=>`<li class="${S.metas.includes(k)?'ok':k===nx?'cur':''}"><i>${S.metas.includes(k)?'✓':k+1}</i>${m[0]}</li>`).join('')}</ul></section>
  <h2>Noticias</h2><section class="card"><ul class="log">${S.news.slice(0,14).map(n=>`<li class="${n.k}"><small>${fecha(n.t)}</small>${esc(n.x)}</li>`).join('')||'<li class="meta">Todavía no ha pasado nada.</li>'}</ul>
  <button class="ghost" data-a="reset">Empezar de cero</button></section>`}

function problemas(s){return s.fx.filter(f=>f.until>S.t&&(f.k==='off'||f.m<1&&f.k!=='cost'||f.m>1&&f.k==='cost'))}
function negocios(){if(UI.neg&&S.b[UI.neg])return negFicha(UI.neg);UI.neg=null;
  const mine=NEGS.filter(b=>S.b[b.id]),otros=NEGS.filter(b=>!S.b[b.id]),vis=UI.todos?otros:otros.slice(0,3);
  return `<h1>Negocios</h1>${mine.length?`<p class="lead">Toca un negocio para gestionarlo: comprar más, poner precios, hacer mejoras y ver sus problemas.</p><div class="negs">${mine.map(b=>bizCard(b.id)).join('')}</div>`
    :'<p class="lead">Cada negocio se gestiona: compras furgonetas, coches o locales, eliges precios y haces mejoras. Pero ojo: tienen gastos fijos, y las cosas pueden salir mal.</p>'}
  <h2>Abrir un negocio nuevo</h2><div class="negs">${vis.map(nuevoCard).join('')}</div>
  ${otros.length>3?`<button class="ghost" data-a="todos">${UI.todos?'Ver menos':'Ver todos los negocios ('+otros.length+')'}</button>`:''}`}
function bizCard(id){const b=NG[id],s=S.b[id],c=calc(id),pr=problemas(s);
  return `<article class="negc"><button class="pic" data-a="negOpen" data-v="${id}" aria-label="Gestionar ${b.n}">${FOTO_N(id)}<span class="cnt">${s.n} ${s.n===1?b.a:b.ap}</span>${pr.length?`<span class="badge down">${pr.length} problema${pr.length>1?'s':''}</span>`:''}</button>
    <div class="body"><div class="split"><b class="nm">${b.n}</b>${est(s.rat)}</div><div class="inc ${cls(c.net)}">${eurS(c.net)} al día</div>
    <small class="meta">Clientes para ${NF1.format(c.D)} · tienes ${c.act} funcionando</small>
    ${s.pend.length?`<small class="pend">${s.pend.length} ${s.pend.length===1?b.a:b.ap} en camino · ${dur(s.pend[0]-S.t)}</small>`:''}
    ${s.obra?`<small class="pend">Mejora «${b.ups[s.obra.k].n}» · ${dur(s.obra.end-S.t)}</small>`:''}
    <button class="pri buy" data-a="negOpen" data-v="${id}">Gestionar</button></div></article>`}
function nuevoCard(b){const c=b.lic+b.ac;
  return `<article class="negc new"><div class="pic">${FOTO_N(b.id)}</div><div class="body"><b class="nm">${b.n}</b>
    <small class="meta">Licencia ${eur(b.lic)} + ${ART(b)} ${b.a} ${eur(b.ac)}</small>
    <div class="inc">Cada ${b.a} deja unos ${eur(b.net)} al día</div>
    <small class="meta">Gastos: ${eur(b.cost)} al día por ${b.a} · el mercado pide unas ${b.dem}</small>
    ${b.prov.length?`<small class="need">Proveedores: ${b.prov.map(p=>NG[p].n).join(', ')}</small>`:''}
    <button class="pri buy" data-a="open" data-v="${b.id}" data-cost="${c}">Abrir · ${eur(c)}</button></div></article>`}
function negFicha(id){const b=NG[id],s=S.b[id],c=calc(id),pr=problemas(s),p=precioActivo(id),ef=c.e,o=s.obra;
  const sobra=c.act>c.D*1.05,falta=c.D>c.act*1.3&&c.act>0;
  return `<button class="ghost back" data-a="negBack">‹ Tus negocios</button><section class="card ficha"><div class="fpic">${FOTO_N(id)}</div>
  <div class="split"><h1>${b.n}</h1>${est(s.rat)}</div>
  <div class="kpis"><div><small>Beneficio al día</small><b class="${cls(c.net)}">${eurS(c.net)}</b></div><div><small>Ingresos</small><b>${eur(c.rev)}</b></div><div><small>Gastos</small><b>${eur(c.cost)}</b></div><div><small>Vale</small><b>${eur(valNeg(id))}</b></div></div>
  <h3>Clientes</h3><p class="meta">Hay clientes para unas <b>${NF1.format(c.D)} ${b.ap}</b> y tienes <b>${c.act}</b> funcionando.</p>${bar(c.act?Math.min(c.D,c.act)/Math.max(c.D,c.act)*100:0)}
  ${sobra?`<p class="warn">Te sobran ${b.ap}: algun${b.g==='f'?'as':'os'} están parad${b.g==='f'?'as':'os'} pero sigues pagando sus gastos. Consigue más clientes con mejoras o bajando precios.</p>`:falta?`<p class="tip">Hay más clientes de los que puedes atender: se forman colas y baja tu valoración. Compra más ${b.ap}.</p>`:''}
  ${pr.length?`<h3>Problemas ahora</h3><ul class="probs">${pr.map(f=>`<li>${esc(f.x)} <small>· ${dur(f.until-S.t)}</small></li>`).join('')}</ul>`:''}
  <h3>${cap(b.ap)}</h3><p class="meta">Tienes ${s.n}. Cada ${b.a} ingresa hasta ${eur(b.rev*PRECIO[s.pr].r*(1+ef.rev))} al día y gasta ${eur(b.cost*(1-ef.cost)*(1-.1*provOwn(b).length))}.</p>
  ${s.pend.length?`<ul class="probs ok">${s.pend.map(t=>`<li>${cap(b.a)} en camino · llega en ${dur(t-S.t)}</li>`).join('')}</ul>`:''}
  <div class="btns"><button class="pri" data-a="abuy" data-v="${id}" data-cost="${p}">Comprar ${ART(b)} ${b.a} · ${eur(p)}</button>${s.n>0?`<button data-a="asell" data-v="${id}">Vender ${ART(b)} ${b.a} · ${eur(ventaActivo(id))}</button>`:''}</div>
  <p class="meta">Tarda ${dur(b.t)} en llegar. Cada ${b.a} que compras cuesta un ${Math.round((ASSET_RATE-1)*100)} % más que la anterior.</p>
  <h3>Precios</h3><div class="seg">${PRECIO.map((q,k)=>`<button class="${s.pr===k?'on':''}" data-a="price" data-v="${id}|${k}">${q.n}</button>`).join('')}</div><p class="meta">${PRECIO[s.pr].x}</p>
  <h3>Mejoras</h3><p class="meta">Cuestan dinero y tardan días, pero rinden para siempre. Solo puedes hacer una a la vez.</p>
  <div class="upgs">${b.ups.map((u,k)=>{const hecha=s.up[k],enobra=o&&o.k===k;
    return `<div class="upg ${hecha?'done':''}"><div><b>${u.n}</b><small>${u.d}</small><div class="tags">${efectos(u.e)}</div>
      ${enobra?`<small class="pend">En marcha · termina en ${dur(o.end-S.t)}</small>${bar((1-(o.end-S.t)/u.t)*100,'o')}`:''}</div>
      ${hecha?'<span class="tag ok">✓ Hecha</span>':enobra?'':`<button class="sm ${o?'':'pri'}" data-a="upg" data-v="${id}|${k}" data-cost="${u.c}" ${o?'disabled data-lock="1"':''}>${eur(u.c)} · ${dur(u.t)}</button>`}</div>`}).join('')}</div>
  <h3>Gerente</h3><p class="meta">${s.ger?'Tienes gerente: cobra el 6 % de los ingresos.':'Un gerente cobra el 6 % de los ingresos.'} Con gerente, los problemas te afectan menos y el negocio rinde al 100 % mientras no juegas (sin él, al 40 %).</p>
  <div class="btns"><button class="${s.ger?'':'pri'} sm" data-a="ger" data-v="${id}">${s.ger?'Despedir al gerente':'Contratar gerente'}</button></div>
  ${b.prov.length||b.out.length?`<h3>Proveedores</h3>${b.prov.map(q=>`<div class="row"><span>${NG[q].n}</span>${S.b[q]&&S.b[q].n>0?'<b class="pos">Tuyo · gastos −10 %</b>':'<small>Si lo tienes: gastos −10 %</small>'}</div>`).join('')}${b.out.length?`<p class="meta">Abastece a: ${b.out.map(q=>NG[q].n).join(', ')}.</p>`:''}`:''}
  <h3>Lo último</h3><ul class="log">${s.hist.map(h=>`<li class="${h.k}"><small>${fecha(h.t)}</small>${esc(cap(h.x))}</li>`).join('')||'<li class="meta">Nada todavía.</li>'}</ul>
  <div class="btns"><button class="ghost" data-a="nsell" data-v="${id}">Vender el negocio · ${eur(valNeg(id)*.9)}</button></div></section>`}

function mapa(){const W=4,cw=92,ch=80,g=8;
  return `<svg class="mapa" viewBox="0 0 ${W*(cw+g)+g} ${3*(ch+g)+g}" role="group" aria-label="Mapa de Madrid por barrios">${BARRIOS.map(([n],i)=>{const x=g+(i%W)*(cw+g),y=g+Math.floor(i/W)*(ch+g),own=S.loc[i],dom=own.every(o=>o==='yo'),sel=UI.barrio===i;
    return `<g class="bar" data-a="barrio" data-v="${i}" tabindex="0" role="button" aria-label="${n}"><rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="10" fill="${dom?'#dff3e7':'#f7f8f6'}" stroke="${sel?'#f47c20':dom?'#1f9d55':'#dfe5e0'}" stroke-width="${sel?3:1.5}"/>
    <text x="${x+8}" y="${y+17}" font-size="10.5" font-weight="700" fill="#18261d">${n.replace('Puente de ','P. ')}</text>
    ${own.map((o,j)=>`<rect x="${x+8+(j%3)*27}" y="${y+27+Math.floor(j/3)*25}" width="22" height="20" rx="4" fill="${o==='yo'?'#1f9d55':o?R[o].col:'#d9ded9'}"/>`).join('')}</g>`}).join('')}</svg>`}
function ciudad(){const i=UI.barrio;
  return `<h1>Ciudad</h1><p class="lead">Madrid, barrio a barrio. Cada local te paga alquiler cada día. Si tienes los 6 de un barrio lo <b>dominas</b>: alquiler ×2 y +5 % de ingresos en todos tus negocios. Los rivales también compran.</p>
  ${mapa()}<div class="leyenda"><span><i style="background:#1f9d55"></i>Tuyo</span><span><i style="background:#d9ded9"></i>Libre</span>${RIV.filter(r=>!S.riv[r.id].out&&S.loc.some(l=>l.includes(r.id))).map(r=>`<span><i style="background:${r.col}"></i>${r.n.split(' ')[1]}</span>`).join('')}</div>
  ${i==null?'<p class="meta center">Toca un barrio para ver sus locales.</p>':barrioFicha(i)}
  <p class="meta">Dominas ${dominados()} de ${BARRIOS.length} barrios · alquileres: ${eurS(rentDia())} al día</p>`}
function barrioFicha(i){const [n]=BARRIOS[i],p=precioLocal(i),own=S.loc[i],mios=own.filter(o=>o==='yo').length;
  return `<section class="card" id="bf"><div class="split"><h3>${n}</h3><span class="tag ${mios===LOCALES?'ok':''}">${mios} de ${LOCALES} tuyos</span></div>
  <p class="meta">Un local cuesta <b>${eur(p)}</b> y paga ${eur(p*ALQ*(mios===LOCALES?2:1))} al día. El precio sube un 3 % con cada compra.</p>
  <div class="locs">${own.map((o,j)=>`<div class="loc ${o==='yo'?'yo':o?'riv':''}"><b>Local ${j+1}</b>${o==='yo'?`<small>Tuyo</small><button class="sm" data-a="lsell" data-v="${i}-${j}">Vender · ${eur(p*.9)}</button>`:o?`<small style="color:${R[o].col}">De ${R[o].n}</small><button class="sm" data-a="loffer" data-v="${i}-${j}" data-cost="${p*1.6}">Ofrecer ${eur(p*1.6)}</button>`:`<small>Libre</small><button class="pri sm" data-a="lbuy" data-v="${i}-${j}" data-cost="${p}">Comprar</button>`}</div>`).join('')}</div></section>`}

function bolsa(){const v=valGrupo(),md=Math.max(0,maxDeuda()-S.debt);
  return `<h1>Bolsa y banco</h1><div class="seg">${[['grupo','Tu grupo'],['banco','Préstamos'],['rivales','Rivales'],['mercado','Mercados']].map(([k,n])=>`<button class="${UI.bolsa===k?'on':''}" data-a="bolsaTab" data-v="${k}">${n}</button>`).join('')}</div>
  ${UI.bolsa==='grupo'?`<section class="card"><small>Valor de tus negocios</small><div class="big">${eur(v)}</div>
    ${S.ipo?`${spark(S.ghist,300,60)}<div class="kpis"><div><small>Tus acciones</small><b>${NF1.format(S.stake*100)} %</b></div><div><small>Cobras</small><b>el ${NF1.format(S.stake*100)} % de los beneficios</b></div></div>
      <p class="meta">Vender acciones te da dinero ahora, pero cobras menos cada día. Nunca puedes bajar del 51 %. Con más del 60 % te defiendes mejor de las OPAs.</p>
      <div class="btns">${[.05,.1].map(p=>`<button data-a="sellG" data-v="${p}" ${S.stake-p<.51-1e-9?'disabled':''}>Vender ${p*100} % · ${eur(v*p*.97)}</button>`).join('')}<button data-a="buyG" data-v=".05" data-cost="${v*.05*1.02}" ${S.stake>=1?'disabled':''}>Recomprar 5 % · ${eur(v*.05*1.02)}</button></div>`
    :`<p class="meta">Cuando tus negocios valgan 5 M € podrás sacar tu grupo a bolsa y vender acciones a inversores a cambio de dinero.</p>${bar(v/5e6*100,'o')}<div class="btns" style="margin-top:10px"><button class="pri" data-a="ipo" ${v>=5e6?'':'disabled'}>Salir a bolsa</button></div>`}</section>`
  :UI.bolsa==='banco'?`<p class="lead">Pide dinero para comprar antes lo que tardarías semanas en ahorrar. Pagas un ${NF1.format(INTERES*100)} % de interés cada día. Si gastas más de lo que tienes sin préstamo, el descubierto cuesta un ${NF1.format(DESCUBIERTO*100)} % al día.</p>
    <section class="card"><div class="kpis"><div><small>Debes</small><b class="${S.debt?'neg':''}">${eur(S.debt)}</b></div><div><small>Intereses</small><b>${eur(S.debt*INTERES)} al día</b></div><div><small>Te pueden prestar</small><b>${eur(md)}</b></div></div>
    <div class="btns">${[10000,.25,1].map(x=>{const c=x>1?Math.min(x,md):md*x;return `<button class="sm" data-a="pedir" data-v="${c}" ${c<1?'disabled':''}>Pedir ${eur(c)}</button>`}).join('')}</div>
    ${S.debt?`<div class="btns"><button class="sm pri" data-a="devolver" data-v="${S.debt}" ${S.money<1?'disabled':''}>Devolver ${eur(Math.min(S.debt,Math.max(0,S.money)))}</button></div>`:''}
    <p class="meta">El banco presta hasta la mitad de tu patrimonio.</p></section>`
  :UI.bolsa==='rivales'?`<p class="lead">Compra acciones de tus rivales. Te dan dividendos cada día y, si llegas al 50 %, puedes <b>absorber</b> su grupo entero.</p>${RIV.filter(r=>!S.riv[r.id].out).map(r=>{const w=rivW(r.id),h=S.hold[r.id];return `<section class="card riv"><div class="split"><div class="who2"><span class="av" style="background:${r.col}">${ini(r.n)}</span><div><b>${r.g}</b><small>${r.n} · ${NG[r.sec].n}</small></div></div><b>${eur(w)}</b></div>
    ${bar(h/.5*100)}<small>Tienes el ${NF1.format(h*100)} %${h>=.5?' · ¡ya puedes absorberlo!':' · necesitas el 50 %'}</small>
    <div class="btns">${[.01,.05,.1].map(p=>`<button class="sm" data-a="buyR" data-v="${r.id}|${p}" data-cost="${w*p}">+${p*100} % · ${eur(w*p)}</button>`).join('')}${h>0?`<button class="sm" data-a="sellR" data-v="${r.id}">Vender lo que tengo</button>`:''}${h>=.5?`<button class="pri sm" data-a="absorb" data-v="${r.id}">Absorber</button>`:''}</div></section>`}).join('')}
    ${S.fil.length?`<h3>Tus filiales</h3>${S.fil.map(f=>`<div class="row"><b>${R[f.id].g}</b><span>${eur(f.v)} · ${eurS(f.v*.004)} al día</span></div>`).join('')}`:''}`
  :`<p class="lead">Invierte el dinero que te sobra. Los precios cambian cada pocos segundos.</p>${ACTIVOS.map(([id,n])=>{const h=S.ph[id],ch=h[h.length-1]/h[0]-1,q=S.assets[id];return `<section class="card asset"><div class="split"><div><b>${n}</b><small>${eur(S.prices[id])} · <span class="${cls(ch)}">${pct(ch)}</span> en 5 min</small></div>${spark(h)}</div>
    ${q?`<p class="meta">Tienes ${eur(q*S.prices[id])}</p>`:''}<div class="btns">${[.1,.5].map(p=>`<button class="sm" data-a="buyA" data-v="${id}|${p}" data-cost="1">Invertir el ${p*100} % de tu dinero</button>`).join('')}${q?`<button class="sm" data-a="sellA" data-v="${id}">Vender todo</button>`:''}</div></section>`}).join('')}`}`}

function rivales(){const rk=ranking();
  return `<h1>Los más ricos de España</h1><p class="lead">Tus rivales también crecen cada día. Adelántalos a todos: quítales locales en Ciudad y compra sus acciones en Bolsa.</p>
  <ol class="rank">${rk.map((x,k)=>`<li class="${x.id==='yo'?'me':''}"><span class="num">${k+1}</span><span class="av" style="background:${x.col}">${x.id==='yo'?'TÚ':ini(x.n)}</span><div><b>${x.id==='yo'?'Tú':esc(x.n)}</b><small>${esc(x.g)}${x.id!=='yo'?' · '+NG[R[x.id].sec].n:''}</small></div><b class="w" data-b="${x.id==='yo'?'nw':'rw:'+x.id}">${eur(x.w)}</b></li>`).join('')}</ol>
  ${S.fil.length?`<p class="meta">Has absorbido: ${S.fil.map(f=>R[f.id].g).join(', ')}.</p>`:''}`}

function lujo(){const f=UI.cat;
  const lista=f==='mio'?(S.own.map(o=>{const it=SHOP[o.id],g=o.val/o.paid-1;return `<div class="item"><div class="pic">${FOTO(it.id)}<span class="badge ${g>=0?'up':'down'}">${pct(g)}</span></div><div class="body"><b class="nm">${esc(it.n)}</b><div class="price">${eur(o.val)}</div><small class="meta">Pagaste ${eur(o.paid)}</small><div class="btns"><button data-a="lsellx" data-v="${o.u}">Vender</button></div></div></div>`}).join('')||'<p class="meta">Todavía no tienes nada.</p>')
    :TIENDA.filter(t=>t[1]===f).map(([id])=>{const it=SHOP[id],n=S.own.filter(o=>o.id===id).length;return `<div class="item"><div class="pic">${FOTO(id)}${n?`<span class="badge own">Tienes ${n}</span>`:''}</div><div class="body"><b class="nm">${esc(it.n)}</b><div class="price">${eur(it.price)}</div><small class="meta">${COMPORTA[it.model]}</small><div class="btns"><button class="pri" data-a="lbuyx" data-v="${id}" data-cost="${it.price}">Comprar</button></div></div></div>`}).join('');
  return `<h1>Lujo</h1><p class="lead">Coches, casas, yates, arte y reliquias. Cuentan en tu patrimonio y la primera compra de cada tipo te da +2 de reputación.</p>
  <div class="cats"><div class="chips">${[['mio','Lo tuyo ('+S.own.length+')'],...CATS.map(c=>[c,c])].map(([v,n])=>`<button class="chip ${f===v?'on':''}" data-a="cat" data-v="${esc(v)}">${n}</button>`).join('')}</div></div>
  <div class="shop">${lista}</div><p class="meta credit">Fotos: Unsplash.</p>`}

const VIEWS={inicio,negocios,ciudad,bolsa,rivales,lujo};
function render(){if(UI.sim)return;header();$('#main').innerHTML=VIEWS[UI.tab]();bind();nav()}
function nav(){const p=pasos().find(p=>p[2]),tg=S.dil?'inicio':p?goTab(p[2]):null;$$('#nav button').forEach(b=>{b.classList.toggle('on',b.dataset.v===UI.tab);b.classList.toggle('dot',b.dataset.v===tg&&UI.tab!==tg)})}
function bind(){$$('[data-cost]').forEach(b=>b.disabled=!!b.dataset.lock||S.money<+b.dataset.cost);
  $$('[data-b]').forEach(e=>{const k=e.dataset.b;if(k==='nw')e.textContent=eur(netWorth());else if(k==='net')e.textContent=eurS(netDia());else if(k.startsWith('rw:'))e.textContent=eur(rivW(k.slice(3)))})}
function show(t){UI.tab=t;UI.neg=null;render();scrollTo(0,0)}

// ---------------- ventanas ----------------
const Q=[];
function aviso(t,x,btns){btns=btns||[{t:'Vale',pri:1}];if(UI.sim){const b=btns.find(b=>b.pri)||btns[0];if(b.fn)b.fn();return}Q.push({t,x,btns});if(!UI.modalOn)abrir()}
function abrir(){const m=Q.shift();if(!m)return;UI.modalOn=m;$('#m-t').textContent=m.t;$('#m-x').textContent=m.x;$('#m-b').innerHTML=m.btns.map((b,i)=>`<button class="${b.pri?'pri':''}" data-mb="${i}">${esc(b.t)}</button>`).join('');$('#modal').hidden=false;const f=$('#m-b .pri')||$('#m-b button');if(f)f.focus()}
$('#m-b').addEventListener('click',e=>{const b=e.target.closest('[data-mb]');if(!b)return;const m=UI.modalOn;$('#modal').hidden=true;UI.modalOn=null;const f=m.btns[+b.dataset.mb].fn;if(f)f();save();render();if(Q.length)abrir()});

// ---------------- clics ----------------
const two=v=>v.split('|');
const A={
  tab:d=>{const g=d.v;if(g.startsWith('neg:')){UI.tab='negocios';UI.neg=g.slice(4);render();scrollTo(0,0)}else if(g==='banco'){UI.bolsa='banco';show('bolsa')}else show(g)},
  dil:d=>decidir(+d.v),
  open:d=>abrirNeg(d.v),todos:()=>{UI.todos=!UI.todos;render()},
  negOpen:d=>{UI.neg=d.v;render();scrollTo(0,0)},negBack:()=>{UI.neg=null;render()},
  abuy:d=>comprarAct(d.v),asell:d=>venderAct(d.v),
  price:d=>{const [id,k]=two(d.v);S.b[id].pr=+k;render()},
  upg:d=>{const [id,k]=two(d.v);mejorar(id,+k)},
  ger:d=>{const s=S.b[d.v];s.ger=!s.ger;hist(d.v,s.ger?'contratas un gerente.':'despides al gerente.');render()},
  nsell:d=>{const id=d.v;aviso('¿Vender '+NG[id].n.toLowerCase()+'?',`Recibes ${eur(valNeg(id)*.9)} y pierdes el negocio con todas sus mejoras.`,[{t:'Cancelar'},{t:'Vender',pri:1,fn:()=>venderNeg(id)}])},
  curso:()=>curso(),
  dejar:()=>aviso('¿Dejar el trabajo?',`Dejarás de cobrar ${eur(JOBS[S.job][1])} al día, pero tus negocios ingresarán un 10 % más porque estarás encima de ellos.`,[{t:'Cancelar'},{t:'Dejarlo',pri:1,fn:()=>{S.trabaja=false;S.curso=null;news('Dejas tu trabajo para dedicarte a tus negocios.')}}]),
  volver:()=>{S.trabaja=true;render()},
  barrio:d=>{UI.barrio=+d.v;render();const e=$('#bf');if(e)e.scrollIntoView({block:'nearest',behavior:'smooth'})},
  lbuy:d=>comprarLocal(...d.v.split('-').map(Number)),loffer:d=>ofertaLocal(...d.v.split('-').map(Number)),lsell:d=>venderLocal(...d.v.split('-').map(Number)),
  bolsaTab:d=>{UI.bolsa=d.v;render()},ipo:()=>salirBolsa(),sellG:d=>venderAcc(+d.v),buyG:d=>recomprar(+d.v),
  pedir:d=>pedir(+d.v),devolver:d=>devolver(+d.v),
  buyR:d=>{const [id,p]=two(d.v);comprarRival(id,+p)},sellR:d=>venderRival(d.v),absorb:d=>absorber(d.v),
  buyA:d=>{const [id,p]=two(d.v);invertir(id,S.money*+p)},sellA:d=>desinvertir(d.v),
  cat:d=>{UI.cat=d.v;render()},lbuyx:d=>comprarLujo(d.v),lsellx:d=>venderLujo(+d.v),
  reset:()=>aviso('¿Empezar de cero?','Perderás todo tu imperio.',[{t:'Cancelar'},{t:'Empezar de cero',pri:1,fn:()=>{S=nuevo();UI.tab='inicio';UI.neg=null;bienvenida()}}]),
};
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el||el.disabled)return;const f=A[el.dataset.a];if(f){f(el.dataset,el);save()}});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('g[data-a]')){e.preventDefault();A[e.target.dataset.a](e.target.dataset,e.target)}});
let pdown=false;addEventListener('pointerdown',()=>pdown=true,true);addEventListener('pointerup',()=>setTimeout(()=>pdown=false,50),true);

// ---------------- bucle ----------------
let lastR=0,prevT=Date.now();
function tick(){const now=Date.now(),dt=Math.min(5,(now-prevT)/1000);prevT=now;if(UI.sim)return;if(dt>0)step(dt);
  header();bind();
  // repinta la pantalla cada pocos segundos para que se vean llegadas, problemas y rivales
  if(now-lastR>2500&&!pdown&&!UI.modalOn&&UI.tab!=='lujo'){lastR=now;const y=scrollY;$('#main').innerHTML=VIEWS[UI.tab]();bind();nav();scrollTo(0,y)}}
function bienvenida(){save();render();aviso('Bienvenido a Magnate',`Empiezas con ${eur(S.money)} ahorrados y un trabajo de repartidor. Cada minuto real es un día en el juego.\n\n1. Abre tu primer negocio: un food truck.\n2. Compra más furgonetas, coches o locales, pero solo hasta donde haya clientes: lo que sobra lo pagas igual.\n3. Las mejoras cuestan dinero y tardan días, pero rinden para siempre.\n4. Las cosas salen mal: averías, inspecciones, competencia, bajas… Un gerente y los seguros ayudan.\n5. Diez rivales compiten contigo por ser la mayor fortuna de España.`)}

$('#nav').innerHTML=TABS.map(([id,n,d])=>`<button data-a="tab" data-v="${id}"><svg viewBox="0 0 24 24"><path d="${d}"/></svg>${n}</button>`).join('');
// lo que pasó mientras no jugabas: con gerente rinden al 100 %, sin él al 40 %; los gastos corren igual. Como mucho 12 horas.
if(ids().length||S.t>0){const off=Math.min(12*3600,(Date.now()-S.last)/1000);if(off>60){const d=off/DIA;let g=0;
  ids().forEach(id=>{const c=calc(id);g+=(c.net>0?c.net*(S.b[id].ger?1:.4):c.net)*S.stake*d});
  g+=(jobDia()+rentDia()+filDia()+holdDia()-interesDia())*d;S.money+=g;if(g>0)S.earned+=g;S.t+=off;
  ids().forEach(id=>{S.b[id].ev=Math.max(S.b[id].ev,S.t+unif(1,4)*DIA)});S.nextOpa=Math.max(S.nextOpa,S.t+5*DIA);S.nextDil=Math.max(S.nextDil,S.t+DIA);
  setTimeout(()=>aviso('Mientras no estabas',`Han pasado ${tiempo(off)} (${dur(off)} en el juego). Tus negocios han dejado ${eurS(g)}. Los que tienen gerente rinden al 100 %; los demás, al 40 %. Tus rivales también han seguido creciendo.`),300)}}
window.__magnate={step,get S(){return S},set S(v){S=v},UI,NG,NEGS,RIV,calc,netDia,netWorth,ranking,valGrupo,valNeg,precioActivo,rivW,abrirNeg,comprarAct,mejorar,comprarLocal,precioLocal,pedir,devolver,decidir,absorber,comprarRival,salirBolsa,nuevo};
render();setInterval(tick,250);
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});addEventListener('pagehide',save);setInterval(save,10000);
if(!S.t&&!ids().length)bienvenida();
}
