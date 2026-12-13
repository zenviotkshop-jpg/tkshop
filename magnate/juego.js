// ================================================================
//  MAGNATE · el imperio
//  Juego de negocios en tiempo real: el dinero entra cada segundo.
//  Lo que lo hace distinto:
//   1. Rivales con nombre que crecen contigo, compran barrios y lanzan OPAs.
//   2. Cadenas de suministro: tus negocios se abastecen entre sí.
//   3. Una ciudad (Madrid) que se conquista barrio a barrio.
//   4. Tu grupo sale a bolsa y cada pocos minutos llega un dilema.
// ================================================================
{
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const KEY='magnate-imperio-v1';
const rnd=Math.random, clamp=(v,a,b)=>v<a?a:v>b?b:v, pick=a=>a[Math.floor(rnd()*a.length)], unif=(a,b)=>a+rnd()*(b-a);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf=d=>new Intl.NumberFormat('es-ES',{maximumFractionDigits:d,minimumFractionDigits:0,useGrouping:'always'});
const NF0=nf(0),NF1=nf(1),NF2=nf(2);
function eur(n){const a=Math.abs(n),s=n<0?'-':'';
  if(a>=1e12)return s+NF2.format(a/1e12)+' billones €';
  if(a>=1e9)return s+NF2.format(a/1e9)+' mil M €';
  if(a>=1e6)return s+NF2.format(a/1e6)+' M €';
  return s+(a<10&&a>0?NF2:a<1000?NF1:NF0).format(a)+' €'}
const pct=n=>(n>=0?'+':'')+NF1.format(n*100)+' %';
function tiempo(s){s=Math.max(0,Math.round(s));if(s<60)return s+' s';if(s<3600)return Math.floor(s/60)+' min'+(s%60&&s<600?' '+s%60+' s':'');const h=Math.floor(s/3600);return h+' h'+(s%3600>=60?' '+Math.floor(s%3600/60)+' min':'')}

// ---------------- negocios y cadenas ----------------
// [id, nombre, unidad, coste del primero, segundos que tarda en pagarse, proveedores]
const NEG=[
  ['granja','Granjas','granja',10,8,[]],
  ['cafe_imp','Tostaderos de café','tostadero',35,11,[]],
  ['cafeteria','Cafeterías','cafetería',120,15,['cafe_imp']],
  ['restaurante','Restaurantes','restaurante',430,20,['granja']],
  ['textil','Talleres textiles','taller',1500,27,[]],
  ['transporte','Transportes','camión',5300,36,[]],
  ['moda','Tiendas de moda','tienda',18500,48,['textil','transporte']],
  ['alimentos','Fábricas de alimentos','fábrica',65000,64,['granja','energia']],
  ['super','Supermercados','supermercado',230000,86,['alimentos','transporte']],
  ['energia','Parques solares','parque',800000,115,[]],
  ['naviera','Naviera','buque',2.8e6,150,['energia']],
  ['constructora','Constructora','obra',9.8e6,200,['transporte']],
  ['aerolinea','Aerolínea','avión',3.4e7,270,['energia']],
  ['hotel','Hoteles','hotel',1.2e8,360,['constructora','aerolinea']],
  ['software','Software','producto',4.2e8,480,[]],
  ['chips','Fábrica de chips','planta',1.5e9,640,['energia','naviera']],
  ['moviles','Marca de móviles','modelo',5.2e9,850,['chips','naviera']],
  ['banco','Banco','oficina',1.8e10,1150,['software']],
].map(([id,n,u,,,inp],i)=>{const c0=Math.round(10*Math.pow(3.7,i)/(i>3?100:1))*(i>3?100:1),pb=8*Math.pow(1.5,i);return{id,n,u,c0,i0:c0/pb,inp,i}});
const N=Object.fromEntries(NEG.map(b=>[b.id,b]));
NEG.forEach(b=>b.out=NEG.filter(x=>x.inp.includes(b.id)).map(x=>x.id));
const RATE=1.15, HITOS=[10,25,50,100,150,200,300,400,500,750,1000];
const CADENA_NEED=.5; // por cada unidad tuya necesitas media unidad de cada proveedor

// ---------------- rivales ----------------
// [id, nombre, grupo, sector, color, patrimonio inicial]
const RIV=[
  ['bellido','Sergio Bellido','Bellido Restauración','restaurante','#dc2626',5e4],
  ['ortuno','Teresa Ortuño','Ortuño Logística','transporte','#64748b',5e5],
  ['valdes','Rodrigo Valdés','Grupo Valdés','moda','#7c3aed',1.1e7],
  ['guzman','Andrés Guzmán','Guzmán Alimentación','super','#0d9488',9e7],
  ['escriva','Javier Escrivá','Escrivá Inmobiliaria','constructora','#a16207',4e8],
  ['ibarra','Carmen Ibarra','Ibarra Energía','energia','#0284c7',2.3e9],
  ['montenegro','Lucía Montenegro','Montenegro Hoteles','hotel','#db2777',1e10],
  ['lasarte','Íñigo Lasarte','Lasarte Air','aerolinea','#1e293b',3e10],
  ['solis','Marta Solís','Solís Tech','software','#2563eb',1.2e11],
  ['arriaga','Elena Arriaga','Arriaga Banca','banco','#9333ea',4.6e11],
].map(([id,n,g,sec,col,w0])=>({id,n,g,sec,col,w0}));
const R=Object.fromEntries(RIV.map(r=>[r.id,r]));
// Los rivales crecen rápido al principio y más despacio después, como una empresa real.
const rivalBase=(r,t)=>r.w0*Math.pow(1+t/900,.9)*(1+t/86400);

// ---------------- la ciudad ----------------
const BARRIOS=[
  ['Usera',30000],['Puente de Vallecas',45000],['Carabanchel',60000],['Latina',85000],
  ['Tetuán',130000],['Arganzuela',200000],['Moncloa',320000],['Chamartín',500000],
  ['Retiro',800000],['Chamberí',1.3e6],['Centro',2e6],['Salamanca',3.5e6]];
const LOCALES=6, ALQ=1/1500; // un local se paga solo en 25 minutos

// ---------------- mercado ----------------
const ACTIVOS=[['ibex','IBEX 35',11800,.00002,.003],['sp','S&P 500',6100,.00003,.0028],['oro','Oro (onza)',2650,.00002,.002],['btc','Bitcoin',92000,.00005,.009]];

// ---------------- lujo ----------------
const SHOP={};TIENDA.forEach(([id,cat,n,price,,,model])=>SHOP[id]={id,cat,n,price,model});
const CATS=[...new Set(TIENDA.map(t=>t[1]))];
const VAL_H={car:-.06,classic:.03,house:.025,boat:-.05,plane:-.05,tech:-.12,watch:.02,jewel:.005,art:.03,relic:.035,collect:.02,wine:.025,pet:0};
const COMPORTA={car:'Pierde valor',classic:'Se revaloriza',house:'Sube con el tiempo',boat:'Pierde valor',plane:'Pierde valor',tech:'Pierde valor rápido',watch:'Se revaloriza',jewel:'Mantiene su valor',art:'Sube y baja',relic:'Se revaloriza',collect:'Se revaloriza',wine:'Mejora con los años',pet:'Compañía'};

// ---------------- estado ----------------
function nuevo(){const S={v:1,money:0,earned:0,t:0,last:Date.now(),tap:0,taps:0,u:{},rep:50,riesgo:0,buffs:[],stake:1,ipo:false,ghist:[],mkt:1,
  loc:BARRIOS.map(()=>Array(LOCALES).fill(null)),bp:BARRIOS.map(()=>1),
  riv:{},hold:{},fil:[],prices:{},ph:{},assets:{},own:[],uid:1,news:[],dil:null,nextDil:75,nextOpa:480,nextRivLoc:40,jail:0,metas:[],seen:{},cool:{},mods:{}};
  NEG.forEach(b=>S.u[b.id]=0);RIV.forEach(r=>{S.riv[r.id]={m:1,out:false};S.hold[r.id]=0});
  ACTIVOS.forEach(([id,,p])=>{S.prices[id]=p;S.ph[id]=[p];S.assets[id]=0});
  // los rivales ya tienen algunos locales al empezar
  RIV.forEach((r,i)=>{for(let k=0;k<2;k++){const b=Math.min(BARRIOS.length-1,Math.floor(i*1.2)+k);const f=S.loc[b].lastIndexOf(null);if(f>=0)S.loc[b][f]=r.id}});
  return S}
function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&d.v===1){d.dil=null;return d}}catch(e){}return nuevo()}
let S=load();
const UI={tab:'inicio',mode:1,cat:'Coches',barrio:null,neg:null,bolsa:'grupo',modalOn:null};
function save(){S.last=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}

// ---------------- cálculos ----------------
const rivW=id=>{const s=S.riv[id];return s.out?0:rivalBase(R[id],S.t)*s.m};
const repF=()=>.75+S.rep/200;
const hitos=n=>HITOS.filter(h=>n>=h).length;
const nextHito=n=>HITOS.find(h=>n<h);
function cover(b){if(!b.inp.length||!S.u[b.id])return null;return b.inp.map(j=>Math.min(1,S.u[j]/(S.u[b.id]*CADENA_NEED)))}
function chainMult(b){const c=cover(b);if(!c)return 1;const avg=c.reduce((a,x)=>a+x,0)/c.length;return 1+.75*avg+(c.every(x=>x>=1)?.25:0)}
const dominados=()=>S.loc.filter(l=>l.every(o=>o==='yo')).length;
function buffMult(id){let m=1;for(const f of S.buffs)if(f.until>S.t&&(f.s==='all'||f.s===id))m*=f.m;return m}
const preso=()=>S.jail>S.t;
function globalMult(){return repF()*(1+.05*dominados())*(preso()?0:1)}
function unitInc(b){return b.i0*Math.pow(2,hitos(S.u[b.id]))*chainMult(b)*(S.mods[b.id]||1)*buffMult(b.id)}
function negInc(b){return S.u[b.id]*unitInc(b)*globalMult()}
const grossInc=()=>NEG.reduce((s,b)=>s+negInc(b),0);
const precioLocal=i=>BARRIOS[i][1]*S.bp[i];
function rentInc(){if(preso())return 0;let r=0;S.loc.forEach((l,i)=>{const n=l.filter(o=>o==='yo').length;if(n)r+=n*precioLocal(i)*ALQ*(n===LOCALES?2:1)});return r}
const filInc=()=>S.fil.reduce((s,f)=>s+f.v*.00008,0);
const holdInc=()=>RIV.reduce((s,r)=>s+S.hold[r.id]*rivW(r.id)*.00004,0);
const ips=()=>grossInc()*S.stake+rentInc()+filInc()+holdInc();
const tapVal=()=>Math.max(Math.pow(1.9,S.tap),ips()*.04)*(1+S.tap*.1);
const tapCost=()=>25*Math.pow(2.4,S.tap);
function costN(b,n){return b.c0*Math.pow(RATE,S.u[b.id])*(Math.pow(RATE,n)-1)/(RATE-1)}
function maxN(b,m){const a=b.c0*Math.pow(RATE,S.u[b.id]);return Math.max(0,Math.floor(Math.log(m*(RATE-1)/a+1)/Math.log(RATE)))}
function buyN(b){if(UI.mode==='max')return Math.max(1,maxN(b,S.money));if(UI.mode==='hito'){const h=nextHito(S.u[b.id]);return h?h-S.u[b.id]:10}return UI.mode}
const invertido=b=>b.c0*(Math.pow(RATE,S.u[b.id])-1)/(RATE-1);
const valGrupo=()=>NEG.reduce((s,b)=>s+invertido(b)*.6,0)+grossInc()*240*S.mkt;
const locVal=()=>S.loc.reduce((s,l,i)=>s+l.filter(o=>o==='yo').length*precioLocal(i),0);
const assetVal=()=>ACTIVOS.reduce((s,[id])=>s+S.assets[id]*S.prices[id],0);
const holdVal=()=>RIV.reduce((s,r)=>s+S.hold[r.id]*rivW(r.id),0);
const ownVal=()=>S.own.reduce((s,o)=>s+o.val,0);
const filVal=()=>S.fil.reduce((s,f)=>s+f.v,0);
const netWorth=()=>S.money+valGrupo()*S.stake+locVal()+assetVal()+holdVal()+ownVal()+filVal();
function ranking(){const L=RIV.filter(r=>!S.riv[r.id].out).map(r=>({id:r.id,n:r.n,g:r.g,w:rivW(r.id),col:r.col}));L.push({id:'yo',n:'Tú',g:'Tu grupo',w:netWorth(),col:'var(--verde)'});return L.sort((a,b)=>b.w-a.w)}
const miPuesto=()=>ranking().findIndex(x=>x.id==='yo')+1;

// ---------------- noticias ----------------
function news(x,k){S.news.unshift({t:S.t,x,k:k||''});if(S.news.length>40)S.news.length=40}
let toastT;function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),3000)}

// ---------------- el reloj ----------------
function step(dt){S.t+=dt;
  const inc=ips()*dt;S.money+=inc;S.earned+=inc;
  S.buffs=S.buffs.filter(f=>f.until>S.t);
  S.riesgo=Math.max(0,S.riesgo-dt/30);
  if(S.riesgo>5&&rnd()<dt*S.riesgo/25000)inspeccion();
  S.bp=S.bp.map(p=>p*(1+.004*dt/60));
  if(Math.floor(S.t/5)!==Math.floor((S.t-dt)/5))mercado();
  if(S.t>=S.nextRivLoc){S.nextRivLoc=S.t+unif(35,70);rivalCompraLocal()}
  if(!S.dil&&S.t>=S.nextDil)nuevoDilema();
  if(S.t>=S.nextOpa){S.nextOpa=S.t+unif(360,600);opaHostil()}
  S.own.forEach(o=>{const m=SHOP[o.id].model,r=VAL_H[m]||0;o.val=Math.max(o.paid*.2,o.val*(1+r*dt/3600+(m==='art'?unif(-.0004,.0004)*dt:0)))});
  revisarMetas()}
function mercado(){S.mkt=clamp(S.mkt*Math.exp(unif(-.012,.012)),.8,1.25);
  ACTIVOS.forEach(([id,,,mu,vol])=>{S.prices[id]*=Math.exp(mu*5+vol*2.2*(rnd()+rnd()+rnd()-1.5));const h=S.ph[id];h.push(S.prices[id]);if(h.length>60)h.shift()});
  if(S.ipo){S.ghist.push(valGrupo());if(S.ghist.length>60)S.ghist.shift()}}
function rivalCompraLocal(){const libres=[];S.loc.forEach((l,i)=>l.forEach((o,j)=>{if(!o)libres.push([i,j])}));if(!libres.length)return;
  const r=pick(RIV.filter(r=>!S.riv[r.id].out));if(!r)return;const ok=libres.filter(([i])=>precioLocal(i)*15<rivW(r.id));if(!ok.length)return;
  const [i,j]=pick(ok);S.loc[i][j]=r.id;S.bp[i]*=1.03;
  if(S.loc[i].includes('yo'))news(`${r.n} compra un local en ${BARRIOS[i][0]}, donde tú también tienes.`,'riv');
  else if(S.loc[i].every(o=>o===r.id))news(`${r.g} ya domina ${BARRIOS[i][0]}.`,'riv')}
function inspeccion(){const m=Math.max(0,S.money*.3);S.money-=m;S.rep=clamp(S.rep-15,0,100);
  let x=`Te multan con ${eur(m)} y tu reputación cae 15 puntos.`;
  if(S.riesgo>=60){S.jail=S.t+150;x+=' Además te imputan: tus negocios quedan congelados durante 2 minutos y medio.'}
  S.riesgo=Math.max(0,S.riesgo-45);news('Inspección de Hacienda. '+x,'mal');aviso('Inspección de Hacienda',x)}

// ---------------- dilemas ----------------
const mio=()=>NEG.filter(b=>S.u[b.id]>0);
const rivVivo=()=>pick(RIV.filter(r=>!S.riv[r.id].out));
const enSeg=s=>s*Math.max(1,ips()); // lo que ganas en s segundos
const DILEMAS=[
  {ok:()=>mio().length,gen:()=>{const b=pick(mio()),c=enSeg(40);return{t:'Huelga en '+b.n.toLowerCase(),x:`La plantilla de tus ${b.n.toLowerCase()} pide subir sueldos un 8 %. Sin acuerdo, la huelga parará la producción.`,o:[
    ['Subir sueldos','Pagas '+eur(c)+' · +5 de reputación',()=>{pagar(c);S.rep+=5}],
    ['Aguantar la huelga',b.n+' a la mitad durante 3 min',()=>buff(b.id,.5,180)],
    ['Contratar esquiroles','Es ilegal: −10 de reputación y +20 de riesgo',()=>{S.rep-=10;S.riesgo+=20}]]}}},
  {ok:()=>S.t>120,gen:()=>{const c=enSeg(90);return{t:'Un concejal te ofrece un trato',x:`Un concejal de Urbanismo puede recalificar unos terrenos que tienes en las afueras. Te pide ${eur(c)} «para la campaña».`,o:[
    ['Pagar el soborno','Ganas '+eur(c*6)+' · +30 de riesgo',()=>{pagar(c);S.money+=c*6;S.riesgo+=30}],
    ['Rechazarlo','+2 de reputación',()=>{S.rep+=2}],
    ['Denunciarlo','+8 de reputación',()=>{S.rep+=8}]]}}},
  {ok:()=>mio().length>=2,gen:()=>{const c=enSeg(60),c2=enSeg(25);return{t:'Escándalo en la prensa',x:'Un periódico publica que uno de tus proveedores en el extranjero explota a sus trabajadores.',o:[
    ['Auditoría independiente','Pagas '+eur(c)+' · +6 de reputación',()=>{pagar(c);S.rep+=6}],
    ['Campaña de imagen','Pagas '+eur(c2)+' · +1 de reputación',()=>{pagar(c2);S.rep+=1}],
    ['Negarlo todo','−8 de reputación',()=>{S.rep-=8}]]}}},
  {ok:()=>ips()>50,gen:()=>({t:'Un asesor fiscal muy creativo',x:'Tu asesor propone llevar los beneficios a una sociedad en un paraíso fiscal. Pagarías casi nada de impuestos.',o:[
    ['Hacerlo','+30 % de ingresos durante 10 min · +35 de riesgo',()=>{buff('all',1.3,600);S.riesgo+=35}],
    ['Pagar lo que toca','+3 de reputación',()=>{S.rep+=3}]]})},
  {ok:()=>mio().length,gen:()=>{const b=pick(mio()),c=enSeg(30);return{t:'Una influencer quiere colaborar',x:`Una influencer con 4 millones de seguidores quiere promocionar tus ${b.n.toLowerCase()}.`,o:[
    ['Pagar la campaña','Pagas '+eur(c)+' · '+b.n+' ×3 durante 5 min',()=>{pagar(c);buff(b.id,3,300)}],
    ['No, gracias','Nada cambia',()=>{}]]}}},
  {ok:()=>S.t>300,gen:()=>{const r=rivVivo();return{t:r.n+' te propone un pacto',x:`${r.n} (${r.g}) te propone pactar precios: subís los dos a la vez y nadie compite.`,o:[
    ['Aceptar el cártel','+25 % de ingresos durante 15 min · +35 de riesgo',()=>{buff('all',1.25,900);S.riesgo+=35}],
    ['Rechazarlo','Nada cambia',()=>{}],
    ['Denunciarlo a Competencia',`${r.g} pierde un 20 % de su valor · +5 de reputación`,()=>{S.riv[r.id].m*=.8;S.rep+=5;news(`Competencia multa a ${r.g} tras tu denuncia.`,'riv')}]]}}},
  {ok:()=>S.u.software>0||S.u.banco>0||S.u.moviles>0,gen:()=>{const c=enSeg(45);return{t:'Te han hackeado',x:'Unos hackers han robado datos de tus clientes y piden un rescate en bitcoins.',o:[
    ['Pagar el rescate','Pagas '+eur(c)+' · +10 de riesgo',()=>{pagar(c);S.riesgo+=10}],
    ['Avisar a los clientes','−4 de reputación',()=>{S.rep-=4}],
    ['Ocultarlo','Si se sabe (50 %), −20 de reputación',()=>{if(rnd()<.5){S.rep-=20;news('Se descubre que ocultaste el hackeo. Tu reputación se hunde.','mal')}}]]}}},
  {ok:()=>S.money>1000,gen:()=>{const c=S.money*.03;return{t:'Una ONG pide ayuda',x:'Una ONG que da de comer a familias sin recursos te pide una donación.',o:[
    ['Donar '+eur(c),'+7 de reputación',()=>{pagar(c);S.rep+=7}],
    ['Ahora no','−1 de reputación',()=>{S.rep-=1}]]}}},
  {ok:()=>S.t>200,gen:()=>{const c=enSeg(120);return{t:'Subvención europea',x:'Puedes pedir una subvención europea para modernizar tus negocios.',o:[
    ['Pedir lo que toca','Recibes '+eur(c),()=>{S.money+=c}],
    ['Inflar las facturas','Recibes '+eur(c*3)+' · +25 de riesgo',()=>{S.money+=c*3;S.riesgo+=25}]]}}},
  {ok:()=>S.riesgo>20,gen:()=>{const c=enSeg(60);return{t:'Un periodista hace preguntas',x:'Un periodista de investigación está revisando tus cuentas.',o:[
    ['Dar una entrevista','+3 de reputación · −10 de riesgo',()=>{S.rep+=3;S.riesgo-=10}],
    ['Comprar el silencio del editor','Pagas '+eur(c)+' · −25 de riesgo (si se sabe, +10)',()=>{pagar(c);S.riesgo+=rnd()<.3?10:-25}],
    ['Ignorarlo','−5 de reputación',()=>{S.rep-=5}]]}}},
  {ok:()=>mio().length,gen:()=>{const b=pick(mio()),c=enSeg(50);return{t:'Tu mejor directiva se quiere ir',x:`La directora de tus ${b.n.toLowerCase()} tiene una oferta de la competencia.`,o:[
    ['Subirle el sueldo','Pagas '+eur(c)+' · '+b.n+' +10 % para siempre',()=>{pagar(c);S.mods[b.id]=(S.mods[b.id]||1)*1.1}],
    ['Dejarla ir',b.n+' −30 % durante 4 min',()=>buff(b.id,.7,240)]]}}},
  {ok:()=>S.t>400,gen:()=>{const c=enSeg(60);return{t:'Rumores de crisis',x:'Los analistas avisan de que viene una recesión.',o:[
    ['Recortar gastos','Ingresos −10 % durante 5 min y −3 de reputación',()=>{buff('all',.9,300);S.rep-=3}],
    ['Invertir contra corriente','Pagas '+eur(c)+' · ingresos +20 % durante 10 min',()=>{pagar(c);buff('all',1.2,600)}]]}}},
];
function pagar(c){S.money-=Math.min(c,Math.max(0,S.money))}
function buff(s,m,dur){S.buffs.push({s,m,until:S.t+dur})}
let DIL_FN=null;
function nuevoDilema(){const L=DILEMAS.filter(d=>d.ok());if(!L.length){S.nextDil=S.t+60;return}const d=pick(L).gen();
  S.dil={t:d.t,x:d.x,o:d.o.map(([t,dd])=>({t,d:dd}))};DIL_FN=d.o.map(o=>o[2]);news('Nueva decisión: '+d.t+'.','dil');if(UI.tab==='inicio')render()}
function decidir(i){if(!S.dil||!DIL_FN)return;const o=S.dil.o[i];DIL_FN[i]();S.rep=clamp(S.rep,0,100);S.riesgo=clamp(S.riesgo,0,100);
  news('Decides: '+o.t+'.','dil');S.dil=null;DIL_FN=null;S.nextDil=S.t+unif(150,240);render()}

// ---------------- OPAs hostiles ----------------
function opaHostil(){if(UI.modalOn)return;const C=[];
  RIV.forEach(r=>{if(S.riv[r.id].out)return;NEG.forEach(b=>{if(S.u[b.id]>=10&&rivW(r.id)>=invertido(b)*1.4*3)C.push([r,b,b.id===r.sec?4:1])})});
  if(!C.length)return;let tw=C.reduce((a,c)=>a+c[2],0),x=rnd()*tw,ch=C[0];for(const c of C){if((x-=c[2])<0){ch=c;break}}
  const [r,b]=ch,n=S.u[b.id],v=invertido(b),oferta=v*1.4;
  const def=clamp(.35+S.rep/250+(S.ipo&&S.stake>=.6?.15:0),.1,.9),coste=v*.1;
  aviso(`${r.g} lanza una OPA hostil`,`${r.n} quiere quedarse con tus ${n} ${b.n.toLowerCase()}. Te ofrece ${eur(oferta)}, un 40 % más de lo que te costaron.\n\nSi te defiendes, pagas ${eur(coste)} en abogados y tienes un ${Math.round(def*100)} % de ganar (depende de tu reputación). Si pierdes, te quedas con la mitad.`,[
    {t:'Vender',fn:()=>{S.money+=oferta;S.u[b.id]=0;S.riv[r.id].m*=1.05;news(`Vendes tus ${b.n.toLowerCase()} a ${r.g} por ${eur(oferta)}.`,'riv')}},
    {t:'Defenderte',pri:1,fn:()=>{pagar(coste);if(rnd()<def){S.rep=clamp(S.rep+4,0,100);news(`Ganas la batalla contra ${r.g}: la OPA fracasa.`,'bien');toast('¡La OPA fracasa!')}else{S.u[b.id]=Math.floor(n/2);S.money+=oferta*.35;news(`${r.g} se queda con la mitad de tus ${b.n.toLowerCase()}.`,'mal');toast('Pierdes la mitad')}}}])}

// ---------------- objetivos ----------------
const METAS=[
  ['Tu primer negocio','Compra una granja en Negocios.',()=>NEG.some(b=>S.u[b.id])],
  ['Cadena completa','Abastece del todo a un negocio con sus proveedores.',()=>NEG.some(b=>{const c=cover(b);return c&&c.every(x=>x>=1)})],
  ['Adelanta a un rival','Supera a alguien de la lista de los más ricos.',()=>miPuesto()<=RIV.length],
  ['Tu primer local','Compra un local en Ciudad.',()=>S.loc.some(l=>l.includes('yo'))],
  ['Domina un barrio','Ten los 6 locales de un barrio.',()=>dominados()>0],
  ['Millonario','Llega a 1 M € de patrimonio.',()=>netWorth()>=1e6],
  ['Sal a bolsa','Saca tu grupo a bolsa en Bolsa.',()=>S.ipo],
  ['Absorbe a un rival','Compra el 50 % de un rival en Bolsa y absórbelo.',()=>S.fil.length>0],
  ['Top 3 de España','Entra entre los 3 más ricos.',()=>miPuesto()<=3],
  ['Número 1','Sé la mayor fortuna de España.',()=>miPuesto()===1]];
function revisarMetas(){METAS.forEach((m,i)=>{if(!S.metas.includes(i)&&m[2]()){S.metas.push(i);toast('Objetivo cumplido: '+m[0]);news('Objetivo cumplido: '+m[0]+'.','bien')}})}

// ---------------- acciones ----------------
function comprar(id){const b=N[id],n=buyN(b),c=costN(b,n);if(S.money<c)return toast('Te faltan '+eur(c-S.money));
  const h0=hitos(S.u[id]);S.money-=c;S.u[id]+=n;if(hitos(S.u[id])>h0)toast(`¡${b.n}: ahora producen el doble!`);render()}
function comprarLocal(i,j){const p=precioLocal(i);if(S.money<p)return toast('Te faltan '+eur(p-S.money));S.money-=p;S.loc[i][j]='yo';S.bp[i]*=1.03;
  if(S.loc[i].every(o=>o==='yo')){news(`Dominas ${BARRIOS[i][0]}: alquileres ×2 y +5 % en todos tus negocios.`,'bien');toast('¡Dominas '+BARRIOS[i][0]+'!')}render()}
function ofertaLocal(i,j){const o=S.loc[i][j],r=R[o],p=precioLocal(i)*1.6,k=i+'-'+j;if(S.money<p)return toast('Te faltan '+eur(p-S.money));
  if((S.cool[k]||0)>S.t)return toast(r.n+' no quiere hablar contigo todavía');
  if(rnd()<.4+S.rep/300){S.money-=p;S.loc[i][j]='yo';news(`${r.n} te vende su local en ${BARRIOS[i][0]} por ${eur(p)}.`,'bien');toast('Oferta aceptada');
    if(S.loc[i].every(x=>x==='yo')){news(`Dominas ${BARRIOS[i][0]}.`,'bien');toast('¡Dominas '+BARRIOS[i][0]+'!')}}
  else{S.cool[k]=S.t+90;toast(r.n+' rechaza tu oferta');news(`${r.n} rechaza venderte su local en ${BARRIOS[i][0]}.`,'riv')}render()}
function venderLocal(i,j){S.money+=precioLocal(i)*.9;S.loc[i][j]=null;render()}
function salirBolsa(){if(valGrupo()<5e6)return;S.ipo=true;S.ghist=[valGrupo()];news('Tu grupo sale a bolsa.','bien');
  aviso('¡Tu grupo cotiza en bolsa!','Ahora puedes vender acciones para conseguir dinero de golpe. Pero cuidado: cobras los ingresos de tus negocios según el porcentaje que conserves. Si bajas del 51 % perderías el control, así que el juego no te deja.');render()}
function venderAcc(p){if(S.stake-p<.51-1e-9)return toast('No puedes bajar del 51 %');const c=valGrupo()*p*.97;S.money+=c;S.stake-=p;toast('Recibes '+eur(c));render()}
function recomprar(p){p=Math.min(p,1-S.stake);if(p<=0)return;const c=valGrupo()*p*1.02;if(S.money<c)return toast('Te faltan '+eur(c-S.money));S.money-=c;S.stake+=p;render()}
function comprarRival(id,p){const r=R[id];p=Math.min(p,1-S.hold[id]);const c=rivW(id)*p;if(S.money<c)return toast('Te faltan '+eur(c-S.money));S.money-=c;S.hold[id]+=p;
  if(S.hold[id]>=.3&&S.hold[id]-p<.3)news(`Ya tienes el ${Math.round(S.hold[id]*100)} % de ${r.g}. ${r.n} empieza a ponerse nerviosa.`,'riv');render()}
function venderRival(id){S.money+=rivW(id)*S.hold[id]*.98;S.hold[id]=0;render()}
function absorber(id){const r=R[id];if(S.hold[id]<.5)return;
  S.fil.push({id,v:rivW(id)*S.hold[id]});S.hold[id]=0;S.riv[id].out=true;
  S.loc=S.loc.map(l=>l.map(o=>o===id?'yo':o));S.mods[r.sec]=(S.mods[r.sec]||1)*3;
  news(`Absorbes ${r.g}: te quedas sus locales y tus ${N[r.sec].n.toLowerCase()} producen el triple.`,'bien');
  aviso(`Has absorbido ${r.g}`,`${r.n} sale de la lista de los más ricos. Te quedas todos sus locales de la ciudad, sus ${N[r.sec].n.toLowerCase()} se fusionan con los tuyos (producen ×3 para siempre) y su grupo pasa a ser una filial que te da dinero cada segundo.`);render()}
function comprarActivo(id,e){e=Math.min(e,S.money);if(e<=0)return;S.money-=e;S.assets[id]+=e/S.prices[id];render()}
function venderActivo(id){S.money+=S.assets[id]*S.prices[id];S.assets[id]=0;render()}
function comprarLujo(id){const it=SHOP[id];if(S.money<it.price)return toast('Te faltan '+eur(it.price-S.money));S.money-=it.price;S.own.push({u:S.uid++,id,val:it.price,paid:it.price});
  if(!S.seen['c:'+it.cat]){S.seen['c:'+it.cat]=1;S.rep=clamp(S.rep+2,0,100)}toast('Comprado: '+it.n);render()}
function venderLujo(u){const o=S.own.find(x=>x.u===u);if(!o)return;S.money+=o.val;S.own=S.own.filter(x=>x!==o);render()}

// ================================================================
//  INTERFAZ
// ================================================================
const TABS=[['inicio','Inicio','M3 11l9-7 9 7v9H3zM9 20v-6h6v6'],['negocios','Negocios','M3 21h18M5 21V9l7-5 7 5v12M9 21v-5h6v5'],['ciudad','Ciudad','M3 21V8l6-4 6 4v13M15 21V12h6v9M7 10h2M7 14h2M7 18h2'],['bolsa','Bolsa','M3 17l6-6 4 4 8-8M15 7h6v6'],['rivales','Rivales','M8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a6 6 0 0 1 12 0M17 11a3 3 0 1 0 0-6M22 21a5 5 0 0 0-5-5'],['lujo','Lujo','M5 7h14l-1 13H6zM9 7a3 3 0 0 1 6 0']];
const bar=(v,cls)=>`<span class="mbar ${cls||''}"><i style="width:${clamp(v,0,100)}%"></i></span>`;
const ini=n=>n.split(' ').map(w=>w[0]).slice(0,2).join('');
function spark(h,w=110,hh=36){if(h.length<2)return '';const mn=Math.min(...h),mx=Math.max(...h),r=mx-mn||1;const pts=h.map((v,i)=>`${(i/(h.length-1)*w).toFixed(1)},${(hh-2-(v-mn)/r*(hh-4)).toFixed(1)}`).join(' ');
  return `<svg class="spark" viewBox="0 0 ${w} ${hh}" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts}" stroke="${h[h.length-1]>=h[0]?'var(--verde)':'var(--naranja)'}"/></svg>`}
const FOTO_N=id=>`<img src="img/n_${id}.jpg" alt="" loading="lazy">`;
const plural=b=>b.u.endsWith('n')||b.u.endsWith('l')?b.u.replace(/ón$/,'ones').replace(/n$/,'nes').replace(/l$/,'les'):b.u+'s';

function header(){$('#h-money').textContent=eur(S.money);$('#h-ips').textContent='+'+eur(ips())+' por segundo';
  $('#h-rank').textContent='#'+miPuesto()+' de España';
  const j=$('#h-jail');j.hidden=!preso();if(preso())j.textContent='Imputado: tus negocios están congelados '+tiempo(S.jail-S.t)}
function pasos(){const P=[];const tiene=NEG.some(b=>S.u[b.id]);
  if(!tiene){P.push(['Toca la moneda',`Cada toque te da ${eur(tapVal())}. Toca hasta tener 10 €.`,null]);P.push(['Compra tu primera granja','Gana dinero sola cada segundo, aunque no toques nada.','negocios']);return P}
  const b=NEG.find(b=>b.inp.length&&S.u[b.id]&&cover(b).some(x=>x<1));
  if(b)P.push([`Abastece tus ${b.n.toLowerCase()}`,`Compra ${b.inp.map(j=>N[j].n.toLowerCase()).join(' y ')}: con la cadena completa producen el doble.`,'negocios']);
  const nx=NEG.find(x=>!S.u[x.id]);if(nx&&S.money>=nx.c0*.5)P.push([`Abre ${nx.n.toLowerCase()}`,`Tu siguiente negocio cuesta ${eur(nx.c0)}.`,'negocios']);
  if(S.money>=precioLocal(0)*.6&&!S.loc.some(l=>l.includes('yo')))P.push(['Compra tu primer local','Los locales te dan alquiler cada segundo. Si tienes los 6 de un barrio, lo dominas.','ciudad']);
  if(!S.ipo&&valGrupo()>=5e6)P.push(['Saca tu grupo a bolsa','Vende acciones para conseguir mucho dinero de golpe.','bolsa']);
  const rk=ranking(),i=rk.findIndex(x=>x.id==='yo');if(i>0)P.push([`Adelanta a ${rk[i-1].n}`,`Te faltan ${eur(rk[i-1].w-rk[i].w)} de patrimonio.`,'rivales']);
  return P.slice(0,3)}
function inicio(){const nx=METAS.findIndex((m,i)=>!S.metas.includes(i)),rk=ranking(),i=rk.findIndex(x=>x.id==='yo');
  return `<section class="tapcard"><button id="tap" data-a="tap" aria-label="Trabajar: ganar dinero"><span class="coin">€</span></button>
    <div class="tapinfo"><small>Cada toque</small><b data-b="tap">+${eur(tapVal())}</b><button class="sm" data-a="tapup" data-cost="${tapCost()}">Mejorar el toque · ${eur(tapCost())}</button></div></section>
  ${S.dil?`<section class="card dil"><small>Tienes que decidir</small><h3>${esc(S.dil.t)}</h3><p>${esc(S.dil.x)}</p><div class="opts">${S.dil.o.map((o,k)=>`<button data-a="dil" data-v="${k}"><b>${esc(o.t)}</b><small>${esc(o.d)}</small></button>`).join('')}</div></section>`:''}
  <h2>Qué hacer ahora</h2><section class="card guia"><ol>${pasos().map(([t,d,go])=>`<li><b>${esc(t)}</b><span>${esc(d)}</span>${go?`<button class="pri sm" data-a="tab" data-v="${go}">Ir a ${TABS.find(x=>x[0]===go)[1]}</button>`:''}</li>`).join('')||'<li><b>Sigue creciendo</b><span>Compra más negocios y completa tus cadenas.</span></li>'}</ol></section>
  <div class="kpis"><div><small>Patrimonio</small><b data-b="nw">${eur(netWorth())}</b></div><div><small>Puesto en España</small><b>${i+1}.º de ${rk.length}</b></div>
    <div><small>Reputación</small><b>${Math.round(S.rep)} / 100</b>${bar(S.rep)}</div><div><small>Riesgo con Hacienda</small><b class="${S.riesgo>50?'neg':''}">${Math.round(S.riesgo)} / 100</b>${bar(S.riesgo,'o')}</div></div>
  <p class="meta">La reputación multiplica lo que ganan tus negocios (ahora ×${NF2.format(repF())}). El riesgo sube con los tratos sucios: cuanto más alto, más fácil que te inspeccione Hacienda.</p>
  ${S.buffs.length?`<div class="buffs">${S.buffs.map(f=>`<span class="tag ${f.m>=1?'ok':''}">${f.s==='all'?'Todo':N[f.s].n} ×${NF2.format(f.m)} · ${tiempo(f.until-S.t)}</span>`).join('')}</div>`:''}
  <h2>Objetivos <span class="meta">· ${S.metas.length} de ${METAS.length}</span></h2>
  <section class="card metas">${nx>=0?`<div class="next"><small>Siguiente objetivo</small><b>${METAS[nx][0]}</b><span class="meta">${METAS[nx][1]}</span></div>`:'<div class="next"><b>¡Lo has conseguido todo!</b></div>'}
  <ul>${METAS.map((m,k)=>`<li class="${S.metas.includes(k)?'ok':k===nx?'cur':''}"><i>${S.metas.includes(k)?'✓':k+1}</i>${m[0]}</li>`).join('')}</ul></section>
  <h2>Noticias</h2><section class="card"><ul class="log">${S.news.slice(0,12).map(n=>`<li class="${n.k}">${esc(n.x)}</li>`).join('')||'<li class="meta">Todavía no ha pasado nada.</li>'}</ul>
  <button class="ghost" data-a="reset">Empezar de cero</button></section>`}

function negocios(){if(UI.neg)return negFicha(N[UI.neg]);
  const vis=NEG.filter((b,i)=>S.u[b.id]||i<2||S.u[NEG[i-1].id]||S.u[NEG[i-2].id]),next=NEG.find(b=>!vis.includes(b));
  return `<h1>Negocios</h1><p class="lead">Ganan dinero solos cada segundo. Al llegar a 10, 25, 50, 100… unidades producen el doble. Y si tienes a sus proveedores, todavía más.</p>
  <div class="seg">${[[1,'×1'],[10,'×10'],['hito','Hasta el doble'],['max','Máximo']].map(([v,n])=>`<button class="${UI.mode===v?'on':''}" data-a="mode" data-v="${v}">${n}</button>`).join('')}</div>
  <div class="negs">${vis.map(negCard).join('')}</div>
  ${next?`<p class="meta center">Siguiente negocio: <b>${next.n}</b>, desde ${eur(next.c0)}</p>`:''}
  <h2>Cadenas de suministro</h2><p class="lead">Por cada unidad de un negocio necesitas media de cada proveedor. Con la cadena al 100 % producen el doble.</p>
  <section class="card chains">${NEG.filter(b=>b.inp.length).map(b=>{const c=cover(b);return `<div class="chain ${S.u[b.id]?'':'off'}">${b.inp.map((j,k)=>`<span class="nd ${S.u[j]?'on':''}">${N[j].n}${c?` <i>${Math.round(c[k]*100)} %</i>`:''}</span>`).join('<span class="plus">+</span>')}<span class="arr">→</span><span class="nd tgt ${S.u[b.id]?'on':''}">${b.n}${c?` <i>×${NF2.format(chainMult(b))}</i>`:''}</span></div>`}).join('')}</section>`}
function negCard(b){const n=S.u[b.id],k=buyN(b),c=costN(b,k),h=nextHito(n),prev=[0,...HITOS].filter(x=>x<=n).pop()||0,cv=cover(b),cm=chainMult(b);
  return `<article class="negc ${n?'':'new'}"><button class="pic" data-a="negOpen" data-v="${b.id}" aria-label="Ver ${b.n}">${FOTO_N(b.id)}<span class="cnt">${n}</span>${cm>1?`<span class="badge up">Cadena ×${NF2.format(cm)}</span>`:''}</button>
    <div class="body"><b class="nm">${b.n}</b><div class="inc">${n?'+'+eur(negInc(b))+'/s':'Cada '+b.u+' gana '+eur(b.i0*globalMult())+'/s'}</div>
    ${h?`<div class="hito"><small>${n} de ${h} para producir el doble</small>${bar((n-prev)/(h-prev)*100,'o')}</div>`:''}
    ${b.inp.length?`<small class="need">Proveedores: ${b.inp.map((j,i)=>`<span class="${cv&&cv[i]>=1?'pos':''}">${N[j].n}${cv?' '+Math.round(cv[i]*100)+' %':''}</span>`).join(', ')}</small>`:''}
    <button class="pri buy" data-a="buy" data-v="${b.id}" data-cost="${c}">Comprar ${k} · ${eur(c)}</button></div></article>`}
function negFicha(b){const n=S.u[b.id],cv=cover(b),k=buyN(b);
  return `<button class="ghost back" data-a="negBack">‹ Volver</button><section class="card ficha"><div class="fpic">${FOTO_N(b.id)}</div><h1>${b.n}</h1>
  <div class="kpis"><div><small>Tienes</small><b>${n} ${n===1?b.u:plural(b)}</b></div><div><small>Ganan</small><b>+${eur(negInc(b))}/s</b></div><div><small>Cada ${b.u}</small><b>${eur(unitInc(b)*globalMult())}/s</b></div><div><small>Doble a las</small><b>${nextHito(n)||'—'}</b></div></div>
  <h3>Proveedores</h3>${b.inp.length?b.inp.map((j,i)=>`<div class="row"><span><b>${N[j].n}</b> · tienes ${S.u[j]}, necesitas ${Math.ceil(n*CADENA_NEED)}</span><b class="${cv&&cv[i]>=1?'pos':''}">${cv?Math.round(cv[i]*100)+' %':'—'}</b></div>`).join(''):'<p class="meta">No necesita proveedores.</p>'}
  <h3>Abastece a</h3>${b.out.length?`<p>${b.out.map(j=>N[j].n).join(', ')}</p>`:'<p class="meta">A ningún otro negocio.</p>'}
  ${(S.mods[b.id]||1)>1?`<p><span class="tag ok">Mejora para siempre ×${NF2.format(S.mods[b.id])}</span></p>`:''}
  <div class="btns"><button class="pri" data-a="buy" data-v="${b.id}" data-cost="${costN(b,k)}">Comprar ${k} · ${eur(costN(b,k))}</button></div></section>`}

function mapa(){const W=4,cw=92,ch=80,g=8;
  return `<svg class="mapa" viewBox="0 0 ${W*(cw+g)+g} ${3*(ch+g)+g}" role="group" aria-label="Mapa de Madrid por barrios">${BARRIOS.map(([n],i)=>{const x=g+(i%W)*(cw+g),y=g+Math.floor(i/W)*(ch+g),own=S.loc[i],dom=own.every(o=>o==='yo'),sel=UI.barrio===i;
    return `<g class="bar" data-a="barrio" data-v="${i}" tabindex="0" role="button" aria-label="${n}"><rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="10" fill="${dom?'#dff3e7':'#f7f8f6'}" stroke="${sel?'#f47c20':dom?'#1f9d55':'#dfe5e0'}" stroke-width="${sel?3:1.5}"/>
    <text x="${x+8}" y="${y+17}" font-size="10.5" font-weight="700" fill="#18261d">${n.replace('Puente de ','P. ')}</text>
    ${own.map((o,j)=>`<rect x="${x+8+(j%3)*27}" y="${y+27+Math.floor(j/3)*25}" width="22" height="20" rx="4" fill="${o==='yo'?'#1f9d55':o?R[o].col:'#d9ded9'}"/>`).join('')}</g>`}).join('')}</svg>`}
function ciudad(){const i=UI.barrio;
  return `<h1>Ciudad</h1><p class="lead">Madrid, barrio a barrio. Cada local te paga alquiler cada segundo. Si tienes los 6 de un barrio lo <b>dominas</b>: alquiler ×2 y +5 % en todos tus negocios. Los rivales también compran.</p>
  ${mapa()}<div class="leyenda"><span><i style="background:#1f9d55"></i>Tuyo</span><span><i style="background:#d9ded9"></i>Libre</span>${RIV.filter(r=>!S.riv[r.id].out&&S.loc.some(l=>l.includes(r.id))).map(r=>`<span><i style="background:${r.col}"></i>${r.n.split(' ')[1]}</span>`).join('')}</div>
  ${i==null?'<p class="meta center">Toca un barrio para ver sus locales.</p>':barrioFicha(i)}
  <p class="meta">Dominas ${dominados()} de ${BARRIOS.length} barrios · alquileres: +${eur(rentInc())}/s</p>`}
function barrioFicha(i){const [n]=BARRIOS[i],p=precioLocal(i),own=S.loc[i],mios=own.filter(o=>o==='yo').length;
  return `<section class="card" id="bf"><div class="split"><h3>${n}</h3><span class="tag ${mios===LOCALES?'ok':''}">${mios} de ${LOCALES} tuyos</span></div>
  <p class="meta">Un local cuesta <b>${eur(p)}</b> y paga ${eur(p*ALQ*(mios===LOCALES?2:1))}/s. El precio sube un 3 % con cada compra.</p>
  <div class="locs">${own.map((o,j)=>`<div class="loc ${o==='yo'?'yo':o?'riv':''}"><b>Local ${j+1}</b>${o==='yo'?`<small>Tuyo</small><button class="sm" data-a="lsell" data-v="${i}-${j}">Vender · ${eur(p*.9)}</button>`:o?`<small style="color:${R[o].col}">De ${R[o].n}</small><button class="sm" data-a="loffer" data-v="${i}-${j}" data-cost="${p*1.6}">Ofrecer ${eur(p*1.6)}</button>`:`<small>Libre</small><button class="pri sm" data-a="lbuy" data-v="${i}-${j}" data-cost="${p}">Comprar</button>`}</div>`).join('')}</div></section>`}

function bolsa(){const v=valGrupo();
  return `<h1>Bolsa</h1><div class="seg">${[['grupo','Tu grupo'],['rivales','Rivales'],['mercado','Mercados']].map(([k,n])=>`<button class="${UI.bolsa===k?'on':''}" data-a="bolsaTab" data-v="${k}">${n}</button>`).join('')}</div>
  ${UI.bolsa==='grupo'?`<section class="card"><small>Valor de tu grupo</small><div class="big">${eur(v)}</div>
    ${S.ipo?`${spark(S.ghist,300,60)}<div class="kpis"><div><small>Tus acciones</small><b>${NF1.format(S.stake*100)} %</b></div><div><small>Cobras</small><b>el ${NF1.format(S.stake*100)} % de lo que ganan tus negocios</b></div></div>
      <p class="meta">Vender acciones te da dinero ahora, pero cobras menos cada segundo. Nunca puedes bajar del 51 %. Con más del 60 % te defiendes mejor de las OPAs.</p>
      <div class="btns">${[.05,.1].map(p=>`<button data-a="sellG" data-v="${p}" ${S.stake-p<.51-1e-9?'disabled':''}>Vender ${p*100} % · ${eur(v*p*.97)}</button>`).join('')}<button data-a="buyG" data-v=".05" data-cost="${v*.05*1.02}" ${S.stake>=1?'disabled':''}>Recomprar 5 % · ${eur(v*.05*1.02)}</button></div>`
    :`<p class="meta">Cuando tu grupo valga 5 M € podrás sacarlo a bolsa y vender acciones a inversores a cambio de dinero.</p>${bar(v/5e6*100,'o')}<div class="btns" style="margin-top:10px"><button class="pri" data-a="ipo" ${v>=5e6?'':'disabled'}>Salir a bolsa</button></div>`}</section>`
  :UI.bolsa==='rivales'?`<p class="lead">Compra acciones de tus rivales. Te dan dividendos cada segundo y, si llegas al 50 %, puedes <b>absorber</b> su grupo entero.</p>${RIV.filter(r=>!S.riv[r.id].out).map(r=>{const w=rivW(r.id),h=S.hold[r.id];return `<section class="card riv"><div class="split"><div class="who2"><span class="av" style="background:${r.col}">${ini(r.n)}</span><div><b>${r.g}</b><small>${r.n} · ${N[r.sec].n}</small></div></div><b>${eur(w)}</b></div>
    ${bar(h/.5*100)}<small>Tienes el ${NF1.format(h*100)} %${h>=.5?' · ¡ya puedes absorberlo!':' · necesitas el 50 %'}</small>
    <div class="btns">${[.01,.05,.1].map(p=>`<button class="sm" data-a="buyR" data-v="${r.id}|${p}" data-cost="${w*p}">+${p*100} % · ${eur(w*p)}</button>`).join('')}${h>0?`<button class="sm" data-a="sellR" data-v="${r.id}">Vender lo que tengo</button>`:''}${h>=.5?`<button class="pri sm" data-a="absorb" data-v="${r.id}">Absorber</button>`:''}</div></section>`}).join('')}
    ${S.fil.length?`<h3>Tus filiales</h3>${S.fil.map(f=>`<div class="row"><b>${R[f.id].g}</b><span>${eur(f.v)} · +${eur(f.v*.00008)}/s</span></div>`).join('')}`:''}`
  :`<p class="lead">Invierte el dinero que te sobra. Los precios cambian cada 5 segundos.</p>${ACTIVOS.map(([id,n])=>{const h=S.ph[id],ch=h[h.length-1]/h[0]-1,q=S.assets[id];return `<section class="card asset"><div class="split"><div><b>${n}</b><small>${eur(S.prices[id])} · <span class="${ch>=0?'pos':'neg'}">${pct(ch)}</span> en 5 min</small></div>${spark(h)}</div>
    ${q?`<p class="meta">Tienes ${eur(q*S.prices[id])}</p>`:''}<div class="btns">${[.1,.5].map(p=>`<button class="sm" data-a="buyA" data-v="${id}|${p}" data-cost="1">Invertir el ${p*100} % de tu dinero</button>`).join('')}${q?`<button class="sm" data-a="sellA" data-v="${id}">Vender todo</button>`:''}</div></section>`}).join('')}`}`}

function rivales(){const rk=ranking();
  return `<h1>Los más ricos de España</h1><p class="lead">Tus rivales también crecen cada segundo. Adelántalos a todos: quítales locales en Ciudad y compra sus acciones en Bolsa.</p>
  <ol class="rank">${rk.map((x,k)=>`<li class="${x.id==='yo'?'me':''}"><span class="num">${k+1}</span><span class="av" style="background:${x.col}">${x.id==='yo'?'TÚ':ini(x.n)}</span><div><b>${x.id==='yo'?'Tú':esc(x.n)}</b><small>${esc(x.g)}${x.id!=='yo'?' · '+N[R[x.id].sec].n:''}</small></div><b class="w" data-b="${x.id==='yo'?'nw':'rw:'+x.id}">${eur(x.w)}</b></li>`).join('')}</ol>
  ${S.fil.length?`<p class="meta">Has absorbido: ${S.fil.map(f=>R[f.id].g).join(', ')}.</p>`:''}`}

function lujo(){const f=UI.cat;
  const lista=f==='mio'?(S.own.map(o=>{const it=SHOP[o.id],g=o.val/o.paid-1;return `<div class="item"><div class="pic">${FOTO(it.id)}<span class="badge ${g>=0?'up':'down'}">${pct(g)}</span></div><div class="body"><b class="nm">${esc(it.n)}</b><div class="price">${eur(o.val)}</div><small class="meta">Pagaste ${eur(o.paid)}</small><div class="btns"><button data-a="lsellx" data-v="${o.u}">Vender</button></div></div></div>`}).join('')||'<p class="meta">Todavía no tienes nada.</p>')
    :TIENDA.filter(t=>t[1]===f).map(([id])=>{const it=SHOP[id],n=S.own.filter(o=>o.id===id).length;return `<div class="item"><div class="pic">${FOTO(id)}${n?`<span class="badge own">Tienes ${n}</span>`:''}</div><div class="body"><b class="nm">${esc(it.n)}</b><div class="price">${eur(it.price)}</div><small class="meta">${COMPORTA[it.model]}</small><div class="btns"><button class="pri" data-a="lbuyx" data-v="${id}" data-cost="${it.price}">Comprar</button></div></div></div>`}).join('');
  return `<h1>Lujo</h1><p class="lead">Coches, casas, yates, arte y reliquias. Cuentan en tu patrimonio y la primera compra de cada tipo te da +2 de reputación.</p>
  <div class="cats"><div class="chips">${[['mio','Lo tuyo ('+S.own.length+')'],...CATS.map(c=>[c,c])].map(([v,n])=>`<button class="chip ${f===v?'on':''}" data-a="cat" data-v="${esc(v)}">${n}</button>`).join('')}</div></div>
  <div class="shop">${lista}</div><p class="meta credit">Fotos: Unsplash.</p>`}

const VIEWS={inicio,negocios,ciudad,bolsa,rivales,lujo};
function render(){header();$('#main').innerHTML=VIEWS[UI.tab]();bind();nav()}
function nav(){const tg=S.dil?'inicio':(pasos().find(p=>p[2])||[])[2];$$('#nav button').forEach(b=>{b.classList.toggle('on',b.dataset.v===UI.tab);b.classList.toggle('dot',b.dataset.v===tg&&UI.tab!==tg)})}
function bind(){$$('[data-cost]').forEach(b=>b.disabled=S.money<+b.dataset.cost);
  $$('[data-b]').forEach(e=>{const k=e.dataset.b;if(k==='nw')e.textContent=eur(netWorth());else if(k==='tap')e.textContent='+'+eur(tapVal());else if(k.startsWith('rw:'))e.textContent=eur(rivW(k.slice(3)))})}
function show(t){UI.tab=t;if(t!=='negocios')UI.neg=null;render();scrollTo(0,0)}

// ---------------- ventanas ----------------
const Q=[];
function aviso(t,x,btns){Q.push({t,x,btns:btns||[{t:'Vale',pri:1}]});if(!UI.modalOn)abrir()}
function abrir(){const m=Q.shift();if(!m)return;UI.modalOn=m;$('#m-t').textContent=m.t;$('#m-x').textContent=m.x;$('#m-b').innerHTML=m.btns.map((b,i)=>`<button class="${b.pri?'pri':''}" data-mb="${i}">${esc(b.t)}</button>`).join('');$('#modal').hidden=false;const f=$('#m-b .pri')||$('#m-b button');if(f)f.focus()}
$('#m-b').addEventListener('click',e=>{const b=e.target.closest('[data-mb]');if(!b)return;const m=UI.modalOn;$('#modal').hidden=true;UI.modalOn=null;const f=m.btns[+b.dataset.mb].fn;if(f)f();save();render();if(Q.length)abrir()});

// ---------------- clics ----------------
const A={
  tab:d=>show(d.v),
  tap:(d,el)=>{const v=tapVal();S.money+=v;S.earned+=v;S.taps++;header();bind();if(S.taps<=3||S.money>=10&&S.money-v<10)nav();
    const f=document.createElement('span');f.className='float';f.textContent='+'+eur(v);el.parentNode.appendChild(f);setTimeout(()=>f.remove(),700)},
  tapup:()=>{const c=tapCost();if(S.money<c)return;S.money-=c;S.tap++;render()},
  dil:d=>decidir(+d.v),
  mode:d=>{UI.mode=isNaN(+d.v)?d.v:+d.v;render()},buy:d=>comprar(d.v),
  negOpen:d=>{UI.neg=d.v;render();scrollTo(0,0)},negBack:()=>{UI.neg=null;render()},
  barrio:d=>{UI.barrio=+d.v;render();const e=$('#bf');if(e)e.scrollIntoView({block:'nearest',behavior:'smooth'})},
  lbuy:d=>comprarLocal(...d.v.split('-').map(Number)),loffer:d=>ofertaLocal(...d.v.split('-').map(Number)),lsell:d=>venderLocal(...d.v.split('-').map(Number)),
  bolsaTab:d=>{UI.bolsa=d.v;render()},ipo:()=>salirBolsa(),sellG:d=>venderAcc(+d.v),buyG:d=>recomprar(+d.v),
  buyR:d=>{const [id,p]=d.v.split('|');comprarRival(id,+p)},sellR:d=>venderRival(d.v),absorb:d=>absorber(d.v),
  buyA:d=>{const [id,p]=d.v.split('|');comprarActivo(id,S.money*+p)},sellA:d=>venderActivo(d.v),
  cat:d=>{UI.cat=d.v;render()},lbuyx:d=>comprarLujo(d.v),lsellx:d=>venderLujo(+d.v),
  reset:()=>aviso('¿Empezar de cero?','Perderás todo tu imperio.',[{t:'Cancelar'},{t:'Empezar de cero',pri:1,fn:()=>{S=nuevo();UI.tab='inicio';bienvenida()}}]),
};
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el||el.disabled)return;const f=A[el.dataset.a];if(f){f(el.dataset,el);save()}});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('g[data-a]')){e.preventDefault();A[e.target.dataset.a](e.target.dataset,e.target)}});
let pdown=false;addEventListener('pointerdown',()=>pdown=true,true);addEventListener('pointerup',()=>setTimeout(()=>pdown=false,50),true);

// ---------------- bucle ----------------
let lastR=0,prevT=Date.now();
function tick(){const now=Date.now(),dt=Math.min(5,(now-prevT)/1000);prevT=now;if(dt>0)step(dt);
  header();bind();
  // repinta la pantalla cada pocos segundos para que se vean rivales, mercado y ciudad
  if(now-lastR>2500&&!pdown&&!UI.modalOn&&UI.tab!=='lujo'){lastR=now;const y=scrollY,f=document.activeElement&&document.activeElement.dataset&&document.activeElement.dataset.a;$('#main').innerHTML=VIEWS[UI.tab]();bind();nav();scrollTo(0,y)}}
function bienvenida(){save();render();aviso('Bienvenido a Magnate','Empiezas sin nada. Toca la moneda para ganar tus primeros euros y compra tu primera granja en Negocios.\n\nLo que hace distinto a este juego:\n· Tus negocios se abastecen entre sí: con sus proveedores producen el doble.\n· Diez magnates rivales crecen contigo. Adelántalos, quítales barrios de Madrid y absórbelos en Bolsa.\n· Cada pocos minutos llega una decisión. Puedes jugar limpio… o arriesgarte con Hacienda.')}

$('#nav').innerHTML=TABS.map(([id,n,d])=>`<button data-a="tab" data-v="${id}"><svg viewBox="0 0 24 24"><path d="${d}"/></svg>${n}</button>`).join('');
// lo que ganaste mientras no jugabas: la mitad, como mucho 8 horas
if(S.earned>0){const off=Math.min(8*3600,(Date.now()-S.last)/1000);if(off>60){const g=(grossInc()*S.stake+rentInc())*off*.5;S.money+=g;S.earned+=g;S.t+=off;
  setTimeout(()=>aviso('Mientras no estabas',`Han pasado ${tiempo(off)}. Tus negocios han ganado ${eur(g)} (la mitad de lo normal). Tus rivales también han seguido creciendo.`),300)}}
window.__magnate={step,get S(){return S},set S(v){S=v},UI,N,NEG,RIV,costN,maxN,comprar,ips,netWorth,ranking,valGrupo,cover,chainMult,precioLocal,rivW,invertido,grossInc};
render();setInterval(tick,250);
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});addEventListener('pagehide',save);setInterval(save,10000);
if(!S.earned&&!S.taps)bienvenida();
}
