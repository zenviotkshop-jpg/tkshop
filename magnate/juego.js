// ================================================================
//  MAGNATE
//  Juego de negocios en tiempo real, al estilo de Business Empire.
//  · Trabajas (tocas el botón) para ganar tus primeros euros y asciendes.
//  · Compras hasta 20 negocios y los mejoras por dentro (4 mejoras de 10 niveles cada uno).
//  · Inviertes en criptomonedas, acciones e índices con precios que se mueven en directo.
//  · Te compras coches, casas, yates… y compites con 10 magnates rivales.
// ================================================================
{
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const KEY='magnate-v3';
const rnd=Math.random, clamp=(v,a,b)=>v<a?a:v>b?b:v, pick=a=>a[Math.floor(rnd()*a.length)], unif=(a,b)=>a+rnd()*(b-a);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf=d=>new Intl.NumberFormat('es-ES',{maximumFractionDigits:d,minimumFractionDigits:0,useGrouping:'always'});
const NF0=nf(0),NF1=nf(1),NF2=nf(2),NF4=nf(4);
function eur(n){const a=Math.abs(n),s=n<0?'−':'';
  if(a>=1e12)return s+NF2.format(a/1e12)+' billones €';
  if(a>=1e9)return s+NF2.format(a/1e9)+' mil M €';
  if(a>=1e6)return s+NF2.format(a/1e6)+' M €';
  return s+(a<10&&a>0?NF2:a<1000?NF1:NF0).format(a)+' €'}
const precio=n=>n<1?NF4.format(n)+' €':n<100?NF2.format(n)+' €':eur(n);
const pct=n=>(n>=0?'+':'')+NF1.format(n*100)+' %';
const cls=n=>n>=0?'pos':'neg';
function tiempo(s){s=Math.max(0,Math.round(s));if(s<60)return s+' s';if(s<3600)return Math.floor(s/60)+' min'+(s<600&&s%60?' '+s%60+' s':'');const h=Math.floor(s/3600);return h+' h'+(s%3600>=60?' '+Math.floor(s%3600/60)+' min':'')}

// ---------------- negocios ----------------
// Cada negocio tiene 4 mejoras de 10 niveles. La primera siempre es «más unidades».
const NEGS=[
 ['foodtruck','Food truck','Tu primera furgoneta de comida callejera.',[['Más furgonetas','Otra furgoneta en la calle'],['Carta gourmet','Hamburguesas de autor, más caras'],['Festivales y ferias','Vendes donde hay miles de personas'],['Redes sociales','Vídeos que atraen clientes']]],
 ['taxi','Taxis','Licencias de taxi en la ciudad.',[['Más coches','Otro taxi con su conductor'],['Flota híbrida','Menos gasolina, más margen'],['App de reservas','Te piden el taxi desde el móvil'],['Licencia del aeropuerto','Carreras largas y bien pagadas']]],
 ['cafeteria','Cafetería','Café, tostadas y bollería.',[['Más locales','Una cafetería nueva'],['Cafetera profesional','El café sale mucho mejor'],['Terraza','Más mesas y más clientes'],['Carta de brunch','Más gasto por cliente']]],
 ['gimnasio','Gimnasio','Cuotas mensuales que entran solas.',[['Más centros','Un gimnasio nuevo'],['Máquinas nuevas','Los socios no se van'],['Clases dirigidas','Spinning, yoga y crossfit'],['Zona de spa','Cuota premium']]],
 ['moda','Tienda de ropa','Moda para todos los bolsillos.',[['Más tiendas','Una tienda nueva'],['Diseños propios','Más margen por prenda'],['Tienda online','Vendes a toda España'],['Escaparates','Más gente entra a mirar']]],
 ['granja','Granja','Vacas, gallinas y huerta.',[['Más hectáreas','Más tierra y más animales'],['Ordeño automático','Robots que trabajan solos'],['Certificado ecológico','Vendes más caro'],['Venta directa','Sin intermediarios']]],
 ['restaurante','Restaurante','Cocina de mercado en el centro.',[['Más restaurantes','Un restaurante nuevo'],['Chef con estrella','Un chef famoso firma la carta'],['Servicio a domicilio','Pedidos por la app'],['Bodega propia','Los vinos dejan mucho margen']]],
 ['cafe_imp','Tostadero de café','Importas café verde y lo tuestas.',[['Más tostadoras','Más kilos al día'],['Café de especialidad','Granos premium de Etiopía y Colombia'],['Venta a cafeterías','Cientos de clientes fijos'],['Exportación','Vendes en toda Europa']]],
 ['transporte','Transportes','Camiones que mueven mercancía por Europa.',[['Más camiones','Otro camión en la carretera'],['Almacén propio','No pagas alquiler a otros'],['Rastreo GPS','Rutas más rápidas'],['Contratos grandes','Carga asegurada todo el año']]],
 ['super','Supermercados','Una cadena de supermercados de barrio.',[['Más supermercados','Un supermercado nuevo'],['Marca blanca','Productos propios con más margen'],['Compra online','Reparto a domicilio'],['Cajas de autocobro','Menos gastos de personal']]],
 ['alimentos','Fábrica de alimentos','Conservas, galletas y platos preparados.',[['Más líneas de producción','Más producción al día'],['Robots','Fábricas que no paran'],['Nuevas recetas','Productos que se venden solos'],['Exportación','Llegas a 40 países']]],
 ['constructora','Constructora','Viviendas, oficinas y carreteras.',[['Más cuadrillas','Más obras a la vez'],['Maquinaria propia','Grúas y excavadoras tuyas'],['Obra pública','Contratos con el Estado'],['Promoción de viviendas','Construyes y vendes tus pisos']]],
 ['hotel','Hoteles','Hoteles en la costa y en las ciudades.',[['Más hoteles','Un hotel nuevo'],['Spa y restaurante','Más gasto por huésped'],['Reforma de lujo','Cinco estrellas'],['Reservas directas','Sin comisiones de plataformas']]],
 ['software','Empresa de software','Programas que usan miles de empresas.',[['Más programadores','Un equipo nuevo'],['Servidores en la nube','Pagas solo lo que usas'],['Versión premium','Funciones de pago'],['Expansión a EE. UU.','Un mercado diez veces mayor']]],
 ['naviera','Naviera','Portacontenedores entre continentes.',[['Más buques','Un barco nuevo'],['Buques más grandes','Más contenedores por viaje'],['Puerto propio','Sin esperas ni tasas'],['Rutas a Asia','Las más rentables del mundo']]],
 ['energia','Energía solar','Parques solares que venden luz.',[['Más parques','Un parque solar nuevo'],['Paneles bifaciales','Captan luz por las dos caras'],['Baterías','Vendes de noche, más caro'],['Contratos a 20 años','Ingresos asegurados']]],
 ['moviles','Marca de móviles','Diseñas y vendes teléfonos.',[['Más modelos','Un modelo nuevo cada año'],['Mejor cámara','Lo que más mira la gente'],['Tiendas propias','En las mejores calles del mundo'],['Publicidad mundial','Anuncios en todos los países']]],
 ['aerolinea','Aerolínea','Vuelos por Europa y América.',[['Más aviones','Un avión nuevo'],['Aviones nuevos','Un 25 % menos de queroseno'],['Rutas a América','Vuelos largos llenos'],['Clase business','Billetes mucho más caros']]],
 ['chips','Fábrica de chips','Los chips que mueven el mundo.',[['Más plantas','Una fábrica nueva'],['Chips más pequeños','Más potentes y más caros'],['Clientes de IA','Todos quieren tus chips'],['Patentes','Cobras a los demás por usarlas']]],
 ['banco','Banco','Tu propio banco internacional.',[['Más oficinas','Más clientes en más países'],['Banca móvil','Todo desde la app'],['Gestión de patrimonios','Clientes muy ricos'],['Expansión internacional','Millones de clientes nuevos']]],
].map(([id,n,d,ups],i)=>{const c=Math.round(200*Math.pow(3,i)/(i>2?100:1))*(i>2?100:1),pb=90*Math.pow(1.36,i);return{id,n,d,ups,i,c,base:c/pb}});
const NG=Object.fromEntries(NEGS.map(b=>[b.id,b]));
const MAXL=10, UP_EF=[.25,.15,.2,.25], UP_C=[.4,.8,1.6,3.2], UP_G=1.75;

// ---------------- rivales ----------------
const RIV=[
  ['Sergio Bellido','Bellido Restauración','#dc2626',1.4e5],
  ['Teresa Ortuño','Ortuño Logística','#64748b',3e6],
  ['Rodrigo Valdés','Valdés Fitness','#7c3aed',4e7],
  ['Andrés Guzmán','Guzmán Alimentación','#0d9488',3e8],
  ['Javier Escrivá','Escrivá Construcciones','#a16207',2.2e9],
  ['Carmen Ibarra','Ibarra Energía','#0284c7',9e9],
  ['Lucía Montenegro','Montenegro Hoteles','#db2777',3.8e10],
  ['Íñigo Lasarte','Lasarte Air','#1e293b',1e11],
  ['Marta Solís','Solís Tech','#2563eb',3.3e11],
  ['Elena Arriaga','Arriaga Banca','#9333ea',7.9e11],
].map(([n,g,col,w0],i)=>({id:'r'+i,n,g,col,w0}));
const rivW=(r,t)=>r.w0*Math.sqrt(1+t/3600);

// ---------------- inversiones ----------------
// [id, nombre, tipo, precio, volatilidad por tick (2 s)]
const MERC=[
  ['btc','Bitcoin','Cripto',92000,.004],['eth','Ethereum','Cripto',3400,.005],['sol','Solana','Cripto',190,.007],['doge','Dogecoin','Cripto',.32,.009],
  ['itx','Inditex','Acciones',52,.0016],['san','Banco Santander','Acciones',6.1,.0019],['ibe','Iberdrola','Acciones',14.2,.0012],['aapl','Apple','Acciones',230,.0015],['nvda','Nvidia','Acciones',140,.0026],['tsla','Tesla','Acciones',340,.0032],
  ['ibex','IBEX 35','Índices y oro',11800,.001],['sp','S&P 500','Índices y oro',6000,.001],['oro','Oro (onza)','Índices y oro',2650,.0008],
].map(([id,n,t,p,v])=>({id,n,t,p,v}));
const MG=Object.fromEntries(MERC.map(m=>[m.id,m]));
const TICK=2, HLEN=90;

// ---------------- lujo ----------------
const SHOP={};TIENDA.forEach(([id,cat,n,price,,,model])=>SHOP[id]={id,cat,n,price,model});
const CATS=[...new Set(TIENDA.map(t=>t[1]))];
const VAL_H={car:-.06,classic:.03,house:.025,boat:-.05,plane:-.05,tech:-.12,watch:.02,jewel:.005,art:.03,relic:.035,collect:.02,wine:.025,pet:0};
const COMPORTA={car:'Pierde valor',classic:'Se revaloriza',house:'Sube con el tiempo',boat:'Pierde valor',plane:'Pierde valor',tech:'Pierde valor rápido',watch:'Se revaloriza',jewel:'Mantiene su valor',art:'Sube y baja',relic:'Se revaloriza',collect:'Se revaloriza',wine:'Mejora con los años',pet:'Compañía'};

// ---------------- estado ----------------
function nuevo(){const S={v:3,money:0,earned:0,t:0,last:Date.now(),tap:0,taps:0,b:{},q:{},cost:{},p:{},h:{},own:[],uid:1,news:[],fx:[],nextEv:240,metas:[]};
  MERC.forEach(m=>{S.p[m.id]=m.p;S.h[m.id]=[m.p];S.q[m.id]=0;S.cost[m.id]=0});return S}
function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&d.v===3)return d}catch(e){}return nuevo()}
let S=load();
const UI={tab:'trabajo',det:null,cat:'Coches',mt:'Cripto',amt:.25,todasM:false,todos:false,modalOn:null,sim:false};
function save(){if(UI.sim)return;S.last=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}

// ---------------- cálculos ----------------
// S.b[id] = {l:[niveles de las 4 mejoras], inv: lo invertido}
const tengo=()=>NEGS.filter(b=>S.b[b.id]);
const lv=(id,k)=>S.b[id]?S.b[id].l[k]:0;
const nivel=id=>S.b[id]?S.b[id].l.reduce((a,x)=>a+x,0):0;
function fxM(id){let m=1;for(const f of S.fx)if(f.until>S.t&&f.id===id)m*=f.m;return m}
// cada 10 niveles en total (de 40) el negocio sube de categoría: ×1,5
const hitoM=id=>Math.pow(1.5,Math.floor(nivel(id)/10));
function baseInc(id){if(!S.b[id])return 0;let m=1;for(let k=0;k<4;k++)m*=1+UP_EF[k]*lv(id,k);return NG[id].base*m*hitoM(id)}
const negInc=id=>baseInc(id)*fxM(id);
const ips=()=>tengo().reduce((a,b)=>a+negInc(b.id),0);
const upCost=(id,k)=>NG[id].c*UP_C[k]*Math.pow(UP_G,lv(id,k));
function upGain(id,k){if(lv(id,k)>=MAXL)return 0;const f=(1+UP_EF[k]*(lv(id,k)+1))/(1+UP_EF[k]*lv(id,k)),h=(nivel(id)+1)%10===0?1.5:1;return baseInc(id)*(f*h-1)}
const tapVal=()=>Math.max(3*Math.pow(1.5,S.tap),ips()*.03);
const tapCost=()=>50*Math.pow(3,S.tap);
const negVal=id=>S.b[id]?S.b[id].inv*.5+baseInc(id)*600:0;
const negsVal=()=>tengo().reduce((a,b)=>a+negVal(b.id),0);
const carteraVal=()=>MERC.reduce((a,m)=>a+S.q[m.id]*S.p[m.id],0);
const carteraCoste=()=>MERC.reduce((a,m)=>a+S.cost[m.id],0);
const ownVal=()=>S.own.reduce((a,o)=>a+o.val,0);
const netWorth=()=>S.money+negsVal()+carteraVal()+ownVal();
function ranking(){const L=RIV.map(r=>({id:r.id,n:r.n,g:r.g,w:rivW(r,S.t),col:r.col}));L.push({id:'yo',n:'Tú',g:'Tu grupo',w:netWorth(),col:'var(--verde)'});return L.sort((a,b)=>b.w-a.w)}
const miPuesto=()=>ranking().findIndex(x=>x.id==='yo')+1;

// ---------------- noticias ----------------
function news(x,k){S.news.unshift({t:S.t,x,k:k||''});if(S.news.length>30)S.news.length=30}
let toastT;function toast(t){if(UI.sim)return;const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),2800)}

// ---------------- sorpresas ----------------
// De vez en cuando algo sale bien o mal en uno de tus negocios durante un rato.
const MALOS=[['Avería','se estropea la maquinaria'],['Huelga','la plantilla hace huelga'],['Inspección','una inspección obliga a cerrar a medias'],['Mala reseña','una reseña negativa se hace viral'],['Competencia','abre un competidor al lado']];
const BUENOS=[['¡Viral!','un vídeo sobre tu negocio se hace viral'],['Temporada alta','llega la temporada alta'],['Gran pedido','un cliente enorme te hace un pedido']];
function sorpresa(){const L=tengo();if(!L.length)return;const b=pick(L);
  if(rnd()<.55){const [t,x]=pick(MALOS),d=Math.round(unif(60,120));S.fx.push({id:b.id,m:.5,until:S.t+d,t});news(`${b.n}: ${x}. Gana la mitad durante ${tiempo(d)}.`,'mal');toast(`${b.n}: ${t.toLowerCase()} (−50 %)`)}
  else{const [t,x]=pick(BUENOS),d=Math.round(unif(45,90));S.fx.push({id:b.id,m:2,until:S.t+d,t});news(`${b.n}: ${x}. Gana el doble durante ${tiempo(d)}.`,'bien');toast(`${b.n}: ${t.toLowerCase()} (×2)`)}}
// noticias de mercado: un activo sube o cae de golpe
function noticiaMercado(){const m=pick(MERC),sube=rnd()<.5,c=m.t==='Cripto'?unif(.06,.15):unif(.03,.07);S.p[m.id]*=sube?1+c:1-c;
  news(`${m.n} ${sube?'se dispara':'se desploma'} un ${NF0.format(c*100)} % ${sube?'tras una buena noticia':'por un rumor'}.`,sube?'bien':'mal')}

// ---------------- el reloj ----------------
function tickMercado(){MERC.forEach(m=>{const z=(rnd()+rnd()+rnd()-1.5)*2;S.p[m.id]*=Math.exp(m.v*m.v*.6+m.v*z);const h=S.h[m.id];h.push(S.p[m.id]);if(h.length>HLEN)h.shift()});if(rnd()<.006)noticiaMercado()}
function step(dt){S.t+=dt;const inc=ips()*dt;S.money+=inc;S.earned+=inc;
  S.fx=S.fx.filter(f=>f.until>S.t);
  if(Math.floor(S.t/TICK)!==Math.floor((S.t-dt)/TICK))tickMercado();
  if(S.t>=S.nextEv){S.nextEv=S.t+unif(150,300);sorpresa()}
  S.own.forEach(o=>{const m=SHOP[o.id].model,r=VAL_H[m]||0;o.val=Math.max(o.paid*.2,o.val*(1+r*dt/3600+(m==='art'?unif(-.0004,.0004)*dt:0)))});
  revisarMetas()}

// ---------------- objetivos ----------------
const METAS=[
  ['Tu primer negocio','Trabaja hasta tener 200 € y compra un food truck en Negocios.',()=>tengo().length>0],
  ['Primera mejora','Entra en tu negocio y mejora algo.',()=>tengo().some(b=>nivel(b.id)>0)],
  ['Tres negocios','Ten 3 negocios distintos.',()=>tengo().length>=3],
  ['Primera inversión','Compra criptomonedas o acciones en Invertir.',()=>MERC.some(m=>S.q[m.id]>0)],
  ['Mejora a tope','Lleva una mejora al nivel 10.',()=>tengo().some(b=>S.b[b.id].l.some(x=>x>=MAXL))],
  ['Millonario','Llega a 1 M € de patrimonio.',()=>netWorth()>=1e6],
  ['Tu primer capricho','Compra algo en la Tienda.',()=>S.own.length>0],
  ['Diez negocios','Ten 10 negocios distintos.',()=>tengo().length>=10],
  ['Mil millones','Llega a 1.000 M € de patrimonio.',()=>netWorth()>=1e9],
  ['Top 3 de España','Entra entre los 3 más ricos.',()=>miPuesto()<=3],
  ['Los 20 negocios','Ten todos los negocios.',()=>tengo().length>=NEGS.length],
  ['Número 1','Sé la mayor fortuna de España.',()=>miPuesto()===1]];
function revisarMetas(){METAS.forEach((m,i)=>{if(!S.metas.includes(i)&&m[2]()){S.metas.push(i);toast('Objetivo cumplido: '+m[0]);news('Objetivo cumplido: '+m[0]+'.','bien')}})}

// ---------------- acciones ----------------
const falta=c=>toast('Te faltan '+eur(c-S.money));
function comprarNeg(id){const b=NG[id];if(S.b[id])return;if(S.money<b.c)return falta(b.c);S.money-=b.c;S.b[id]={l:[0,0,0,0],inv:b.c};
  news(`Compras ${b.n.toLowerCase()}.`,'bien');UI.tab='negocios';UI.det={t:'neg',id};toast('¡Ya es tuyo! Mejóralo para que gane más.');render(1);if(!UI.sim)scrollTo(0,0)}
function mejorar(id,k){const c=upCost(id,k);if(lv(id,k)>=MAXL)return;if(S.money<c)return falta(c);const n0=nivel(id);S.money-=c;S.b[id].l[k]++;S.b[id].inv+=c;
  if(Math.floor(nivel(id)/10)>Math.floor(n0/10)){toast(`¡${NG[id].n} sube de categoría: gana un 50 % más!`);news(`${NG[id].n} sube de categoría.`,'bien')}render()}
function comprarMerc(id,e){e=Math.min(e,S.money);if(e<1)return;S.money-=e;S.q[id]+=e/S.p[id];S.cost[id]+=e;toast(`Compras ${eur(e)} de ${MG[id].n}`);render()}
function venderMerc(id,f){const q=S.q[id]*f;if(q<=0)return;const v=q*S.p[id],c=S.cost[id]*f;S.money+=v;S.q[id]-=q;S.cost[id]-=c;if(f>=1){S.q[id]=0;S.cost[id]=0}
  const g=v-c;news(`Vendes ${MG[id].n} por ${eur(v)}: ${g>=0?'ganas':'pierdes'} ${eur(Math.abs(g))}.`,g>=0?'bien':'mal');toast(`${g>=0?'Ganas':'Pierdes'} ${eur(Math.abs(g))}`);render()}
function comprarLujo(id){const it=SHOP[id];if(S.money<it.price)return falta(it.price);S.money-=it.price;S.own.push({u:S.uid++,id,val:it.price,paid:it.price});toast('Comprado: '+it.n);render()}
function venderLujo(u){const o=S.own.find(x=>x.u===u);if(!o)return;S.money+=o.val;S.own=S.own.filter(x=>x!==o);render()}

// ================================================================
//  INTERFAZ
//  Cinco pestañas abajo (Trabajo, Negocios, Invertir, Tienda, Perfil).
//  Al tocar un negocio, un valor o una categoría se abre su pantalla
//  de detalle, con flecha para volver.
// ================================================================
const TABS=[
  ['trabajo','Trabajo','M4 8h16v11H4zM9 8V5h6v3'],
  ['negocios','Negocios','M3 21h18M5 21V9l7-5 7 5v12M9 21v-5h6v5'],
  ['invertir','Invertir','M3 17l6-6 4 4 8-8M15 7h6v6'],
  ['tienda','Tienda','M5 7h14l-1 13H6zM9 7a3 3 0 0 1 6 0'],
  ['perfil','Perfil','M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0']];
// el toque es tu trabajo: cada mejora es un ascenso
const JOBS=['Repartidor de folletos','Camarero','Dependiente','Mozo de almacén','Administrativo','Comercial','Programador','Jefe de equipo','Abogado','Director comercial','Director general','Consejero delegado'];
const puesto=n=>n<JOBS.length?JOBS[n]:JOBS[JOBS.length-1]+' · nivel '+(n-JOBS.length+2);
const CAT_FOTO={'Coches':'c_deportivo','Motos':'m_racing','Inmuebles':'v_villa','Barcos':'b_yate','Aviones':'a_jet','Relojes y joyas':'j_reloj','Arte':'ar_impres','Reliquias y antigüedades':'r_mapa','Coleccionismo':'co_zapas','Tecnología y ocio':'t_consola','Mascotas':'p_perro'};
const SIMB={btc:'BTC',eth:'ETH',sol:'SOL',doge:'DOGE',itx:'ITX',san:'SAN',ibe:'IBE',aapl:'AAPL',nvda:'NVDA',tsla:'TSLA',ibex:'IBEX',sp:'SPX',oro:'XAU'};
const LOGO={btc:'#f7931a',eth:'#627eea',sol:'#14b8a6',doge:'#c2a633',itx:'#111827',san:'#ec0000',ibe:'#4caf50',aapl:'#6b7280',nvda:'#76b900',tsla:'#cc0000',ibex:'#1d4ed8',sp:'#0f766e',oro:'#d4a017'};
const ICO={back:'M15 18l-6-6 6-6',chev:'M9 6l6 6-6 6',lock:'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3'};
const svg=(d,c)=>`<svg class="${c||'ic'}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const ini=n=>n.split(' ').map(w=>w[0]).slice(0,2).join('');
const FOTO_N=id=>`<img src="img/n_${id}.jpg" alt="" loading="lazy" decoding="async">`;
const pips=n=>`<span class="pips">${Array.from({length:MAXL},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</span>`;
const barra=(v,c)=>`<span class="barra ${c||''}"><i style="width:${clamp(v,0,100)}%"></i></span>`;
const pill=ch=>`<span class="pill ${cls(ch)}">${pct(ch)}</span>`;
const porHora=v=>eur(v*3600)+'/h';
function linea(h,w,hh,fill){if(h.length<2)return '';const mn=Math.min(...h),mx=Math.max(...h),r=mx-mn||1,col=h[h.length-1]>=h[0]?'var(--verde)':'var(--rojo)';
  const pts=h.map((v,i)=>`${(i/(h.length-1)*w).toFixed(1)},${(hh-3-(v-mn)/r*(hh-6)).toFixed(1)}`).join(' ');
  return `<svg class="linea" viewBox="0 0 ${w} ${hh}" preserveAspectRatio="none" aria-hidden="true">${fill?`<polygon points="0,${hh} ${pts} ${w},${hh}" fill="${col}" opacity=".1"/>`:''}<polyline points="${pts}" stroke="${col}"/></svg>`}
const cambio=id=>{const h=S.h[id];return h[h.length-1]/h[0]-1};
const top=(t,back)=>`<div class="topbar"><button class="atras" data-a="back" aria-label="Volver">${svg(ICO.back)}<span>${back}</span></button><b>${t}</b></div>`;

function header(){$('#h-money').textContent=eur(S.money);$('#h-ips').textContent='+'+eur(ips())+'/s';$('#h-rank').textContent='#'+miPuesto()}

// la mejora que más rinde por cada euro
function mejorMejora(){let best=null;for(const b of tengo())for(let k=0;k<4;k++){const g=upGain(b.id,k),c=upCost(b.id,k);if(g>0&&(!best||g/c>best.r))best={b,k,c,r:g/c}}return best}
// lo siguiente que conviene hacer, en una sola frase
function consejo(){const L=tengo();
  if(!L.length)return S.money<NEGS[0].c?['Trabaja para ahorrar',`Toca el botón. Con ${eur(NEGS[0].c)} compras tu primer negocio.`,null]:['¡Ya puedes comprar tu primer negocio!','Un food truck gana dinero solo, aunque no hagas nada.','negocios'];
  const best=mejorMejora(),nx=NEGS.find(b=>!S.b[b.id]);
  if(nx&&S.money>=nx.c&&(!best||nx.base/nx.c>best.r*.7))return[`Compra ${nx.n.toLowerCase()}`,`Ya tienes ${eur(nx.c)}.`,'neg:'+nx.id];
  if(best)return[`Mejora ${best.b.n}`,`${best.b.ups[best.k][0]} · ${eur(best.c)}`,'neg:'+best.b.id];
  return null}

// ---------------- Trabajo ----------------
function trabajo(){const c=consejo();
  return `<section class="hero trab"><img src="img/trabajo.jpg" alt=""><div class="velo"></div><div class="htx"><small>Tu trabajo</small><b>${puesto(S.tap)}</b><span>Cada toque <b data-b="tap">+${eur(tapVal())}</b></span></div></section>
  <div class="tapzona"><button id="tap" data-a="tap" aria-label="Trabajar: ganar dinero"><span>€</span></button><small>Toca para trabajar</small></div>
  <section class="card fila2"><div><small>Siguiente ascenso</small><b>${puesto(S.tap+1)}</b><small>Cada toque daría +${eur(Math.max(3*Math.pow(1.5,S.tap+1),ips()*.03))}</small></div><button class="pri" data-a="tapup" data-cost="${tapCost()}">${eur(tapCost())}</button></section>
  ${c?`<section class="card consejo"><span class="bombilla">💡</span><div><b>${esc(c[0])}</b><small>${esc(c[1])}</small></div>${c[2]?`<button class="pri sm" data-a="go" data-v="${c[2]}">Ir</button>`:''}</section>`:''}
  <div class="stats"><div><small>Patrimonio</small><b data-b="nw">${eur(netWorth())}</b></div><div><small>Negocios</small><b>${tengo().length}/${NEGS.length}</b></div><div><small>Puesto</small><b>#${miPuesto()}</b></div></div>`}

// ---------------- Negocios ----------------
function negocios(){const mine=tengo(),best=mejorMejora();
  return `<div class="resumen"><div><small>Tus negocios</small><b>${mine.length} de ${NEGS.length}</b></div><div><small>Ganan</small><b class="pos" data-b="ips">+${eur(ips())}/s</b></div></div>
  ${best?`<section class="card consejo"><span class="bombilla">⭐</span><div><small>Mejora recomendada</small><b>${best.b.n} · ${best.b.ups[best.k][0]}</b></div><button class="pri sm" data-a="upg" data-v="${best.b.id}|${best.k}" data-cost="${best.c}">${eur(best.c)}</button></section>`:''}
  <div class="negs">${NEGS.map(b=>S.b[b.id]?negCard(b.id):negLock(b)).join('')}</div>`}
function negCard(id){const b=NG[id],n=nivel(id),f=S.fx.find(f=>f.id===id&&f.until>S.t);
  return `<button class="negc" data-a="neg" data-v="${id}"><span class="foto">${FOTO_N(id)}<span class="nv">Nv. ${n}</span></span>
    <span class="info"><b>${b.n}</b><span class="gana" data-b="ni:${id}">+${eur(negInc(id))}/s</span>${barra(n%10*10+(n>=40?100:0))}<small>${n>=40?'Al máximo':'Categoría '+(Math.floor(n/10)+1)+' · '+(10-n%10)+' niveles para la siguiente'}</small>
    ${f?`<span class="evento ${f.m>=1?'bien':'mal'}">${f.t} ${f.m>=1?'×2':'−50 %'}</span>`:''}</span>${svg(ICO.chev,'chev')}</button>`}
function negLock(b){return `<div class="negc lock"><span class="foto">${FOTO_N(b.id)}${svg(ICO.lock,'candado')}</span>
  <span class="info"><b>${b.n}</b><small>${b.d}</small><span class="gana gris">+${eur(b.base)}/s al empezar</span></span><button class="pri sm" data-a="buyN" data-v="${b.id}" data-cost="${b.c}">${eur(b.c)}</button></div>`}
function negDet(id){const b=NG[id],n=nivel(id),f=S.fx.find(f=>f.id===id&&f.until>S.t);
  return `${top(b.n,'Negocios')}<section class="hero"><img src="img/n_${id}.jpg" alt=""><div class="velo"></div><div class="htx"><small>${b.d}</small><b>${b.n}</b><span>Nivel ${n} de 40 · categoría ${Math.floor(n/10)+1} (×${NF2.format(hitoM(id))})</span></div></section>
  <div class="stats"><div><small>Por segundo</small><b class="pos" data-b="ni:${id}">+${eur(negInc(id))}/s</b></div><div><small>Por hora</small><b>${porHora(negInc(id))}</b></div><div><small>Vale</small><b>${eur(negVal(id))}</b></div></div>
  ${f?`<p class="aviso ${f.m>=1?'bien':'mal'}">${f.t}: ${f.m>=1?'gana el doble':'gana la mitad'} durante ${tiempo(f.until-S.t)}.</p>`:''}
  ${n<40?`<div class="progreso"><small>Siguiente categoría (+50 %)</small>${barra(n%10*10,'o')}<small>${n%10} de 10 niveles</small></div>`:''}
  <h3 class="sec">Mejoras</h3><div class="ups">${b.ups.map(([t,d],k)=>{const l=lv(id,k),c=upCost(id,k),g=upGain(id,k);
    return `<div class="up ${l>=MAXL?'max':''}"><span class="lvl">${l}</span><div class="utx"><b>${t}</b><small>${d}</small>${pips(l)}${l<MAXL?`<small class="pos">+${eur(g)}/s</small>`:''}</div>
    ${l>=MAXL?'<span class="hecho">MÁX.</span>':`<button class="pri" data-a="upg" data-v="${id}|${k}" data-cost="${c}">${eur(c)}</button>`}</div>`}).join('')}</div>`}

// ---------------- Invertir ----------------
function invertir(){const tipos=[...new Set(MERC.map(m=>m.t))],cv=carteraVal(),inv=carteraCoste();
  return `<section class="cartera"><small>Tu cartera</small><b data-b="cart">${eur(cv)}</b><span data-b="cartg">${cartG()}</span><small class="vivo"><i></i>Precios en directo</small></section>
  <div class="seg">${tipos.map(t=>`<button class="${UI.mt===t?'on':''}" data-a="mt" data-v="${t}">${t}</button>`).join('')}</div>
  <div class="mercs">${MERC.filter(m=>m.t===UI.mt).map(m=>`<button class="merc" data-a="merc" data-v="${m.id}"><span class="logo" style="background:${LOGO[m.id]}">${SIMB[m.id].slice(0,4)}</span>
    <span class="mn"><b>${m.n}</b><small>${S.q[m.id]>0?`Tienes ${eur(S.q[m.id]*S.p[m.id])}`:SIMB[m.id]}</small></span><span class="ms" data-b="ms:${m.id}">${linea(S.h[m.id],64,26)}</span>
    <span class="mp"><b data-b="mp:${m.id}">${precio(S.p[m.id])}</b><span data-b="mc:${m.id}">${pill(cambio(m.id))}</span></span></button>`).join('')}</div>
  <p class="nota">Los precios son simulados: empiezan en valores reales y se mueven cada 2 segundos.</p>`}
function cartG(){const cv=carteraVal(),inv=carteraCoste();if(!inv)return '<small>Todavía no has invertido</small>';const g=cv-inv;return `<span class="pill ${cls(g)}">${g>=0?'+':'−'}${eur(Math.abs(g))} (${pct(cv/inv-1)})</span>`}
function mercDet(id){const m=MG[id],q=S.q[id],v=q*S.p[id],g=v-S.cost[id];
  return `${top(m.n,'Invertir')}<section class="card precio"><div class="fila2"><span class="logo grande" style="background:${LOGO[id]}">${SIMB[id].slice(0,4)}</span><div><small>${m.n} · ${SIMB[id]}</small><b data-b="mp:${id}">${precio(S.p[id])}</b><span data-b="mc:${id}">${pill(cambio(id))}</span> <small>últimos 3 min</small></div></div>
  <div class="grafico" data-b="mg:${id}">${linea(S.h[id],320,150,1)}</div></section>
  <section class="card"><div class="fila2"><div><small>Tienes</small><b data-b="mv:${id}">${eur(v)}</b></div>${q>0?`<span data-b="mgp:${id}" class="pill ${cls(g)}">${g>=0?'+':'−'}${eur(Math.abs(g))}</span>`:''}</div></section>
  <h3 class="sec">¿Cuánto inviertes?</h3><div class="seg">${[[.1,'10 %'],[.25,'25 %'],[.5,'50 %'],[1,'Todo']].map(([x,n])=>`<button class="${UI.amt===x?'on':''}" data-a="amt" data-v="${x}">${n}</button>`).join('')}</div>
  <p class="nota">De tu dinero: <b data-b="amtv">${eur(S.money*UI.amt)}</b></p>
  <div class="dos"><button class="pri grande" data-a="mbuy" data-v="${id}" data-cost="1">Comprar</button><button class="rojo grande" data-a="msell" data-v="${id}" ${q>0?'':'disabled'}>Vender todo</button></div>`}

// ---------------- Tienda ----------------
function tienda(){
  return `<p class="intro">Date caprichos. Unos se revalorizan con el tiempo y otros pierden valor.</p>
  <div class="cats">${S.own.length?`<button class="cat" data-a="cat" data-v="mio"><img src="img/${S.own[0].id}.jpg" alt="" onerror="this.remove()"><span class="velo"></span><b>Lo tuyo</b><small>${S.own.length} cosas · ${eur(ownVal())}</small></button>`:''}
  ${CATS.map(c=>`<button class="cat" data-a="cat" data-v="${esc(c)}"><img src="img/${CAT_FOTO[c]}.jpg" alt="" loading="lazy"><span class="velo"></span><b>${c}</b><small>${TIENDA.filter(t=>t[1]===c).length} artículos</small></button>`).join('')}</div>`}
function catDet(c){const mio=c==='mio';
  const items=mio?S.own.map(o=>{const it=SHOP[o.id],g=o.val/o.paid-1;return `<div class="item"><div class="pic">${FOTO(it.id)}<span class="pill ${cls(g)}">${pct(g)}</span></div><b>${esc(it.n)}</b><span class="pr">${eur(o.val)}</span><button data-a="lsellx" data-v="${o.u}">Vender</button></div>`})
    :TIENDA.filter(t=>t[1]===c).map(([id])=>{const it=SHOP[id],n=S.own.filter(o=>o.id===id).length;return `<div class="item"><div class="pic">${FOTO(id)}${n?`<span class="pill pos">Tienes ${n}</span>`:''}</div><b>${esc(it.n)}</b><small>${COMPORTA[it.model]}</small><span class="pr">${eur(it.price)}</span><button class="pri" data-a="lbuyx" data-v="${id}" data-cost="${it.price}">Comprar</button></div>`});
  return `${top(mio?'Lo tuyo':c,'Tienda')}<div class="items">${items.join('')||'<p class="nota">Todavía no tienes nada.</p>'}</div><p class="nota">Fotos: Unsplash.</p>`}

// ---------------- Perfil ----------------
function perfil(){const nw=netWorth(),rk=ranking(),nx=METAS.findIndex((m,i)=>!S.metas.includes(i));
  const partes=[['Dinero',S.money,'#1f9d55'],['Negocios',negsVal(),'#f47c20'],['Inversiones',carteraVal(),'#2563eb'],['Bienes',ownVal(),'#9333ea']];
  return `<section class="card yo"><span class="av grande">TÚ</span><div><small>Patrimonio</small><b data-b="nw">${eur(nw)}</b><small>Puesto ${miPuesto()} de ${rk.length} en España</small></div></section>
  <div class="reparto">${partes.map(([n,v,c])=>`<i style="flex:${Math.max(v,0)/Math.max(nw,1)};background:${c}"></i>`).join('')}</div>
  <div class="leyenda">${partes.map(([n,v,c])=>`<span><i style="background:${c}"></i>${n} <b>${eur(v)}</b></span>`).join('')}</div>
  <h3 class="sec">Los más ricos de España</h3><ol class="rank">${rk.map((x,k)=>`<li class="${x.id==='yo'?'me':''}"><span class="num">${k+1}</span><span class="av" style="background:${x.col}">${x.id==='yo'?'TÚ':ini(x.n)}</span><div><b>${x.id==='yo'?'Tú':esc(x.n)}</b><small>${esc(x.g)}</small></div><b class="w">${eur(x.w)}</b></li>`).join('')}</ol>
  <h3 class="sec">Objetivos · ${S.metas.length} de ${METAS.length}</h3><ul class="metas">${METAS.map((m,k)=>`<li class="${S.metas.includes(k)?'ok':k===nx?'cur':''}"><i>${S.metas.includes(k)?'✓':k+1}</i><div><b>${m[0]}</b>${k===nx?`<small>${m[1]}</small>`:''}</div></li>`).join('')}</ul>
  <h3 class="sec">Noticias</h3><ul class="news">${S.news.slice(0,10).map(n=>`<li class="${n.k}">${esc(n.x)}</li>`).join('')||'<li>Todavía no ha pasado nada.</li>'}</ul>
  <button class="ghost" data-a="reset">Empezar de cero</button>`}

// ---------------- pintar ----------------
const VIEWS={trabajo,negocios,invertir,tienda,perfil};
function vista(){const d=UI.det;if(d){if(d.t==='neg'&&S.b[d.id])return negDet(d.id);if(d.t==='merc')return mercDet(d.id);if(d.t==='cat')return catDet(d.id);UI.det=null}return VIEWS[UI.tab]()}
function render(anim){if(UI.sim)return;header();const m=$('#main');m.innerHTML=vista();m.classList.toggle('det',!!UI.det);if(anim){m.classList.remove('entra');void m.offsetWidth;m.classList.add('entra')}bind();nav()}
function nav(){const c=consejo(),tg=c&&c[2]?(c[2].startsWith('neg:')?'negocios':c[2]):null;$$('#nav button').forEach(b=>{b.classList.toggle('on',b.dataset.v===UI.tab);b.classList.toggle('dot',b.dataset.v===tg&&UI.tab!==tg)})}
// actualiza números, gráficos y botones sin repintar la pantalla
function bind(){$$('[data-cost]').forEach(b=>b.disabled=S.money<+b.dataset.cost);
  $$('[data-b]').forEach(e=>{const k=e.dataset.b,i=k.indexOf(':'),id=i>0?k.slice(i+1):'',t=i>0?k.slice(0,i):k;
    if(t==='nw')e.textContent=eur(netWorth());else if(t==='tap')e.textContent='+'+eur(tapVal());else if(t==='ips')e.textContent='+'+eur(ips())+'/s';
    else if(t==='cart')e.textContent=eur(carteraVal());else if(t==='cartg')e.innerHTML=cartG();else if(t==='amtv')e.textContent=eur(S.money*UI.amt);
    else if(t==='ni')e.textContent='+'+eur(negInc(id))+'/s';
    else if(t==='mp')e.textContent=precio(S.p[id]);else if(t==='mc')e.innerHTML=pill(cambio(id));
    else if(t==='ms')e.innerHTML=linea(S.h[id],64,26);else if(t==='mg')e.innerHTML=linea(S.h[id],320,150,1);
    else if(t==='mv')e.textContent=eur(S.q[id]*S.p[id]);
    else if(t==='mgp'){const g=S.q[id]*S.p[id]-S.cost[id];e.className='pill '+cls(g);e.textContent=(g>=0?'+':'−')+eur(Math.abs(g))}})}
function abrir_(t,id){UI.det={t,id};render(1);scrollTo(0,0)}
function show(t){UI.tab=t;UI.det=null;render(1);scrollTo(0,0)}

// ---------------- ventanas ----------------
const Q=[];
function aviso(t,x,btns){btns=btns||[{t:'Vale',pri:1}];if(UI.sim){const b=btns.find(b=>b.pri)||btns[0];if(b.fn)b.fn();return}Q.push({t,x,btns});if(!UI.modalOn)abrir()}
function abrir(){const m=Q.shift();if(!m)return;UI.modalOn=m;$('#m-t').textContent=m.t;$('#m-x').textContent=m.x;$('#m-b').innerHTML=m.btns.map((b,i)=>`<button class="${b.pri?'pri':''}" data-mb="${i}">${esc(b.t)}</button>`).join('');$('#modal').hidden=false;const f=$('#m-b .pri')||$('#m-b button');if(f)f.focus()}
$('#m-b').addEventListener('click',e=>{const b=e.target.closest('[data-mb]');if(!b)return;const m=UI.modalOn;$('#modal').hidden=true;UI.modalOn=null;const f=m.btns[+b.dataset.mb].fn;if(f)f();save();render();if(Q.length)abrir()});

// ---------------- toques ----------------
const two=v=>v.split('|');
let ultimoToque=0;
const A={
  tab:d=>show(d.v),back:()=>{UI.det=null;render(1);scrollTo(0,0)},
  go:d=>{if(d.v.startsWith('neg:')){UI.tab='negocios';abrir_('neg',d.v.slice(4))}else show(d.v)},
  tap:(d,el)=>{const v=tapVal();S.money+=v;S.earned+=v;S.taps++;ultimoToque=Date.now();header();bind();
    if(S.money>=NEGS[0].c&&S.money-v<NEGS[0].c&&!tengo().length){render();toast('¡Ya puedes comprar tu primer negocio!')}
    const f=document.createElement('span');f.className='mas';f.textContent='+'+eur(v);f.style.left=(40+Math.random()*20)+'%';const z=$('.tapzona');if(z){z.appendChild(f);setTimeout(()=>f.remove(),800)}},
  tapup:()=>{const c=tapCost();if(S.money<c)return falta(c);S.money-=c;S.tap++;toast('¡Ascenso! Ahora eres '+puesto(S.tap).toLowerCase());render()},
  neg:d=>abrir_('neg',d.v),buyN:d=>comprarNeg(d.v),
  upg:d=>{const [id,k]=two(d.v);mejorar(id,+k)},
  mt:d=>{UI.mt=d.v;render()},merc:d=>abrir_('merc',d.v),amt:d=>{UI.amt=+d.v;render()},
  mbuy:d=>comprarMerc(d.v,S.money*UI.amt),msell:d=>venderMerc(d.v,1),
  cat:d=>abrir_('cat',d.v),lbuyx:d=>comprarLujo(d.v),lsellx:d=>venderLujo(+d.v),
  reset:()=>aviso('¿Empezar de cero?','Perderás todo tu dinero, tus negocios, tus inversiones y tus compras.',[{t:'Cancelar'},{t:'Empezar de cero',pri:1,fn:()=>{S=nuevo();UI.tab='trabajo';UI.det=null;bienvenida()}}]),
};
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el||el.disabled)return;const f=A[el.dataset.a];if(f){f(el.dataset,el);save()}});
let pdown=false;addEventListener('pointerdown',()=>pdown=true,true);addEventListener('pointerup',()=>setTimeout(()=>pdown=false,50),true);

// ---------------- bucle ----------------
let lastR=0,prevT=Date.now();
function tick(){const now=Date.now(),dt=Math.min(5,(now-prevT)/1000);prevT=now;if(UI.sim)return;if(dt>0)step(dt);
  header();bind();
  // repinta de vez en cuando las pantallas cuyo contenido cambia solo (consejo, ranking, sorpresas)
  const rep=!UI.det&&(UI.tab==='perfil'||UI.tab==='negocios'||UI.tab==='trabajo')||UI.det&&UI.det.t==='neg';
  if(rep&&now-lastR>4000&&now-ultimoToque>1500&&!pdown&&!UI.modalOn){lastR=now;const y=scrollY;$('#main').innerHTML=vista();bind();nav();scrollTo(0,y)}}
function bienvenida(){save();render();aviso('Bienvenido a Magnate','Empiezas sin nada.\n\n1. En Trabajo, toca el botón para ganar tus primeros euros.\n2. En Negocios, compra un food truck: gana dinero solo cada segundo.\n3. Toca tu negocio y mejóralo.\n4. Compra más negocios, invierte en bolsa y criptomonedas, y date caprichos en la Tienda.\n\nObjetivo: ser la mayor fortuna de España.')}

$('#nav').innerHTML=TABS.map(([id,n,d])=>`<button data-a="tab" data-v="${id}">${svg(d)}<span>${n}</span></button>`).join('');
// mientras no jugabas: tus negocios ganan la mitad (como mucho 8 horas) y los mercados siguen moviéndose
if(S.earned>0){const off=Math.min(8*3600,(Date.now()-S.last)/1000);if(off>60){const g=ips()*off*.5,v0=carteraVal();S.money+=g;S.earned+=g;S.t+=off;
  const n=Math.min(600,Math.floor(off/TICK)),k=Math.sqrt(off/TICK/Math.max(1,n));for(let i=0;i<n;i++)MERC.forEach(m=>{const z=(rnd()+rnd()+rnd()-1.5)*2;S.p[m.id]*=Math.exp(m.v*m.v*.6*k*k+m.v*k*z)});
  MERC.forEach(m=>S.h[m.id]=[S.p[m.id]]);const dv=carteraVal()-v0;S.nextEv=S.t+60;S.fx=[];
  setTimeout(()=>aviso('Mientras no estabas',`Han pasado ${tiempo(off)}. Tus negocios han ganado ${eur(g)} (la mitad de lo normal).${v0>0?`\nTus inversiones han ${dv>=0?'subido':'bajado'} ${eur(Math.abs(dv))}.`:''}`),300)}}
window.__magnate={step,get S(){return S},set S(v){S=v},UI,NG,NEGS,RIV,MERC,ips,netWorth,ranking,rivW,negInc,upCost,upGain,tapVal,tapCost,comprarNeg,mejorar,comprarMerc,venderMerc,nuevo,nivel,mejorMejora};
render();setInterval(tick,250);
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});addEventListener('pagehide',save);setInterval(save,10000);
if(!S.earned&&!S.taps)bienvenida();
}
