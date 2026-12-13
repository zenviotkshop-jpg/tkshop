{
'use strict';
// ================================================================
//  MAGNATE · simulador de vida centrado en el dinero
//  El tiempo avanza de año en año. Por dentro el juego calcula mes a mes.
// ================================================================
const $=s=>document.querySelector(s);
const KEY='magnate-vida-v2';
const MESES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const rnd=Math.random, clamp=(v,a,b)=>v<a?a:v>b?b:v, pick=a=>a[Math.floor(rnd()*a.length)], rint=(a,b)=>Math.floor(a+rnd()*(b-a+1)), unif=(a,b)=>a+rnd()*(b-a);
function gauss(){let u=0,v=0;while(!u)u=rnd();while(!v)v=rnd();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
function wpick(list,w){let t=list.reduce((s,x)=>s+w(x),0),r=rnd()*t;for(const x of list){if((r-=w(x))<0)return x}return list[0]}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf=d=>new Intl.NumberFormat('es-ES',{maximumFractionDigits:d,minimumFractionDigits:0,useGrouping:'always'});
const NF0=nf(0),NF1=nf(1),NF2=nf(2),NF4=nf(4);
function eur(n){const a=Math.abs(n),s=n<0?'-':'';
  if(a>=1e9)return s+NF2.format(a/1e9)+' mil M €';
  if(a>=1e6)return s+NF2.format(a/1e6)+' M €';
  return s+(a<1&&a>0?NF4:a<100?NF2:NF0).format(a)+' €'}
const pct=n=>(n>=0?'+':'')+NF1.format(n*100)+' %';
// Cambia «Camarero/a» por «Camarero» o «Camarera» según el sexo.
function gtx(s,sex){return String(s).replace(/(\p{L}+) ?\/ ?(\p{L}+)/gu,(m,a,b)=>b==='a'?(sex==='f'?(a.endsWith('o')?a.slice(0,-1)+'a':a+'a'):a):(sex==='f'?b:a))}
const G=s=>gtx(s,S.sex);
const lc=s=>s.charAt(0).toLowerCase()+s.slice(1);
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
// artículo según el género de la unidad de negocio: «una zona», «un local»
const fem=u=>/(a|ción)$/.test(u.split(' ')[0]);const un=u=>(fem(u)?'una ':'un ')+u,otro=u=>(fem(u)?'otra ':'otro ')+u;

// ---------------- catálogos ----------------
const ST={}, JOBS={}, ACT=[], SHOP={}, SEC={}, OPO={}, ENF={}, RAS={};
const addJobs=(sid,kind,list)=>list.forEach(([n,sal,extra,comp],i)=>{JOBS['j_'+sid+'_'+i]={id:'j_'+sid+'_'+i,n,sal,req:sid+(extra?','+extra:''),comp:comp||.6,sec:kind==='grado'||kind==='master'?'uni':'fp',from:sid}});
BACH.forEach(([id,n,ramas])=>ST[id]={id,n,kind:'bach',req:'eso',months:24,costY:150,ramas,dif:.3});
GM.forEach(([id,n,j])=>{ST['gm_'+id]={id:'gm_'+id,n:'Grado Medio en '+n,kind:'gm',req:'eso',months:24,costY:150,dif:.15};addJobs('gm_'+id,'gm',j)});
GS.forEach(([id,n,j])=>{ST['gs_'+id]={id:'gs_'+id,n:'Grado Superior en '+n,kind:'gs',req:'bach_*|gm_*',months:id==='ciber'?12:24,costY:300,dif:.2};if(id==='ciber')ST['gs_ciber'].req='gs_asir|gs_dam|gs_daw';addJobs('gs_'+id,'gs',j)});
GRADOS.forEach(([id,n,rama,corte,y,j])=>{ST['grado_'+id]={id:'grado_'+id,n:/^(Doble|Academia|Grado Superior)/.test(n)?n:'Grado en '+n,kind:'grado',req:'acceso',rama,corte,months:y*12,dif:.2+(corte-5)/9*.5,pay:id==='agm'?450:0};addJobs('grado_'+id,'grado',j)});
MASTERS.forEach(([id,n,req,y,cost,j])=>{ST['m_'+id]={id:'m_'+id,n,kind:'master',req,months:Math.round(y*12),cost,dif:.12,pay:id==='doctorado'?1350:0};addJobs('m_'+id,'master',j)});
CURSOS.forEach(([id,n,req,m,cost,j,tipo])=>{ST[id]={id,n,kind:tipo,req,months:m,cost,course:1};addJobs(id,'curso',j)});
SINESTUDIOS.forEach(([n,sal,req,comp,pt],i)=>JOBS['se_'+i]={id:'se_'+i,n,sal,req,comp,pt:!!pt,sec:pt?'pt':'sin'});
OFICIOS.forEach(([n,sal,req,comp,sec,v],i)=>{const e=+((req.match(/exp(\d+)/)||[])[1]||0);JOBS['of_'+i]={id:'of_'+i,n,sal,req,comp,pt:sec==='pt',sec:e>=5&&sal>=40000?'dir':sec,v}});
FAMA.forEach(([id,n,req,stat,top,maxAge,help])=>JOBS['fa_'+id]={id:'fa_'+id,n,req,stat,top,maxAge,help,kind:'fame',sec:'fama'});
OPOS.forEach(([id,n,req,prep,p,sal,res])=>{OPO[id]={id,n,req,prep,p,sal,res};
  if(res==='mir')return;
  if(res){ST['res_'+id]={id:'res_'+id,n:'Residencia: '+res[1],kind:'res',months:res[0]*12,pay:1900,title:'esp_'+id,job:'je_'+id,hidden:1};
    JOBS['je_'+id]={id:'je_'+id,n:res[1],sal,req:'esp_'+id,comp:.8,sec:'uni',pub:1}}
  else JOBS['op_'+id]={id:'op_'+id,n,sal,req:'opo_'+id,kind:'pub',sec:'opo'}});
MIR.forEach(([id,n,mp,y,sal])=>{ST['res_mir_'+id]={id:'res_mir_'+id,n:'Residencia MIR en '+n,kind:'res',months:y*12,pay:1950,title:'mir_'+id,job:'jm_'+id,hidden:1};
  JOBS['jm_'+id]={id:'jm_'+id,n:'Médico/a especialista en '+n,sal,req:'mir_'+id,comp:.85,sec:'uni',med:1}});
ACTIVOS.concat([['crowd','Crowdlending: préstamos a pymes','Otras',100,.055,.07,.45,0],['crowdinmo','Crowdfunding inmobiliario','Otras',100,.06,.11,.55,0]])
  .forEach(([id,n,type,p,mu,vol,rho,div])=>ACT.push({id,n,type,p,mu,vol,rho,div}));
TIENDA.forEach(([id,cat,n,price,up,fel,model,req,yld,hab])=>SHOP[id]={id,cat,n,price,up,model,req:req||'',yld:yld||0,hab:!!hab});
SECTORES.forEach(([id,n,grp,req,inv,ventas,mg,emp,sal,fijos,vol,ciclo,mult,u1,un,max,own])=>SEC[id]={id,n,grp,req,inv,ventas,mg,emp,sal,fijos,vol,ciclo,mult,u1,un,max,own:!!own,st:grp==='startup'});
ENFERMEDADES.forEach(([id,n,grp,min,p,edad,hit,urg,pub,priv,ext,baja,fallo,sec,sex])=>ENF[id]={id,n,grp,min,p,edad:!!edad,hit,urg:!!urg,pub,priv,ext,baja,fallo,sec,sex});
RASGOS.forEach(([id,n,d,ef,risk,g])=>RAS[id]={id,n,d,ef,risk,g});
const RANKS=[{n:'Inicial',m:1,y:0,p:0},{n:'Con experiencia',m:1.18,y:2,p:45},{n:'Sénior',m:1.42,y:5,p:60},{n:'Responsable de equipo',m:1.8,y:9,p:72},{n:'Dirección',m:2.6,y:15,p:85}];
const LIFE=[{n:'Austero',c:420,s:-2},{n:'Normal',c:750,s:0},{n:'Cómodo',c:1400,s:1},{n:'Lujoso',c:4000,s:2},{n:'De millonario',c:15000,s:2}];
const HOMES={padres:{n:'Con tus padres',c:0},habitacion:{n:'Habitación en piso compartido',c:380},alquiler:{n:'Piso de alquiler',c:850},lujo:{n:'Ático de alquiler',c:2600}};
const DED=['Poca','Normal','Mucha'];
const ECO=['Recesión','Economía normal','Crecimiento fuerte'];

// ---------------- personaje ----------------
const SKIN=['#f6dcc8','#efc9a8','#e2b088','#c98e63','#a0683f','#6f4529'];
const HAIR=['#1c1410','#3b2618','#5a3a1e','#7a4f2a','#a8743a','#c9a24b','#d9b77a','#8c2f1c'];
const EYES=['#3b2a1c','#5b3b22','#2f5d3a','#3a6a8c','#7a6a3a'];
const CLOTH=['#1f9d55','#f47c20','#2f4858','#3a6a8c','#7a3b4f','#4b4b4b','#c0392b','#6b5b95'];
function nuevoPersonaje(){
  const sex=rnd()<.5?'m':'f';
  const nm=pick(sex==='f'?NOMBRES_F:NOMBRES_M);
  const city=CIUDADES.indexOf(wpick(CIUDADES,c=>c[4]));
  const cls=CLASES.indexOf(wpick(CLASES,c=>c[2]));const C=CLASES[cls];
  const ras=[];const pool=RASGOS.slice();const nR=rnd()<.35?3:2;
  while(ras.length<nR){const r=pick(pool);if(!ras.some(x=>RAS[x].g===r[5]))ras.push(r[0]);pool.splice(pool.indexOf(r),1)}
  const st={salud:0,int:rint(30,70),carisma:rint(30,70),disc:rint(30,70),olfato:rint(25,60),forma:rint(35,70)};
  const risk={},base=rint(86,100);let mort=1;
  for(const r of ras){const R=RAS[r];for(const k in R.ef)st[k]=clamp(st[k]+R.ef[k],5,95);for(const k in R.risk){if(k==='muerte')mort*=R.risk[k];else risk[k]=(risk[k]||1)*R.risk[k]}}
  st.salud=base-(ras.includes('asma')?6:0);
  const pAge=rint(42,56),mAge=clamp(pAge+rint(-6,3),38,54);
  const sur1=pick(APELLIDOS),sur2=pick(APELLIDOS);
  const skin=pick(SKIN),dark=SKIN.indexOf(skin)>=3;const look={skin,hair:dark?pick(HAIR.slice(0,3)):pick(HAIR),eyes:pick(EYES),cloth:pick(CLOTH),hs:pick(sex==='f'?['melena','larga','coleta','rizos','corta','mono']:['corto','rapado','tupe','rizado','media','corto']),
    beard:sex==='m'?pick(['no','no','barba','bigote','perilla','barbita']):'no',freckles:rnd()<.18,bald:sex==='m'&&rnd()<.45,brow:rint(0,2),glasses:ras.includes('miopia')};
  return {sex,name:nm+' '+sur1+' '+sur2,city,cls,ras,st,risk,mort,base,look,
    money:rint(C[3][0],C[3][1]),paga:rint(C[4][0],C[4][1]),
    padres:(()=>{const a=pick(C[7]);let b=pick(C[7]);while(b===a)b=pick(C[7]);return [{rol:'Padre',job:a,age:pAge,vivo:true,sex:'m'},{rol:'Madre',job:b,age:mAge,vivo:true,sex:'f'}]})(),
    hermanos:wpick([0,1,1,1,2,2,3],()=>1)}}
function blankMarket(){const prices={},hist={};for(const a of ACT){prices[a.id]=a.p;let p=a.p;const h=[a.p];
    for(let i=0;i<60;i++){p/=Math.exp(a.mu/12-a.vol*a.vol/24+a.vol/Math.sqrt(12)*gauss());h.unshift(p)}hist[a.id]=h}return {prices,hist}}
function newLife(h,P){
  P=P||nuevoPersonaje();const m=h?null:blankMarket();
  if(h){P.name=h.name;P.sex=h.sex;P.city=h.city;P.cls=3}
  return {v:2,started:!!h,gen:h?h.gen:1,...P,t:0,month:8,year:h?h.year:2026,ageM:(h?h.age:16)*12,
    money:h?h.money:P.money,ahorro:h?h.ahorro:0,
    tit:{eso:{nota:+clamp(5+(P.st.int-40)/12+P.st.disc/60+gauss()*.7,5,10).toFixed(1)}},notaAcceso:null,ramas:[],
    study:null,curso:null,dedS:1,job:null,dedW:1,opo:null,mirPct:null,paro:null,cotiz:0,cotSum:0,cotRun:0,pension:0,retired:false,expM:0,fama:0,
    emp:h?h.emp:[],own:h?h.own:[],inv:h?h.inv:{},loans:[],prices:h?h.prices:m.prices,hist:h?h.hist:m.hist,hpi:h?h.hpi:1,hpiStep:1,eco:h?h.eco:1,ecoM:0,tipo:h?h.tipo:2,
    home:'padres',life:1,partner:null,kids:[],pend:[],cool:{},enf:[],cron:0,seguro:false,baja:0,yr:{aut:0,gross:0},lotN:0,
    log:[],turn:null,last:null,uid:h?h.uid:1,deaths:h?h.deaths:0,heredado:h?h.heredado:0}}
function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&d.v===2)return d}catch(e){}return newLife()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
let S=load(), UI={tab:'vida',q:{},est:{},neg:{},f:{trabajo:'para',compras:'Coches',fin:'Índices'},amt:1000,modal:null,queue:[]};

// ---------------- utilidades ----------------
const age=()=>Math.floor(S.ageM/12);
const city=()=>CIUDADES[S.city];
const sexo=(m,f)=>S.sex==='f'?f:m;
function log(t,k){S.log.unshift({t:S.t,y:S.year,m:S.month,a:age(),x:t,k:k||''});if(S.log.length>250)S.log.pop()}
let toastT;function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),2800)}
function hasAtom(a){
  if(!a)return true;
  let m=a.match(/^age(\d+)$/);if(m)return age()>=+m[1];
  m=a.match(/^exp(\d+)$/);if(m)return S.expM/12>=+m[1];
  m=a.match(/^(int|forma|carisma)(\d+)$/);if(m)return S.st[m[1]]>=+m[2];
  if(a==='acceso')return S.notaAcceso!=null;
  if(a.endsWith('*'))return Object.keys(S.tit).some(t=>t.startsWith(a.slice(0,-1)));
  return !!S.tit[a]}
const hasReq=req=>(req||'').split(',').filter(Boolean).every(p=>p.split('|').some(hasAtom));
function atomLabel(a){
  let m=a.match(/^age(\d+)$/);if(m)return m[1]+' años';
  m=a.match(/^exp(\d+)$/);if(m)return m[1]+' año'+(m[1]>1?'s':'')+' de experiencia laboral';
  m=a.match(/^(int|forma|carisma)(\d+)$/);if(m)return {int:'Inteligencia',forma:'Forma física',carisma:'Carisma'}[m[1]]+' '+m[2];
  const P={'bach_*':'Bachillerato','gm_*':'un Grado Medio','gs_*':'un Grado Superior','grado_*':'un grado universitario','mir_*':'una especialidad médica',acceso:'nota de acceso a la universidad',eso:'la ESO'};
  if(P[a])return P[a];
  if(a.startsWith('mir_')){const x=MIR.find(r=>'mir_'+r[0]===a);return 'especialidad MIR en '+(x?x[1]:'')}
  if(a.startsWith('opo_'))return 'aprobar la oposición de '+(OPO[a.slice(4)]?OPO[a.slice(4)].n.toLowerCase():'');
  if(a.startsWith('esp_'))return 'la especialidad sanitaria';
  return ST[a]?ST[a].n:a}
const missing=req=>(req||'').split(',').filter(Boolean).filter(p=>!p.split('|').some(hasAtom)).map(p=>p.split('|').map(atomLabel).join(' o '));

// ---------------- impuestos y dinero ----------------
function irpf(base){let t=0,prev=0;for(const [lim,r] of [[12450,.19],[20200,.24],[35200,.30],[60000,.37],[300000,.45],[Infinity,.47]]){if(base>prev)t+=(Math.min(base,lim)-prev)*r;prev=lim}return Math.max(0,t-5550*.19)}
function netAnnual(g){if(g<=0)return 0;const ss=Math.min(g,58000)*.0647;const t=g<=16576?0:irpf(Math.max(0,g-ss-2000));return g-ss-t}
function ahorroTax(x){if(x<=0)return 0;let t=0,prev=0;for(const [lim,r] of [[6000,.19],[50000,.21],[200000,.23],[300000,.27],[Infinity,.30]]){if(x>prev)t+=(Math.min(x,lim)-prev)*r;prev=lim}return t}
const J=()=>S.job&&JOBS[S.job.id];
const fullTime=()=>{const j=J();return !!(j&&!j.pt&&j.kind!=='fame')};
function jobGross(){const j=J();if(!j)return 0;const y=S.job.m/12,cm=city()[2];
  if(j.kind==='fame')return Math.max(0,S.job.lastFame||0)*12;
  if(j.kind==='pub'||j.pub)return j.sal*(1+.035*Math.floor(y/3));
  let g=j.pt?j.sal*(1+.01*y):j.sal*RANKS[S.job.rank].m*(1+.012*y);
  if(j.sec!=='ext')g*=cm;
  if(j.v)g*=Math.max(.35,1+j.v*((S.st.carisma-50)/60+(S.job.luck||0)));
  return g*(S.job.bonus||1)}
const adminGross=()=>S.emp.reduce((s,b)=>s+(b.forma==='sl'&&!b.cerrada?b.sueldo*12:0),0);
const pmt=(P,r,n)=>r?P*r/(1-Math.pow(1+r,-n)):P/n;
const invVal=()=>ACT.reduce((s,a)=>s+(S.inv[a.id]?S.inv[a.id].q*S.prices[a.id]:0),0)+(S.angel||[]).reduce((s,x)=>s+x.amt,0);
const ownVal=()=>S.own.reduce((s,o)=>s+o.val,0);
const debt=()=>S.loans.reduce((s,l)=>s+l.bal,0);
const empVal=()=>S.emp.reduce((s,b)=>s+Math.max(0,valorEmpresa(b))*b.pct,0);
const netWorth=()=>S.money+S.ahorro+invVal()+ownVal()+empVal()-debt();
function monthlyNet(){let m=netAnnual(jobGross()+adminGross())/12;if(S.pension)m+=netAnnual(S.pension)/12;
  S.own.forEach(o=>{if(o.mode==='alquiler')m+=o.val*SHOP[o.id].yld/12*.8});
  S.emp.forEach(b=>{if(b.forma==='aut')m+=Math.max(0,b.e12.reduce((a,c)=>a+c,0)/12*.7)});return m}
const loanPay=()=>S.loans.reduce((s,l)=>s+l.cuota,0);
const homeItem=()=>S.home.startsWith('own:')?S.own.find(o=>'own:'+o.u===S.home):null;
const seguroCoste=()=>{const a=age();for(const [lim,c] of SEGURO)if(a<lim)return c;return 230};
// Riqueza: en qué percentil de los españoles adultos estás (aprox. Encuesta Financiera de las Familias del Banco de España)
const PCT=[[-1e9,0],[0,22],[10000,33],[50000,44],[100000,54],[200000,67],[400000,81],[700000,90],[1500000,96],[3000000,98.5],[10000000,99.7],[50000000,99.97],[500000000,99.999],[5e9,99.99999]];
function percentil(nw){for(let i=1;i<PCT.length;i++){const [a,pa]=PCT[i-1],[b,pb]=PCT[i];if(nw<b)return pa+(pb-pa)*(nw-a)/(b-a)}return 99.99999}
const HITOS=[10000,100000,1e6,1e7,1e8,1e9];

// ================================================================
//  EL MES (por dentro). El jugador solo ve años.
// ================================================================
function advance(){
  const L={};const add=(k,v)=>{if(v)L[k]=(L[k]||0)+v};
  S.t++;S.ageM++;S.month=(S.month+1)%12;const newYear=!S.month;if(newYear)S.year++;
  const a=age(),st=S.st,j=J();
  // --- trabajo ---
  if(j){S.job.m++;S.expM++;
    if(j.kind==='fame'){const f=S.fama/100;let inc=(j.top*f*f*f+300)*(1+.35*gauss());if(j.id==='fa_poker')inc=j.top*f*f*f*(1+1.3*gauss())+200;
      S.job.lastFame=inc;add('Ingresos como '+lc(G(j.n)),inc>0?inc*.7:inc);S.cotiz++;S.cotSum+=1000}
    else{let g=jobGross();if(S.baja)g*=.75;S.yr.gross+=g/12;S.cotiz++;S.cotRun++;S.cotSum+=g/12}
    if(j.kind!=='fame'){S.job.perf=clamp(S.job.perf+[-1.5,.5,1.4][S.dedW]+(st.int-50)/120+(st.disc-50)/80+gauss()-(S.baja?1:0),0,100);
      if(!j.pt&&j.kind!=='pub'&&!j.pub&&S.job.m%12===0)tryPromote(false);
      if(S.job.perf<18&&j.kind!=='pub'&&!j.pub&&rnd()<.12)fire('Te despiden por bajo rendimiento.');
      else if(j.kind!=='pub'&&!j.pub&&rnd()<(S.eco===0?.007:.0015))fire(S.eco===0?'La empresa hace un ERE por la crisis y estás en la lista.':'Tu empresa cierra y te quedas sin trabajo.')}}
  if(j&&j.kind!=='fame')add('Nómina',netAnnual(jobGross()*(S.baja?.75:1)+adminGross())/12-netAnnual(adminGross())/12);
  if(adminGross())add('Tu sueldo de administrador',netAnnual(adminGross())/12);
  if(S.paro){add('Prestación por desempleo',S.paro.amt);if(--S.paro.left<=0){S.paro=null;log('Se te acaba el paro.')}}
  if(S.pension)add('Pensión',netAnnual(S.pension)/12);
  const mantenido=S.home==='padres'&&(a<18||(S.study&&a<26))&&S.padres.some(p=>p.vivo);
  if(mantenido&&S.paga)add('Paga de tus padres',S.paga);
  // --- estudios ---
  if(S.study)studyMonth(add);
  if(S.curso)courseMonth();
  if(S.opo){add('Academia de oposiciones',-150);st.int+=.15;if(--S.opo.left<=0)opoExam()}
  // --- empresas ---
  empresasMes(add);
  // --- inmuebles y bienes ---
  let up=0,rent=0;
  for(const o of S.own){const it=SHOP[o.id];up+=it.up;
    if(it.model==='house'&&o.mode==='alquiler'&&it.yld){if(o.impago>0)o.impago--;else rent+=o.val*it.yld/12}}
  add('Alquileres que cobras',rent*.8);add('Mantenimiento, seguros e IBI',-up);
  // --- vida diaria ---
  const home=homeItem(),cm=city()[1],together=S.partner&&S.partner.juntos&&S.home!=='padres';
  if(!home&&HOMES[S.home])add('Alquiler de tu casa',-HOMES[S.home].c*cm*(S.rentMul||1)*(together?.5:1));
  if(!mantenido)add('Comida, ropa, transporte y facturas',-LIFE[S.life].c*(S.home==='padres'?.35:1)*(together?.65:1)*(.75+cm*.25));
  S.kids.forEach(k=>{const ka=(S.t-k.b)/12;if(ka<18)add('Hijos',-480*[.6,1,1.6,3,6][S.life]);else if(ka<24&&k.est)add('Hijos',-250*[.6,1,1.6,3,6][S.life])});
  if(S.seguro)add('Seguro médico privado',-seguroCoste());
  // cuota de autónomos: tarifa plana de 80 € el primer año y después según lo que ganes (tramos aproximados de 2026)
  if(S.emp.some(b=>b.forma==='aut'&&!b.cerrada)||(j&&j.kind==='fame')){S.autM=(S.autM||0)+1;
    const r=S.emp.filter(b=>b.forma==='aut'&&!b.cerrada).reduce((t,b)=>t+b.e12.reduce((a,c)=>a+c,0)/Math.max(1,b.e12.length),0)+(j&&j.kind==='fame'?Math.max(0,S.job.lastFame||0):0);
    add('Cuota de autónomos',-(S.autM<=12?80:r<670?205:r<1700?300:r<3600?390:530))}
  // --- préstamos ---
  for(const l of S.loans){const i=l.bal*l.r/12;const c=Math.min(l.cuota,l.bal+i);l.bal=l.bal+i-c;add(l.house?'Hipoteca':'Préstamos',-c)}
  S.loans=S.loans.filter(l=>l.bal>1);
  // --- mercado ---
  economiaMes();
  if(S.month%3===0){let d=0;for(const x of ACT)if(x.div&&S.inv[x.id])d+=S.inv[x.id].q*S.prices[x.id]*x.div/4;add('Dividendos de tus acciones',d*.81)}
  add('Intereses de la cuenta remunerada',S.ahorro*Math.max(0,S.tipo-.6)/100/12*.81);
  if(S.money<0)add('Intereses de los números rojos',S.money*.012);
  for(const o of S.own){const it=SHOP[o.id];if(it.model==='house')o.val*=S.hpiStep;else{const [mu,sg]=MODELOS[it.model];o.val=Math.max(0,o.val*Math.exp(mu/12+sg/Math.sqrt(12)*gauss()))}}
  // --- salud ---
  saludMes(add);
  // --- aplicar dinero ---
  let tot=0;for(const k in L){S.money+=L[k];tot+=L[k]}
  const T=S.turn;for(const k in L)T.L[k]=(T.L[k]||0)+L[k];T.tot+=tot;
  // --- estadísticas que cambian solas ---
  st.forma+=((70-Math.max(0,a-30)*.6+(S.ras.includes('atleta')?15:0))-st.forma)*.01+gauss()*.3;
  if(j&&j.kind!=='fame'&&/omercial|endedor|gente|ventas/.test(j.n))st.carisma+=.06;
  if(S.emp.some(b=>!b.cerrada))st.olfato+=.08;
  if(a>72)st.int-=.06;
  if(j&&S.job&&j.kind==='fame')fameMes(j);else S.fama=Math.max(0,S.fama-.3);
  for(const k in st)st[k]=clamp(st[k],0,100);
  // --- familia, cosas pendientes y sucesos ---
  for(const p of S.pend.filter(p=>p.t<=S.t))pendiente(p);S.pend=S.pend.filter(p=>p.t>S.t);
  if(S.month===8)S.padres.forEach(p=>{if(p.vivo)p.age++});
  if(S.month===0)padresMueren();
  if(S.ageM%12===0&&a===18)log('Cumples 18 años: ya puedes trabajar a jornada completa, abrir una empresa y pedir préstamos.');
  if(S.month===11&&S.lotN&&a>=18)loteria();
  if(newYear)cierreAnual(add);
  if(rnd()<.1)suceso();
  if(S.money<-30000&&netWorth()<0)quiebra();
  muerte();
}

// ---------------- economía y mercados ----------------
function economiaMes(){
  const prev=S.eco;S.ecoM++;
  if(S.eco===1){if(rnd()<.0085)S.eco=0;else if(rnd()<.02)S.eco=2}
  else if(S.eco===2){if(rnd()<.025)S.eco=1;else if(rnd()<.006)S.eco=0}
  else if(rnd()<.06&&S.ecoM>8)S.eco=1;
  if(S.eco!==prev){S.ecoM=0;
    if(S.eco===0){log('Estalla una crisis económica: las bolsas se desploman y suben los despidos.','eco');toast('Crisis económica');
      for(const x of ACT)if(x.rho>.3)S.prices[x.id]*=Math.exp(-x.rho*unif(.12,.32)*(x.vol/.2));}
    else if(S.eco===2)log('La economía crece con fuerza: más consumo y más empleo.','eco');
    else if(prev===0)log('Se termina la recesión. La economía vuelve a crecer.','eco')}
  // tipos de interés del BCE
  if(rnd()<.035){const obj=[.75,2,3.25][S.eco];if(Math.abs(obj-S.tipo)>.2){S.tipo=+(S.tipo+(obj>S.tipo?.25:-.25)).toFixed(2);log(`El Banco Central Europeo ${obj>S.tipo?'sube':'baja'} los tipos de interés al ${NF2.format(S.tipo)} %.`,'eco')}}
  const m=gauss()+[-.55,0,.25][S.eco];
  for(const x of ACT){const z=x.rho*m+Math.sqrt(1-x.rho*x.rho)*gauss();let p=S.prices[x.id]*Math.exp(x.mu/12-x.vol*x.vol/24+x.vol/Math.sqrt(12)*z);
    if(x.id==='doge'&&rnd()<.02)p*=unif(2,6);if(x.id==='letras')p=S.prices[x.id]*(1+S.tipo/100/12);
    S.prices[x.id]=Math.max(p,1e-6);const h=S.hist[x.id];h.push(S.prices[x.id]);if(h.length>121)h.shift()}
  S.hpiStep=Math.exp([-.01,.003,.006][S.eco]+.012*gauss());S.hpi*=S.hpiStep}

// ---------------- salud ----------------
function saludTarget(){const a=S.ageM/12;let t=S.base-(a<30?0:(a-30)*.55+Math.max(0,a-65)*.7)-S.cron+LIFE[S.life].s+(S.st.forma-50)/12;
  for(const e of S.enf)t-=ENF[e.id].hit*(e.fase==='espera'?.7:.3);return clamp(t,3,100)}
function saludMes(add){const st=S.st,a=S.ageM/12;
  st.salud+=(saludTarget()-st.salud)*.08+gauss()*.4;
  // enfermedades nuevas
  for(const d of Object.values(ENF)){if(a<d.min||(d.sex&&d.sex!==S.sex)||S.enf.some(e=>e.id===d.id)||(S.cronicas||[]).includes(d.id))continue;
    if(d.id==='accidente'&&!has('car'))continue;
    let p=d.p*(d.edad?Math.exp(.075*(a-50)):1)*(S.risk[d.grp]||1);
    if(d.id==='burnout'&&(S.dedW===2||S.emp.filter(b=>!b.gerente&&!b.cerrada).length>1))p*=2.5;
    if(rnd()<p/12){diagnostico(d);break}}
  // enfermedades en curso
  for(const e of S.enf.slice()){if(e.pend)continue;e.m++;if(--e.left<=0)tratamiento(e)}
  S.baja=S.t<(S.bajaHasta||0)||S.enf.some(e=>ENF[e.id].baja)?1:0;
  if(S.cronCost)add('Tratamientos médicos privados',-S.cronCost/12)}
function opcionesTto(d){const o=[];const seg=S.seguro;
  if(d.pub[1]>0)o.push({k:'pub',t:d.pub[0]?`Sanidad pública (${d.pub[0]} meses de espera)`:'Sanidad pública',c:0,m:d.pub[0],p:d.pub[1]});
  if(d.priv){const c=seg?Math.round(d.priv[0]*.1):d.priv[0];o.push({k:'priv',t:`Hospital privado · ${eur(c)}${seg?' con tu seguro':''}`,c,m:d.priv[1],p:d.priv[2]})}
  if(d.ext)o.push({k:'ext',t:`Tratamiento en ${d.ext[2]} · ${eur(d.ext[0])}`,c:d.ext[0],m:1,p:d.ext[1]});
  return o}
function diagnostico(d){const e={id:d.id,m:0,fase:'espera',left:0,wait:0,p:0,pend:1};S.st.salud-=d.hit*.5;
  log('Te diagnostican: '+d.n.toLowerCase()+'.','salud');
  if(d.pub[1]===0){if(!S.cronicas)S.cronicas=[];S.cronicas.push(d.id);S.cron+=d.sec;
    ask('Te diagnostican '+d.n.toLowerCase(),'Es una enfermedad crónica: no se cura, pero con tratamiento se puede llevar. Tu salud de base baja un poco para siempre.',[{t:'Entendido',pri:1}]);return}
  const ops=opcionesTto(d),ok=ops.filter(o=>!o.c||o.c<=S.money),no=ops.filter(o=>o.c&&o.c>S.money);
  const txt=`${d.urg?'Es urgente. ':''}${ops.map(o=>o.t+': '+Math.round(o.p*100)+' % de curarte'+(o.m?' · empiezas en '+o.m+' mes'+(o.m>1?'es':''):'')).join('\n')}${no.length?'\n\nNo tienes dinero para: '+no.map(o=>o.t.split(' ·')[0].toLowerCase()).join(', ')+'.':''}${d.baja?'\nEstarás de baja unos '+d.baja+' meses.':''}`;
  S.enf.push(e);
  const go=o=>()=>{e.pend=0;S.money-=o.c;e.via=o.k;e.p=o.p;e.left=o.m||0;e.wait=o.m||0;if(o.c)log(`Pagas ${eur(o.c)} por tu tratamiento de ${d.n.toLowerCase()}.`,'salud');if(!e.left)tratamiento(e)};
  if(ok.length===1&&d.urg){go(ok[0])();ask(d.n,txt+'\n\nTe atienden de inmediato.',[{t:'Vale',pri:1}]);return}
  ask(d.n,txt,ok.map((o,i)=>({t:o.t,pri:i===ok.length-1,fn:go(o)})))}
function tratamiento(e){const d=ENF[e.id];S.enf=S.enf.filter(x=>x!==e);if(['apendicitis','cataratas','cadera'].includes(d.id)){if(!S.cronicas)S.cronicas=[];S.cronicas.push(d.id)}if(d.baja)S.bajaHasta=Math.max(S.bajaHasta||0,S.t+d.baja);
  if(rnd()<e.p){S.st.salud+=d.hit*.4;log('Te curas de '+d.n.toLowerCase()+'.','salud');toast('Te has curado')}
  else if(d.fallo==='muerte'&&rnd()<.55){S.causa=d.n.toLowerCase();die()}
  else{S.cron+=d.sec;if(d.fallo==='cronica'){if(!S.cronicas)S.cronicas=[];S.cronicas.push(d.id)}
    log(`El tratamiento de ${d.n.toLowerCase()} no sale del todo bien: te quedan secuelas.`,'salud');
    ask(d.n,'El tratamiento no ha salido del todo bien. Te quedan secuelas y tu salud de base baja para siempre.',[{t:'Seguir adelante',pri:1}])}}
function muerte(){if(UI.dead)return;const a=S.ageM/12;let q=a<30?.0004:.00035*Math.exp(.095*(a-30));q*=Math.pow(2,(65-S.st.salud)/20)*S.mort;
  if(S.st.salud<=1||rnd()<q/12){S.causa=S.causa||(a>75?'causas naturales':'un problema de salud');die()}}

// ---------------- estudios ----------------
function studyMonth(add){const s=S.study,st=ST[s.id];s.left--;s.done++;
  if(s.costM)add('Matrícula y estudios',-(S.home==='padres'&&age()<18?0:s.costM));if(s.pay)add(st.kind==='res'?'Sueldo de residente':'Sueldo de formación',s.pay);
  if(st.kind==='res'){S.cotiz++;S.cotSum+=2600}
  S.st.int+=[.12,.3,.5][S.dedS]*(st.kind==='res'?.5:1);
  if(st.kind!=='res'&&(s.done%12===0||s.left<=0)){
    const p=clamp(.9-(st.dif||.2)*.6+(S.st.int-50)/120+(S.st.disc-50)/150+[-.2,0,.08][S.dedS]-(s.mode==='dist'?.08:0)-(fullTime()?.08:0)-(S.baja?.15:0)-(S.ras.includes('dislexia')?.05:0),.12,.98);
    if(rnd()<p){s.notas.push(+clamp(5+(S.st.int-40)/12+(S.dedS-1)+(S.st.disc-50)/40+gauss()*.8,5,10).toFixed(2));if(s.left>0)log('Apruebas el curso de '+st.n+'.')}
    else{s.left+=12;log('Suspendes y repites curso de '+st.n+'.')}}
  if(s.left<=0)finishStudy()}
function finishStudy(){const s=S.study,st=ST[s.id];S.study=null;
  const nota=s.notas.length?s.notas.reduce((a,b)=>a+b,0)/s.notas.length:7;
  if(st.kind==='res'){S.tit[st.title]={nota:7};log('Terminas la '+st.n.toLowerCase()+'.');setJob(st.job);
    ask(sexo('¡Ya eres especialista!','¡Ya eres especialista!'),'Has terminado la residencia. Ya trabajas como '+lc(G(JOBS[st.job].n))+'.',[{t:'Genial',pri:1}]);return}
  S.tit[st.id]={nota:+nota.toFixed(2)};log('Terminas '+st.n+' con un '+NF2.format(nota)+'.');
  if(st.kind==='bach'){S.ramas=st.ramas;pau(true);return}
  if(st.kind==='gs'){const n=clamp(nota+clamp((S.st.int-45)/15+gauss()*.5,0,2),5,12);if(S.notaAcceso==null||n>S.notaAcceso){S.notaAcceso=+n.toFixed(2);S.ramas=Object.keys(RAMAS)}}
  ask('Título conseguido',`Terminas ${st.n} con una media de ${NF2.format(nota)}. En Trabajo tienes los empleos que ahora puedes pedir${st.kind==='gs'?'. También puedes entrar en la universidad con tu nota del Grado Superior ('+NF2.format(S.notaAcceso)+')':''}.`,[{t:'Ver trabajos',fn:()=>show('trabajo')},{t:'Ver estudios',pri:1,fn:()=>{UI.est={};show('estudios')}}])}
function pau(first){const bm=S.tit[Object.keys(S.tit).find(t=>t.startsWith('bach_'))].nota;
  const gen=clamp(3.5+S.st.int/16+(S.dedS-1)*.8+(S.st.disc-50)/60+gauss()*.9,0,10),esp=clamp((S.st.int-45)/12+(S.dedS-1)*.5+gauss()*.6,0,4);
  const base=.6*bm+.4*gen;S.cool.pau=S.t+6;
  if(gen<4||base<5){log('Suspendes la PAU.');ask('Suspendes la PAU',`Sacas un ${NF2.format(gen)} en la fase general. Puedes volver a presentarte desde Estudios.`,[{t:'Vaya',pri:1}]);return}
  const n=+(base+esp).toFixed(3),better=S.notaAcceso==null||n>S.notaAcceso;if(better)S.notaAcceso=n;
  log('Haces la PAU: nota de acceso '+NF2.format(n)+'.');
  ask(first?'Resultado de la PAU':'Nueva nota de la PAU',`Media de Bachillerato: ${NF2.format(bm)} · fase general: ${NF2.format(gen)} · fase específica: +${NF2.format(esp)}.\nTu nota de acceso es ${NF2.format(n)} sobre 14${better?'':' (te quedas con la anterior, que era mejor)'}.`,[{t:'Elegir carrera',pri:1,fn:()=>{UI.est={cat:'uni'};show('estudios')}}])}
function courseMonth(){const c=S.curso,st=ST[c.id];if(--c.left>0)return;
  if(['carnetB','carnetA2','carnetC'].includes(c.id)&&rnd()>.55+S.st.int/250){c.left=1;S.money-=150;log('Suspendes el práctico de '+st.n+' y vuelves a presentarte (150 €).');return}
  S.curso=null;S.tit[c.id]={nota:7};log('Consigues: '+st.n+'.');
  if(c.id==='acceso25'){const n=+clamp(5+(S.st.int-50)/10+gauss(),5,10).toFixed(2);if(S.notaAcceso==null||n>S.notaAcceso)S.notaAcceso=n;S.ramas=Object.keys(RAMAS);log('Nota de acceso para mayores de 25: '+NF2.format(n)+'.')}}
function enroll(id,mode,priv){const st=ST[id],a=age();
  if(!hasReq(st.req))return toast('No cumples los requisitos');
  if(st.course){if(S.curso)return toast('Ya estás haciendo un curso');if(S.tit[id])return toast('Ya lo tienes');
    if(S.money<st.cost)return toast('No tienes dinero suficiente');S.money-=st.cost;S.curso={id,left:st.months};log('Empiezas: '+st.n+'.');return render()}
  if(S.study)return toast('Ya estás estudiando algo. Termínalo o déjalo antes.');
  if(S.tit[id])return toast('Ya tienes este título');
  if(mode==='dist'&&a<18)return toast('A distancia solo a partir de los 18 años');
  if(mode==='pres'&&fullTime())return toast('Con un trabajo a jornada completa solo puedes estudiar a distancia');
  let costM=0;
  if(st.kind==='grado'){const ef=notaEf(st);if(priv){if(id==='grado_agm')return toast('La academia militar solo es pública');if(S.notaAcceso<5)return toast('Necesitas al menos un 5 de nota de acceso');costM=(st.rama==='sal'&&st.corte>12?20000:9500)/12}
    else{if(ef<st.corte)return toast('Tu nota ('+NF2.format(ef)+') no llega a la de corte ('+NF2.format(st.corte)+')');costM=1300/12}}
  else if(st.kind==='master')costM=st.cost/st.months;else costM=(st.costY||0)/12;
  S.study={id,mode,left:Math.round(st.months*(mode==='dist'?1.5:1)),done:0,notas:[],priv:!!priv,costM,pay:st.pay||0};
  log('Empiezas '+st.n+(mode==='dist'?' a distancia':'')+(priv?' en una universidad privada':'')+'.');toast('Matrícula hecha');render()}
const notaEf=st=>S.notaAcceso==null?0:S.notaAcceso-(S.ramas.includes(st.rama)?0:1.5);

// ---------------- trabajo ----------------
function setJob(id){S.job={id,m:0,rank:0,perf:50,lastFame:0,luck:gauss()*.25};S.paro=null;S.retired=false;S.pension=0}
function chance(j){if(j.kind==='fame')return 1;let p=j.comp+(S.st.int-50)/250+Math.min(.15,S.expM/12*.02)+(S.tit.ingB2?.04:0)+(S.tit.ingC1?.04:0)+(S.st.carisma-50)/250;
  const t=j.from&&S.tit[j.from];if(t&&t.nota)p+=(t.nota-7)*.04;if(age()>55)p-=.2;if(S.eco===0)p-=.1;return clamp(p,.02,.95)}
function apply(id){const j=JOBS[id];if(!hasReq(j.req))return toast('No cumples los requisitos');
  if(S.cool['ap_'+id]>S.t)return toast('Ya lo has intentado este año');
  if(S.study&&S.study.mode==='pres'&&!j.pt&&j.kind!=='fame')return toast('Estudiando presencial solo puedes trabajar a media jornada');
  if(S.study&&ST[S.study.id].kind==='res')return toast('Durante la residencia no puedes tener otro trabajo');
  if(j.kind==='fame'&&age()>j.maxAge)return toast('Ya es tarde para empezar en esto');
  S.cool['ap_'+id]=S.t+12;
  if(rnd()<chance(j)){setJob(id);const n=lc(G(j.n));log((j.kind==='fame'?'Empiezas tu carrera como ':'Te contratan como ')+n+'.');
    ask(j.kind==='fame'?'A por ello':'Te han contratado',j.kind==='fame'?'Lo que ganes dependerá de tu fama. Al principio casi nada.':`Empiezas como ${n}: ${eur(jobGross())} brutos al año, ${eur(netAnnual(jobGross())/12)} netos al mes${j.v?' (con comisiones; varía mucho de un año a otro)':''}.`,[{t:'Perfecto',pri:1}])}
  else{toast('No te han cogido. Podrás volver a intentarlo el año que viene');log('No te cogen como '+lc(G(j.n))+'.')}render()}
function tryPromote(asked){const r=RANKS[S.job.rank+1];if(!r)return asked&&toast('Ya estás en lo más alto');
  const ok=S.job.m/12>=r.y&&S.job.perf>=r.p;
  if(ok&&rnd()<(asked?.7:.6)){S.job.rank++;log('Te ascienden: '+r.n.toLowerCase()+' ('+eur(jobGross())+' brutos al año).');toast('Ascenso')}
  else if(asked){S.job.perf-=3;toast(ok?'Esta vez no ha podido ser':'Te faltan '+(S.job.m/12<r.y?'años de experiencia':'resultados'))}}
function fire(msg){if(S.cotRun>=12){const m=Math.min(24,Math.floor(S.cotRun/3));S.paro={left:m,amt:Math.min(1575,netAnnual(jobGross())/12*.7)};S.cotRun=0;msg+=' Cobrarás el paro '+m+' meses.'}
  S.job=null;log(msg);ask('Sin trabajo',msg,[{t:'Vale',pri:1}])}
function retire(){const y=S.cotiz/12;if(age()<63)return;const base=S.cotiz?S.cotSum/S.cotiz*12:0;
  let p=y<15?7900:Math.min(45000,Math.max(11000,base*Math.min(1,.5+(y-15)/(36.5-15)*.5)*(age()<67?.85:1)));
  S.job=null;S.retired=true;S.pension=p;log('Te jubilas con una pensión de '+eur(p)+' brutos al año.');
  ask(sexo('Jubilado','Jubilada'),`Has cotizado ${NF1.format(y)} años. Tu pensión es de ${eur(netAnnual(p)/12)} netos al mes.`,[{t:'Vale',pri:1}])}
function startOpo(id){const o=OPO[id];if(!hasReq(o.req))return toast('No cumples los requisitos');if(S.opo)return toast('Ya estás preparando una oposición');
  if(S.study&&ST[S.study.id].kind==='res')return toast('Termina antes la residencia');
  S.opo={id,left:o.prep,att:0};log('Empiezas a preparar: '+G(o.n)+'.');render()}
function opoExam(){const o=OPO[S.opo.id];
  if(o.res==='mir'){S.mirPct=clamp(.5+(S.st.int-60)/60+(S.dedS-1)*.12+(S.st.disc-50)/200+gauss()*.18,0,.995);S.opo=null;log('Haces el MIR: quedas por delante del '+Math.round(S.mirPct*100)+' % de aspirantes.');
    ask('Resultado del MIR',`Quedas por delante del ${Math.round(S.mirPct*100)} % de aspirantes. Elige especialidad en Trabajo.`,[{t:'Elegir especialidad',pri:1,fn:()=>show('trabajo')}]);return}
  const p=Math.min(.9,o.p*(.5+S.st.int/100)*(.7+S.st.disc/170)*[.5,1,1.4][S.dedS]*(fullTime()?.55:1)*(1+.3*S.opo.att));
  if(rnd()<p){S.opo=null;if(o.res){S.study={id:'res_'+o.id,mode:'pres',left:ST['res_'+o.id].months,done:0,notas:[],costM:0,pay:1900};S.job=null}
    else{S.tit['opo_'+o.id]={nota:7};setJob('op_'+o.id)}
    log('Apruebas la oposición: '+G(o.n)+'.');ask('Has aprobado',o.res?'Empiezas la residencia.':`Ya tienes plaza fija como ${lc(G(o.n))}: ${eur(o.sal)} brutos al año.`,[{t:'Por fin',pri:1}])}
  else{S.opo.att++;S.opo.left=12;log('Suspendes la oposición: '+G(o.n)+'.');
    ask('No has aprobado','Esta vez no ha podido ser. ¿Sigues preparándola para la próxima convocatoria?',[{t:'Dejarla',fn:()=>{S.opo=null}},{t:'Seguir',pri:1}])}}
function chooseMir(id){const r=MIR.find(x=>x[0]===id);if(!r||S.mirPct<r[2])return;S.mirPct=null;S.job=null;
  S.study={id:'res_mir_'+id,mode:'pres',left:r[3]*12,done:0,notas:[],costM:0,pay:1950};log('Empiezas la residencia de '+r[1]+'.');render()}
function fameMes(j){const k=j.stat==='inteligencia'?'int':j.stat;const stv=k==='forma'?(S.st.forma+S.st.disc)/2:S.st[k];
  let d=(stv/100-.35)*1.4+[-.5,.4,1][S.dedW]+gauss()*1.3+(j.help&&S.tit[j.help]?.5:0)+(S.st.disc-50)/100;
  if(S.fama>60)d-=(S.fama-60)/40;
  if(['fa_futbolista','fa_tenista','fa_ciclista','fa_esports','fa_modelo'].includes(j.id)&&age()>30)d-=1.2;
  if(rnd()<.012){d+=rint(8,15);log('Te haces viral y tu fama se dispara.')}
  S.fama=clamp(S.fama+d,0,100)}

// ================================================================
//  EMPRESAS
// ================================================================
const UNIT_INV=(b,s)=>s.inv*(.7+.3*CIUDADES[b.city][1]);
function nuevaEmpresa(sec,nombre,forma,conPrest){const s=SEC[sec];
  const cf=costeFundar(s,forma),prest=conPrest?cf.prest:0,propio=cf.tot-prest;
  if(S.money<propio)return toast('Necesitas '+eur(propio));
  S.money-=propio;
  const b={u:S.uid++,sec,nombre,city:S.city,forma,fund:S.year,m:0,units:1,ua:[0],caja:cf.tot-cf.inv-(forma==='sl'?700:0),
    rep:45+rint(0,10),precio:1,mkt:s.st?0:1,gerente:false,sueldo:0,pct:1,hist:[],cur:blankPL(),e12:[],shock:0,invertido:propio,deuda:[],alerta:0,loss:0};
  if(prest)b.deuda.push({bal:prest,r:(S.tipo+3.5)/100,cuota:pmt(prest,(S.tipo+3.5)/100/12,84),aval:1});
  if(s.st)Object.assign(b,{arr:0,team:0,g:unif(.03,.11),prod:clamp(30+(S.st.int-50)*.4+(S.st.olfato-50)*.5+gauss()*12,5,95),launch:rint(5,12),stage:0,val:0,rondaCool:0});
  if(forma==='aut'){S.money+=b.caja;b.caja=0}
  S.emp.push(b);log(`Fundas ${b.nombre} (${s.n.toLowerCase()}) en ${CIUDADES[b.city][0]}${forma==='sl'?' como sociedad limitada':' como autónomo'}${prest?', con un préstamo de '+eur(prest):''}.`,'emp');
  UI.neg={u:b.u};toast('Empresa creada');show('negocios')}
function costeFundar(s,forma){const inv=s.inv*(.7+.3*city()[1]);const colchon=s.st?s.fijos/2:((s.emp*s.sal*1.32+s.fijos)/12*3);
  const tot=inv+colchon+(forma==='sl'?700:0);const prest=s.own||s.st?0:Math.min(tot*.6,Math.max(0,monthlyNet()*12*4+Math.max(0,netWorth())*.5));
  return {inv,colchon,tot,prest:Math.floor(prest/1000)*1000}}
const blankPL=()=>({ventas:0,cv:0,pers:0,fijos:0,mkt:0,ger:0,sue:0,int:0,n:0});
function sinDueno(){return S.emp.filter(b=>!b.cerrada&&!b.gerente)}
function empresasMes(add){
  const libres=sinDueno();const ocupado=fullTime()||(S.study&&S.study.mode==='pres')||S.opo;
  for(const b of S.emp){if(b.cerrada)continue;const s=SEC[b.sec],C=CIUDADES[b.city],P=b.cur;b.m++;P.n=(P.n||0)+1;b.ua=b.ua.map(x=>x+1);
    // quién la dirige: tú (si tienes tiempo) o un gerente
    let dueno=1;if(!b.gerente){const i=libres.indexOf(b);if(s.own)dueno=ocupado?.35:i>0?.5:1;else dueno=(ocupado?.72:1)*(1-.12*Math.max(0,i))}
    if(S.baja&&!b.gerente)dueno*=.75;
    const skill=1+(S.st.olfato-50)/250+(S.st.carisma-50)/500+(b.gerente?.02:0);
    const eco=1+[-.13,0,.07][S.eco]*s.ciclo;
    b.shock=b.shock*.92+gauss()*s.vol*.1;
    let ventas,cv,pers,fijos;
    if(s.st){ventas=startupMes(b,s,eco,dueno);cv=ventas*(1-s.mg);pers=b.team*s.sal*1.32/12*C[2];fijos=s.fijos/12*(1+b.team/10)}
    else{const ramp=b.ua.reduce((t,x)=>t+Math.min(1,.65+x/18*.35),0),scale=1+Math.min(.15,.01*(b.units-1));
      const pv=[1.18,1,.78+b.rep/450][b.precio],mk=[.9,1,1.08,1.15][b.mkt],rep=.7+b.rep/166;
      ventas=s.ventas/12*ramp*scale*C[3]*eco*dueno*skill*pv*mk*rep*Math.exp(b.shock)*(1-(b.bajon||0));
      if(b.bajon)b.bajon=Math.max(0,b.bajon-.02);
      cv=ventas*(1-clamp(s.mg+[-.07,0,.08][b.precio],.05,.98));
      pers=b.units*s.emp*s.sal*1.32/12*C[2];
      fijos=b.units*s.fijos/12*(.55+.45*C[1])*(1-Math.min(.2,.02*(b.units-1)));
      b.rep=clamp(b.rep+[-.25,0,.25,.5][b.mkt]+(b.gerente?.05:0)+[.05,0,-.05][b.precio]+gauss()*.6-(dueno<.6?.3:0),5,100)}
    const mkt=ventas*[0,.02,.05,.1][b.mkt],ger=b.gerente?gerenteCoste(b)/12:0,sue=b.forma==='sl'?b.sueldo:0;
    const e=ventas-cv-pers-fijos-mkt-ger-sue;
    P.ventas+=ventas;P.cv+=cv;P.pers+=pers;P.fijos+=fijos;P.mkt+=mkt;P.ger+=ger;P.sue+=sue;
    b.e12.push(e);if(b.e12.length>12)b.e12.shift();
    let flujo=e,int=0;for(const l of b.deuda){const i=l.bal*l.r/12,c=Math.min(l.cuota,l.bal+i);l.bal=l.bal+i-c;int+=i;flujo-=c}b.deuda=b.deuda.filter(l=>l.bal>1);P.int+=int;
    b.caja+=flujo;
    if(b.forma==='aut'){add('Lo que ganas con tus negocios',b.caja);S.yr.aut+=e-int;b.caja=0}
    else if(b.caja<0&&!b.alerta){b.alerta=1;sinCaja(b)}
    if(b.caja>0)b.alerta=0}}
const gerenteCoste=b=>{const s=SEC[b.sec];return Math.max(34000,(s.st?b.arr:s.ventas*b.units)*.02)*1.32*CIUDADES[b.city][2]};
function startupMes(b,s,eco,dueno){
  if(b.m<b.launch)return 0;
  if(b.m===b.launch){b.arr=unif(6000,40000)*(.6+b.prod/100);log(`${b.nombre} lanza su producto. Primeros clientes.`,'emp')}
  const teamF=.55+.45*Math.log10(b.team+1)/Math.log10(30);
  const g=b.g*(.5+b.prod/100)*teamF*eco*dueno*(1+(S.st.olfato-50)/200)+gauss()*.035;
  b.arr=Math.max(0,b.arr*(1+g));b.g*=.993;b.prod=clamp(b.prod+(b.team>5?.15:.05)+gauss()*.3,1,100);
  return b.arr/12}
function valorEmpresa(b){const s=SEC[b.sec];if(b.cerrada)return 0;const deuda=b.deuda.reduce((t,l)=>t+l.bal,0);
  if(s.st){const v=Math.max(b.val*.8,b.arr*(3+Math.max(0,b.g)*60));return v+b.caja-deuda}
  const e=b.e12.reduce((a,c)=>a+c,0)*(12/Math.max(1,b.e12.length));
  const ev=Math.max(b.units*s.inv*.3,e*s.mult*(.8+b.rep/250)*[.75,1,1.1][S.eco]);return ev+b.caja-deuda}
function sinCaja(b){const falta=Math.ceil(-b.caja/1000)*1000+5000;
  ask(`${b.nombre} no tiene dinero`,`La empresa no puede pagar nóminas y proveedores. Le faltan ${eur(-b.caja)}.\nPuedes meter dinero tuyo o presentar concurso de acreedores (la empresa se cierra${b.deuda.some(l=>l.aval)?'; los préstamos que avalaste pasan a ser tuyos':''}).`,
    [{t:'Concurso de acreedores',fn:()=>cerrarEmpresa(b,true)},{t:`Meter ${eur(falta)}`,pri:1,fn:()=>{if(S.money<falta){toast('No tienes tanto dinero');cerrarEmpresa(b,true);return}S.money-=falta;b.caja+=falta;b.invertido+=falta;b.alerta=0;log(`Metes ${eur(falta)} en ${b.nombre} para salvarla.`,'emp')}}])}
function cerrarEmpresa(b,concurso){const s=SEC[b.sec];b.cerrada=S.year;
  const activos=s.st?0:b.units*UNIT_INV(b,s)*.2,deuda=b.deuda.reduce((t,l)=>t+l.bal,0),aval=b.deuda.filter(l=>l.aval).reduce((t,l)=>t+l.bal,0);
  let neto=b.caja+activos-deuda;
  if(neto>0){S.money+=neto*b.pct;log(`Cierras ${b.nombre}. Después de pagar todo te quedan ${eur(neto*b.pct)}.`,'emp')}
  else{if(aval>0&&(neto<0)){const t=Math.min(aval,-neto);S.loans.push({n:'Préstamo avalado de '+b.nombre,bal:t,r:.065,cuota:pmt(t,.065/12,60)});log(`${b.nombre} cierra en concurso de acreedores. Te toca pagar ${eur(t)} de préstamos que avalaste.`,'emp')}
    else log(`${b.nombre} cierra${concurso?' en concurso de acreedores':''}.`,'emp');if(b.forma==='aut'&&neto<0)S.money+=neto}
  b.caja=0;b.deuda=[];if(UI.neg.u===b.u)UI.neg={}}
function venderEmpresa(b,precio,txt){const s=SEC[b.sec];const mio=precio*b.pct,gan=Math.max(0,mio-b.invertido),tax=ahorroTax(gan);
  S.money+=mio-tax;b.cerrada=S.year;b.vendida=mio;log(`Vendes ${b.nombre} por ${eur(precio)}. Tu parte: ${eur(mio)} (pagas ${eur(tax)} de impuestos).`,'emp');
  if(mio>=1e6)ask(txt||'Venta cerrada',`Tu parte de la venta de ${b.nombre}: ${eur(mio)}. Hacienda se queda ${eur(tax)}.`,[{t:'Vale',pri:1}]);if(UI.neg.u===b.u)UI.neg={}}
function ronda(b){const s=SEC[b.sec];const st=b.stage;
  const R=[['presemilla',150000,450000,.1,.2,b=>b.m>=b.launch-2],['semilla',700000,2500000,.12,.22,b=>b.arr>=120000],['Serie A',5e6,15e6,.15,.25,b=>b.arr>=1e6],['Serie B',2e7,5e7,.15,.22,b=>b.arr>=5e6],['Serie C',6e7,1.5e8,.12,.2,b=>b.arr>=1.5e7]][st];
  if(!R)return toast('Ya no hacen falta más rondas: busca un comprador');
  if(b.rondaCool>b.m)return toast('Los inversores te piden esperar unos meses');
  if(!R[5](b))return toast(st===0?'Primero necesitas el producto casi listo':'Necesitas más ventas: '+eur([0,120000,1e6,5e6,1.5e7][st])+' al año');
  b.rondaCool=b.m+6;
  const p=clamp(.3+(S.st.carisma-50)/150+(S.st.olfato-50)/200+(b.g-.04)*4+(b.prod-50)/200+[-.2,0,.1][S.eco],.05,.85);
  if(rnd()<p){const amt=Math.round(unif(R[1],R[2])/10000)*10000,dil=unif(R[3],R[4]);const post=amt/dil;
    b.pct*=1-dil;b.caja+=amt;b.val=post;b.stage++;b.team=Math.max(b.team,Math.round(amt/(s.sal*1.32)/1.6));
    log(`${b.nombre} cierra una ronda ${R[0]}: ${eur(amt)} con una valoración de ${eur(post)}. Te quedas con el ${NF1.format(b.pct*100)} %.`,'emp');
    ask('Ronda cerrada',`Los inversores ponen ${eur(amt)} a cambio del ${NF1.format(dil*100)} % de ${b.nombre}. La empresa vale ahora ${eur(post)} y tú tienes el ${NF1.format(b.pct*100)} %. El equipo crece a ${b.team} personas.`,[{t:'Vale',pri:1}])}
  else{log(`Los inversores rechazan entrar en ${b.nombre}.`,'emp');toast('Los inversores dicen que no. Inténtalo dentro de 6 meses')}}
function cierreAnual(add){const y=S.year-1;
  for(const b of S.emp){if(b.cerrada)continue;const P=b.cur,s=SEC[b.sec];
    const e=P.ventas-P.cv-P.pers-P.fijos-P.mkt-P.ger-P.sue;let bai=e-P.int,is=0;
    if(b.forma==='sl'){let base=bai-b.loss;if(base>0){is=base*(b.fund>=y-1?.15:.25);b.loss=0}else{b.loss=Math.max(0,-base)}b.caja-=is}
    b.hist.push({y,ventas:P.ventas,ebitda:e,bn:bai-is,is});if(b.hist.length>30)b.hist.shift();b.last={...P,e,bai,is};b.cur=blankPL()}
  if(S.yr.aut){const g=S.yr.gross+adminGross();const t=Math.max(0,irpf(Math.max(0,g+S.yr.aut)*.93)-irpf(g*.93));
    if(S.yr.aut>0&&t>0){add('Declaración de la renta (tus negocios)',-t);log(`Declaración de la renta de ${y}: te sale a pagar ${eur(t)} por lo que ganaste con tus negocios.`)}}
  else if(S.yr.gross>14000&&rnd()<.6){const d=rint(150,900);add('Devolución de Hacienda',d);log(`Hacienda te devuelve ${eur(d)} en la renta de ${y}.`)}
  S.yr={aut:0,gross:0};if(S.job)S.job.luck=gauss()*.25}

// ---------------- familia ----------------
function padresMueren(){for(const p of S.padres){if(!p.vivo)continue;const q=.00045*Math.exp(.095*(p.age-30))*1.1;
  if(rnd()<q){p.vivo=false;p.muere=S.year;const C=CLASES[S.cls];const tot=unif(C[5][0],C[5][1])*(S.padres.some(x=>x.vivo)?.5:1);
    const parte=tot/(1+S.hermanos)*(S.padres.some(x=>x.vivo)?.5:1),imp=parte>1e6?parte*.12:parte*.04;const net=Math.max(0,parte-imp);
    S.money+=net;S.heredado+=net;
    log(`Muere tu ${p.rol.toLowerCase()} a los ${p.age} años.${net>0?' Heredas '+eur(net)+' después del impuesto de sucesiones.':''}`,'fam');
    ask(`Muere tu ${p.rol.toLowerCase()}`,`Tu ${p.rol.toLowerCase()}, que trabajó como ${lc(gtx(p.job,p.sex))}, muere a los ${p.age} años.${net>0?`\n\nTu parte de la herencia${S.hermanos?' (sois '+(S.hermanos+1)+' hermanos)':''}: ${eur(net)}, ya descontado el impuesto de sucesiones.`:'\n\nNo deja patrimonio que heredar.'}`,[{t:'Seguir',pri:1}])}}}
function pedirFamilia(){if(S.cool.familia>S.t)return toast('Hace poco que les pediste. Espera unos años');if(!S.padres.some(p=>p.vivo))return toast('Tus padres ya no están');
  S.cool.familia=S.t+60;const C=CLASES[S.cls];const p=[.35,.6,.75,.85,.95][S.cls];
  if(rnd()<p){const x=Math.round(unif(C[6][0],C[6][1])/100)*100;if(x<=0){toast('Tu familia no puede ayudarte con dinero');return}
    S.money+=x;log(`Tu familia te deja ${eur(x)} para empezar.`,'fam');ask('Tu familia te ayuda',`Te dejan ${eur(x)}. No te piden intereses, pero confían en que les salga bien.`,[{t:'Gracias',pri:1}])}
  else{log('Pides dinero a tu familia y te dicen que no.','fam');toast('Tu familia te dice que ahora no puede')}render()}
function pendiente(p){
  if(p.k==='bebe'){const n=pick(rnd()<.5?NOMBRES_F:NOMBRES_M);S.kids.push({n,b:S.t,est:rnd()<.7});log('Nace tu hijo o hija: '+n+'.','fam')}
  if(p.k==='angel'){const x=S.angel.find(a=>a.id===p.id);if(!x)return;S.angel=S.angel.filter(a=>a!==x);const r=rnd();const m=r<.6?0:r<.85?unif(.5,1.5):r<.95?unif(3,6):r<.99?unif(10,30):unif(50,120);
    const v=x.amt*m;S.money+=v-ahorroTax(v-x.amt);log(m<.01?`La startup en la que invertiste (${x.n}) cierra. Pierdes ${eur(x.amt)}.`:`La startup ${x.n} se vende: recibes ${eur(v)} por tus ${eur(x.amt)}.`,'fin');if(m>3)ask('Golpe de suerte',`La startup ${x.n}, en la que invertiste ${eur(x.amt)}, se vende. Te llevan ${eur(v)}.`,[{t:'Vale',pri:1}])}
  if(p.k==='amigo'){if(rnd()<.35){const g=p.amt*unif(1.5,4);S.money+=g;log('El negocio de tu amigo sale bien: recibes '+eur(g)+'.')}else log('El negocio de tu amigo cierra. Pierdes lo que pusiste.')}}
function quiebra(){S.own=S.own.filter(o=>SHOP[o.id].model==='pet');S.inv={};S.loans=[];S.money=0;S.ahorro=0;S.emp.forEach(b=>{if(!b.cerrada&&b.forma==='aut')b.cerrada=S.year});if(S.home.startsWith('own:'))S.home=age()<30&&S.padres.some(p=>p.vivo)?'padres':'habitacion';
  log('Te acoges a la Ley de Segunda Oportunidad: pierdes tus bienes, pero se cancelan tus deudas.');ask('Quiebra personal','No podías pagar tus deudas. Pierdes tus bienes, pero se cancelan las deudas y empiezas de cero.',[{t:'Empezar de nuevo',pri:1}])}
function die(){if(UI.dead)return;const nw=netWorth();log('Mueres a los '+age()+' años ('+(S.causa||'causas naturales')+').');UI.dead=1;
  const kids=S.kids.slice().sort((x,y)=>x.b-y.b);
  const btn=kids.length?[{t:'Nueva vida',fn:()=>{S=newLife();save();startScreen()}},{t:'Seguir como '+kids[0].n,pri:1,fn:()=>inherit(kids[0])}]:[{t:'Empezar otra vida',pri:1,fn:()=>{S=newLife();save();startScreen()}}];
  ask('Fin de una vida',`${S.name} muere a los ${age()} años por ${S.causa||'causas naturales'}, con un patrimonio de ${eur(nw)}. Era más ${sexo('rico','rica')} que el ${NF1.format(percentil(nw))} % de los españoles.\n${kids.length?'Su herencia pasa a '+kids[0].n+' (impuesto de sucesiones del 7 %).':'No tiene descendientes: su fortuna se pierde.'}`,btn,true)}
function inherit(k){const tax=.07;const sur=S.name.split(' ').slice(1).join(' ');
  const h={name:k.n+' '+sur,sex:NOMBRES_F.includes(k.n)?'f':'m',city:S.city,gen:S.gen+1,year:S.year,age:Math.max(16,Math.floor((S.t-k.b)/12)),money:(S.money-debt())*(1-tax),ahorro:S.ahorro*(1-tax),emp:S.emp.filter(b=>!b.cerrada),own:S.own,inv:S.inv,prices:S.prices,hist:S.hist,hpi:S.hpi,eco:S.eco,tipo:S.tipo,uid:S.uid,deaths:S.deaths+1,heredado:netWorth()*(1-tax)};
  const P=nuevoPersonaje();P.padres.forEach(p=>p.vivo=false);S=newLife(h,P);S.started=true;S.turn={t0:S.t,L:{},tot:0};
  const hi=S.own.find(o=>SHOP[o.id].hab);if(hi&&age()>=18){S.home='own:'+hi.u;hi.mode='vivir'}
  UI.dead=0;log('Heredas la fortuna familiar. Empieza la generación '+S.gen+'.');save();show('vida')}

// ---------------- sucesos ----------------
const vivas=()=>S.emp.filter(b=>!b.cerrada);
const SUCESOS=[
  {w:2,c:()=>has('car'),f:()=>{const c=rint(300,1800);S.money-=c;log('Avería del coche: '+eur(c)+'.')}},
  {w:1.5,c:()=>has('car'),f:()=>{S.money-=200;log('Multa de tráfico: 200 €.')}},
  {w:.5,c:()=>true,f:()=>{const c=rint(3000,40000);S.money+=c;log('Un tío abuelo sin hijos te deja '+eur(c)+' en herencia.')}},
  {w:.35,c:()=>true,f:()=>{S.money-=rint(250,700);log('Te roban el móvil.')}},
  {w:1.3,c:()=>S.money>6000&&age()>=20,f:()=>{const amt=Math.round(Math.min(25000,S.money*.2)/500)*500;
    ask('Un amigo te propone un negocio',`Tu amigo de toda la vida monta un negocio y te ofrece entrar con ${eur(amt)}. Dice que en un año lo recuperas con creces.`,[{t:'No, gracias'},{t:'Entrar con '+eur(amt),pri:1,fn:()=>{S.money-=amt;S.pend.push({t:S.t+12,k:'amigo',amt});log('Pones '+eur(amt)+' en el negocio de un amigo.')}}])}},
  {w:1.2,c:()=>S.job&&!J().pt&&J().kind!=='fame'&&!J().pub&&J().kind!=='pub'&&S.job.perf>55,f:()=>{const s=Math.round(jobGross()*unif(1.15,1.35)/500)*500;
    ask('Te llama un cazatalentos',`Una empresa de la competencia te ofrece ${eur(s)} brutos al año (ahora cobras ${eur(jobGross())}). Empezarías de cero en antigüedad.`,[{t:'Me quedo'},{t:'Acepto',pri:1,fn:()=>{S.job.m=0;S.job.bonus=(S.job.bonus||1)*s/jobGross();S.job.perf=55;log('Cambias de empresa por '+eur(s)+' brutos al año.')}}])}},
  {w:1,c:()=>S.job&&!J().pt&&J().kind!=='fame'&&S.job.perf>60&&RANKS[S.job.rank+1]&&!J().pub&&J().kind!=='pub',f:()=>{S.job.rank++;log('Tu jefa se va a otra empresa y te ascienden: '+RANKS[S.job.rank].n.toLowerCase()+'.')}},
  {w:1,c:()=>HOMES[S.home]&&S.home!=='padres',f:()=>{S.rentMul=(S.rentMul||1)*1.07;log('Tu casero te sube el alquiler un 7 %.')}},
  {w:1,c:()=>S.own.some(o=>o.mode==='alquiler'&&SHOP[o.id].yld),f:()=>{const o=pick(S.own.filter(o=>o.mode==='alquiler'&&SHOP[o.id].yld));o.impago=rint(3,9);log(`El inquilino de tu ${SHOP[o.id].n.toLowerCase()} deja de pagar. Tardarás ${o.impago} meses en echarle.`)}},
  {w:1,c:()=>homeItem(),f:()=>{const c=rint(800,4000);S.money-=c;log('Hay que cambiar la caldera y arreglar una gotera: '+eur(c)+'.')}},
  {w:2,c:()=>!S.partner&&age()>=18&&age()<50,f:()=>{const f=S.sex==='m'?rnd()<.9:rnd()<.1;const n=pick(f?NOMBRES_F:NOMBRES_M);const j=pick(CLASES[clamp(S.cls+rint(-1,1),0,4)][7]);
    ask('Conoces a alguien',`Conoces a ${n}, que trabaja como ${lc(gtx(j,f?'f':'m'))}. ¿Empezáis a salir?`,[{t:'No'},{t:'Sí',pri:1,fn:()=>{S.partner={n,m:S.t,married:false,juntos:false,job:j,sex:f?'f':'m'};log('Empiezas a salir con '+n+'.','fam')}}])}},
  {w:1.5,c:()=>S.partner&&S.t-S.partner.m>24&&!S.partner.juntos&&S.home!=='padres',f:()=>{S.partner.juntos=true;log('Te vas a vivir con '+S.partner.n+'. Compartís gastos.','fam')}},
  {w:.7,c:()=>S.partner,f:()=>rompe('Tu relación con '+S.partner.n+' se acaba.')},
  {w:1,c:()=>vivas().length,f:()=>{const b=pick(vivas());const s=SEC[b.sec];if(s.st)return;b.bajon=.25;b.rep-=8;log(`Abre un competidor justo al lado de ${b.nombre}. Las ventas caen.`,'emp')}},
  {w:1,c:()=>vivas().some(b=>SEC[b.sec].emp>0),f:()=>{const b=pick(vivas().filter(b=>SEC[b.sec].emp>0));const x=Math.round(Math.max(3000,(SEC[b.sec].ventas*b.units)*unif(.01,.04)));b.caja-=x;if(b.forma==='aut'){S.money-=x;b.caja=0}log(`Inspección de trabajo en ${b.nombre}: multa de ${eur(x)}.`,'emp')}},
  {w:1,c:()=>vivas().length,f:()=>{const b=pick(vivas());b.rep=clamp(b.rep+15,0,100);log(`${b.nombre} se hace viral en redes. La gente hace cola.`,'emp')}},
  {w:.8,c:()=>vivas().length,f:()=>{const b=pick(vivas());const x=Math.round(Math.max(2000,SEC[b.sec].ventas*b.units*unif(.02,.06)));b.caja-=x;if(b.forma==='aut'){S.money-=x;b.caja=0}log(`Un cliente de ${b.nombre} no paga una factura de ${eur(x)}.`,'emp')}},
  {w:.6,c:()=>vivas().some(b=>b.forma==='sl'&&b.fund>=S.year-3),f:()=>{const b=pick(vivas().filter(b=>b.forma==='sl'));b.caja+=12000;log(`${b.nombre} recibe 12.000 € del Kit Digital para digitalizarse.`,'emp')}},
  {w:.7,c:()=>vivas().some(b=>valorEmpresa(b)>50000),f:()=>{const b=pick(vivas().filter(b=>valorEmpresa(b)>50000));const v=Math.round(valorEmpresa(b)*unif(.9,1.5)/1000)*1000;
    ask('Quieren comprar '+b.nombre,`${pick(['Un fondo de inversión','Un grupo del sector','Un competidor más grande','Un empresario de tu ciudad'])} te ofrece ${eur(v)} por toda la empresa${b.pct<1?' (tu parte: '+eur(v*b.pct)+')':''}. Tú la valoras en unos ${eur(valorEmpresa(b))}.`,[{t:'No la vendo'},{t:'Vender por '+eur(v),pri:1,fn:()=>venderEmpresa(b,v)}])}},
  {w:.6,c:()=>vivas().some(b=>SEC[b.sec].st&&b.arr>1.5e6),f:()=>{const b=pick(vivas().filter(b=>SEC[b.sec].st&&b.arr>1.5e6));const v=Math.round(b.arr*unif(5,14)*(.7+b.g*10)/1e5)*1e5;
    ask('Oferta de compra por '+b.nombre,`Una gran tecnológica quiere comprar ${b.nombre} por ${eur(v)}. Tu parte (${NF1.format(b.pct*100)} %): ${eur(v*b.pct)}.`,[{t:'Seguir creciendo'},{t:'Vender',pri:1,fn:()=>venderEmpresa(b,v,'Has vendido tu startup')}])}},
  {w:.5,c:()=>vivas().length,f:()=>{const b=pick(vivas());b.rep-=10;b.bajon=.15;log(`Se va el mejor empleado de ${b.nombre} y se lleva a varios clientes.`,'emp')}},
];
function has(m){return S.own.some(o=>SHOP[o.id].model===m||(m==='car'&&SHOP[o.id].cat==='Coches'))}
function suceso(){const ok=SUCESOS.filter(e=>e.c());if(ok.length)wpick(ok,e=>e.w).f()}
function rompe(msg){if(!S.partner)return;if(S.partner.married){const c=Math.max(0,S.money+S.ahorro+invVal())*.4+3000;S.money-=c;msg+=' El divorcio te cuesta '+eur(c)+' (reparto de bienes y abogados).'}
  log(msg,'fam');S.partner=null}
function loteria(){const n=S.lotN;S.money-=20*n;let w=0;for(let i=0;i<n;i++){const r=rnd()*100000;w+=r<1?400000:r<2?125000:r<3?50000:r<5?20000:r<13?6000:r<1807?100:r<11807?20:0}
  const tax=Math.max(0,w-40000)*.2;S.money+=w-tax;
  if(w>=20000){log('Te toca la Lotería de Navidad: '+eur(w-tax)+' netos.');ask('Te ha tocado la lotería','Ganas '+eur(w-tax)+' después de impuestos.',[{t:'Vale',pri:1}])}
  else log(`Lotería de Navidad: gastas ${eur(20*n)} y recuperas ${eur(w)}.`)}

// ---------------- compras e inversiones ----------------
const shopPrice=it=>it.model==='house'?it.price*S.hpi:it.price;
function buy(id,mort){const it=SHOP[id],p=shopPrice(it);if(!hasReq(it.req))return toast('Necesitas '+missing(it.req).join(', '));
  if(mort){const ent=p*.3,yrs=Math.min(30,75-age()),loan=p*.8,r=(S.tipo+1)/100,c=pmt(loan,r/12,yrs*12);
    if(age()<18)return toast('Necesitas 18 años');if(yrs<5)return toast('A tu edad el banco no da hipotecas');
    if(S.money<ent)return toast('Necesitas '+eur(ent)+' (20 % de entrada y 10 % de impuestos y notaría)');
    if(c+loanPay()>monthlyNet()*.35)return toast('El banco te la deniega: la cuota ('+eur(c)+' al mes) pasa del 35 % de tus ingresos');
    S.money-=ent;const u=S.uid++;S.own.push({u,id,paid:p,val:p,mode:it.hab?'vacia':'alquiler'});S.loans.push({n:'Hipoteca: '+it.n,bal:loan,r,cuota:c,house:u});
    log('Compras '+it.n.toLowerCase()+' por '+eur(p)+' con hipoteca al '+NF2.format(r*100)+' % ('+eur(c)+' al mes).');toast('Compra hecha');return render()}
  const tot=p*(it.model==='house'?1.1:1);if(S.money<tot)return toast('Necesitas '+eur(tot)+(it.model==='house'?' (precio más 10 % de impuestos y notaría)':''));
  S.money-=tot;S.own.push({u:S.uid++,id,paid:p,val:p,mode:it.model==='house'?(it.hab?'vacia':'alquiler'):''});log('Compras: '+it.n+' ('+eur(p)+').');toast('Comprado');render()}
function sell(u){const o=S.own.find(o=>o.u===u);if(!o)return;const it=SHOP[o.id];
  if(it.model==='pet')return toast('Las mascotas no se venden');
  const v=o.val,tax=ahorroTax(Math.max(0,v-o.paid)),l=S.loans.find(l=>l.house===u),lb=l?l.bal:0;
  ask('Vender '+it.n,`Te dan ${eur(v)}${tax?'. Pagas '+eur(tax)+' de impuestos por la ganancia':''}${lb?'. Se cancela la hipoteca pendiente de '+eur(lb):''}.`,[{t:'Cancelar'},{t:'Vender',pri:1,fn:()=>{
    S.money+=v-tax-lb;if(l)S.loans=S.loans.filter(x=>x!==l);S.own.splice(S.own.indexOf(o),1);if(S.home==='own:'+u)S.home=age()>=18?'alquiler':'padres';log('Vendes '+it.n.toLowerCase()+' por '+eur(v)+'.')}}])}
function setMode(u,m){const o=S.own.find(o=>o.u===u);if(!o)return;
  if(m==='vivir'){if(age()<18)return toast('Necesitas 18 años para independizarte');S.own.forEach(x=>{if(x.mode==='vivir')x.mode='vacia'});S.home='own:'+u}
  else if(S.home==='own:'+u)S.home='alquiler';o.mode=m;render()}
const amtNow=()=>UI.amt==='all'?Math.max(0,S.money):Math.min(UI.amt,Math.max(0,S.money));
function invBuy(id){const p=S.prices[id],a=amtNow();if(a<1)return toast('No tienes dinero');S.money-=a;const h=S.inv[id]||(S.inv[id]={q:0,c:0});h.q+=a/p;h.c+=a;toast('Inviertes '+eur(a));render()}
function invSell(id,all){const h=S.inv[id];if(!h)return;const p=S.prices[id];let q=all?h.q:Math.min(h.q,(UI.amt==='all'?Infinity:UI.amt)/p);
  const cost=h.c*q/h.q,val=q*p,tax=ahorroTax(val-cost);S.money+=val-tax;h.q-=q;h.c-=cost;if(h.q<1e-9)delete S.inv[id];
  toast('Vendes '+eur(val)+(tax?' · impuestos '+eur(tax):''));render()}
function angel(){const amt=25000;if(S.money<amt)return toast('Necesitas '+eur(amt));if(age()<18)return toast('Necesitas 18 años');
  S.money-=amt;const n=pick(NOMBRES_EMPRESA)+pick([' Labs',' Health',' AI',' Pay',' Food',' Energy',' Robotics']);if(!S.angel)S.angel=[];const id=S.uid++;S.angel.push({id,n,amt});
  S.pend.push({t:S.t+rint(48,96),k:'angel',id});log(`Inviertes ${eur(amt)} en la startup ${n} como business angel.`,'fin');toast('Inversión hecha');render()}
function loan(amt){const inc=monthlyNet();const max=Math.min(75000,inc*12);if(age()<18)return toast('Necesitas 18 años');if(amt>max)return toast('El banco te presta como mucho '+eur(max));
  const r=(S.tipo+5.5)/100,c=pmt(amt,r/12,60);S.loans.push({n:'Préstamo personal',bal:amt,r,cuota:c});S.money+=amt;log('Pides un préstamo de '+eur(amt)+' al '+NF2.format(r*100)+' % ('+eur(c)+' al mes durante 5 años).');render()}
function payLoan(i){const l=S.loans[i];if(!l)return;if(S.money<l.bal)return toast('Necesitas '+eur(l.bal));S.money-=l.bal;S.loans.splice(i,1);toast('Préstamo liquidado');render()}

// ================================================================
//  INTERFAZ
// ================================================================
const TABS=[['vida','Vida','M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0'],['estudios','Estudios','M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5'],['trabajo','Trabajo','M3 8h18v12H3zM9 8V5h6v3M3 13h18'],['negocios','Empresas','M3 21h18M5 21V9l7-5 7 5v12M9 21v-5h6v5'],['finanzas','Finanzas','M3 17l6-6 4 4 8-8M15 7h6v6'],['compras','Compras','M5 7h14l-1 13H6zM9 7a3 3 0 0 1 6 0']];
const STATS=[['salud','Salud'],['int','Inteligencia'],['carisma','Carisma'],['disc','Disciplina'],['olfato','Olfato para los negocios'],['forma','Forma física']];
function bar(v,cls){return `<span class="mbar ${cls||''}"><i style="width:${clamp(v,0,100)}%"></i></span>`}
function header(){const st=S.st,T=S.last;
  $('#h-name').textContent=S.name;$('#h-age').textContent=age()+' años · '+city()[0];
  $('#h-money').textContent=eur(S.money);$('#h-money').classList.toggle('neg',S.money<0);
  const v=T?T.tot:0,b=$('#h-bal');b.textContent=(v>=0?'+':'')+eur(v);b.className=v>=0?'pos':'neg';
  $('#h-nw').textContent=eur(netWorth());
  const mid=S.ageM%12!==0;
  $('#yearbtn').innerHTML=mid?`Seguir el año ›<small>quedan ${12-S.ageM%12} meses</small>`:`Cumplir ${age()+1} años ›<small>pasar al año siguiente</small>`;
  $('#yearbtn').disabled=!!UI.dead}
function show(t){UI.tab=t;document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===t));render();scrollTo(0,0)}
function render(){header();revisarMetas();const a=document.activeElement;
  const tg=S.started?(pasos().find(x=>x.go)||{}).go:null;document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('dot',b.dataset.v===tg&&UI.tab!==tg));
  if(a&&a.dataset&&a.dataset.q!=null){const l=$('#lst');if(l)l.innerHTML=LISTS[UI.tab]();return}
  $('#main').innerHTML=VIEWS[UI.tab]()}
const chips=(key,opts)=>`<div class="chips">${opts.map(([v,n])=>`<button class="chip ${UI.f[key]===v?'on':''}" data-a="filter" data-k="${key}" data-v="${esc(v)}">${n}</button>`).join('')}</div>`;
const search=ph=>`<input class="search" type="search" placeholder="${ph}" data-q value="${esc(UI.q[UI.tab]||'')}" aria-label="${ph}">`;
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const match=n=>{const q=(UI.q[UI.tab]||'').trim();return !q||norm(n).includes(norm(q))};
const reqHtml=req=>{const m=missing(req);return m.length?`<div class="req">Necesitas: ${m.map(esc).join(' · ')}</div>`:''};
const LIMIT=80;

// ---------- avatar ----------
function mix(c1,c2,t){const p=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));const a=p(c1),b=p(c2);return '#'+a.map((x,i)=>Math.round(x+(b[i]-x)*t).toString(16).padStart(2,'0')).join('')}
function avatar(P,opt){opt=opt||{};const L=P.look,a=opt.age!=null?opt.age:16,f=P.sex==='f';
  const hair=a>72?'#e9e6e1':a>60?mix(L.hair,'#d8d4cf',.7):a>48?mix(L.hair,'#bdb8b2',.35):L.hair;
  const skin=L.skin,shade=mix(skin,'#000000',.12),lip=mix(skin,'#a0414b',.35),ink='#1e1a17';
  const tier=opt.tier||0,med=opt.med;
  let cloth=L.cloth,body='';
  const torso=`M14 124C16 98 34 87 60 87S104 98 106 124Z`;
  if(med)body=`<path d="${torso}" fill="#f7f7f5" stroke="#d9dbd7"/><path d="M60 88l-10 36M60 88l10 36" stroke="#d9dbd7" stroke-width="2"/><path d="M46 92c-6 14 2 22 14 22" fill="none" stroke="#3a4a52" stroke-width="2.4"/><circle cx="60" cy="114" r="3.5" fill="#3a4a52"/>`;
  else if(tier>=3)body=`<path d="${torso}" fill="#22303a"/><path d="M50 87l10 20 10-20z" fill="#f4f4f2"/>${f?'':'<path d="M58 92h4l2 16-4 5-4-5z" fill="'+cloth+'"/>'}<path d="M50 87l10 20-14 17M70 87l-10 20 14 17" fill="none" stroke="#141d24" stroke-width="2"/>`;
  else if(tier===2)body=`<path d="${torso}" fill="${mix(cloth,'#ffffff',.55)}"/><path d="M50 87l10 12 10-12" fill="none" stroke="${mix(cloth,'#000000',.2)}" stroke-width="2.4"/><path d="M60 99v25" stroke="${mix(cloth,'#000000',.15)}" stroke-width="1.5"/><circle cx="60" cy="106" r="1.3" fill="#fff"/><circle cx="60" cy="114" r="1.3" fill="#fff"/>`;
  else if(tier===1)body=`<path d="${torso}" fill="${cloth}"/><path d="M49 87q11 10 22 0" fill="${skin}"/><path d="M49 87q11 11 22 0" fill="none" stroke="${mix(cloth,'#000000',.2)}" stroke-width="2"/>`;
  else body=`<path d="${torso}" fill="${cloth}"/><path d="M40 92c6 10 34 10 40 0" fill="none" stroke="${mix(cloth,'#000000',.25)}" stroke-width="3"/><path d="M54 100v10M66 100v10" stroke="#f2f2f2" stroke-width="1.6" stroke-linecap="round"/><path d="M44 112h32" stroke="${mix(cloth,'#000000',.15)}" stroke-width="1.5"/>`;
  // pelo por detrás
  let back='',front='';const hs=L.hs;
  if(f){if(hs==='larga')back=`<path d="M33 60C30 30 44 21 60 21s30 9 27 39l3 50c-8 6-18 6-22 2V58H52v52c-4 4-14 4-22-2z" fill="${hair}"/>`;
    else if(hs==='melena')back=`<path d="M34 58C31 31 45 22 60 22s29 9 26 36l2 27c-6 5-14 5-18 1V58H50v28c-4 4-12 4-18-1z" fill="${hair}"/>`;
    else if(hs==='rizos')back=[...Array(14)].map((_,i)=>{const t=Math.PI*(.95+i/13*1.1);return `<circle cx="${60+31*Math.cos(t)}" cy="${56+32*Math.sin(t)+ (i<3||i>10?12:0)}" r="10" fill="${hair}"/>`}).join('')+`<circle cx="33" cy="78" r="9" fill="${hair}"/><circle cx="87" cy="78" r="9" fill="${hair}"/>`;
    else if(hs==='coleta')back=`<path d="M82 44c14 6 14 30 4 44-2-14-6-24-8-30z" fill="${hair}"/>`;
    else if(hs==='mono')back=`<circle cx="60" cy="19" r="10" fill="${hair}"/>`}
  else if(hs==='media')back=`<path d="M36 64C32 30 46 21 60 21s28 9 24 43l-4-1V48H40v15z" fill="${hair}"/>`;
  // pelo por delante
  const bald=L.bald&&!f?(a>=52?2:a>=32?1:0):0;
  const cap=`M38 52C36 31 47 23 60 23s24 8 22 29c-3-10-11-16-22-16S41 42 38 52z`;
  if(f){if(hs==='corta')front=`<path d="M37 56C34 30 47 21 61 21c14 0 25 9 22 33-6-11-16-17-30-12-6 2-11 7-16 14z" fill="${hair}"/>`;
    else if(hs==='rizos')front=`<path d="${cap}" fill="${hair}"/>`+[...Array(7)].map((_,i)=>`<circle cx="${42+i*6}" cy="${33-Math.sin(i/6*Math.PI)*6}" r="6" fill="${hair}"/>`).join('');
    else front=`<path d="M37 54C36 30 48 22 61 22c13 0 24 8 22 30-5-9-14-15-26-15-8 4-14 10-20 17z" fill="${hair}"/>`}
  else if(bald===2)front=`<path d="M38 60c-2-8-1-14 2-18l3 18zM82 60c2-8 1-14-2-18l-3 18z" fill="${hair}"/>`;
  else if(bald===1)front=`<path d="M38 54C37 38 44 30 52 28c-4 4-6 10-6 16l-4 2-4 8zM82 54c1-16-6-24-14-26 4 4 6 10 6 16l4 2 4 8z" fill="${hair}"/><path d="M47 30c8-5 18-5 26 0-8-1-18-1-26 0z" fill="${hair}" opacity=".7"/>`;
  else if(hs==='rapado')front=`<path d="M39 50C39 33 49 26 60 26s21 7 21 24c-4-9-12-14-21-14s-17 5-21 14z" fill="${hair}" opacity=".8"/>`;
  else if(hs==='tupe')front=`<path d="${cap}" fill="${hair}"/><path d="M45 31c4-13 26-16 34-4-9-4-22-3-34 4z" fill="${hair}"/>`;
  else if(hs==='rizado')front=`<path d="${cap}" fill="${hair}"/>`+[...Array(8)].map((_,i)=>`<circle cx="${40+i*5.7}" cy="${33-Math.sin(i/7*Math.PI)*7}" r="5.5" fill="${hair}"/>`).join('');
  else front=`<path d="${cap}" fill="${hair}"/>`;
  // cara
  const brow=[1.8,2.6,3.4][L.brow]*(f?.8:1);
  const sm=opt.smile==null?4:opt.smile;
  let beard='';
  if(!f&&a>=18){const bc=mix(hair,'#000000',.1);
    if(L.beard==='barba')beard=`<path d="M40 58c0 16 9 25 20 25s20-9 20-25c-3 6-6 9-9 10-3-3-7-4-11-4s-8 1-11 4c-3-1-6-4-9-10z" fill="${bc}"/><path d="M53 70q7-3 14 0" stroke="${lip}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
    else if(L.beard==='bigote')beard=`<path d="M50 67q10-6 20 0q-10-2-20 0z" fill="${bc}" stroke="${bc}" stroke-width="2.5" stroke-linejoin="round"/>`;
    else if(L.beard==='perilla')beard=`<path d="M53 75q7 8 14 0l-2 6q-5 4-10 0z" fill="${bc}"/><path d="M51 67q9-5 18 0" stroke="${bc}" stroke-width="2.5" fill="none"/>`;
    else if(L.beard==='barbita')beard=`<path d="M40 58c0 16 9 25 20 25s20-9 20-25c-3 6-6 9-9 10-3-3-7-4-11-4s-8 1-11 4c-3-1-6-4-9-10z" fill="${bc}" opacity=".35"/>`}
  const wr=a>=45?`<path d="M50 40q10-3 20 0" stroke="${shade}" stroke-width="1.1" fill="none" opacity=".8"/>${a>=58?`<path d="M38 52l-3 2M38 55l-3 1M82 52l3 2M82 55l3 1" stroke="${shade}" stroke-width="1"/><path d="M47 66q-3 3-2 7M73 66q3 3 2 7" stroke="${shade}" stroke-width="1" fill="none"/>`:''}`:'';
  const freck=L.freckles?[[48,60],[51,62],[45,62],[72,60],[69,62],[75,62]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r=".9" fill="${mix(skin,'#7a4a2a',.5)}"/>`).join(''):'';
  const glasses=L.glasses||a>=50?`<g fill="${L.glasses?'rgba(255,255,255,.12)':'none'}" stroke="${L.glasses?'#2b2b2b':'#7a6a5a'}" stroke-width="1.8"><rect x="42" y="49" width="14" height="10" rx="4"/><rect x="64" y="49" width="14" height="10" rx="4"/><path d="M56 53h8M42 52l-4-1M78 52l4-1" fill="none"/></g>`:'';
  const face=`<rect x="52" y="72" width="16" height="17" rx="6" fill="${shade}"/><ellipse cx="38.5" cy="56" rx="4" ry="6" fill="${shade}"/><ellipse cx="81.5" cy="56" rx="4" ry="6" fill="${shade}"/>
    <path d="M40 50c0-16 9-24 20-24s20 8 20 24c0 17-8 30-20 30S40 67 40 50z" fill="${skin}"/>
    <path d="M44 46q5-${brow} 10-1M66 45q5-${brow} 10 1" stroke="${mix(hair,'#000000',.2)}" stroke-width="${brow}" fill="none" stroke-linecap="round"/>
    <ellipse cx="49" cy="54" rx="3.4" ry="2.6" fill="#fff"/><ellipse cx="71" cy="54" rx="3.4" ry="2.6" fill="#fff"/>
    <circle cx="49.4" cy="54.2" r="2" fill="${L.eyes}"/><circle cx="71.4" cy="54.2" r="2" fill="${L.eyes}"/><circle cx="49.4" cy="54.2" r=".9" fill="${ink}"/><circle cx="71.4" cy="54.2" r=".9" fill="${ink}"/>
    ${f?`<path d="M45.5 52.5l-1.6-1.4M74.5 52.5l1.6-1.4" stroke="${ink}" stroke-width="1"/>`:''}
    <path d="M60 56q-2 6-3.5 8q2 1.5 3.5 1" stroke="${shade}" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <path d="M53 70q7 ${sm} 14 0" stroke="${f?mix(lip,'#c0392b',.3):lip}" stroke-width="${f?3:2.4}" fill="none" stroke-linecap="round"/>
    ${f?`<ellipse cx="45" cy="64" rx="3.5" ry="2" fill="#e0707a" opacity=".18"/><ellipse cx="75" cy="64" rx="3.5" ry="2" fill="#e0707a" opacity=".18"/>`:''}${freck}${wr}`;
  return `<svg viewBox="0 0 120 120" class="${opt.cls||'ava'}" aria-hidden="true"><defs><clipPath id="cl${opt.id||0}"><circle cx="60" cy="60" r="58"/></clipPath></defs><circle cx="60" cy="60" r="58" fill="${opt.bg||'var(--soft2)'}"/><g clip-path="url(#cl${opt.id||0})">${back}${body}${face}${beard}${front}${glasses}</g></svg>`}
function tierNow(){const nw=netWorth(),a=age();if(a<18)return 0;const j=J();if(nw>=1e6||(j&&jobGross()>90000))return 3;if(nw>=120000||(j&&jobGross()>35000)||vivas().length)return 2;if(nw>=15000||j)return 1;return 0}
const miAvatar=o=>avatar(S,Object.assign({age:age(),tier:tierNow(),med:J()&&/édic|nfermer|irujan|entist|eterinar|isioterap/.test(J().n),smile:S.enf.length?-2:4},o||{}));

// ---------- VIDA ----------
function ocupacion(){const j=J();if(S.study&&ST[S.study.id].kind==='res')return ST[S.study.id].n;
  const v=vivas();let o=j?G(j.n)+(j.kind!=='fame'&&!j.pt&&j.kind!=='pub'&&!j.pub?' · '+RANKS[S.job.rank].n.toLowerCase():''):'';
  if(v.length)o=(o?o+' · ':'')+(v.length>1?'dueñ'+sexo('o','a')+' de '+v.length+' empresas':sexo('Dueño','Dueña')+' de '+v[0].nombre);
  if(o)return o;if(S.study)return 'Estudiante';if(S.retired)return sexo('Jubilado','Jubilada');if(S.paro)return 'En paro';return 'Sin trabajo'}
function estadoSalud(v){return v>=85?'Excelente':v>=70?'Buena':v>=50?'Regular':v>=30?'Mala':'Muy mala'}

// ---------- guía: qué hacer ahora y objetivos ----------
function pasos(){const P=[],a=age(),v=vivas(),gana=S.job||v.length||S.retired;
  if(!S.study&&!S.job&&!v.length&&!S.retired&&!S.opo&&a<18)P.push({t:'Elige qué hacer después de la ESO',d:'Lo normal es seguir estudiando: Bachillerato si quieres ir a la universidad, o FP para aprender un oficio. También puedes ponerte a trabajar o montar algo pequeño.',go:'estudios',b:'Ver estudios',go2:'trabajo',b2:'Ponerme a trabajar'});
  else if(!gana&&!S.study&&!S.opo)P.push({t:'Ahora mismo no ganas dinero',d:'Busca un trabajo o monta un negocio pequeño. Sin ingresos, tus ahorros se gastan cada mes.',go:'trabajo',b:'Buscar trabajo',go2:'negocios',b2:'Montar un negocio'});
  v.filter(b=>b.forma==='sl'&&b.caja<0).slice(0,1).forEach(b=>P.push({t:b.nombre+' se ha quedado sin caja',d:'Mete dinero en la empresa, pide un préstamo o baja gastos para que no quiebre.',go:'negocios',u:b.u,b:'Ver la empresa'}));
  if(S.study&&!S.job&&!v.length)P.push({t:'Gana algo mientras estudias',d:'Un trabajo de media jornada te da dinero sin dejar los estudios.',go:'trabajo',f:'pt',b:'Ver trabajos de media jornada'});
  if(S.money>4000&&!invVal()&&!S.ahorro&&P.length<2)P.push({t:'Tienes '+eur(S.money)+' parados',d:'Mételos en la cuenta remunerada o en un fondo indexado para que crezcan solos.',go:'finanzas',b:'Ir a Finanzas'});
  if(gana&&!S.emp.length&&S.money>=1500&&P.length<2)P.push({t:'Monta tu primera empresa',d:'Casi todas las grandes fortunas vienen de un negocio propio. Algunos empiezan con muy poco dinero.',go:'negocios',b:'Ver negocios'});
  P.push({t:'Pasa el año',d:'Cuando lo tengas todo decidido, pulsa el botón naranja de arriba. Cobras, pagas tus gastos y cumples un año más.',year:1,b:'Cumplir '+(a+1)+' años'});
  return P.slice(0,3)}
const METAS=[
  ['Decide tu camino','Empieza unos estudios, un trabajo o un negocio.',()=>S.study||S.job||S.emp.length||S.opo],
  ['Tu primer ingreso','Consigue un trabajo o un negocio que te dé dinero.',()=>S.job||vivas().length],
  ['10.000 €','Llega a 10.000 € de patrimonio.',()=>netWorth()>=1e4],
  ['Tu propia empresa','Monta tu primer negocio en Empresas.',()=>S.emp.length],
  ['Pon tu dinero a trabajar','Invierte o ahorra en Finanzas.',()=>invVal()>0||S.ahorro>0],
  ['Tu primera casa','Compra una vivienda en Compras.',()=>S.own.some(o=>SHOP[o.id].model==='house')],
  ['100.000 €','Llega a 100.000 € de patrimonio.',()=>netWorth()>=1e5],
  ['Millonario','Llega a 1 millón de patrimonio.',()=>netWorth()>=1e6],
  ['10 millones','Llega a 10 millones de patrimonio.',()=>netWorth()>=1e7],
  ['Gran fortuna','Llega a 100 millones de patrimonio.',()=>netWorth()>=1e8]];
function revisarMetas(){if(!S.started)return;S.metas=S.metas||[];METAS.forEach((m,i)=>{if(!S.metas.includes(i)&&m[2]()){S.metas.push(i);if(S.t>0||i>0)setTimeout(()=>toast('Objetivo cumplido: '+m[0]),50)}})}
function guiaHtml(){const P=pasos(),M=S.metas||[],nx=METAS.findIndex((m,i)=>!M.includes(i));
  return `<h2 style="margin-top:4px">Qué hacer ahora</h2><section class="card guia"><ol>${P.map(p=>`<li><b>${esc(p.t)}</b><span>${esc(p.d)}</span><div class="btns">${p.year?`<button class="yr" data-a="year">${p.b} ›</button>`:`<button class="pri" data-a="go" data-v="${p.go}"${p.f?` data-f="${p.f}"`:''}${p.u?` data-u="${p.u}"`:''}>${p.b}</button>`}${p.go2?`<button data-a="go" data-v="${p.go2}">${p.b2}</button>`:''}</div></li>`).join('')}</ol></section>
  <h2>Tus objetivos <span class="meta">· ${M.length} de ${METAS.length}</span></h2>
  <section class="card metas">${nx>=0?`<div class="next"><small>Siguiente objetivo</small><b>${METAS[nx][0]}</b><span class="meta">${METAS[nx][1]}</span></div>`:'<div class="next"><b>Has cumplido todos los objetivos</b></div>'}
  <ul>${METAS.map((m,i)=>`<li class="${M.includes(i)?'ok':i===nx?'cur':''}" title="${esc(m[1])}"><i>${M.includes(i)?'✓':i+1}</i>${esc(m[0])}</li>`).join('')}</ul></section>`}
function capacidadesHtml(){return `<h2>Tus capacidades</h2><section class="card"><div class="mini">${STATS.map(([k,n],i)=>`<div><span>${n}<b>${Math.round(S.st[k])}</b></span>${bar(S.st[k],i%2?'o':'')}</div>`).join('')}</div>
  <p class="meta">Suben estudiando, trabajando y con la experiencia. La inteligencia ayuda en los estudios, el carisma y el olfato en los negocios, y la salud te da años de vida.</p></section>`}
function vida(){const a=age(),T=S.last||{L:{},tot:0},nw=netWorth(),pc=percentil(nw);
  const sig=HITOS.find(h=>h>nw),ant=[0,...HITOS].filter(h=>h<=nw).pop()||0;
  const led=Object.entries(T.L).filter(([,v])=>Math.abs(v)>=1).sort((x,y)=>y[1]-x[1]);
  const evs=S.log.filter(l=>S.last&&l.t>S.last.t0&&l.t<=S.last.t1);
  const homes=Object.entries(HOMES).filter(([k])=>k!=='padres'||S.padres.some(p=>p.vivo)).map(([k,h])=>[k,h.n+(h.c?' · '+eur(h.c*city()[1])+'/mes':'')]).concat(S.own.filter(o=>SHOP[o.id].hab).map(o=>['own:'+o.u,SHOP[o.id].n+' (tuya)']));
  return `${guiaHtml()}<h2>Tu personaje</h2><section class="hero card">${miAvatar()}<div><h1>${esc(S.name)}</h1><p class="meta">${a} años · ${city()[0]} · familia ${CLASES[S.cls][1]}${S.gen>1?' · generación '+S.gen:''}</p>
    <p class="occ">${esc(ocupacion())}</p><div class="traits">${S.ras.map(r=>`<span class="tag" title="${esc(RAS[r].d)}">${esc(G(RAS[r].n))}</span>`).join('')}</div></div>
    <div class="rich"><div><small>Patrimonio</small><b class="${nw<0?'neg':''}">${eur(nw)}</b></div><div><small>Más ${sexo('rico','rica')} que el</small><b>${NF1.format(pc)} %</b><small>de los españoles</small></div>
    ${sig?`<div class="goal"><small>Próxima meta: ${eur(sig)}</small>${bar((nw-ant)/(sig-ant)*100,'o')}</div>`:'<div class="goal"><small>Estás entre las mayores fortunas de España</small></div>'}</div></section>
  ${S.last?`<h2>Tu año a los ${S.last.edad} años${S.last.n<12?' (hasta ahora)':''}</h2>
  <div class="year"><section class="card"><ul class="ledger">${led.map(([k,v])=>`<li><span>${esc(k)}</span><b class="${v>=0?'pos':'neg'}">${v>=0?'+':''}${eur(v)}</b></li>`).join('')||'<li><span>Sin movimientos</span></li>'}<li class="tot"><span>Balance del año</span><b class="${T.tot>=0?'pos':'neg'}">${T.tot>=0?'+':''}${eur(T.tot)}</b></li></ul></section>
  <section class="card"><span class="lab" style="margin-top:0">Lo que ha pasado</span><ul class="log">${evs.slice(0,14).map(l=>`<li class="${l.k}"><small>${MESES[l.m]} de ${l.y}</small>${esc(l.x)}</li>`).join('')||'<li class="meta">Un año tranquilo.</li>'}</ul></section></div>`:''}
  ${capacidadesHtml()}
  <h2>Salud</h2>
  <section class="card"><div class="split"><div><b>${estadoSalud(S.st.salud)}</b> <span class="meta">· ${Math.round(S.st.salud)} / 100</span></div>
    <label class="sw"><input type="checkbox" data-a="seguro" ${S.seguro?'checked':''}> Seguro médico privado · ${eur(seguroCoste())}/mes</label></div>${bar(S.st.salud)}
    ${S.enf.length?`<ul class="log">${S.enf.map(e=>`<li><b>${esc(ENF[e.id].n)}</b><small>${e.left>0?'Esperando tratamiento: '+e.left+' meses ('+{pub:'sanidad pública',priv:'hospital privado',ext:'en el extranjero'}[e.via]+')':'En tratamiento'}</small></li>`).join('')}</ul>`:''}
    ${(S.cronicas||[]).length?`<p class="meta">Crónicas: ${S.cronicas.map(c=>ENF[c].n).join(', ')}.</p>`:''}
    <p class="meta">La sanidad pública cubre todo, pero con listas de espera. Con seguro privado te operan antes y pagas solo una parte. Los tratamientos en el extranjero los pagas enteros.</p></section>
  <h2>Familia</h2>
  <section class="card"><ul class="fam">${S.padres.map(p=>`<li><b>${p.rol}</b><span>${esc(gtx(p.job,p.sex))}${p.vivo?' · '+p.age+' años':' · murió en '+(p.muere||'')}</span></li>`).join('')}
    <li><b>Hermanos</b><span>${S.hermanos?S.hermanos:sexo('Hijo único','Hija única')}</span></li>
    <li><b>Pareja</b><span>${S.partner?esc(S.partner.n)+' · '+esc(lc(gtx(S.partner.job,S.partner.sex)))+(S.partner.married?' · casados':S.partner.juntos?' · vivís juntos':''):'Sin pareja'}</span></li>
    <li><b>Hijos</b><span>${S.kids.length?S.kids.map(k=>esc(k.n)+' ('+Math.floor((S.t-k.b)/12)+')').join(', '):'Ninguno'}</span></li></ul>
    <div class="btns">${S.padres.some(p=>p.vivo)&&a>=18?`<button data-a="familia" ${S.cool.familia>S.t?'disabled':''}>Pedir dinero a tu familia</button>`:''}${S.partner&&!S.partner.married?`<button data-a="boda">Casarte · ${eur([4000,12000,25000,80000,400000][S.life])}</button>`:''}${S.partner&&a<46?`<button data-a="hijo">Tener un hijo</button>`:''}${S.partner?`<button data-a="romper">${S.partner.married?'Divorciarte':'Romper'}</button>`:''}</div></section>
  <h2>Dónde y cómo vives</h2>
  <section class="card grid2">
    <label>Ciudad<select data-a="ciudad">${CIUDADES.map((c,i)=>`<option value="${i}" ${S.city===i?'selected':''}>${c[0]}</option>`).join('')}</select></label>
    <label>Vivienda<select data-a="home">${homes.map(([k,n])=>`<option value="${k}" ${S.home===k?'selected':''} ${a<18&&k!=='padres'?'disabled':''}>${esc(n)}</option>`).join('')}</select></label>
    <label>Nivel de gasto<select data-a="life">${LIFE.map((l,i)=>`<option value="${i}" ${S.life===i?'selected':''}>${l.n} · ${eur(l.c)}/mes</option>`).join('')}</select></label>
  </section>
  <h2>Tu historia</h2>
  <section class="card"><ul class="log">${S.log.slice(0,60).map(l=>`<li class="${l.k}"><small>${MESES[l.m]} de ${l.y} · ${l.a} años</small>${esc(l.x)}</li>`).join('')||'<li class="meta">Tu vida empieza aquí.</li>'}</ul>
  <button class="ghost" data-a="reset">Empezar otra vida</button></section>`}

// ---------- ESTUDIOS ----------
const EST_CATS=[
  {id:'bach',n:'Bachillerato',d:'2 años. El camino para ir a la universidad: al acabar haces la PAU.',lock:'Necesitas la ESO',ok:()=>true,kinds:['bach']},
  {id:'gm',n:'FP de Grado Medio',d:'2 años. Aprendes un oficio y puedes trabajar enseguida.',lock:'Necesitas la ESO',ok:()=>true,kinds:['gm']},
  {id:'gs',n:'FP de Grado Superior',d:'2 años. Técnico superior; con su nota también entras en la universidad.',lock:'Necesitas Bachillerato o un Grado Medio',ok:()=>hasReq('bach_*|gm_*'),kinds:['gs']},
  {id:'uni',n:'Universidad',d:'De 4 a 6 años. Eliges carrera según tu nota de acceso.',lock:'Necesitas aprobar la PAU, un Grado Superior o la prueba para mayores de 25',ok:()=>S.notaAcceso!=null,kinds:['grado']},
  {id:'master',n:'Máster y doctorado',d:'1 o 2 años después de la carrera. Algunos son obligatorios para ejercer.',lock:'Necesitas terminar una carrera',ok:()=>hasReq('grado_*'),kinds:['master']},
  {id:'curso',n:'Cursos y oficios',d:'De 1 a 24 meses. Compatibles con trabajar o estudiar.',lock:'',ok:()=>true,kinds:['curso']},
  {id:'carnet',n:'Carnets',d:'Coche, moto, camión, barco o avioneta.',lock:'Necesitas 17 o 18 años',ok:()=>age()>=17,kinds:['carnet']},
  {id:'idioma',n:'Idiomas',d:'Inglés, alemán, francés o chino. Abren muchos trabajos.',lock:'',ok:()=>true,kinds:['idioma']},
];
const estItems=c=>Object.values(ST).filter(s=>!s.hidden&&c.kinds.includes(s.kind));
const canDo=s=>!S.tit[s.id]&&hasReq(s.req)&&(s.kind!=='grado'||notaEf(s)>=s.corte||S.notaAcceso>=5);
function titlesCard(){return `<section class="card"><div class="titles"><span class="lab">Tus títulos</span>${Object.keys(S.tit).filter(t=>!t.startsWith('opo_')).map(t=>`<span class="tag">${esc(t==='eso'?'ESO · '+NF1.format(S.tit.eso.nota):t.startsWith('mir_')?atomLabel(t):t.startsWith('esp_')?'Especialidad sanitaria':ST[t]?ST[t].n:t)}${S.tit[t].nota&&t!=='eso'&&!(ST[t]&&ST[t].course)?' · '+NF2.format(S.tit[t].nota):''}</span>`).join('')}</div>
    <p class="meta">Nota de acceso a la universidad: <b>${S.notaAcceso==null?'aún no tienes':NF2.format(S.notaAcceso)+' / 14'}</b></p>
    ${Object.keys(S.tit).some(t=>t.startsWith('bach_'))?`<button data-a="pau" ${S.cool.pau>S.t?'disabled':''}>Presentarte a la PAU para ${S.notaAcceso==null?'aprobar':'subir nota'} · 120 €${S.cool.pau>S.t?' (más adelante)':''}</button>`:''}</section>`}
function estudios(){const s=S.study,c=S.curso,E=UI.est;
  const cur=`${s?`<section class="card hi"><small>Estudiando ${s.mode==='dist'?'a distancia':'presencial'}${s.priv?' · universidad privada':''}</small><h3>${esc(ST[s.id].n)}</h3>
    ${bar(s.done/(s.done+s.left)*100)}<p class="meta">Te quedan ${s.left>=12?NF1.format(s.left/12)+' años':s.left+' meses'}${s.notas.length?' · nota media '+NF2.format(s.notas.reduce((a,b)=>a+b,0)/s.notas.length):''}${s.costM?' · '+eur(s.costM*12)+' al año':''}${s.pay?' · cobras '+eur(s.pay)+' al mes':''}</p>
    ${ST[s.id].kind!=='res'?`<div class="seg">${DED.map((d,i)=>`<button class="${S.dedS===i?'on':''}" data-a="dedS" data-v="${i}">${d} dedicación</button>`).join('')}</div><button class="ghost" data-a="quitStudy">Dejar los estudios</button>`:''}</section>`:''}
  ${c?`<section class="card"><small>Curso en marcha</small><h3>${esc(ST[c.id].n)}</h3><p class="meta">Termina en ${c.left} mes${c.left>1?'es':''}.</p></section>`:''}`;
  if(!E.cat){const justEso=Object.keys(S.tit).length===1&&!s&&!S.job;
    const open=EST_CATS.filter(c=>c.ok()),closed=EST_CATS.filter(c=>!c.ok());
    return `<h1>Estudios</h1>${cur}
    <h2>${justEso?'Has terminado la ESO. ¿Qué quieres hacer ahora?':s?'También puedes hacer':'¿Qué quieres estudiar?'}</h2>
    <div class="paths">${open.map(c=>{const n=estItems(c).filter(canDo).length,busy=['curso','carnet','idioma'].includes(c.kinds[0])?!!S.curso:!!s;
      return `<button class="path" data-a="estCat" data-v="${c.id}" ${n&&!busy?'':'disabled'}><b>${c.n}</b><span>${c.d}</span><em>${busy?'Termina antes lo que estás haciendo':n?n+' opciones para ti':'Ya lo tienes todo'}</em></button>`}).join('')}
    ${justEso?`<button class="path alt" data-a="go" data-v="trabajo"><b>Dejar de estudiar y trabajar</b><span>Desde los 16 hay trabajos sin estudios y de media jornada.</span><em>Ir a Trabajo</em></button><button class="path alt" data-a="go" data-v="negocios"><b>Buscarte la vida con un negocio</b><span>Revender por internet, dar clases, pasear perros… con muy poco dinero.</span><em>Ir a Empresas</em></button>`:''}</div>
    ${closed.length?`<h3 class="grp">Más adelante</h3><ul class="locked">${closed.map(c=>`<li><b>${c.n}</b><span>${c.lock}</span></li>`).join('')}</ul>`:''}
    ${titlesCard()}`}
  const C=EST_CATS.find(c=>c.id===E.cat);
  if(C.id==='uni'&&!E.rama)return `<button class="back" data-a="estBack">‹ Volver</button><h1>Universidad</h1>
    <p class="lead">Tu nota de acceso es <b>${NF2.format(S.notaAcceso)}</b>. Elige el área.${S.ramas.length<5?' Fuera de las ramas de tu Bachillerato la nota cuenta 1,5 puntos menos.':''}</p>
    <div class="paths">${Object.entries(RAMAS).map(([r,n])=>{const g=estItems(C).filter(s=>s.rama===r),ok=g.filter(s=>!S.tit[s.id]&&notaEf(s)>=s.corte).length;
      return `<button class="path" data-a="estRama" data-v="${r}"><b>${n}</b><span>${g.length} carreras</span><em>${ok?'Te llega la nota para '+ok+' en la pública':'Solo en universidad privada'}</em></button>`}).join('')}</div>`;
  return `<button class="back" data-a="estBack">‹ Volver</button><h1>${C.id==='uni'?RAMAS[E.rama]:C.n}</h1>
    <p class="lead">Toca una opción para ver lo que dura, lo que cuesta y sus salidas.</p>
    ${estItems(C).length>8?search('Buscar…'):''}<div id="lst">${LISTS.estudios()}</div>`}
function estudiosList(){const E=UI.est,C=EST_CATS.find(c=>c.id===E.cat);if(!C)return '';
  let list=estItems(C).filter(s=>(C.id!=='uni'||s.rama===E.rama)&&match(s.n));
  const yes=list.filter(canDo),no=list.filter(s=>!canDo(s));
  if(C.id==='uni')yes.sort((a,b)=>(notaEf(b)>=b.corte)-(notaEf(a)>=a.corte)||b.corte-a.corte);
  const row=s=>{let tag='';
    if(S.tit[s.id])tag='<span class="tag ok">Ya lo tienes</span>';
    else if(s.kind==='grado')tag=notaEf(s)>=s.corte?'<span class="tag ok">Te llega la nota</span>':'<span class="tag">Solo privada</span>';
    const meta=[s.months>=12?NF1.format(s.months/12)+' años':s.months+' meses'];if(s.kind==='grado')meta.push('nota de corte '+NF2.format(s.corte));
    return `<button class="row pick" data-a="estInfo" data-v="${s.id}"><span class="info"><b>${esc(s.n)}</b><span class="meta">${meta.join(' · ')}</span>${canDo(s)||S.tit[s.id]?'':`<span class="req">Necesitas: ${missing(s.req).map(esc).join(' · ')}</span>`}</span>${tag}<span class="chev">›</span></button>`};
  return (yes.length?yes.map(row).join(''):'<p class="meta">Ahora mismo no puedes empezar ninguno de estos.</p>')
    +(no.length?(E.all?`<h3 class="grp">Todavía no puedes</h3>${no.map(row).join('')}`:`<button class="ghost" data-a="estAll">Ver también los ${no.length} que todavía no puedes hacer</button>`):'')}
function estInfo(id){const s=ST[id],a=age(),jobs=Object.values(JOBS).filter(j=>j.from===id);
  const lines=[(s.months>=12?NF1.format(s.months/12)+' años':s.months+' meses')+(s.course||a<18?'':' (a distancia, un 50 % más)')];
  if(s.kind==='grado'){lines.push('Nota de corte: '+NF2.format(s.corte)+' · tu nota para esta carrera: '+NF2.format(notaEf(s)));lines.push('Pública: 1.300 € al año · privada: '+eur(s.rama==='sal'&&s.corte>12?20000:9500)+' al año')}
  else if(s.course)lines.push('Coste: '+(s.cost?eur(s.cost):'gratis'));else if(s.cost)lines.push('Coste: '+eur(s.cost)+' en total');else if(s.costY)lines.push('Coste: '+eur(s.costY)+' al año');
  if(s.pay)lines.push('Te pagan '+eur(s.pay)+' al mes mientras estudias.');
  if(jobs.length)lines.push('Salidas: '+jobs.map(j=>G(j.n)+' ('+eur(netAnnual(j.sal)/12)+' netos/mes)').join(', ')+'.');
  else if(s.kind==='bach')lines.push('Al terminar haces la PAU para entrar en la universidad.');
  const m=missing(s.req);if(m.length)lines.push('Necesitas: '+m.join(', ')+'.');
  if(S.tit[id])lines.push('Ya tienes este título.');
  const b=[{t:'Cerrar'}],go=(mode,priv)=>()=>{enroll(id,mode,priv);UI.est={}};
  if(!S.tit[id]&&!m.length){
    if(s.course)b.push({t:'Apuntarte',pri:1,fn:go('pres')});
    else if(s.kind==='grado'){if(notaEf(s)>=s.corte){b.push({t:'Universidad pública',pri:1,fn:go('pres')});if(a>=18)b.push({t:'A distancia',fn:go('dist')})}if(id!=='grado_agm')b.push({t:'Universidad privada',fn:go('pres',1)})}
    else{b.push({t:'Presencial',pri:1,fn:go('pres')});if(a>=18)b.push({t:'A distancia',fn:go('dist')})}}
  ask(s.n,lines.join('\n'),b)}

// ---------- TRABAJO ----------
const JOB_CATS=[['para','Para ti'],['sin','Sin estudios'],['pt','Media jornada'],['fp','FP y oficios'],['uni','Universidad'],['dir','Cargos directivos'],['ext','En el extranjero'],['opo','Oposiciones'],['fama','Fama y talento']];
function trabajo(){const j=J(),a=age();
  return `<h1>Trabajo</h1>
  ${j?`<section class="card hi"><small>${j.kind==='fame'?'Tu carrera':'Tu trabajo'}</small><h3>${esc(G(j.n))}</h3>
     ${j.kind==='fame'?`<p class="meta">Fama ${Math.round(S.fama)} / 100 · ganas unos ${eur(Math.max(0,S.job.lastFame||0)*12)} al año</p>${bar(S.fama,'o')}`
     :`<p class="meta">${j.pt?'Media jornada':j.kind==='pub'||j.pub?'Plaza fija':'Categoría: '+RANKS[S.job.rank].n} · ${eur(jobGross())} brutos al año · <b>${eur(netAnnual(jobGross())/12)} netos al mes</b>${j.v?' · con comisiones':''} · ${Math.floor(S.job.m/12)} años en el puesto</p>
       <span class="lab">Rendimiento ${Math.round(S.job.perf)}</span>${bar(S.job.perf)}`}
     <div class="seg">${DED.map((d,i)=>`<button class="${S.dedW===i?'on':''}" data-a="dedW" data-v="${i}">${['Lo justo','Normal','A tope'][i]}</button>`).join('')}</div>
     <div class="btns">${j.kind!=='fame'&&!j.pt&&j.kind!=='pub'&&!j.pub?`<button data-a="promo">Pedir un ascenso</button>`:''}<button class="ghost" data-a="quit">Dejar el trabajo</button>${a>=63?'<button data-a="retire">Jubilarte</button>':''}</div></section>`:''}
  ${S.paro?`<section class="card"><b>En paro</b><p class="meta">Cobras ${eur(S.paro.amt)} al mes durante ${S.paro.left} meses más.</p></section>`:''}
  ${S.retired?`<section class="card"><b>${sexo('Jubilado','Jubilada')}</b><p class="meta">Pensión: ${eur(netAnnual(S.pension)/12)} netos al mes.</p></section>`:''}
  ${!j&&!S.retired&&a>=63?'<section class="card"><button class="pri" data-a="retire">Jubilarte</button><p class="meta">Antes de los 67 la pensión se reduce.</p></section>':''}
  ${S.opo?`<section class="card hi"><small>Preparando oposición</small><h3>${esc(G(OPO[S.opo.id].n))}</h3>${bar((1-S.opo.left/(S.opo.att?12:OPO[S.opo.id].prep))*100,'o')}<p class="meta">Examen en ${S.opo.left} meses${S.opo.att?' · intento '+(S.opo.att+1):''} · academia 150 € al mes${fullTime()?' · trabajando a jornada completa tienes menos opciones':''}</p><div class="seg">${DED.map((d,i)=>`<button class="${S.dedS===i?'on':''}" data-a="dedS" data-v="${i}">${d} dedicación</button>`).join('')}</div><button class="ghost" data-a="quitOpo">Dejar de prepararla</button></section>`:''}
  ${S.mirPct!=null?`<section class="card hi"><h3>Elige tu especialidad MIR</h3><p class="meta">Quedaste por delante del ${Math.round(S.mirPct*100)} % de aspirantes.</p><div class="list">${MIR.map(([id,n,mp,y,sal])=>`<div class="row"><div class="info"><b>${n}</b><div class="meta">${y} años de residencia · luego ${eur(sal)} brutos al año${S.mirPct<mp?' · necesitas quedar por delante del '+Math.round(mp*100)+' %':''}</div></div><button class="pri" data-a="mir" data-v="${id}" ${S.mirPct<mp?'disabled':''}>Elegir</button></div>`).join('')}</div><button data-a="mirAgain">Repetir el MIR el año que viene</button></section>`:''}
  <p class="lead">Puedes pedir cada trabajo una vez al año. Los sueldos se ajustan a tu ciudad (${city()[0]}).</p>
  ${chips('trabajo',JOB_CATS)}${search('Buscar trabajo…')}<div id="lst">${LISTS.trabajo()}</div>`}
function trabajoList(){const f=UI.f.trabajo;
  if(f==='opo')return Object.values(OPO).filter(o=>match(G(o.n))).map(o=>{const ok=hasReq(o.req);return `<div class="row"><div class="info"><b>${esc(G(o.n))}</b><div class="meta">${o.prep} meses de preparación${o.res==='mir'?' · eliges especialidad según tu nota':o.res?' · residencia de '+o.res[0]+' años y luego '+eur(o.sal)+' al año':' · plaza fija de '+eur(o.sal)+' brutos al año ('+eur(netAnnual(o.sal)/12)+' netos al mes)'} · ${o.p>=.5?'fácil':o.p>=.15?'difícil':o.p>=.07?'muy difícil':'durísima'}</div>${reqHtml(o.req)}</div><button class="pri" data-a="opo" data-v="${o.id}" ${ok&&!S.opo?'':'disabled'}>Preparar</button></div>`}).join('');
  let list=Object.values(JOBS).filter(j=>j.kind!=='pub'&&match(G(j.n)));
  if(f==='para')list=list.filter(j=>hasReq(j.req)&&j.kind!=='fame').sort((x,y)=>y.sal-x.sal);else list=list.filter(j=>j.sec===f).sort((x,y)=>x.sal-y.sal);
  if(f==='fama')return list.map(j=>{const ok=hasReq(j.req)&&age()<=j.maxAge;return `<div class="row"><div class="info"><b>${esc(G(j.n))}</b><div class="meta">Depende de tu ${j.stat} y de tu fama · en la cima, hasta ${eur(j.top)} al mes${j.maxAge<99?' · hay que empezar antes de los '+(j.maxAge+1)+' años':''}</div>${reqHtml(j.req)}</div><button class="pri" data-a="apply" data-v="${j.id}" ${ok&&(!S.job||S.job.id!==j.id)?'':'disabled'}>Empezar</button></div>`}).join('');
  const tot=list.length;list=list.slice(0,LIMIT);const cm=city()[2];
  return (f==='para'&&!tot?'<p class="meta">Ahora mismo no cumples los requisitos de ningún trabajo. Mira las demás categorías para ver qué piden.</p>':'')+list.map(j=>{const ok=hasReq(j.req),cool=S.cool['ap_'+j.id]>S.t,mine=S.job&&S.job.id===j.id,sal=j.sal*(j.sec==='ext'?1:cm);
    return `<div class="row"><div class="info"><b>${esc(G(j.n))}</b><div class="meta">${eur(sal)} brutos al año · ${eur(netAnnual(sal)/12)} netos al mes${j.pt?' · media jornada':''}${j.v?' · más comisiones':''}${ok?' · te cogen un '+Math.round(chance(j)*100)+' % de las veces':''}</div>${reqHtml(j.req)}</div>
    <button class="pri" data-a="apply" data-v="${j.id}" ${ok&&!cool&&!mine?'':'disabled'}>${mine?'Es tu trabajo':cool?'El año que viene':'Solicitar'}</button></div>`}).join('')+(tot>LIMIT?`<p class="meta">Se ven ${LIMIT} de ${tot}. Usa el buscador para encontrar el resto.</p>`:'')}

// ---------- EMPRESAS ----------
function plTable(P,y){const e=P.ventas-P.cv-P.pers-P.fijos-P.mkt-P.ger-P.sue;const r=(n,v,cls)=>Math.round(v)||cls?`<tr class="${cls||''}"><td>${n}</td><td>${v<-.5?'−':''}${NF0.format(Math.abs(v))} €</td></tr>`:'';
  return `<table class="pl"><caption>${y}</caption>${r('Ventas',P.ventas,'b')}${r('Coste de lo vendido',-P.cv)}${r('Personal (con Seguridad Social)',-P.pers)}${r('Alquiler y gastos fijos',-P.fijos)}${P.mkt?r('Publicidad',-P.mkt):''}${P.ger?r('Gerente',-P.ger):''}${P.sue?r('Tu sueldo',-P.sue):''}
    ${r('Resultado de explotación',e,'b sep')}${P.int?r('Intereses',-P.int):''}${P.is!=null&&P.is?r('Impuesto de sociedades',-P.is):''}${P.bai!=null?r('Beneficio neto',P.bai-(P.is||0),'b sep'):''}</table>`}
function chart(h){if(!h.length)return '';const mx=Math.max(1,...h.map(x=>Math.abs(x.ventas)));return `<div class="cols" aria-label="Ventas por año">${h.slice(-10).map(x=>`<div><i style="height:${Math.max(2,x.ventas/mx*100)}%"></i><b class="${x.bn>=0?'pos':'neg'}" style="bottom:${Math.max(2,x.ventas/mx*100)}%">${x.bn>=0?'':'−'}</b><small>${String(x.y).slice(2)}</small></div>`).join('')}</div>`}
function negocios(){const N=UI.neg;
  if(N.u){const b=S.emp.find(x=>x.u===N.u);if(b)return empresaView(b);UI.neg={}}
  if(N.sec)return fundarView(SEC[N.sec]);
  if(N.grp)return `<button class="back" data-a="negBack">‹ Volver</button><h1>${GRUPOS_NEG[N.grp][0]}</h1><p class="lead">${GRUPOS_NEG[N.grp][1]}</p><div id="lst">${negociosList()}</div>`;
  const v=vivas(),old=S.emp.filter(b=>b.cerrada);
  return `<h1>Empresas</h1>
  ${v.length?`<div class="cos">${v.map(b=>{const s=SEC[b.sec],L=b.hist[b.hist.length-1];return `<button class="co" data-a="negOpen" data-v="${b.u}"><span class="co-h"><b>${esc(b.nombre)}</b><span class="tag ${b.forma==='sl'?'ok':''}">${b.forma==='sl'?'S. L.':'Autónomo'}</span></span>
    <span class="meta">${s.n} · ${CIUDADES[b.city][0]}${s.st?' · '+(b.arr?eur(b.arr)+' de ventas al año':'sin producto todavía'):' · '+b.units+' '+(b.units>1?s.un:s.u1)}</span>
    <span class="co-k"><span><small>Valor${b.pct<1?' (tu parte)':''}</small><b>${eur(Math.max(0,valorEmpresa(b))*b.pct)}</b></span><span><small>${L?'Beneficio '+L.y:'Este año'}</small><b class="${(L?L.bn:b.cur.ventas)>=0?'pos':'neg'}">${eur(L?L.bn:b.e12.reduce((a,c)=>a+c,0))}</b></span>${b.forma==='sl'?`<span><small>Caja</small><b>${eur(b.caja)}</b></span>`:''}</span></button>`}).join('')}</div>`
   :`<section class="card hi"><b>Así empieza casi todo el mundo que se hace rico en España: con un negocio propio.</b><p class="meta">Puedes empezar desde los 16 con algo que no necesita dinero, ahorrar, y dar el salto a un local, una cadena o una startup. Lo que cuenta es la caja, no las ventas.</p></section>`}
  <h2>Montar una empresa</h2>
  <div class="paths">${Object.entries(GRUPOS_NEG).map(([g,[n,d]])=>{const l=Object.values(SEC).filter(s=>s.grp===g),ok=l.filter(s=>hasReq(s.req)).length,min=Math.min(...l.map(s=>s.inv));
    return `<button class="path" data-a="negGrp" data-v="${g}"><b>${n}</b><span>${d}</span><em>${ok?ok+' a tu alcance · desde '+eur(min):'Todavía no cumples los requisitos'}</em></button>`}).join('')}</div>
  ${old.length?`<h3 class="grp">Empresas que tuviste</h3><ul class="locked">${old.map(b=>`<li><b>${esc(b.nombre)}</b><span>${SEC[b.sec].n} · ${b.fund}–${b.cerrada}${b.vendida?' · vendida, te llevaste '+eur(b.vendida):' · cerrada'}</span></li>`).join('')}</ul>`:''}`}
function negociosList(){const g=UI.neg.grp;return Object.values(SEC).filter(s=>s.grp===g).sort((a,b)=>a.inv-b.inv).map(s=>{const ok=hasReq(s.req);
  const e=s.st?null:s.ventas*s.mg-s.emp*s.sal*1.32-s.fijos;
  return `<button class="row pick" data-a="negSec" data-v="${s.id}"><span class="info"><b>${esc(s.n)}</b><span class="meta">Inversión ${eur(s.inv)}${s.st?' · puede no valer nada o valer millones':' · ventas de '+un(s.u1)+' que funciona: '+eur(s.ventas)+' al año · beneficio típico '+eur(e)}</span>${ok?'':`<span class="req">Necesitas: ${missing(s.req).map(esc).join(' · ')}</span>`}</span><span class="chev">›</span></button>`}).join('')}
function fundarView(s){const ok=hasReq(s.req),c=costeFundar(s,UI.neg.forma||'sl'),forma=UI.neg.forma||(s.inv<5000?'aut':'sl');const cf=costeFundar(s,forma);
  const e=s.ventas*s.mg-s.emp*s.sal*1.32-s.fijos;const prest=!!UI.neg.prest&&cf.prest>0;const propio=cf.tot-(prest?cf.prest:0);
  return `<button class="back" data-a="negBack">‹ Volver</button><h1>${esc(s.n)}</h1>
  <section class="card">${s.st?`<p>Una startup no da dinero durante años. Pagas un equipo pequeño, lanzas un producto y, si crece, buscas inversores que pongan dinero a cambio de una parte de la empresa. La mayoría cierran; unas pocas se venden por millones.</p>`
    :`<table class="pl"><caption>${esc(cap(un(s.u1)))} que ya funciona, en un año normal</caption><tr><td>Ventas</td><td>${eur(s.ventas)}</td></tr><tr><td>Coste de lo vendido</td><td>−${eur(s.ventas*(1-s.mg))}</td></tr>${s.emp?`<tr><td>${NF1.format(s.emp)} empleado${s.emp!==1?'s':''} (con Seguridad Social)</td><td>−${eur(s.emp*s.sal*1.32)}</td></tr>`:''}<tr><td>Alquiler y gastos fijos</td><td>−${eur(s.fijos)}</td></tr><tr class="b sep"><td>Resultado</td><td>${eur(e)}</td></tr></table>
    <p class="meta">El primer año se vende bastante menos: hay que hacerse con clientes. ${s.own?'Este negocio lo haces tú con tus manos: si tienes otro trabajo a jornada completa rinde mucho menos.':'Lo puedes dirigir tú o contratar a un gerente.'} Riesgo ${s.vol<.25?'bajo':s.vol<.45?'medio':'alto'}${s.ciclo>=1.2?' y muy sensible a las crisis':''}.</p>`}</section>
  ${ok?`<section class="card form">
    <label>Nombre de la empresa<input id="f-nombre" maxlength="40" value="${esc(UI.neg.nombre||sugerirNombre(s))}"></label>
    <span class="lab">Forma jurídica</span><div class="seg"><button class="${forma==='aut'?'on':''}" data-a="negForma" data-v="aut">Autónomo</button><button class="${forma==='sl'?'on':''}" data-a="negForma" data-v="sl">Sociedad limitada</button></div>
    <p class="meta">${forma==='aut'?'Sin gastos de constitución. Lo que gana el negocio es tuyo y tributa en tu IRPF (hasta el 47 %). Respondes con todo tu patrimonio si va mal. Pagas cuota de autónomos: 80 € al mes el primer año (tarifa plana) y luego de 205 a 530 € según lo que ganes.':'Cuesta unos 700 € montarla (notaría y registro). Paga el 25 % de impuesto de sociedades (15 % los dos primeros años con beneficios). El dinero es de la empresa: lo sacas con un sueldo o repartiendo dividendos. Si quiebra, solo pierdes lo que metiste (salvo lo que avales).'}</p>
    ${cf.prest>0?`<label class="sw"><input type="checkbox" data-a="negPrest" ${prest?'checked':''}> Pedir un préstamo al banco de ${eur(cf.prest)} (al ${NF2.format(S.tipo+3.5)} %, 7 años, con tu aval personal)</label>`:''}
    <ul class="ledger"><li><span>Inversión inicial</span><b>${eur(cf.inv)}</b></li><li><span>Dinero para aguantar los primeros meses</span><b>${eur(cf.colchon)}</b></li>${forma==='sl'?'<li><span>Notaría y registro</span><b>700 €</b></li>':''}${prest?`<li><span>Préstamo del banco</span><b class="pos">−${eur(cf.prest)}</b></li>`:''}<li class="tot"><span>Pones tú</span><b>${eur(propio)}</b></li></ul>
    <button class="pri wide" data-a="fundar" data-v="${s.id}" ${S.money>=propio&&age()>=(s.grp==='cero'?16:18)?'':'disabled'}>${S.money>=propio?'Fundar la empresa':'Te faltan '+eur(propio-S.money)}</button>
    ${S.money<propio&&S.padres.some(p=>p.vivo)&&age()>=18?`<button data-a="familia" ${S.cool.familia>S.t?'disabled':''}>Pedir dinero a tu familia</button>`:''}</section>`
   :`<section class="card"><p class="req">Necesitas: ${missing(s.req).map(esc).join(' · ')}</p></section>`}`}
function sugerirNombre(s){const ap=S.name.split(' ')[1];return pick([pick(NOMBRES_EMPRESA)+' '+pick(['Group','Studio','Lab','& Co']),s.n.split(' ')[0]+' '+ap,pick(NOMBRES_EMPRESA)+' '+city()[0].split(' ').pop(),ap+' e Hijos',pick(NOMBRES_EMPRESA)])}
function empresaView(b){const s=SEC[b.sec],L=b.last,v=valorEmpresa(b),deuda=b.deuda.reduce((t,l)=>t+l.bal,0),uc=UNIT_INV(b,s);
  const curE=b.cur.ventas-b.cur.cv-b.cur.pers-b.cur.fijos-b.cur.mkt-b.cur.ger-b.cur.sue;
  return `<button class="back" data-a="negBack">‹ Tus empresas</button><h1>${esc(b.nombre)}</h1>
  <p class="lead">${esc(s.n)} · ${CIUDADES[b.city][0]} · desde ${b.fund} · ${b.forma==='sl'?'sociedad limitada':'autónomo'}${b.pct<1?' · tienes el '+NF1.format(b.pct*100)+' %':''}</p>
  <div class="kpis"><div><small>Valor de la empresa</small><b>${eur(Math.max(0,v))}</b>${b.pct<1?`<small>tu parte: ${eur(Math.max(0,v)*b.pct)}</small>`:''}</div>
    ${b.forma==='sl'?`<div><small>Caja</small><b class="${b.caja>=0?'':'neg'}">${eur(b.caja)}</b></div>`:''}<div><small>Deuda</small><b>${eur(deuda)}</b></div>
    ${s.st?`<div><small>Ventas al año</small><b>${eur(b.arr)}</b><small>${b.arr?'crece '+pct(Math.pow(1+Math.max(-.5,b.g),12)-1)+' al año':'el producto sale en '+Math.max(1,b.launch-b.m)+' meses'}</small></div><div><small>Equipo</small><b>${b.team?b.team+' personas':'Solo tú'}</b></div>`:`<div><small>${cap(b.units>1?s.un:s.u1)}</small><b>${b.units}</b></div><div><small>Reputación</small><b>${Math.round(b.rep)} / 100</b></div>`}</div>
  ${chart(b.hist)}
  <div class="grid2">${L?`<section class="card">${plTable(L,'Cuentas de '+b.hist[b.hist.length-1].y+(L.n&&L.n<12?' ('+L.n+' meses)':''))}</section>`:''}<section class="card">${plTable(b.cur,'Este año hasta ahora')}${!L?'<p class="meta">Las cuentas del año se cierran en diciembre.</p>':''}</section></div>
  <h2>Decisiones</h2>
  <section class="card">
  ${s.st?`<span class="lab">Tamaño del equipo</span><div class="chips">${[0,2,5,10,25,60,150,400].map(n=>`<button class="chip ${b.team===n?'on':''}" data-a="team" data-u="${b.u}" data-v="${n}">${n?n+' · '+eur(n*s.sal*1.32/12)+'/mes':'Solo tú, sin sueldo'}</button>`).join('')}</div>
    <p class="meta">Más gente hace crecer más rápido, pero la caja se acaba antes. Ahora gastáis unos ${eur(-Math.min(0,b.e12.slice(-3).reduce((a,c)=>a+c,0)/Math.max(1,b.e12.slice(-3).length)))} al mes más de lo que entra: ${b.caja>0&&b.e12.length&&b.e12[b.e12.length-1]<0?'os queda caja para unos '+Math.floor(b.caja/-b.e12[b.e12.length-1])+' meses':'ya ganáis dinero o no queda caja'}.</p>
    <div class="btns"><button class="pri" data-a="ronda" data-u="${b.u}">Buscar inversores (${['presemilla','semilla','Serie A','Serie B','Serie C'][b.stage]||'—'})</button></div>`
  :`<span class="lab">Precios</span><div class="seg">${['Baratos','Normales','Caros'].map((n,i)=>`<button class="${b.precio===i?'on':''}" data-a="precio" data-u="${b.u}" data-v="${i}">${n}</button>`).join('')}</div>
    <span class="lab">Publicidad</span><div class="seg">${['Nada','2 % de las ventas','5 %','10 %'].map((n,i)=>`<button class="${b.mkt===i?'on':''}" data-a="mkt" data-u="${b.u}" data-v="${i}">${n}</button>`).join('')}</div>
    <div class="btns"><button class="pri" data-a="unitUp" data-u="${b.u}" ${b.units>=s.max?'disabled':''}>Abrir ${esc(otro(s.u1))} · ${eur(uc)}</button>${b.units>1?`<button data-a="unitDown" data-u="${b.u}">Cerrar ${esc(un(s.u1))}</button>`:''}</div>`}
  ${s.own?'':`<label class="sw"><input type="checkbox" data-a="gerente" data-u="${b.u}" ${b.gerente?'checked':''}> Contratar un gerente que la dirija (${eur(gerenteCoste(b))} al año)</label>`}
  ${b.forma==='sl'?`<span class="lab">Tu sueldo como administrador (bruto al mes)</span><div class="chips">${[0,1200,2500,5000,10000,25000].map(n=>`<button class="chip ${b.sueldo===n?'on':''}" data-a="sueldo" data-u="${b.u}" data-v="${n}">${n?eur(n):'Sin sueldo'}</button>`).join('')}</div>
    <span class="lab">Mover dinero (cantidad: ${UI.amt==='all'?'todo':eur(UI.amt)})</span><div class="chips">${[1000,10000,100000,1e6,'all'].map(v=>`<button class="chip ${UI.amt===v?'on':''}" data-a="amt" data-v="${v}">${v==='all'?'Todo':eur(v)}</button>`).join('')}</div>
    <div class="btns"><button data-a="meter" data-u="${b.u}" ${S.money>0?'':'disabled'}>Meter dinero en la empresa</button><button data-a="dividendo" data-u="${b.u}" ${b.caja>0?'':'disabled'}>Repartir dividendos</button><button data-a="empLoan" data-u="${b.u}">Pedir un préstamo para la empresa</button></div>
    <p class="meta">Los dividendos pagan entre el 19 y el 30 % en tu declaración. El sueldo tributa como el de cualquier nómina.</p>`:''}
  </section>
  <div class="btns end"><button data-a="vender" data-u="${b.u}">Vender la empresa</button><button class="ghost" data-a="cerrar" data-u="${b.u}">Cerrar la empresa</button></div>`}

// ---------- FINANZAS ----------
function spark(h){const mn=Math.min(...h),mx=Math.max(...h);return `<svg class="spark" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true"><polyline points="${h.map((v,i)=>(i/(h.length-1)*100).toFixed(1)+','+(30-(v-mn)/(mx-mn||1)*28).toFixed(1)).join(' ')}" style="stroke:${h[h.length-1]>=h[Math.max(0,h.length-13)]?'var(--verde)':'var(--naranja)'}"/></svg>`}
const FIN_CATS=['Índices','España','EE. UU. y Europa','Renta fija','Oro y materias primas','Criptomonedas','Otras'];
function finanzas(){const iv=invVal(),ov=ownVal(),bv=empVal(),d=debt(),nw=netWorth();
  const parts=[['Dinero en cuenta',Math.max(0,S.money)],['Cuenta remunerada',S.ahorro],['Inversiones',iv],['Inmuebles y bienes',ov],['Tus empresas',bv]];const mx=Math.max(1,...parts.map(p=>p[1]),d);
  return `<h1>Finanzas</h1><p class="lead">Aquí guardas e inviertes tu dinero para que crezca. Lo más sencillo: la cuenta remunerada (sin riesgo) o un fondo indexado (a largo plazo).</p>
  <section class="card"><small>Patrimonio neto</small><div class="big ${nw<0?'neg':''}">${eur(nw)}</div>
   <div class="bars">${parts.map(([n,v])=>`<div><span>${n}</span><b>${eur(v)}</b>${bar(v/mx*100)}</div>`).join('')}<div><span>Deudas</span><b class="${d?'neg':''}">${d?'-':''}${eur(d)}</b>${bar(d/mx*100,'o')}</div></div></section>
  <section class="card eco e${S.eco}"><div class="split"><div><small>La economía</small><b>${ECO[S.eco]}</b></div><div><small>Tipos del BCE</small><b>${NF2.format(S.tipo)} %</b></div><div><small>Vivienda desde 2026</small><b>${pct(S.hpi-1)}</b></div></div></section>
  <section class="card"><span class="lab" style="margin-top:0">Cantidad para operar</span><div class="chips">${[100,1000,10000,100000,1e6,'all'].map(v=>`<button class="chip ${UI.amt===v?'on':''}" data-a="amt" data-v="${v}">${v==='all'?'Todo':eur(v)}</button>`).join('')}</div>
    <div class="split"><div><small>Cuenta remunerada · ${NF2.format(Math.max(0,S.tipo-.6))} % TAE</small><div class="big sm">${eur(S.ahorro)}</div></div><div class="btns"><button class="pri" data-a="dep">Ingresar</button><button data-a="wd">Sacar</button></div></div></section>
  <h2>Invertir</h2>
  <p class="meta">Precios de partida aproximados a finales de 2025. Desde ahí el mercado lo simula el juego con la volatilidad real de cada activo, y reacciona a las crisis y a los tipos de interés: no son cotizaciones en directo.</p>
  ${chips('fin',FIN_CATS.map(c=>[c,c]))}<div id="lst">${LISTS.finanzas()}</div>
  <h2>Préstamos</h2><section class="card">${S.loans.length?S.loans.map((l,i)=>`<div class="row"><div class="info"><b>${esc(l.n)}</b><div class="meta">Pendiente ${eur(l.bal)} · cuota ${eur(l.cuota)} al mes · ${NF2.format(l.r*100)} %</div></div><button data-a="payLoan" data-v="${i}">Liquidar</button></div>`).join(''):'<p class="meta">No tienes préstamos.</p>'}
   <span class="lab">Pedir un préstamo personal (${NF2.format(S.tipo+5.5)} %, 5 años)</span><div class="btns">${[3000,10000,30000,75000].map(v=>`<button data-a="loan" data-v="${v}" ${age()<18?'disabled':''}>${eur(v)}</button>`).join('')}</div>
   <p class="meta">El banco te presta como mucho lo que ingresas en un año (hasta 75.000 €).</p></section>
  <h2>Juegos de azar</h2><section class="card"><span class="lab" style="margin-top:0">Lotería de Navidad cada diciembre (20 € el décimo)</span><div class="chips">${[0,1,5,20,100].map(n=>`<button class="chip ${S.lotN===n?'on':''}" data-a="lot" data-v="${n}">${n?n+' décimo'+(n>1?'s':''):'No juego'}</button>`).join('')}</div>
   <p class="meta">De cada 100 € jugados, Loterías devuelve 70 en premios. El Gordo toca a 1 de cada 100.000 décimos.</p></section>`}
function finanzasList(){const f=UI.f.fin;let out='';
  if(f==='Otras')out+=`<div class="row"><div class="info"><b>Business angel: invertir en una startup</b><div class="meta">25.000 € en una startup que empieza. En 4 a 8 años sabrás qué pasa: la mayoría cierran, unas pocas multiplican el dinero por 10 o por 50.</div>${(S.angel||[]).length?`<div class="meta">Tienes dinero en: ${S.angel.map(a=>esc(a.n)).join(', ')}</div>`:''}</div><button class="pri" data-a="angel" ${S.money>=25000&&age()>=18?'':'disabled'}>Invertir 25.000 €</button></div>`;
  return out+ACT.filter(a=>a.type===f).map(a=>{const h=S.hist[a.id],p=S.prices[a.id],ch=p/h[Math.max(0,h.length-13)]-1,ch5=p/h[Math.max(0,h.length-61)]-1,my=S.inv[a.id];
  return `<div class="row asset"><div class="info"><b>${esc(a.n)}</b><div class="meta"><b>${eur(p)}</b> · <span class="${ch>=0?'pos':'neg'}">${pct(ch)} en un año</span> · <span class="${ch5>=0?'pos':'neg'}">${pct(ch5)} en 5</span>${a.div?' · dividendo '+NF1.format(a.div*100)+' %':''}</div>
   ${my?`<div class="meta">Tienes ${eur(my.q*p)} · <span class="${my.q*p>=my.c?'pos':'neg'}">${pct(my.q*p/my.c-1)}</span></div>`:''}</div>${spark(h)}
   <div class="btns"><button class="pri" data-a="invBuy" data-v="${a.id}" ${S.money<1?'disabled':''}>Comprar</button><button data-a="invSell" data-v="${a.id}" ${my?'':'disabled'}>Vender</button><button data-a="invSellAll" data-v="${a.id}" ${my?'':'disabled'}>Todo</button></div></div>`}).join('')}

// ---------- COMPRAS ----------
const CATS=[...new Set(TIENDA.map(t=>t[1]))];
function compras(){return `<h1>Compras</h1><p class="lead">Coches, casas, arte, reliquias… Las casas puedes vivirlas o alquilarlas, y el arte y las reliquias suelen subir de valor.</p><div class="cats">${chips('compras',[['mio','Lo que tienes ('+S.own.length+')'],...CATS.map(c=>[c,c])])}</div>${UI.f.compras==='mio'?'':search('Buscar…')}<div id="lst">${LISTS.compras()}</div><p class="meta credit">Fotos: Unsplash.</p>`}
const COMPORTA={car:'Pierde valor cada año',classic:'Suele revalorizarse',house:'Sigue el precio de la vivienda',art:'Su valor sube y baja',relic:'Suele revalorizarse',collect:'Su valor sube y baja',wine:'Mejora con los años',jewel:'Mantiene su valor',watch:'Suele revalorizarse',boat:'Pierde valor',plane:'Pierde valor',tech:'Pierde valor rápido',pet:'Compañía'};
function comprasList(){const f=UI.f.compras;
  if(f==='mio')return S.own.length?`<div class="shop">${S.own.map(o=>{const it=SHOP[o.id],g=o.val/o.paid-1;return `<div class="item"><div class="pic">${FOTO(it.id)}<span class="badge ${g>=0?'up':'down'}">${pct(g)}</span></div><div class="body"><b class="nm">${esc(it.n)}</b>
    <div class="price">${eur(o.val)}</div><div class="meta">Pagaste ${eur(o.paid)}${it.up?' · '+eur(it.up)+' al mes':''}${o.mode==='alquiler'&&it.yld?' · alquiler '+eur(o.val*it.yld/12)+' al mes':''}</div>
    ${it.model==='house'?`<div class="chips">${it.hab?`<button class="chip ${o.mode==='vivir'?'on':''}" data-a="mode" data-u="${o.u}" data-v="vivir">Vivir aquí</button>`:''}${it.yld?`<button class="chip ${o.mode==='alquiler'?'on':''}" data-a="mode" data-u="${o.u}" data-v="alquiler">Alquilar</button>`:''}<button class="chip ${o.mode==='vacia'?'on':''}" data-a="mode" data-u="${o.u}" data-v="vacia">Sin uso</button></div>`:''}
    ${it.model==='pet'?'':`<div class="btns"><button data-a="sell" data-u="${o.u}">Vender</button></div>`}</div></div>`}).join('')}</div>`:'<p class="meta">Todavía no tienes nada. Elige una categoría arriba para ver lo que puedes comprar.</p>';
  const L=Object.values(SHOP).filter(i=>i.cat===f&&match(i.n));
  return L.length?`<div class="shop">${L.map(i=>{const p=shopPrice(i),ok=hasReq(i.req),n=S.own.filter(o=>o.id===i.id).length,can=ok&&S.money>=p*(i.model==='house'?1.1:1);
    return `<div class="item${can?'':' lock'}"><div class="pic">${FOTO(i.id)}${n?`<span class="badge own">Tienes ${n}</span>`:''}</div><div class="body"><b class="nm">${esc(i.n)}</b>
    <div class="price">${eur(p)}</div><div class="meta">${COMPORTA[i.model]}${i.up?' · '+eur(i.up)+' al mes':''}${i.yld?' · alquilado rinde un '+NF1.format(i.yld*100)+' % al año':''}</div>${reqHtml(i.req)}
    <div class="btns"><button class="pri" data-a="buy" data-v="${i.id}" ${can?'':'disabled'}>Comprar</button>${i.model==='house'&&p>=50000?`<button data-a="buyM" data-v="${i.id}" ${ok&&age()>=18&&S.money>=p*.3?'':'disabled'}>Con hipoteca</button>`:''}</div></div></div>`}).join('')}</div>`:'<p class="meta">No hay nada con ese nombre.</p>'}
const VIEWS={vida,estudios,trabajo,negocios,finanzas,compras};
const LISTS={vida:()=>'',estudios:estudiosList,trabajo:trabajoList,negocios:negociosList,finanzas:finanzasList,compras:comprasList};

// ---------- ventanas ----------
function ask(title,text,btns,force){const m={title,text,btns:btns||[{t:'Vale',pri:1}],force};if(UI.modal&&!force){UI.queue.push(m);return}if(UI.modal)UI.queue.unshift(UI.modal);openModal(m)}
function openModal(m){UI.modal=m;$('#m-t').textContent=m.title;const hx=!!(m.text&&m.text.html!=null);$('#m-x').classList.toggle('html',hx);if(hx)$('#m-x').innerHTML=m.text.html;else $('#m-x').textContent=m.text;
  $('#m-b').innerHTML=m.btns.map((b,i)=>`<button class="${b.pri?'pri':''}" data-mb="${i}">${esc(b.t)}</button>`).join('');$('#modal').hidden=false;const f=$('#m-b button:last-child');if(f)f.focus()}
function closeModal(i){const m=UI.modal;$('#modal').hidden=true;UI.modal=null;const b=m&&m.btns[i];if(b&&b.fn)b.fn();if(UI.queue.length&&!UI.modal)openModal(UI.queue.shift());save();render()}
$('#m-b').addEventListener('click',e=>{const b=e.target.closest('[data-mb]');if(b)closeModal(+b.dataset.mb)});

// ---------- acciones ----------
const emp=d=>S.emp.find(b=>b.u===+d.u);
const A={
  filter:d=>{UI.f[d.k]=d.v;UI.q[UI.tab]='';render()},
  go:d=>{if(d.v==='estudios')UI.est={};if(d.v==='negocios')UI.neg=d.u?{u:+d.u}:{};if(d.f)UI.f[d.v]=d.f;show(d.v)},
  estCat:d=>{UI.est={cat:d.v};UI.q.estudios='';render();scrollTo(0,0)},estRama:d=>{UI.est.rama=d.v;UI.q.estudios='';render();scrollTo(0,0)},
  estBack:()=>{if(UI.est.rama)UI.est={cat:UI.est.cat};else UI.est={};UI.q.estudios='';render();scrollTo(0,0)},estAll:()=>{UI.est.all=1;render()},estInfo:d=>estInfo(d.v),
  dedS:d=>{S.dedS=+d.v;render()},dedW:d=>{S.dedW=+d.v;render()},
  quitStudy:()=>ask('¿Dejar los estudios?','Perderás lo que llevas de '+ST[S.study.id].n+'.',[{t:'Cancelar'},{t:'Dejarlos',pri:1,fn:()=>{log('Dejas '+ST[S.study.id].n+'.');S.study=null}}]),
  pau:()=>{if(S.money<120)return toast('Necesitas 120 €');S.money-=120;pau(false);render()},
  apply:d=>apply(d.v),promo:()=>{tryPromote(true);render()},
  quit:()=>ask('¿Dejar el trabajo?','Si te vas tú no cobras el paro.',[{t:'Cancelar'},{t:'Dejarlo',pri:1,fn:()=>{log('Dejas tu trabajo de '+lc(G(J().n))+'.');S.job=null}}]),
  retire:()=>retire(),opo:d=>startOpo(d.v),quitOpo:()=>{S.opo=null;render()},
  mir:d=>chooseMir(d.v),mirAgain:()=>{S.mirPct=null;S.opo={id:'mir',left:12,att:1};render()},
  // empresas
  negGrp:d=>{UI.neg={grp:d.v};render();scrollTo(0,0)},negSec:d=>{UI.neg={grp:UI.neg.grp,sec:d.v,forma:SEC[d.v].inv<5000?'aut':'sl'};render();scrollTo(0,0)},
  negBack:()=>{UI.neg=UI.neg.sec?{grp:UI.neg.grp}:{};render();scrollTo(0,0)},negOpen:d=>{UI.neg={u:+d.v};render();scrollTo(0,0)},
  negForma:d=>{UI.neg.nombre=($('#f-nombre')||{}).value;UI.neg.forma=d.v;render()},
  fundar:d=>{const s=SEC[d.v],nm=(($('#f-nombre')||{}).value||'').trim()||sugerirNombre(s);nuevaEmpresa(d.v,nm,UI.neg.forma||'sl',!!UI.neg.prest)},
  precio:d=>{emp(d).precio=+d.v;render()},mkt:d=>{emp(d).mkt=+d.v;render()},team:d=>{emp(d).team=+d.v;render()},sueldo:d=>{emp(d).sueldo=+d.v;render()},
  unitUp:d=>{const b=emp(d),s=SEC[b.sec],c=UNIT_INV(b,s);const from=b.forma==='sl'?'caja':'money';
    if(b.forma==='sl'?b.caja<c:S.money<c)return toast(b.forma==='sl'?'La empresa no tiene caja suficiente: mete dinero o pide un préstamo':'Necesitas '+eur(c));
    if(b.forma==='sl')b.caja-=c;else{S.money-=c;b.invertido+=c}b.units++;b.ua.push(0);log(`Abres ${otro(s.u1)} de ${b.nombre} (${b.units} en total).`,'emp');render()},
  unitDown:d=>{const b=emp(d),s=SEC[b.sec];const r=UNIT_INV(b,s)*.25-s.emp*s.sal*.12;b.units--;b.ua.pop();if(b.forma==='sl')b.caja+=r;else S.money+=r;log(`Cierras ${un(s.u1)} de ${b.nombre}.`,'emp');render()},
  gerente:d=>{const b=emp(d);b.gerente=!b.gerente;render()},
  meter:d=>{const b=emp(d),a=amtNow();if(a<1)return;S.money-=a;b.caja+=a;b.invertido+=a;toast('Metes '+eur(a));render()},
  dividendo:d=>{const b=emp(d);let a=UI.amt==='all'?b.caja:Math.min(UI.amt,b.caja);if(a<1)return;b.caja-=a;const mio=a*b.pct,t=ahorroTax(mio);S.money+=mio-t;log(`${b.nombre} reparte ${eur(a)} en dividendos. Te llegan ${eur(mio-t)} después de impuestos.`,'emp');render()},
  empLoan:d=>{const b=emp(d),s=SEC[b.sec];const e=b.e12.reduce((a,c)=>a+c,0),deuda=b.deuda.reduce((t,l)=>t+l.bal,0);const max=Math.max(0,Math.round((Math.max(0,e)*3+(s.st?0:b.units*s.inv*.4)-deuda)/1000)*1000);
    if(max<5000)return toast('El banco no ve la empresa capaz de devolver más deuda');const r=(S.tipo+3.5)/100;
    ask('Préstamo para '+b.nombre,`El banco presta hasta ${eur(max)} al ${NF2.format(r*100)} % a 7 años, con tu aval personal.`,[{t:'Cancelar'},{t:'Pedir '+eur(max),pri:1,fn:()=>{b.caja+=max;b.deuda.push({bal:max,r,cuota:pmt(max,r/12,84),aval:1});log(`${b.nombre} pide un préstamo de ${eur(max)}.`,'emp')}}])},
  ronda:d=>{ronda(emp(d));render()},
  vender:d=>{const b=emp(d),v=Math.round(valorEmpresa(b)*unif(.85,1.08)*[.85,1,1.05][S.eco]/1000)*1000;if(v<=0)return toast('Nadie quiere comprarla: ahora mismo vale menos que sus deudas');
    ask('Vender '+b.nombre,`El mejor comprador que encuentras ofrece ${eur(v)}${b.pct<1?' (tu parte: '+eur(v*b.pct)+')':''}.`,[{t:'No vendo'},{t:'Vender',pri:1,fn:()=>venderEmpresa(b,v)}])},
  cerrar:d=>{const b=emp(d);ask('Cerrar '+b.nombre,'Se despide al personal, se venden los equipos y se pagan las deudas. Lo que sobre es tuyo.',[{t:'Cancelar'},{t:'Cerrar',pri:1,fn:()=>cerrarEmpresa(b,false)}])},
  familia:()=>pedirFamilia(),
  boda:()=>{const p=S.partner,c=[4000,12000,25000,80000,400000][S.life];if(S.money<c)return toast('La boda cuesta '+eur(c));if(S.t-p.m<12)return toast('Lleváis muy poco tiempo');
    if(rnd()<.75){S.money-=c;p.married=true;p.juntos=true;log('Te casas con '+p.n+'. La boda cuesta '+eur(c)+'.','fam');toast('Os habéis casado')}else toast(p.n+' dice que todavía no');render()},
  hijo:()=>{if(S.pend.some(x=>x.k==='bebe'))return toast('Ya estáis esperando un bebé');if(S.cool.hijo>S.t)return toast('Inténtalo más adelante');S.cool.hijo=S.t+12;
    const fert=age()<35?.6:age()<40?.35:age()<45?.12:.02;if(rnd()<fert){S.pend.push({t:S.t+9,k:'bebe'});log('Vais a tener un bebé.','fam');toast('Vais a ser padres')}else toast('Este año no ha habido embarazo');render()},
  romper:()=>ask('¿Seguro?',S.partner.married?'Divorciarte te costará una buena parte de tu dinero.':'Vas a romper con '+S.partner.n+'.',[{t:'Cancelar'},{t:'Sí',pri:1,fn:()=>rompe(S.partner.married?'Te divorcias.':'Rompes con tu pareja.')}]),
  amt:d=>{UI.amt=d.v==='all'?'all':+d.v;render()},
  dep:()=>{const a=amtNow();S.money-=a;S.ahorro+=a;render()},wd:()=>{const a=Math.min(S.ahorro,UI.amt==='all'?S.ahorro:UI.amt);S.ahorro-=a;S.money+=a;render()},
  invBuy:d=>invBuy(d.v),invSell:d=>invSell(d.v,false),invSellAll:d=>invSell(d.v,true),angel:()=>angel(),
  loan:d=>loan(+d.v),payLoan:d=>payLoan(+d.v),lot:d=>{S.lotN=+d.v;render()},
  buy:d=>buy(d.v,false),buyM:d=>buy(d.v,true),sell:d=>sell(+d.u),mode:d=>setMode(+d.u,d.v),
  year:()=>pasarAno(),
  tab:d=>{if(d.v===UI.tab){if(d.v==='estudios')UI.est={};if(d.v==='negocios')UI.neg={}}show(d.v)},
  reset:()=>ask('¿Empezar otra vida?','Perderás esta vida y todo lo que tienes.',[{t:'Cancelar'},{t:'Empezar de cero',pri:1,fn:()=>{S=newLife();save();startScreen()}}]),
};
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el||el.disabled||el.tagName==='SELECT'||el.tagName==='INPUT')return;const f=A[el.dataset.a];if(f){f(el.dataset,el);if(!['year','tab'].includes(el.dataset.a))save()}});
document.addEventListener('change',e=>{const el=e.target,k=el.dataset.a;
  if(k==='home'){if(el.value!=='padres'&&age()<18){toast('Necesitas 18 años');return render()}S.home=el.value;S.own.forEach(o=>{if(o.mode==='vivir'&&'own:'+o.u!==S.home)o.mode='vacia'});const h=homeItem();if(h)h.mode='vivir';S.rentMul=1;log('Te mudas: '+(h?SHOP[h.id].n.toLowerCase():HOMES[S.home].n.toLowerCase())+'.')}
  else if(k==='ciudad'){const c=+el.value;if(age()<18){toast('Necesitas 18 años');return render()}if(S.money<1500){toast('Mudarte cuesta unos 1.500 €');return render()}S.money-=1500;S.city=c;if(S.home==='padres')S.home='habitacion';S.rentMul=1;log('Te mudas a '+CIUDADES[c][0]+'.')}
  else if(k==='life')S.life=+el.value;
  else if(k==='seguro'){S.seguro=el.checked;toast(S.seguro?'Contratas un seguro médico privado':'Das de baja el seguro médico')}
  else if(k==='gerente'){const b=emp(el.dataset);b.gerente=el.checked}
  else if(k==='negPrest'){UI.neg.nombre=($('#f-nombre')||{}).value;UI.neg.prest=el.checked}
  else return;save();render()});
document.addEventListener('input',e=>{if(e.target.dataset.q!=null){UI.q[UI.tab]=e.target.value;const l=$('#lst');if(l)l.innerHTML=LISTS[UI.tab]()}
  if(e.target.id==='f-nombre')UI.neg.nombre=e.target.value});

// ---------- el año ----------
// Un turno es un año de vida (de cumpleaños a cumpleaños). Si en medio hay que decidir algo, el año se para
// y el botón pasa a «Seguir con el año» para terminarlo.
function pasarAno(){if(!S.started||UI.modal||UI.dead)return;
  if(S.ageM%12===0||!S.turn)S.turn={t0:S.t,L:{},tot:0,edad:age(),nw0:netWorth()};
  do{advance();if(UI.dead||(UI.modal&&UI.modal.btns.length>1)||UI.queue.some(q=>q.btns.length>1))break}while(S.ageM%12!==0);
  const n=S.t-S.turn.t0;S.last={L:S.turn.L,tot:S.turn.tot,n,t0:S.turn.t0,t1:S.t,edad:S.turn.edad,nw0:S.turn.nw0};
  if(S.ageM%12!==0&&!UI.dead)toast('El año se para: tienes algo que decidir');
  if(S.ageM%12===0&&!UI.dead)resumenAno();
  save();render();if(UI.tab==='vida')scrollTo(0,0)}
function resumenAno(){const T=S.last,evs=S.log.filter(l=>l.t>T.t0&&l.t<=T.t1&&l.k!=='x').slice(0,5),led=Object.entries(T.L).filter(([,v])=>Math.abs(v)>=1);
  const nw=netWorth(),ing=led.filter(([,v])=>v>0).reduce((a,[,v])=>a+v,0),gas=led.filter(([,v])=>v<0).reduce((a,[,v])=>a+v,0),p=pasos()[0];
  ask('Cumples '+age()+' años',{html:`<div class="resumen"><div class="kp"><div><small>Ingresos</small><b class="pos">+${eur(ing)}</b></div><div><small>Gastos</small><b class="neg">${eur(gas)}</b></div><div><small>Tu patrimonio</small><b>${eur(nw)}</b>${T.nw0!=null?`<small class="${nw>=T.nw0?'pos':'neg'}">${nw>=T.nw0?'+':''}${eur(nw-T.nw0)} este año</small>`:''}</div></div>
    ${evs.length?`<small class="lab">Lo más importante del año</small><ul>${evs.map(l=>`<li>${esc(l.x)}</li>`).join('')}</ul>`:'<p class="meta">Un año tranquilo.</p>'}
    ${p&&!p.year?`<div class="tip"><small>Te recomendamos</small><b>${esc(p.t)}</b></div>`:''}</div>`},
    [...(p&&!p.year?[{t:p.b,fn:()=>A.go({v:p.go,f:p.f,u:p.u})}]:[]),{t:'Seguir',pri:1}])}

// ---------- inicio ----------
function startScreen(){UI.tab='vida';UI.dead=0;show('vida');
  const P=S,C=CLASES[P.cls];
  $('#m-t').textContent='Tu nueva vida';$('#m-x').textContent='';
  const box=$('#m-b');UI.modal={btns:[]};
  box.innerHTML=`<div class="newlife">${avatar(P,{age:16,tier:0,cls:'ava big',id:9})}
    <label>Nombre<input id="nm" value="${esc(P.name)}" maxlength="40"></label>
    <p class="bio">${sexo('Naciste','Naciste')} en ${CIUDADES[P.city][0]} en una familia ${C[1]}. Tu padre trabaja como ${lc(gtx(P.padres[0].job,'m'))} y tu madre como ${lc(gtx(P.padres[1].job,'f'))}. ${P.hermanos?'Tienes '+P.hermanos+' herman'+(P.hermanos>1?'os':'o')+'.':'Eres hij'+sexo('o','a')+' únic'+sexo('o','a')+'.'} Acabas de terminar la ESO con un ${NF1.format(P.tit.eso.nota)} y tienes ${eur(P.money)} ahorrados.</p>
    <ul class="rasgos">${P.ras.map(r=>`<li><b>${esc(gtx(RAS[r].n,P.sex))}</b><span>${esc(gtx(RAS[r].d,P.sex))}</span></li>`).join('')}</ul>
    <div class="mini">${STATS.map(([k,n])=>`<div><span>${n}<b>${Math.round(P.st[k])}</b></span>${bar(P.st[k])}</div>`).join('')}</div>
    <div class="btns"><button id="otra">Otra persona</button><button class="pri" id="go">Empezar esta vida</button></div></div>`;
  $('#modal').hidden=false;
  $('#otra').onclick=()=>{S=newLife();startScreen()};
  $('#go').onclick=()=>{const v=$('#nm').value.trim();if(v)S.name=v;S.started=true;$('#modal').hidden=true;UI.modal=null;
    log(`Naces en ${city()[0]}, en una familia ${C[1]}. Terminas la ESO con un ${NF1.format(S.tit.eso.nota)}.`);save();UI.est={};show('vida');
    ask('Cómo se juega',{html:`<ol class="howto"><li><b>Tu objetivo: hacerte rico.</b> Empiezas con 16 años y casi sin dinero.</li>
      <li><b>Decide qué hacer</b> en las pestañas de abajo: <b>Estudios</b>, <b>Trabajo</b>, <b>Empresas</b>, <b>Finanzas</b> (ahorrar e invertir) y <b>Compras</b>.</li>
      <li><b>Pulsa el botón naranja</b> de arriba para pasar un año. Cobras, pagas tus gastos y te pasan cosas.</li>
      <li>¿No sabes qué hacer? En <b>Vida</b> tienes siempre <b>«Qué hacer ahora»</b>, y un <b>punto naranja</b> en la pestaña a la que te conviene ir.</li></ol>`},[{t:'Empezar',pri:1}])}}
$('#nav').innerHTML=TABS.map(([id,n,d])=>`<button data-a="tab" data-v="${id}"><svg viewBox="0 0 24 24"><path d="${d}"/></svg>${n}</button>`).join('');
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});addEventListener('pagehide',save);
window.__magnate={advance,pasarAno,get S(){return S},set S(v){S=v},UI,valorEmpresa,nuevaEmpresa,netWorth};
if(!S.turn)S.turn={t0:S.t,L:{},tot:0,edad:age()};
show(UI.tab);if(!S.started)startScreen();
}
