// ================================================================
//  MAGNATE
//  Juego de negocios en tiempo real, al estilo de Business Empire.
//  · Tocas la moneda para ganar dinero.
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
const UI={tab:'inicio',neg:null,cat:'Coches',mt:'Cripto',amt:.25,todasM:false,todos:false,modalOn:null,sim:false};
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
  ['Tu primer negocio','Toca la moneda hasta tener 200 € y compra un food truck.',()=>tengo().length>0],
  ['Primera mejora','Entra en tu negocio y mejora algo.',()=>tengo().some(b=>nivel(b.id)>0)],
  ['Tres negocios','Ten 3 negocios distintos.',()=>tengo().length>=3],
  ['Primera inversión','Compra criptomonedas o acciones en Invertir.',()=>MERC.some(m=>S.q[m.id]>0)],
  ['Mejora a tope','Lleva una mejora al nivel 10.',()=>tengo().some(b=>S.b[b.id].l.some(x=>x>=MAXL))],
  ['Millonario','Llega a 1 M € de patrimonio.',()=>netWorth()>=1e6],
  ['Tu primer capricho','Compra algo en Lujo.',()=>S.own.length>0],
  ['Diez negocios','Ten 10 negocios distintos.',()=>tengo().length>=10],
  ['Mil millones','Llega a 1.000 M € de patrimonio.',()=>netWorth()>=1e9],
  ['Top 3 de España','Entra entre los 3 más ricos.',()=>miPuesto()<=3],
  ['Los 20 negocios','Ten todos los negocios.',()=>tengo().length>=NEGS.length],
  ['Número 1','Sé la mayor fortuna de España.',()=>miPuesto()===1]];
function revisarMetas(){METAS.forEach((m,i)=>{if(!S.metas.includes(i)&&m[2]()){S.metas.push(i);toast('Objetivo cumplido: '+m[0]);news('Objetivo cumplido: '+m[0]+'.','bien')}})}

// ---------------- acciones ----------------
const falta=c=>toast('Te faltan '+eur(c-S.money));
function comprarNeg(id){const b=NG[id];if(S.b[id])return;if(S.money<b.c)return falta(b.c);S.money-=b.c;S.b[id]={l:[0,0,0,0],inv:b.c};
  news(`Compras ${b.n.toLowerCase()}.`,'bien');UI.neg=id;UI.tab='negocios';render();if(!UI.sim)scrollTo(0,0)}
function mejorar(id,k){const c=upCost(id,k);if(lv(id,k)>=MAXL)return;if(S.money<c)return falta(c);const n0=nivel(id);S.money-=c;S.b[id].l[k]++;S.b[id].inv+=c;
  if(Math.floor(nivel(id)/10)>Math.floor(n0/10)){toast(`¡${NG[id].n} sube de categoría: gana un 50 % más!`);news(`${NG[id].n} sube de categoría.`,'bien')}render()}
function comprarMerc(id,e){e=Math.min(e,S.money);if(e<1)return;S.money-=e;S.q[id]+=e/S.p[id];S.cost[id]+=e;toast(`Compras ${eur(e)} de ${MG[id].n}`);render()}
function venderMerc(id,f){const q=S.q[id]*f;if(q<=0)return;const v=q*S.p[id],c=S.cost[id]*f;S.money+=v;S.q[id]-=q;S.cost[id]-=c;if(f>=1){S.q[id]=0;S.cost[id]=0}
  const g=v-c;news(`Vendes ${MG[id].n} por ${eur(v)}: ${g>=0?'ganas':'pierdes'} ${eur(Math.abs(g))}.`,g>=0?'bien':'mal');toast(`${g>=0?'Ganas':'Pierdes'} ${eur(Math.abs(g))}`);render()}
function comprarLujo(id){const it=SHOP[id];if(S.money<it.price)return falta(it.price);S.money-=it.price;S.own.push({u:S.uid++,id,val:it.price,paid:it.price});toast('Comprado: '+it.n);render()}
function venderLujo(u){const o=S.own.find(x=>x.u===u);if(!o)return;S.money+=o.val;S.own=S.own.filter(x=>x!==o);render()}

// ================================================================
//  INTERFAZ
// ================================================================
const TABS=[['inicio','Inicio','M3 11l9-7 9 7v9H3zM9 20v-6h6v6'],['negocios','Negocios','M3 21h18M5 21V9l7-5 7 5v12M9 21v-5h6v5'],['mejoras','Mejoras','M12 19V5M5 12l7-7 7 7'],['inversiones','Invertir','M3 17l6-6 4 4 8-8M15 7h6v6'],['lujo','Lujo','M5 7h14l-1 13H6zM9 7a3 3 0 0 1 6 0'],['ranking','Ranking','M8 21V11M12 21V5M16 21v-7M4 21h16']];
const bar=(v,cls)=>`<span class="mbar ${cls||''}"><i style="width:${clamp(v,0,100)}%"></i></span>`;
const ini=n=>n.split(' ').map(w=>w[0]).slice(0,2).join('');
function spark(h,w=110,hh=36){if(h.length<2)return '';const mn=Math.min(...h),mx=Math.max(...h),r=mx-mn||1;const pts=h.map((v,i)=>`${(i/(h.length-1)*w).toFixed(1)},${(hh-2-(v-mn)/r*(hh-4)).toFixed(1)}`).join(' ');
  return `<svg class="spark" viewBox="0 0 ${w} ${hh}" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts}" stroke="${h[h.length-1]>=h[0]?'var(--verde)':'var(--rojo)'}"/></svg>`}
const FOTO_N=id=>`<img src="img/n_${id}.jpg" alt="" loading="lazy">`;
const pips=n=>`<span class="pips">${Array.from({length:MAXL},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</span>`;
const cuando=c=>S.money>=c?'':` · en ${tiempo((c-S.money)/Math.max(.5,ips()))}`;

function header(){$('#h-money').textContent=eur(S.money);$('#h-ips').textContent='+'+eur(ips())+' por segundo';$('#h-rank').textContent='#'+miPuesto()+' de España'}

// la mejora que más rinde por cada euro
function mejorMejora(){let best=null;for(const b of tengo())for(let k=0;k<4;k++){const g=upGain(b.id,k),c=upCost(b.id,k);if(g>0&&(!best||g/c>best.r))best={b,k,c,r:g/c}}return best}
function pasos(){const P=[],L=tengo();
  if(!L.length){P.push(S.money<NEGS[0].c?['Toca la moneda',`Cada toque te da ${eur(tapVal())}. Necesitas ${eur(NEGS[0].c)} para tu primer negocio.`,null]:['Compra tu primer negocio','Un food truck gana dinero solo, aunque no toques nada.','negocios']);return P}
  const best=mejorMejora(),nx=NEGS.find(b=>!S.b[b.id]);
  if(best)P.push([`Mejora ${best.b.n}: ${best.b.ups[best.k][0].toLowerCase()}`,`Cuesta ${eur(best.c)}${cuando(best.c)}. Es la mejora que más rinde ahora mismo.`,'mejoras']);
  if(nx)P.push([`Compra ${nx.n.toLowerCase()}`,`Cuesta ${eur(nx.c)}${cuando(nx.c)}. Cada negocio nuevo gana mucho más que el anterior.`,'negocios']);
  if(!MERC.some(m=>S.q[m.id]>0)&&S.money>500)P.push(['Prueba a invertir','Compra bitcoin o acciones. Los precios se mueven cada 2 segundos: puedes ganar… o perder.','inversiones']);
  const rk=ranking(),i=rk.findIndex(x=>x.id==='yo');if(i>0&&P.length<3)P.push([`Adelanta a ${rk[i-1].n}`,`Te faltan ${eur(rk[i-1].w-rk[i].w)} de patrimonio.`,'ranking']);
  return P.slice(0,3)}
const goTab=g=>g.startsWith('neg:')?'negocios':g;

function inicio(){const nx=METAS.findIndex((m,i)=>!S.metas.includes(i)),fx=S.fx.filter(f=>f.until>S.t);
  return `<section class="tapcard"><button id="tap" data-a="tap" aria-label="Tocar para ganar dinero"><span class="coin">€</span></button>
    <div class="tapinfo"><small>Cada toque</small><b data-b="tap">+${eur(tapVal())}</b><button class="sm" data-a="tapup" data-cost="${tapCost()}">Mejorar el toque · ${eur(tapCost())}</button></div></section>
  <h2 style="margin-top:14px">Qué hacer ahora</h2><section class="card guia"><ol>${pasos().map(([t,d,go])=>`<li><b>${esc(t)}</b><span>${esc(d)}</span>${go?`<button class="pri sm" data-a="tab" data-v="${go}">${go.startsWith('neg:')?'Ir al negocio':'Ir a '+TABS.find(x=>x[0]===go)[1]}</button>`:''}</li>`).join('')}</ol></section>
  <div class="kpis"><div><small>Patrimonio</small><b data-b="nw">${eur(netWorth())}</b></div><div><small>Puesto en España</small><b>${miPuesto()}.º de ${RIV.length+1}</b></div><div><small>Negocios</small><b>${tengo().length} de ${NEGS.length}</b></div><div><small>Inversiones</small><b data-b="cart">${eur(carteraVal())}</b></div></div>
  ${fx.length?`<div class="buffs">${fx.map(f=>`<span class="tag ${f.m>=1?'ok':'bad'}">${NG[f.id].n}: ${f.t} ${f.m>=1?'×2':'−50 %'} · ${tiempo(f.until-S.t)}</span>`).join('')}</div>`:''}
  <h2>Objetivos <span class="meta">· ${S.metas.length} de ${METAS.length}</span></h2>
  <section class="card metas">${nx>=0?`<div class="next"><small>Siguiente objetivo</small><b>${METAS[nx][0]}</b><span class="meta">${METAS[nx][1]}</span></div>`:'<div class="next"><b>¡Lo has conseguido todo!</b></div>'}
  <ul>${METAS.map((m,k)=>`<li class="${S.metas.includes(k)?'ok':k===nx?'cur':''}"><i>${S.metas.includes(k)?'✓':k+1}</i>${m[0]}</li>`).join('')}</ul></section>
  <h2>Noticias</h2><section class="card"><ul class="log">${S.news.slice(0,10).map(n=>`<li class="${n.k}">${esc(n.x)}</li>`).join('')||'<li class="meta">Todavía no ha pasado nada.</li>'}</ul>
  <button class="ghost" data-a="reset">Empezar de cero</button></section>`}

// ---- negocios: filas compactas ----
function negocios(){if(UI.neg&&S.b[UI.neg])return negFicha(UI.neg);UI.neg=null;
  const mine=tengo(),otros=NEGS.filter(b=>!S.b[b.id]),vis=UI.todos?otros:otros.slice(0,3);
  return `<h1>Negocios</h1><p class="lead">Ganan dinero solos cada segundo. Para mejorarlos, ve a <button class="link" data-a="tab" data-v="mejoras">Mejoras</button>.</p>
  ${mine.length?`<div class="list">${mine.map(b=>miFila(b.id)).join('')}</div>`:''}
  ${otros.length?`<h2>${mine.length?'Comprar otro':'Tu primer negocio'}</h2><div class="list">${vis.map(nuevaFila).join('')}</div>
  ${otros.length>3?`<button class="ghost" data-a="todos">${UI.todos?'Ver menos':'Ver los '+otros.length+' que te faltan'}</button>`:''}`:'<p class="meta center">¡Tienes los 20 negocios!</p>'}`}
function miFila(id){const b=NG[id],n=nivel(id),f=S.fx.find(f=>f.id===id&&f.until>S.t);
  return `<button class="fila" data-a="negOpen" data-v="${id}"><span class="th">${FOTO_N(id)}</span><span class="tx"><b>${b.n}</b><small>Nivel ${n} de 40${f?` · <span class="${f.m>=1?'pos':'neg'}">${f.t}</span>`:''}</small></span><span class="rt"><b class="pos" data-b="ni:${id}">+${eur(negInc(id))}/s</b><small>Ver ›</small></span></button>`}
function nuevaFila(b){return `<div class="fila"><span class="th">${FOTO_N(b.id)}</span><span class="tx"><b>${b.n}</b><small>Empieza ganando +${eur(b.base)}/s</small></span><button class="pri sm" data-a="buyN" data-v="${b.id}" data-cost="${b.c}">${eur(b.c)}</button></div>`}
// una mejora en una sola línea, se compra con un toque
function upFila(id,k,conNombre){const b=NG[id],l=lv(id,k),c=upCost(id,k),g=upGain(id,k);
  return `<div class="fila up ${l>=MAXL?'done':''}">${conNombre?`<span class="th">${FOTO_N(id)}</span>`:''}<span class="tx"><b>${conNombre?b.n+' · ':''}${b.ups[k][0]}</b>${pips(l)}<small>${l>=MAXL?'Al máximo':`Nivel ${l}/${MAXL} · +${eur(g)}/s`}</small></span>
  ${l>=MAXL?'<span class="tag ok">✓</span>':`<button class="pri sm" data-a="upg" data-v="${id}|${k}" data-cost="${c}">${eur(c)}</button>`}</div>`}
function negFicha(id){const b=NG[id],n=nivel(id),f=S.fx.find(f=>f.id===id&&f.until>S.t);
  return `<button class="ghost back" data-a="negBack">‹ Negocios</button>
  <div class="fhead"><span class="th">${FOTO_N(id)}</span><div><h1>${b.n}</h1><small class="meta">${b.d}</small></div></div>
  <div class="mini"><span>Gana <b class="pos" data-b="ni:${id}">+${eur(negInc(id))}/s</b></span><span>Nivel <b>${n}/40</b></span><span>Categoría <b>×${NF2.format(hitoM(id))}</b></span></div>
  ${f?`<p class="${f.m>=1?'tip':'warn'}">${f.t}: ${f.m>=1?'gana el doble':'gana la mitad'} durante ${tiempo(f.until-S.t)}.</p>`:''}
  <div class="list">${b.ups.map((u,k)=>upFila(id,k,false)).join('')}</div>
  <p class="meta">Cada 10 niveles (sumando las cuatro mejoras) el negocio sube de categoría y gana un 50 % más.</p>`}
// ---- apartado de mejoras: todas las de tus negocios, la más rentable primero ----
function mejoras(){const L=[];tengo().forEach(b=>{for(let k=0;k<4;k++)if(lv(b.id,k)<MAXL)L.push({id:b.id,k,r:upGain(b.id,k)/upCost(b.id,k)})});L.sort((a,b)=>b.r-a.r);
  const vis=UI.todasM?L:L.slice(0,12);
  return `<h1>Mejoras</h1><p class="lead">Todas las mejoras de tus negocios. Arriba, las que más rinden por cada euro. Toca el precio para comprarla.</p>
  ${L.length?`<div class="list">${vis.map((x,i)=>(i===0?'<small class="best">La que más rinde ahora</small>':'')+upFila(x.id,x.k,true)).join('')}</div>${L.length>12?`<button class="ghost" data-a="todasM">${UI.todasM?'Ver menos':'Ver las '+L.length+' mejoras'}</button>`:''}`
    :tengo().length?'<p class="meta center">¡Todo al máximo!</p>':'<p class="meta center">Primero compra un negocio.</p>'}
  <h2>Tu toque</h2><div class="list"><div class="fila up"><span class="tx"><b>Mejorar el toque</b><small>Ahora cada toque da +${eur(tapVal())}</small></span><button class="pri sm" data-a="tapup" data-cost="${tapCost()}">${eur(tapCost())}</button></div></div>`}
// ---- invertir: filas fijas con comprar y vender a la vista ----
function inversiones(){const tipos=[...new Set(MERC.map(m=>m.t))],cv=carteraVal(),inv=carteraCoste();
  return `<h1>Invertir</h1><p class="lead"><span class="live" aria-hidden="true"></span>Precios en directo: cambian cada 2 segundos.</p>
  ${cv>0?`<div class="mini"><span>Tu cartera <b data-b="cart">${eur(cv)}</b></span><span data-b="cartg" class="${cls(cv-inv)}">${cv-inv>=0?'Ganas':'Pierdes'} ${eur(Math.abs(cv-inv))} (${pct(inv?cv/inv-1:0)})</span></div>`:''}
  <div class="seg">${tipos.map(t=>`<button class="${UI.mt===t?'on':''}" data-a="mt" data-v="${t}">${t}</button>`).join('')}</div>
  <div class="cant"><small>Cada compra usa</small><div class="seg sm">${[[.1,'10 %'],[.25,'25 %'],[.5,'50 %'],[1,'Todo']].map(([v,n])=>`<button class="${UI.amt===v?'on':''}" data-a="amt" data-v="${v}">${n}</button>`).join('')}</div></div>
  <div class="list">${MERC.filter(m=>m.t===UI.mt).map(mktRow).join('')}</div>`}
const mpTxt=id=>{const h=S.h[id],ch=h[h.length-1]/h[0]-1;return `${precio(S.p[id])} · <span class="${cls(ch)}">${pct(ch)}</span>`};
const mhTxt=id=>{const v=S.q[id]*S.p[id],g=v-S.cost[id];return `Tienes ${eur(v)} <span class="${cls(g)}">(${g>=0?'+':'−'}${eur(Math.abs(g))})</span>`};
function mktRow(m){const q=S.q[m.id];
  return `<div class="fila mk"><span class="tx"><b>${m.n}</b><small data-b="mp:${m.id}">${mpTxt(m.id)}</small>${q>0?`<small data-b="mh:${m.id}">${mhTxt(m.id)}</small>`:''}</span><span class="sp" data-b="ms:${m.id}">${spark(S.h[m.id],70,28)}</span>
  <span class="bb"><button class="pri sm" data-a="mbuy" data-v="${m.id}" data-cost="1">Comprar</button>${q>0?`<button class="sm" data-a="msell" data-v="${m.id}">Vender</button>`:''}</span></div>`}

function ranking_(){const rk=ranking();
  return `<h1>Los más ricos de España</h1><p class="lead">Tus rivales también crecen. Tu patrimonio suma tu dinero, lo que valen tus negocios, tus inversiones y tus compras de lujo.</p>
  <ol class="rank">${rk.map((x,k)=>`<li class="${x.id==='yo'?'me':''}"><span class="num">${k+1}</span><span class="av" style="background:${x.col}">${x.id==='yo'?'TÚ':ini(x.n)}</span><div><b>${x.id==='yo'?'Tú':esc(x.n)}</b><small>${esc(x.g)}</small></div><b class="w" data-b="${x.id==='yo'?'nw':'rw:'+x.id}">${eur(x.w)}</b></li>`).join('')}</ol>`}

function lujo(){const f=UI.cat;
  const lista=f==='mio'?(S.own.map(o=>{const it=SHOP[o.id],g=o.val/o.paid-1;return `<div class="item"><div class="pic">${FOTO(it.id)}<span class="badge ${g>=0?'up':'down'}">${pct(g)}</span></div><div class="body"><b class="nm">${esc(it.n)}</b><div class="price">${eur(o.val)}</div><small class="meta">Pagaste ${eur(o.paid)}</small><div class="btns"><button data-a="lsellx" data-v="${o.u}">Vender</button></div></div></div>`}).join('')||'<p class="meta">Todavía no tienes nada.</p>')
    :TIENDA.filter(t=>t[1]===f).map(([id])=>{const it=SHOP[id],n=S.own.filter(o=>o.id===id).length;return `<div class="item"><div class="pic">${FOTO(id)}${n?`<span class="badge own">Tienes ${n}</span>`:''}</div><div class="body"><b class="nm">${esc(it.n)}</b><div class="price">${eur(it.price)}</div><small class="meta">${COMPORTA[it.model]}</small><div class="btns"><button class="pri" data-a="lbuyx" data-v="${id}" data-cost="${it.price}">Comprar</button></div></div></div>`}).join('');
  return `<h1>Lujo</h1><p class="lead">Coches, casas, yates, arte y reliquias. Cuentan en tu patrimonio: unos se revalorizan y otros pierden valor.</p>
  <div class="cats"><div class="chips">${[['mio','Lo tuyo ('+S.own.length+')'],...CATS.map(c=>[c,c])].map(([v,n])=>`<button class="chip ${f===v?'on':''}" data-a="cat" data-v="${esc(v)}">${n}</button>`).join('')}</div></div>
  <div class="shop">${lista}</div><p class="meta credit">Fotos: Unsplash.</p>`}

const VIEWS={inicio,negocios,mejoras,inversiones,lujo,ranking:ranking_};
function render(){if(UI.sim)return;header();$('#main').innerHTML=VIEWS[UI.tab]();bind();nav()}
function nav(){const p=pasos().find(p=>p[2]),tg=p?goTab(p[2]):null;$$('#nav button').forEach(b=>{b.classList.toggle('on',b.dataset.v===UI.tab);b.classList.toggle('dot',b.dataset.v===tg&&UI.tab!==tg)})}
// actualiza números y botones sin repintar la pantalla
function bind(){$$('[data-cost]').forEach(b=>b.disabled=S.money<+b.dataset.cost);
  $$('[data-b]').forEach(e=>{const k=e.dataset.b,id=k.slice(3);
    if(k==='nw')e.textContent=eur(netWorth());else if(k==='tap')e.textContent='+'+eur(tapVal());else if(k==='cart')e.textContent=eur(carteraVal());
    else if(k==='cartg'){const cv=carteraVal(),inv=carteraCoste();e.className=cls(cv-inv);e.textContent=`${cv-inv>=0?'Ganas':'Pierdes'} ${eur(Math.abs(cv-inv))} (${pct(inv?cv/inv-1:0)})`}
    else if(k.startsWith('rw:')){const r=RIV.find(r=>r.id===id);e.textContent=eur(rivW(r,S.t))}
    else if(k.startsWith('ni:'))e.textContent='+'+eur(negInc(id))+'/s';
    else if(k.startsWith('mp:'))e.innerHTML=mpTxt(id);
    else if(k.startsWith('ms:'))e.innerHTML=spark(S.h[id],70,28);
    else if(k.startsWith('mh:'))e.innerHTML=mhTxt(id)})}
function show(t){UI.tab=t;UI.neg=null;render();scrollTo(0,0)}

// ---------------- ventanas ----------------
const Q=[];
function aviso(t,x,btns){btns=btns||[{t:'Vale',pri:1}];if(UI.sim){const b=btns.find(b=>b.pri)||btns[0];if(b.fn)b.fn();return}Q.push({t,x,btns});if(!UI.modalOn)abrir()}
function abrir(){const m=Q.shift();if(!m)return;UI.modalOn=m;$('#m-t').textContent=m.t;$('#m-x').textContent=m.x;$('#m-b').innerHTML=m.btns.map((b,i)=>`<button class="${b.pri?'pri':''}" data-mb="${i}">${esc(b.t)}</button>`).join('');$('#modal').hidden=false;const f=$('#m-b .pri')||$('#m-b button');if(f)f.focus()}
$('#m-b').addEventListener('click',e=>{const b=e.target.closest('[data-mb]');if(!b)return;const m=UI.modalOn;$('#modal').hidden=true;UI.modalOn=null;const f=m.btns[+b.dataset.mb].fn;if(f)f();save();render();if(Q.length)abrir()});

// ---------------- clics ----------------
const two=v=>v.split('|');
const A={
  tab:d=>{if(d.v.startsWith('neg:')){UI.tab='negocios';UI.neg=d.v.slice(4);render();scrollTo(0,0)}else show(d.v)},
  tap:(d,el)=>{const v=tapVal();S.money+=v;S.earned+=v;S.taps++;header();bind();if(S.taps<=2||S.money>=NEGS[0].c&&S.money-v<NEGS[0].c)$('#main').innerHTML=inicio(),bind(),nav();
    const f=document.createElement('span');f.className='float';f.textContent='+'+eur(v);const c=$('.tapcard');if(c){c.appendChild(f);setTimeout(()=>f.remove(),700)}},
  tapup:()=>{const c=tapCost();if(S.money<c)return falta(c);S.money-=c;S.tap++;render()},
  buyN:d=>comprarNeg(d.v),todos:()=>{UI.todos=!UI.todos;render()},
  negOpen:d=>{UI.neg=d.v;render();scrollTo(0,0)},negBack:()=>{UI.neg=null;render()},
  upg:d=>{const [id,k]=two(d.v);mejorar(id,+k)},
  mt:d=>{UI.mt=d.v;render()},amt:d=>{UI.amt=+d.v;render()},todasM:()=>{UI.todasM=!UI.todasM;render()},
  mbuy:d=>comprarMerc(d.v,S.money*UI.amt),msell:d=>venderMerc(d.v,1),
  cat:d=>{UI.cat=d.v;render()},lbuyx:d=>comprarLujo(d.v),lsellx:d=>venderLujo(+d.v),
  reset:()=>aviso('¿Empezar de cero?','Perderás todo tu dinero, tus negocios, tus inversiones y tus compras.',[{t:'Cancelar'},{t:'Empezar de cero',pri:1,fn:()=>{S=nuevo();UI.tab='inicio';UI.neg=null;bienvenida()}}]),
};
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el||el.disabled)return;const f=A[el.dataset.a];if(f){f(el.dataset,el);save()}});
let pdown=false;addEventListener('pointerdown',()=>pdown=true,true);addEventListener('pointerup',()=>setTimeout(()=>pdown=false,50),true);

// ---------------- bucle ----------------
let lastR=0,prevT=Date.now();
function tick(){const now=Date.now(),dt=Math.min(5,(now-prevT)/1000);prevT=now;if(UI.sim)return;if(dt>0)step(dt);
  header();bind();
  // repinta cada pocos segundos (no en Lujo ni en Invertir, que se actualizan solos, ni mientras tocas)
  if(now-lastR>3000&&!pdown&&!UI.modalOn&&UI.tab!=='lujo'&&UI.tab!=='inversiones'&&UI.tab!=='mejoras'){lastR=now;const y=scrollY;$('#main').innerHTML=VIEWS[UI.tab]();bind();nav();scrollTo(0,y)}}
function bienvenida(){save();render();aviso('Bienvenido a Magnate','Empiezas sin nada.\n\n1. Toca la moneda para ganar tus primeros euros.\n2. Compra un food truck: gana dinero solo cada segundo.\n3. Entra en el negocio y mejóralo: más furgonetas, mejor carta, festivales…\n4. Compra más negocios, invierte en bolsa y criptomonedas, y date caprichos.\n\nObjetivo: ser la mayor fortuna de España.')}

$('#nav').innerHTML=TABS.map(([id,n,d])=>`<button data-a="tab" data-v="${id}"><svg viewBox="0 0 24 24"><path d="${d}"/></svg>${n}</button>`).join('');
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
