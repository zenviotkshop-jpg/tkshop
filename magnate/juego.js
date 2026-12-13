{
'use strict';
// ================================================================
//  MAGNATE · simulador de vida
// ================================================================
const $=s=>document.querySelector(s);
const KEY='magnate-vida-v1';
const MESES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const rnd=Math.random, clamp=(v,a,b)=>v<a?a:v>b?b:v, pick=a=>a[Math.floor(rnd()*a.length)], rint=(a,b)=>Math.floor(a+rnd()*(b-a+1));
function gauss(){let u=0,v=0;while(!u)u=rnd();while(!v)v=rnd();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf=d=>new Intl.NumberFormat('es-ES',{maximumFractionDigits:d,useGrouping:'always'});
const NF0=nf(0),NF1=nf(1),NF2=nf(2),NF4=nf(4);
function eur(n){const a=Math.abs(n),s=n<0?'-':'';
  if(a>=1e12)return s+NF2.format(a/1e12)+' B €';
  if(a>=1e9)return s+NF2.format(a/1e9)+' mil M €';
  if(a>=1e6)return s+NF2.format(a/1e6)+' M €';
  return s+(a<1?NF4:a<100?NF2:NF0).format(a)+' €'}
const num=n=>NF0.format(n), pct=n=>(n>=0?'+':'')+NF1.format(n*100)+' %';

// ---------------- catálogos ----------------
const ST={}, JOBS={}, ACT=[], SHOP={}, NEG={}, OPO={};
const addJobs=(sid,kind,list)=>list.forEach(([n,sal,extra,comp],i)=>{JOBS['j_'+sid+'_'+i]={id:'j_'+sid+'_'+i,n,sal,req:sid+(extra?','+extra:''),comp:comp||.6,sat:2,sec:kind==='grado'||kind==='master'?'uni':'fp',from:sid}});
BACH.forEach(([id,n,ramas])=>ST[id]={id,n,kind:'bach',req:'eso',months:24,costY:150,ramas,dif:.3});
GM.forEach(([id,n,j])=>{ST['gm_'+id]={id:'gm_'+id,n:'Grado Medio en '+n,kind:'gm',req:'eso',months:24,costY:150,dif:.15};addJobs('gm_'+id,'gm',j)});
GS.forEach(([id,n,j])=>{ST['gs_'+id]={id:'gs_'+id,n:'Grado Superior en '+n,kind:'gs',req:'bach_*|gm_*',months:id==='ciber'?12:24,costY:300,dif:.2};if(id==='ciber')ST['gs_ciber'].req='gs_asir|gs_dam|gs_daw';addJobs('gs_'+id,'gs',j)});
GRADOS.forEach(([id,n,rama,corte,y,j])=>{ST['grado_'+id]={id:'grado_'+id,n:/^(Doble|Academia|Grado Superior)/.test(n)?n:'Grado en '+n,kind:'grado',req:'acceso',rama,corte,months:y*12,dif:.2+(corte-5)/9*.5,pay:id==='agm'?450:0};addJobs('grado_'+id,'grado',j)});
MASTERS.forEach(([id,n,req,y,cost,j])=>{ST['m_'+id]={id:'m_'+id,n,kind:'master',req,months:Math.round(y*12),cost,dif:.12,pay:id==='doctorado'?1350:0};addJobs('m_'+id,'master',j)});
CURSOS.forEach(([id,n,req,m,cost,j,tipo])=>{ST[id]={id,n,kind:tipo,req,months:m,cost,course:1};addJobs(id,'curso',j)});
SINESTUDIOS.forEach(([n,sal,req,comp,pt,sat],i)=>JOBS['se_'+i]={id:'se_'+i,n,sal,req,comp,pt:!!pt,sat,sec:pt?'pt':'sin'});
FAMA.forEach(([id,n,req,stat,top,maxAge,help])=>JOBS['fa_'+id]={id:'fa_'+id,n,req,stat,top,maxAge,help,kind:'fame',sec:'fama',sat:6});
OPOS.forEach(([id,n,req,prep,p,sal,res])=>{OPO[id]={id,n,req,prep,p,sal,res};
  if(res==='mir')return;
  if(res){ST['res_'+id]={id:'res_'+id,n:'Residencia: '+res[1],kind:'res',months:res[0]*12,pay:1900,title:'esp_'+id,job:'je_'+id,hidden:1};
    JOBS['je_'+id]={id:'je_'+id,n:res[1],sal,req:'esp_'+id,comp:.8,sat:5,sec:'uni',pub:1}}
  else JOBS['op_'+id]={id:'op_'+id,n,sal,req:'opo_'+id,kind:'pub',sat:4,sec:'opo'}});
MIR.forEach(([id,n,mp,y,sal])=>{ST['res_mir_'+id]={id:'res_mir_'+id,n:'Residencia MIR en '+n,kind:'res',months:y*12,pay:1950,title:'mir_'+id,job:'jm_'+id,hidden:1};
  JOBS['jm_'+id]={id:'jm_'+id,n:'Médico/a especialista en '+n,sal,req:'mir_'+id,comp:.85,sat:5,sec:'uni'}});
ACTIVOS.forEach(([id,n,type,p,mu,vol,rho,div])=>ACT.push({id,n,type,p,mu,vol,rho,div}));
TIENDA.forEach(([id,cat,n,price,up,fel,model,req,yld,hab])=>SHOP[id]={id,cat,n,price,up,fel,model,req:req||'',yld:yld||0,hab:!!hab});
NEGOCIOS.forEach(([id,n,req,cost,prof,vol])=>NEG[id]={id,n,req,cost,prof,vol});
const RANKS=[{n:'Inicial',m:1,y:0,p:0},{n:'Con experiencia',m:1.18,y:2,p:45},{n:'Senior',m:1.42,y:5,p:60},{n:'Responsable de equipo',m:1.8,y:9,p:72},{n:'Dirección',m:2.6,y:15,p:85}];
const LIFE=[{n:'Austero',c:350,f:-8},{n:'Normal',c:650,f:0},{n:'Cómodo',c:1300,f:6},{n:'Lujoso',c:3500,f:12},{n:'Derroche total',c:12000,f:16}];
const HOMES={padres:{n:'Con tus padres',c:0},habitacion:{n:'Habitación de alquiler',c:380,f:-3},alquiler:{n:'Piso de alquiler',c:900,f:3},lujo:{n:'Piso de alquiler de lujo',c:2600,f:8}};
const HABITS={gym:{n:'Gimnasio',c:45},dieta:{n:'Comer sano',c:80},leer:{n:'Leer cada día',c:15},fumar:{n:'Fumar',c:120}};
const DED=['Poca','Normal','Mucha'];
const FAMILIES=[{k:'humilde',n:'humilde',money:150,paga:20,w:.25},{k:'media',n:'de clase media',money:600,paga:40,w:.5},{k:'acomodada',n:'acomodada',money:3000,paga:80,w:.2},{k:'rica',n:'rica',money:25000,paga:200,w:.05}];

// ---------------- estado ----------------
let S, UI={tab:'vida',q:{},est:{},f:{trabajo:'para',compras:'Coches',fin:'Fondo'},amt:1000,acc:0,modal:null,queue:[]};
function blankMarket(){const prices={},hist={};for(const a of ACT){let p=a.p;const h=[];for(let i=0;i<24;i++){p*=Math.exp(a.mu/12-a.vol*a.vol/24+a.vol/Math.sqrt(12)*gauss());h.push(p)}prices[a.id]=p;hist[a.id]=h}return {prices,hist}}
function newLife(h){
  let fam=FAMILIES[1],r=rnd();for(const f of FAMILIES){if(r<f.w){fam=f;break}r-=f.w}
  const m=h?null:blankMarket();
  return {v:1,started:!!h,name:h?h.name:pick(NOMBRES)+' '+pick(APELLIDOS)+' '+pick(APELLIDOS),gen:h?h.gen:1,t:0,month:8,year:h?h.year:2026,ageM:(h?h.age:16)*12,
    money:h?h.money:fam.money,ahorro:h?h.ahorro:0,fam:h?'heredero':fam.n,paga:h?0:fam.paga,
    st:{salud:rint(85,100),feli:65,int:rint(35,75),forma:rint(30,70),carisma:rint(30,70)},fama:0,
    tit:{eso:{nota:+(5+rnd()*4).toFixed(1)}},notaAcceso:null,ramas:[],
    study:null,curso:null,dedS:1,job:null,dedW:1,opo:null,mirPct:null,paro:null,cotiz:0,cotSum:0,cotRun:0,pension:0,retired:false,expM:0,
    biz:h?h.biz:[],own:h?h.own:[],inv:h?h.inv:{},loans:h?h.loans:[],prices:h?h.prices:m.prices,hist:h?h.hist:m.hist,hpi:h?h.hpi:1,crisis:0,
    home:'padres',life:1,hab:{},partner:null,kids:[],pend:[],cool:{},extra:0,
    log:[],last:null,look:{skin:pick(['#f3d2b8','#e8b991','#c98e63','#8d5a3b','#f7dcc6']),hair:pick(['#2b1d14','#5a3a1e','#8b5a2b','#c9a24b','#111'])},uid:h?h.uid:1,deaths:h?h.deaths:0}}
function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&d.v===1)return d}catch(e){}return newLife()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
S=load();

// ---------------- utilidades de juego ----------------
const age=()=>Math.floor(S.ageM/12);
const fecha=()=>MESES[S.month]+' de '+S.year;
function log(t){S.log.unshift({d:MESES[S.month].slice(0,3)+' '+S.year+' · '+age()+' años',t});if(S.log.length>80)S.log.pop()}
let toastT;function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),2800)}
function hasAtom(a){
  if(!a)return true;
  let m=a.match(/^age(\d+)$/);if(m)return age()>=+m[1];
  m=a.match(/^(int|forma|carisma)(\d+)$/);if(m)return S.st[m[1]==='int'?'int':m[1]]>=+m[2];
  if(a==='acceso')return S.notaAcceso!=null;
  if(a.endsWith('*'))return Object.keys(S.tit).some(t=>t.startsWith(a.slice(0,-1)));
  return !!S.tit[a]}
const hasReq=req=>(req||'').split(',').filter(Boolean).every(p=>p.split('|').some(hasAtom));
function atomLabel(a){
  let m=a.match(/^age(\d+)$/);if(m)return m[1]+' años';
  m=a.match(/^(int|forma|carisma)(\d+)$/);if(m)return {int:'Inteligencia',forma:'Forma física',carisma:'Carisma'}[m[1]]+' '+m[2];
  const P={'bach_*':'Bachillerato','gm_*':'un Grado Medio','gs_*':'un Grado Superior','grado_*':'un grado universitario',acceso:'nota de acceso a la universidad',eso:'la ESO'};
  if(P[a])return P[a];
  if(a.startsWith('mir_')){const x=MIR.find(r=>'mir_'+r[0]===a);return 'especialidad MIR en '+(x?x[1]:'')}
  if(a.startsWith('opo_'))return 'aprobar la oposición';
  if(a.startsWith('esp_'))return 'la especialidad sanitaria';
  return ST[a]?ST[a].n:a}
const missing=req=>(req||'').split(',').filter(Boolean).filter(p=>!p.split('|').some(hasAtom)).map(p=>p.split('|').map(atomLabel).join(' o '));

// ---------------- economía ----------------
function netAnnual(g){if(g<=0)return 0;const ss=Math.min(g,58000)*.0647,base=Math.max(0,g-ss-2000);
  let t=0,prev=0;for(const [lim,r] of [[12450,.19],[20200,.24],[35200,.30],[60000,.37],[300000,.45],[Infinity,.47]]){if(base>prev)t+=(Math.min(base,lim)-prev)*r;prev=lim}
  t=Math.max(0,t-5550*.19);if(g<=16576)t=0;return g-ss-t}
const J=()=>S.job&&JOBS[S.job.id];
const fullTime=()=>{const j=J();return !!(j&&!j.pt&&j.kind!=='fame')};
function jobGross(){const j=J();if(!j)return 0;const y=S.job.m/12;
  if(j.kind==='fame')return Math.max(0,S.job.lastFame||0)*12;
  if(j.kind==='pub'||j.pub)return j.sal*(1+.035*Math.floor(y/3));
  if(j.pt)return j.sal*(1+.01*y);
  return j.sal*RANKS[S.job.rank].m*(1+.012*y)}
const pmt=(P,r,n)=>r?P*r/(1-Math.pow(1+r,-n)):P/n;
const itemVal=o=>o.val;
const invVal=()=>ACT.reduce((s,a)=>s+(S.inv[a.id]?S.inv[a.id].q*S.prices[a.id]:0),0);
const ownVal=()=>S.own.reduce((s,o)=>s+o.val,0);
const bizProfitExp=b=>NEG[b.id].prof*Math.pow(b.lvl,.92);
const bizVal=b=>Math.max(b.inv*.4,(b.avg||bizProfitExp(b))*12*3);
const debt=()=>S.loans.reduce((s,l)=>s+l.bal,0);
const netWorth=()=>S.money+S.ahorro+invVal()+ownVal()+S.biz.reduce((s,b)=>s+bizVal(b),0)-debt();
function monthlyIncome(){let m=0;if(S.job)m+=netAnnual(jobGross())/12;if(S.pension)m+=netAnnual(S.pension)/12;
  S.own.forEach(o=>{if(o.mode==='alquiler')m+=o.val*SHOP[o.id].yld/12*.8});S.biz.forEach(b=>m+=Math.max(0,(b.avg||0)*.75));return m}
const loanPay=()=>S.loans.reduce((s,l)=>s+l.cuota,0);
const homeItem=()=>S.home.startsWith('own:')?S.own.find(o=>'own:'+o.u===S.home):null;
function hourly(){const j=J();if(!j||j.kind==='fame')return 7;return Math.max(7,netAnnual(jobGross())/1760*1.25)}

// ---------------- el mes ----------------
function advance(quiet){
  const L={};const add=(k,v)=>{if(v)L[k]=(L[k]||0)+v};
  S.t++;S.ageM++;S.month=(S.month+1)%12;if(!S.month)S.year++;
  const a=age(),st=S.st,j=J();
  if(S.extraEarn){add('Horas extra',S.extraEarn);S.extraEarn=0}
  S.extra=0;
  // --- ingresos del trabajo ---
  if(j){S.job.m++;S.expM++;
    if(j.kind==='fame'){const f=S.fama/100;let inc=(j.top*f*f*f+300)*(1+.35*gauss());if(j.id==='fa_poker')inc=j.top*f*f*f*(1+1.3*gauss())+200;
      S.job.lastFame=inc;add('Ingresos como '+j.n.toLowerCase(),inc>0?inc*.7:inc);S.cotiz++;S.cotSum+=1000}
    else{const g=jobGross();add('Nómina',netAnnual(g)/12);S.cotiz++;S.cotRun++;S.cotSum+=g/12}
    // rendimiento
    if(j.kind!=='fame'){S.job.perf=clamp(S.job.perf+[-1.5,.6,1.6][S.dedW]+(st.int-50)/100+gauss(),0,100);
      if(!j.pt&&j.kind!=='pub'&&!j.pub&&S.job.m%12===0)tryPromote(false);
      if(S.job.perf<20&&j.kind!=='pub'&&!j.pub&&rnd()<.15)fire('Te han despedido por bajo rendimiento.');
      else if(j.kind!=='pub'&&!j.pub&&rnd()<.002)fire('Tu empresa ha cerrado y te has quedado sin trabajo.')}
    st.feli+=[.3,0,-.8][S.dedW];st.salud+=[0,0,-.15][S.dedW]}
  if(S.paro){add('Prestación por desempleo',S.paro.amt);if(--S.paro.left<=0){S.paro=null;log('Se te acaba la prestación por desempleo.')}}
  if(S.pension)add('Pensión de jubilación',netAnnual(S.pension)/12);
  if(S.home==='padres'&&S.paga&&(a<18||(S.study&&a<26)))add('Paga de tus padres',S.paga);
  // --- estudios ---
  if(S.study)studyMonth(add);
  if(S.curso)courseMonth();
  if(S.opo){add('Academia de oposiciones',-150);st.int+=.2;st.feli-=.3;if(--S.opo.left<=0)opoExam()}
  // --- negocios ---
  if(S.biz.length){let tot=0;const own=fullTime()?.85:(S.study&&S.study.mode==='pres')?.95:1.1;
    for(const b of S.biz){const N=NEG[b.id];b.m++;let p=bizProfitExp(b)*own*(1+N.vol*.7*gauss());
      if(b.id==='startup'&&b.m<12)p-=N.prof*.8;
      if(b.id==='startup'&&b.m>18&&rnd()<.004){const v=N.prof*b.lvl*rint(80,300);toast('¡Compran tu startup!');S.money+=v*.81;log('Una gran tecnológica compra tu startup por '+eur(v)+'.');b.sold=1;continue}
      b.last=p;b.avg=b.avg==null?p:b.avg*.85+p*.15;tot+=p>0?p*.75:p}
    S.biz=S.biz.filter(b=>!b.sold);add('Beneficio de tus negocios',tot);if(S.biz.length)add('Cuota de autónomos',-310)}
  // --- inmuebles y bienes ---
  let up=0,rent=0,felItems=0;
  for(const o of S.own){const it=SHOP[o.id];up+=it.up;felItems+=it.fel;
    if(it.model==='house'){if(o.mode==='alquiler'&&it.yld){if(o.impago>0){o.impago--}else rent+=o.val*it.yld/12}}}
  add('Alquileres que cobras',rent*.8);add('Mantenimiento, seguros e IBI',-up);
  // --- vivienda y vida ---
  const home=homeItem(),together=S.partner&&(S.partner.married||S.partner.m>=18)&&S.home!=='padres';
  if(!home&&HOMES[S.home])add('Alquiler de tu vivienda',-HOMES[S.home].c*(S.rentMul||1)*(together?.5:1));
  const mantenido=S.home==='padres'&&(a<18||(S.study&&a<26));
  let lc=mantenido?0:LIFE[S.life].c*(S.home==='padres'?.3:1)*(together?.6:1);add('Gastos de vida ('+LIFE[S.life].n.toLowerCase()+')',-lc);
  for(const k in S.hab)if(S.hab[k])add('Hábitos',-HABITS[k].c);
  S.kids.forEach(k=>{const ka=(S.t-k.b)/12;if(ka<18)add('Hijos',-450*[.6,1,1.5,2.5,5][S.life]);else if(ka<24)add('Hijos',-200*[.6,1,1.5,2.5,5][S.life])});
  // --- préstamos ---
  for(const l of S.loans){const i=l.bal*l.r/12;const c=Math.min(l.cuota,l.bal+i);l.bal=l.bal+i-c;add(l.house?'Hipoteca':'Préstamos',-c)}
  S.loans=S.loans.filter(l=>l.bal>1);
  // --- finanzas ---
  marketMonth();
  if(S.month%3===0){let d=0;for(const x of ACT)if(x.div&&S.inv[x.id])d+=S.inv[x.id].q*S.prices[x.id]*x.div/4;add('Dividendos',d*.81)}
  add('Intereses de la cuenta remunerada',S.ahorro*.02/12*.81);
  if(S.money<0)add('Intereses de la deuda',S.money*.015);
  for(const o of S.own){const it=SHOP[o.id];if(it.model==='house')o.val*=S.hpiStep;else{const [mu,sg]=MODELOS[it.model];o.val=Math.max(0,o.val*Math.exp(mu/12+sg/Math.sqrt(12)*gauss()))}}
  // --- aplicar ---
  let tot=0;for(const k in L){S.money+=L[k];tot+=L[k]}
  S.last={L,tot};
  // --- estadísticas ---
  statsMonth(felItems,j);
  if(j&&S.job&&j.kind==='fame')fameMonth(j);else S.fama=Math.max(0,S.fama-.3);
  // --- pendientes, eventos y vida ---
  for(const p of S.pend.filter(p=>p.t<=S.t))pendingDo(p);S.pend=S.pend.filter(p=>p.t>S.t);
  if(S.ageM%12===0){log('Cumples '+a+' años.');if(a===18)ask('Ya eres mayor de edad','Ahora puedes sacarte el carnet de conducir, independizarte, abrir un negocio y solicitar muchos más trabajos.',[{t:'Entendido',pri:1}])}
  if(S.month===10&&a>=18&&!S.lotAsked)lotteryOffer();
  if(S.month===11&&S.lot){lotteryDraw()}
  if(S.month===0)S.lotAsked=0;
  if(rnd()<.09)randomEvent();
  if(rnd()<.006&&!S.crisis){S.crisis=rint(10,20);log('Estalla una crisis económica: las bolsas y la vivienda caen.');toast('Crisis económica')}
  if(S.money<-30000&&netWorth()<0)bankrupt();
  deathCheck();
  if(!quiet){save();render()}
}
function marketMonth(){const m=gauss()+(S.crisis>0?-1:0);if(S.crisis>0)S.crisis--;
  for(const x of ACT){const z=x.rho*m+Math.sqrt(1-x.rho*x.rho)*gauss();let p=S.prices[x.id]*Math.exp(x.mu/12-x.vol*x.vol/24+x.vol/Math.sqrt(12)*z);
    if(x.id==='meme'&&rnd()<.03)p*=rint(3,12);S.prices[x.id]=Math.max(p,1e-6);const h=S.hist[x.id];h.push(S.prices[x.id]);if(h.length>120)h.shift()}
  S.hpiStep=Math.exp(.035/12+.05/Math.sqrt(12)*.6*gauss()+(S.crisis>0?-.012:0));S.hpi*=S.hpiStep}
function statsMonth(felItems,j){const st=S.st,a=S.ageM/12;
  // salud
  // salud: tiende a un nivel natural según la edad, los hábitos y las enfermedades crónicas
  let sh=(a<30?96:96-(a-30)*.75)-(S.cron||0)+(S.hab.gym?6:0)+(S.hab.dieta?5:0)-(S.hab.fumar?14:0)-(S.life===4?5:0)+(st.forma-50)/10-(st.feli<25?4:0);
  st.salud+=(clamp(sh,5,100)-st.salud)*.06;
  if(S.hab.gym){st.forma+=1.2;st.feli+=.4}if(S.hab.leer){st.int+=.25;st.feli+=.2}if(S.hab.fumar)st.feli+=.2;
  // forma, inteligencia, carisma
  st.forma-=.25+(a>35?.1:0)+(a>60?.15:0);if(a>70)st.int-=.05;
  st.carisma+=(S.fama>20?.1:0)+(st.feli>70?.05:0)-(st.feli<30?.1:0);
  // felicidad: tiende a un objetivo
  let tg=55+LIFE[S.life].f;
  const home=homeItem();if(home)tg+=6+SHOP[home.id].fel*.4;else if(S.home==='padres')tg+=a<25?0:a<30?-5:-12;else tg+=(HOMES[S.home]&&HOMES[S.home].f)||0;
  if(j&&S.job)tg+=(j.sat||0)*1.5+(S.job.rank||0)*2;else if(a>=18&&!S.study&&!S.retired&&!S.opo)tg-=8;
  if(S.retired)tg+=4;
  if(S.partner)tg+=S.partner.married?10:7;tg+=Math.min(3,S.kids.length)*4;
  tg+=Math.min(18,5*Math.log2(1+felItems/4));tg+=S.fama/12;
  if(S.money<0)tg-=12;if(st.salud<30)tg-=10;if(S.study&&S.dedS===2)tg-=3;
  st.feli+=(tg-st.feli)*.12+gauss()*.6;
  for(const k in st)st[k]=clamp(st[k],0,100)}
function fameMonth(j){const stv=S.st[j.stat==='inteligencia'?'int':j.stat];
  let d=(stv/100-.35)*1.4+[-.5,.4,1][S.dedW]+gauss()*1.3+(j.help&&S.tit[j.help]?.5:0);
  if(S.fama>60)d-=(S.fama-60)/40;
  if(['fa_futbolista','fa_tenista','fa_ciclista','fa_esports','fa_modelo'].includes(j.id)&&age()>30)d-=1.2;
  if(rnd()<.012){d+=rint(8,15);log('¡Te haces viral! Tu fama se dispara.');toast('¡Te has hecho viral!')}
  S.fama=clamp(S.fama+d,0,100)}

// ---------------- estudios ----------------
function studyMonth(add){const s=S.study,st=ST[s.id];s.left--;s.done++;
  if(s.costM)add('Matrícula y estudios',-(S.home==='padres'&&age()<18?0:s.costM));if(s.pay)add(st.kind==='res'?'Sueldo de residente':'Sueldo de formación',s.pay);
  if(st.kind==='res'){S.cotiz++;S.cotSum+=2600}
  S.st.int+=[.15,.35,.55][S.dedS]*(st.kind==='res'?.5:1);S.st.feli+=[.5,0,-.8][S.dedS];if(S.dedS===2)S.st.salud-=.1;
  if(st.kind!=='res'&&(s.done%12===0||s.left<=0)){
    const p=clamp(.92-(st.dif||.2)*.6+(S.st.int-50)/120+[-.2,0,.08][S.dedS]-(s.mode==='dist'?.08:0)-(fullTime()?.08:0),.15,.98);
    if(rnd()<p){s.notas.push(+clamp(5+(S.st.int-40)/12+(S.dedS-1)+gauss()*.8,5,10).toFixed(2));if(s.left>0)log('Apruebas el curso de '+st.n+'.')}
    else{s.left+=12;S.st.feli-=6;log('Suspendes y repites curso de '+st.n+'.');toast('Repites curso')}}
  if(s.left<=0)finishStudy()}
function finishStudy(){const s=S.study,st=ST[s.id];S.study=null;
  const nota=s.notas.length?s.notas.reduce((a,b)=>a+b,0)/s.notas.length:7;
  if(st.kind==='res'){S.tit[st.title]={nota:7};log('Terminas la '+st.n.toLowerCase()+'.');setJob(st.job);
    ask('¡Especialista!','Has terminado la residencia. Ya trabajas como '+JOBS[st.job].n.toLowerCase()+'.',[{t:'Genial',pri:1}]);return}
  S.tit[st.id]={nota:+nota.toFixed(2)};log('Terminas '+st.n+' con un '+NF2.format(nota)+'.');
  if(st.kind==='bach'){S.ramas=st.ramas;pau(true);return}
  if(st.kind==='gs'){const n=clamp(nota+clamp((S.st.int-45)/15+gauss()*.5,0,2),5,12);if(S.notaAcceso==null||n>S.notaAcceso){S.notaAcceso=+n.toFixed(2);S.ramas=Object.keys(RAMAS)}}
  ask('¡Título conseguido!',`Terminas ${st.n} con una nota media de ${NF2.format(nota)}. Mira en Trabajo los empleos que ahora puedes solicitar${st.kind==='gs'?' o entra en la universidad con tu nota del Grado Superior ('+NF2.format(S.notaAcceso)+')':''}.`,[{t:'Ver trabajos',fn:()=>show('trabajo')},{t:'Ver estudios',pri:1,fn:()=>{UI.est={};show('estudios')}}])}
function pau(first){const bm=S.tit[Object.keys(S.tit).find(t=>t.startsWith('bach_'))].nota;
  const gen=clamp(3.5+S.st.int/16+(S.dedS-1)*.8+gauss()*.9,0,10),esp=clamp((S.st.int-45)/12+(S.dedS-1)*.5+gauss()*.6,0,4);
  const base=.6*bm+.4*gen;S.cool.pau=S.t+6;
  if(gen<4||base<5){log('Suspendes la PAU.');ask('Suspendes la PAU',`Sacas un ${NF2.format(gen)} en la fase general. Puedes volver a presentarte en unos meses desde Estudios.`,[{t:'Vaya',pri:1}]);return}
  const n=+(base+esp).toFixed(3),better=S.notaAcceso==null||n>S.notaAcceso;if(better)S.notaAcceso=n;
  log('Haces la PAU: nota de acceso '+NF2.format(n)+'.');
  ask(first?'Resultado de la PAU':'Nueva nota de la PAU',`Media de Bachillerato: ${NF2.format(bm)} · fase general: ${NF2.format(gen)} · fase específica: +${NF2.format(esp)}.\nTu nota de acceso es ${NF2.format(n)} sobre 14${better?'':' (te quedas con la anterior, que era mejor)'}. Ya puedes elegir carrera, Grado Superior o ponerte a trabajar.`,[{t:'Elegir carrera',pri:1,fn:()=>{UI.est={cat:'uni'};show('estudios')}}])}
function courseMonth(){const c=S.curso,st=ST[c.id];if(--c.left>0)return;
  if(c.id==='carnetB'||c.id==='carnetA2'||c.id==='carnetC'){if(rnd()>.55+S.st.int/250){c.left=1;S.money-=150;log('Suspendes el examen práctico de '+st.n+'. Vuelves a presentarte el mes que viene (150 €).');return}}
  S.curso=null;S.tit[c.id]={nota:7};log('Consigues: '+st.n+'.');toast('Conseguido: '+st.n);
  if(c.id==='acceso25'){const n=+clamp(5+(S.st.int-50)/10+gauss(),5,10).toFixed(2);if(S.notaAcceso==null||n>S.notaAcceso)S.notaAcceso=n;S.ramas=Object.keys(RAMAS);log('Nota de acceso para mayores de 25: '+NF2.format(n)+'.')}}
function enroll(id,mode,priv){const st=ST[id],a=age();
  if(!hasReq(st.req))return toast('No cumples los requisitos');
  if(st.course){if(S.curso)return toast('Ya estás haciendo un curso');if(S.tit[id])return toast('Ya lo tienes');
    if(S.money<st.cost)return toast('No tienes dinero suficiente');S.money-=st.cost;S.curso={id,left:st.months};log('Empiezas: '+st.n+'.');return render()}
  if(S.study)return toast('Ya estás estudiando algo. Termínalo o abandónalo antes.');
  if(S.tit[id])return toast('Ya tienes este título');
  if(mode==='dist'&&a<18)return toast('A distancia solo a partir de los 18 años');
  if(mode==='pres'&&fullTime())return toast('Con un trabajo a jornada completa solo puedes estudiar a distancia');
  let costM=0;
  if(st.kind==='grado'){const ef=notaEf(st);if(priv){if(id==='grado_agm')return toast('La academia militar solo es pública');if(S.notaAcceso<5)return toast('Necesitas al menos un 5 de nota de acceso');costM=(st.rama==='sal'&&st.corte>12?20000:9500)/12}
    else{if(ef<st.corte)return toast('Tu nota ('+NF2.format(ef)+') no llega a la nota de corte ('+NF2.format(st.corte)+')');costM=1300/12}}
  else if(st.kind==='master')costM=st.cost/st.months;else costM=(st.costY||0)/12;
  S.study={id,mode,left:Math.round(st.months*(mode==='dist'?1.5:1)),done:0,notas:[],priv:!!priv,costM,pay:st.pay||0};
  log('Empiezas '+st.n+(mode==='dist'?' a distancia':'')+(priv?' en una universidad privada':'')+'.');toast('Matriculado/a');render()}
const notaEf=st=>S.notaAcceso==null?0:S.notaAcceso-(S.ramas.includes(st.rama)?0:1.5);

// ---------------- trabajo ----------------
function setJob(id){S.job={id,m:0,rank:0,perf:50,lastFame:0};S.paro=null;S.retired=false;S.pension=0}
function chance(j){if(j.kind==='fame')return 1;let p=j.comp+(S.st.int-50)/250+Math.min(.15,S.expM/12*.02)+(S.tit.ingB2?.05:0)+(S.st.carisma-50)/300;
  const t=j.from&&S.tit[j.from];if(t&&t.nota)p+=(t.nota-7)*.04;if(age()>55)p-=.2;return clamp(p,.03,.95)}
function apply(id){const j=JOBS[id];if(!hasReq(j.req))return toast('No cumples los requisitos');
  if(S.cool['ap_'+id]>S.t)return toast('Ya lo has intentado este mes. Prueba el mes que viene.');
  if(S.study&&S.study.mode==='pres'&&!j.pt&&j.kind!=='fame')return toast('Estudiando presencial solo puedes trabajar a media jornada');
  if(S.study&&ST[S.study.id].kind==='res')return toast('Durante la residencia no puedes tener otro trabajo');
  if(j.kind==='fame'&&age()>j.maxAge)return toast('Ya es tarde para empezar en esto');
  S.cool['ap_'+id]=S.t+1;
  if(rnd()<chance(j)){setJob(id);log((j.kind==='fame'?'Empiezas tu carrera como ':'Te contratan como ')+j.n.toLowerCase()+'.');
    ask(j.kind==='fame'?'¡A por ello!':'¡Te han contratado!',j.kind==='fame'?'Tus ingresos dependerán de tu fama. Esfuérzate y ten paciencia.':`Empiezas como ${j.n.toLowerCase()} con un sueldo de ${eur(jobGross())} brutos al año (${eur(netAnnual(jobGross())/12)} netos al mes).`,[{t:'Perfecto',pri:1}])}
  else{toast('No te han cogido esta vez');log('Te rechazan para '+j.n.toLowerCase()+'.')}render()}
function tryPromote(asked){const r=RANKS[S.job.rank+1];if(!r)return asked&&toast('Ya estás en lo más alto');
  const ok=S.job.m/12>=r.y&&S.job.perf>=r.p;
  if(ok&&rnd()<(asked?.7:.6)){S.job.rank++;log('¡Ascenso! Ahora eres '+r.n.toLowerCase()+' ('+eur(jobGross())+' brutos al año).');toast('¡Ascenso!');S.st.feli+=5}
  else if(asked){S.job.perf-=3;toast(ok?'Esta vez no ha podido ser':'Te faltan '+(S.job.m/12<r.y?'años de experiencia':'rendimiento'))}}
function fire(msg){const j=J();if(S.cotRun>=12){const m=Math.min(24,Math.floor(S.cotRun/3));S.paro={left:m,amt:Math.min(1575,netAnnual(jobGross())/12*.75)};S.cotRun=0;msg+=' Cobrarás el paro durante '+m+' meses.'}
  S.job=null;log(msg);ask('Sin trabajo',msg,[{t:'Buscar trabajo',pri:1,fn:()=>show('trabajo')}])}
function retire(){const y=S.cotiz/12;if(age()<63)return;const base=S.cotiz?S.cotSum/S.cotiz*12:0;
  let p=y<15?7900:Math.min(45000,Math.max(11000,base*Math.min(1,.5+(y-15)/(36.5-15)*.5)*(age()<67?.85:1)));
  S.job=null;S.retired=true;S.pension=p;log('Te jubilas con una pensión de '+eur(p)+' brutos al año.');
  ask('¡Jubilado/a!',`Has cotizado ${NF1.format(y)} años. Tu pensión es de ${eur(netAnnual(p)/12)} netos al mes.`,[{t:'A disfrutar',pri:1}])}
function startOpo(id){const o=OPO[id];if(!hasReq(o.req))return toast('No cumples los requisitos');if(S.opo)return toast('Ya estás preparando una oposición');
  if(S.study&&ST[S.study.id].kind==='res')return toast('Termina antes la residencia');
  S.opo={id,left:o.prep,att:0};log('Empiezas a preparar: '+o.n+'.');render()}
function opoExam(){const o=OPO[S.opo.id];
  if(o.res==='mir'){S.mirPct=clamp(.5+(S.st.int-60)/60+(S.dedS-1)*.12+gauss()*.18,0,.995);S.opo=null;log('Haces el MIR: quedas por delante del '+Math.round(S.mirPct*100)+' % de aspirantes.');
    ask('Resultado del MIR',`Quedas por delante del ${Math.round(S.mirPct*100)} % de aspirantes. Elige especialidad en Trabajo.`,[{t:'Elegir especialidad',pri:1,fn:()=>show('trabajo')}]);return}
  const p=Math.min(.9,o.p*(.5+S.st.int/100)*[.5,1,1.4][S.dedS]*(fullTime()?.55:1)*(1+.3*S.opo.att));
  if(rnd()<p){S.opo=null;if(o.res){S.study={id:'res_'+o.id,mode:'pres',left:ST['res_'+o.id].months,done:0,notas:[],costM:0,pay:1900};S.job=null}
    else{S.tit['opo_'+o.id]={nota:7};setJob('op_'+o.id)}
    log('¡Apruebas la oposición: '+o.n+'!');ask('¡Has aprobado!',o.res?'Empiezas la residencia.':`Ya tienes plaza fija como ${o.n.toLowerCase()}: ${eur(o.sal)} brutos al año.`,[{t:'¡Por fin!',pri:1}]);S.st.feli+=15}
  else{S.opo.att++;S.opo.left=12;S.st.feli-=8;log('Suspendes la oposición: '+o.n+'.');
    ask('No has aprobado',`Esta vez no ha podido ser. Sigues preparándola para la próxima convocatoria (12 meses).`,[{t:'Dejarla',fn:()=>{S.opo=null;render()}},{t:'Seguir',pri:1}])}}
function chooseMir(id){const r=MIR.find(x=>x[0]===id);if(!r||S.mirPct<r[2])return;S.mirPct=null;S.job=null;
  if(S.study)S.study=null;S.study={id:'res_mir_'+id,mode:'pres',left:r[3]*12,done:0,notas:[],costM:0,pay:1950};log('Empiezas la residencia de '+r[1]+'.');render()}

// ---------------- vida, eventos ----------------
function pendingDo(p){
  if(p.k==='bebe'){const n=pick(NOMBRES);S.kids.push({n,b:S.t});log('Nace tu hijo/a '+n+'.');ask('¡Ha nacido '+n+'!','Tu familia crece. Los hijos cuestan dinero cada mes, pero dan mucha felicidad.',[{t:'¡Qué alegría!',pri:1}]);S.st.feli+=15}
  if(p.k==='amigo'){if(rnd()<.35){const g=p.amt*rint(2,5);S.money+=g;log('El negocio de tu amigo triunfa: recibes '+eur(g)+'.');toast('Tu inversión triunfa')}else log('El negocio de tu amigo cierra. Pierdes lo invertido.')}}
const EVENTS=[
  {w:3,c:()=>true,f:()=>{S.st.salud-=6;log('Pillas una gripe fuerte.')}},
  {w:1,c:()=>true,f:()=>{S.st.salud-=10;S.st.forma-=5;log('Te rompes un brazo haciendo deporte.')}},
  {w:2,c:()=>true,f:()=>{S.money+=50;log('Encuentras 50 € en la calle.')}},
  {w:2,c:()=>has('car'),f:()=>{S.money-=200;log('Te ponen una multa de tráfico de 200 €.')}},
  {w:2,c:()=>has('car'),f:()=>{const c=rint(300,1500);S.money-=c;log('Avería del coche: '+eur(c)+'.')}},
  {w:2,c:()=>S.job&&J().kind!=='fame',f:()=>{const c=rint(150,900);S.money+=c;log('Hacienda te devuelve '+eur(c)+' en la declaración de la renta.')}},
  {w:.6,c:()=>true,f:()=>{const c=rint(3000,30000);S.money+=c;log('Un familiar lejano te deja una herencia de '+eur(c)+'.');toast('Herencia inesperada')}},
  {w:1.5,c:()=>true,f:()=>{S.money-=300;log('Te roban el móvil.')}},
  {w:1.5,c:()=>S.money>6000&&age()>=20,f:()=>{const amt=Math.round(Math.min(20000,S.money*.2)/100)*100;
    ask('Un amigo te pide que inviertas','Tu amigo monta un negocio y te ofrece participar con '+eur(amt)+'. Puede salir muy bien o muy mal.',[{t:'No, gracias'},{t:'Invertir '+eur(amt),pri:1,fn:()=>{S.money-=amt;S.pend.push({t:S.t+12,k:'amigo',amt});log('Inviertes '+eur(amt)+' en el negocio de un amigo.')}}])}},
  {w:1,c:()=>true,f:()=>{S.money-=250;S.st.feli+=3;log('Vas a la boda de un amigo (regalo de 250 €).')}},
  {w:1,c:()=>true,f:()=>{S.money+=1000;log('Ganas 1.000 € en un concurso de la radio.')}},
  {w:1,c:()=>true,f:()=>{S.money-=200;S.st.salud-=5;log('Tienes un accidente doméstico.')}},
  {w:1.5,c:()=>age()<25,f:()=>{const c=rint(100,800);S.money+=c;log('Tus padres te regalan '+eur(c)+'.')}},
  {w:2,c:()=>S.partner&&S.partner.rel<30,f:()=>breakUp('Tu pareja te deja.')},
  {w:2,c:()=>!S.partner&&age()>=16,f:()=>{const n=pick(NOMBRES);ask('Conoces a alguien','Conoces a '+n+' y hay chispa. ¿Empezáis a salir?',[{t:'No'},{t:'Sí',pri:1,fn:()=>{S.partner={n,m:0,rel:60,married:false};log('Empiezas a salir con '+n+'.')}}])}},
  {w:.6,c:()=>age()>50,f:()=>{S.st.salud-=25;S.cron=(S.cron||0)+6;log('Te diagnostican una enfermedad grave. La sanidad pública te trata, pero tu salud se resiente.')}},
  {w:1,c:()=>S.job&&!J().pt&&J().kind!=='fame'&&S.job.perf>60&&RANKS[S.job.rank+1],f:()=>{S.job.rank++;log('Tu jefa se va y te ascienden: '+RANKS[S.job.rank].n.toLowerCase()+'.');toast('¡Ascenso inesperado!')}},
  {w:1,c:()=>HOMES[S.home]&&S.home!=='padres',f:()=>{S.rentMul=(S.rentMul||1)*1.06;log('Tu casero te sube el alquiler un 6 %.')}},
  {w:1,c:()=>S.own.some(o=>o.mode==='alquiler'&&SHOP[o.id].yld),f:()=>{const o=pick(S.own.filter(o=>o.mode==='alquiler'&&SHOP[o.id].yld));o.impago=3;log('El inquilino de tu '+SHOP[o.id].n.toLowerCase()+' deja de pagar 3 meses.')}},
  {w:1,c:()=>S.own.some(o=>['art','relic','collect'].includes(SHOP[o.id].model)),f:()=>{const o=pick(S.own.filter(o=>['art','relic','collect'].includes(SHOP[o.id].model)));o.val*=1.5;log('Un experto revaloriza tu '+SHOP[o.id].n.toLowerCase()+' un 50 %.')}},
  {w:1,c:()=>homeItem(),f:()=>{S.money-=1500;log('Una gotera en casa: 1.500 € de reparación.')}},
  {w:1,c:()=>S.biz.length,f:()=>{const b=pick(S.biz),c=Math.round(Math.abs(b.avg||1000)*2);S.money-=c;log('Inspección de Hacienda en tu '+NEG[b.id].n.toLowerCase()+': sanción de '+eur(c)+'.')}},
  {w:1,c:()=>S.biz.length,f:()=>{const b=pick(S.biz),c=Math.round(Math.abs(b.avg||1000)*3);S.money+=c;log('Tu '+NEG[b.id].n.toLowerCase()+' sale en la tele: '+eur(c)+' de beneficio extra.')}},
];
function has(m){return S.own.some(o=>SHOP[o.id].model===m||(m==='car'&&SHOP[o.id].cat==='Coches'))}
function randomEvent(){const ok=EVENTS.filter(e=>e.c());let tw=ok.reduce((s,e)=>s+e.w,0),r=rnd()*tw;for(const e of ok){if((r-=e.w)<0){e.f();break}}}
function breakUp(msg){if(!S.partner)return;if(S.partner.married){const c=(Math.max(0,S.money)+S.ahorro)*.35+3000;S.money-=c;msg+=' El divorcio te cuesta '+eur(c)+'.'}
  log(msg);S.partner=null;S.st.feli-=12;ask('Ruptura',msg,[{t:'Seguir adelante',pri:1}])}
function lotteryOffer(){S.lotAsked=1;ask('Lotería de Navidad','¿Compras décimos para el sorteo del 22 de diciembre? Cada décimo cuesta 20 €.',[{t:'No juego'},{t:'1 décimo',fn:()=>buyLot(1)},{t:'5 décimos',fn:()=>buyLot(5)},{t:'20 décimos',pri:1,fn:()=>buyLot(20)}])}
function buyLot(n){S.money-=20*n;S.lot=n;log('Compras '+n+' décimo'+(n>1?'s':'')+' de la Lotería de Navidad.')}
function lotteryDraw(){let w=0;for(let i=0;i<S.lot;i++){const r=rnd()*100000;
    w+=r<1?400000:r<2?125000:r<3?50000:r<5?20000:r<13?6000:r<1807?100:r<11807?20:0}
  S.lot=0;const tax=Math.max(0,w-40000)*.2;S.money+=w-tax;
  if(w>=20000){log('¡Te toca un premio gordo en la Lotería de Navidad: '+eur(w-tax)+' netos!');ask('¡Te ha tocado!','Ganas '+eur(w-tax)+' después de impuestos.',[{t:'¡Increíble!',pri:1}])}
  else log(w?'En la Lotería de Navidad recuperas '+eur(w)+'.':'No te toca nada en la Lotería de Navidad.')}
function bankrupt(){S.own=S.own.filter(o=>SHOP[o.id].model==='pet');S.inv={};S.biz=[];S.loans=[];S.money=0;S.ahorro=0;if(S.home.startsWith('own:'))S.home=age()<30?'padres':'habitacion';S.st.feli-=20;
  log('Te declaras en quiebra (Ley de Segunda Oportunidad): pierdes tus bienes, pero se cancelan tus deudas.');ask('Quiebra','No podías pagar tus deudas. Pierdes tus bienes, pero se cancelan las deudas y empiezas de cero.',[{t:'Empezar de nuevo',pri:1}])}
function deathCheck(){const a=S.ageM/12;let q=a<30?.00004:.00045*Math.exp(.095*(a-30));q*=Math.pow(2,(60-S.st.salud)/20);
  if(S.st.salud<=0||rnd()<q/12)die()}
function die(){const nw=netWorth();log('Mueres a los '+age()+' años.');UI.dead=1;
  const kids=S.kids.slice().sort((x,y)=>x.b-y.b);
  const btn=kids.length?[{t:'Nueva vida',fn:()=>{S=newLife();save();startScreen()}},{t:'Seguir como '+kids[0].n,pri:1,fn:()=>inherit(kids[0])}]:[{t:'Empezar una nueva vida',pri:1,fn:()=>{S=newLife();save();startScreen()}}];
  ask('Fin de una vida',`${S.name} muere a los ${age()} años con un patrimonio de ${eur(nw)}. ${kids.length?'Tu herencia pasa a '+kids[0].n+' (impuesto de sucesiones del 7 %).':'No tienes descendientes: tu fortuna se pierde.'}`,btn,true)}
function inherit(k){const tax=.07;const sur=S.name.split(' ').slice(1).join(' ');
  const h={name:k.n+' '+sur,gen:S.gen+1,year:S.year,age:Math.max(16,Math.floor((S.t-k.b)/12)),money:(S.money-debt())*(1-tax),ahorro:S.ahorro*(1-tax),biz:S.biz,own:S.own,inv:S.inv,loans:[],prices:S.prices,hist:S.hist,hpi:S.hpi,uid:S.uid,deaths:S.deaths+1};
  S=newLife(h);const hi=S.own.find(o=>SHOP[o.id].hab);if(hi&&age()>=18){S.home='own:'+hi.u;hi.mode='vivir'}
  UI.dead=0;log('Heredas la fortuna familiar. Empieza la generación '+S.gen+'.');save();show('vida')}

// ---------------- acciones del jugador ----------------
const ACTIVIDADES=[
  ['salir','Salir con amigos',60,1,{feli:4,carisma:1,salud:-.3}],
  ['fiesta','Fiesta hasta el amanecer',120,1,{feli:6,carisma:1.5,salud:-2},'age18'],
  ['leer','Leer un libro',20,1,{int:1.2,feli:1}],
  ['deporte','Hacer deporte al aire libre',0,1,{forma:1.5,salud:.5,feli:1}],
  ['meditar','Meditar',0,1,{feli:2,salud:.3}],
  ['voluntariado','Hacer voluntariado',0,1,{feli:3,carisma:1}],
  ['terapia','Ir al psicólogo',60,1,{feli:3}],
  ['medico','Chequeo médico privado',150,3,{salud:3}],
  ['spa','Día de spa',200,1,{feli:4,salud:1}],
  ['oratoria','Curso de oratoria',600,6,{carisma:4}],
  ['escapada','Escapada de fin de semana',400,2,{feli:7}],
  ['europa','Viaje por Europa',1800,6,{feli:12,carisma:1}],
  ['caribe','Vacaciones en el Caribe',6000,6,{feli:16}],
  ['mundo','Vuelta al mundo',40000,24,{feli:25,carisma:3}],
  ['estetica','Retoque estético',6000,12,{carisma:6,salud:-1},'age18'],
  ['ortodoncia','Ortodoncia invisible',3500,36,{carisma:3}],
];
function doAct(id){const x=ACTIVIDADES.find(a=>a[0]===id);if(!x)return;const [,n,c,cd,eff,req]=x;
  if(req&&!hasReq(req))return toast('Necesitas '+missing(req).join(', '));
  if(S.cool[id]>S.t)return toast('Podrás repetirlo en '+(S.cool[id]-S.t)+' mes'+(S.cool[id]-S.t>1?'es':''));
  if(S.money<c)return toast('No tienes dinero suficiente');
  S.money-=c;S.cool[id]=S.t+cd;for(const k in eff)S.st[k]=clamp(S.st[k]+eff[k],0,100);toast(n+' ✓');render()}
const REL={
  cita:()=>{if(S.partner)return;if(S.cool.cita>S.t)return toast('Prueba el mes que viene');S.cool.cita=S.t+1;S.money-=15;
    const p=.12+S.st.carisma/250+S.st.feli/400+S.fama/300;if(rnd()<p){const n=pick(NOMBRES);S.partner={n,m:0,rel:65,married:false};log('Empiezas una relación con '+n+'.');toast('¡Tienes pareja!')}else toast('Esta vez no ha surgido nada')},
  cena:()=>{if(!S.partner||S.money<120)return;if(S.cool.cena>S.t)return toast('El mes que viene');S.cool.cena=S.t+1;S.money-=120;S.partner.rel=clamp(S.partner.rel+8,0,100);S.st.feli+=3;toast('Cena romántica ✓')},
  boda:()=>{const p=S.partner;if(!p||p.married||p.m<12)return;const c=[6000,15000,30000,90000,400000][S.life];if(S.money<c)return toast('La boda cuesta '+eur(c));
    if(rnd()<.3+p.rel/130){S.money-=c;p.married=true;S.st.feli+=15;log('Te casas con '+p.n+' (boda de '+eur(c)+').');ask('¡Os casáis!','Celebráis una boda de '+eur(c)+'.',[{t:'¡Vivan los novios!',pri:1}])}else{p.rel-=10;toast(p.n+' dice que todavía no')}},
  hijo:()=>{const p=S.partner;if(!p||age()<18)return;if(S.pend.some(x=>x.k==='bebe'))return toast('Ya estáis esperando un bebé');if(S.cool.hijo>S.t)return toast('Inténtalo más adelante');S.cool.hijo=S.t+3;
    const fert=age()<35?.5:age()<40?.3:age()<45?.12:.02;if(rnd()<fert){S.pend.push({t:S.t+9,k:'bebe'});log('¡Vais a tener un bebé!');toast('¡Vais a ser padres!')}else toast('Todavía no hay embarazo')},
  romper:()=>{if(S.partner)ask('¿Seguro?',S.partner.married?'Divorciarte te costará una parte de tu dinero.':'Vas a romper con '+S.partner.n+'.',[{t:'Cancelar'},{t:'Sí',pri:1,fn:()=>breakUp(S.partner.married?'Te divorcias.':'Rompes con tu pareja.')}])},
  casino:()=>{if(age()<18||S.money<100)return;S.money-=100;if(rnd()<18/37){S.money+=200;toast('¡Rojo! Ganas 100 €')}else toast('Negro. Pierdes 100 €')},
  primitiva:()=>{if(S.money<1.5)return;S.money-=1.5;const r=rnd();let w=0;
    if(r<1/13983816)w=rint(2e6,1e7);else if(r<1/2330636)w=100000;else if(r<1/55491)w=2000;else if(r<1/1032)w=60;else if(r<1/57)w=8;else if(r<.1)w=1;
    const tax=Math.max(0,w-40000)*.2;S.money+=w-tax;if(w>=2000){log('¡Premio en la Primitiva: '+eur(w-tax)+'!');toast('¡Premio de '+eur(w-tax)+'!')}else toast(w?'Premio de '+eur(w):'Nada esta vez')},
};

// ---------------- compras e inversiones ----------------
const shopPrice=it=>it.model==='house'?it.price*S.hpi:it.price;
function buy(id,mort){const it=SHOP[id],p=shopPrice(it);if(!hasReq(it.req))return toast('Necesitas '+missing(it.req).join(', '));
  if(mort){const ent=p*.3,yrs=Math.min(30,75-age()),loan=p*.8,c=pmt(loan,.032/12,yrs*12);
    if(age()<18)return toast('Necesitas 18 años');if(yrs<5)return toast('El banco no da hipotecas a tu edad');
    if(S.money<ent)return toast('Necesitas '+eur(ent)+' (entrada del 20 % y gastos del 10 %)');
    if(c+loanPay()>monthlyIncome()*.35)return toast('El banco no te la concede: la cuota ('+eur(c)+'/mes) supera el 35 % de tus ingresos');
    S.money-=ent;const u=S.uid++;S.own.push({u,id,paid:p,val:p,mode:it.hab?'vacia':'alquiler'});S.loans.push({n:'Hipoteca: '+it.n,bal:loan,r:.032,cuota:c,house:u});
    log('Compras '+it.n.toLowerCase()+' por '+eur(p)+' con una hipoteca de '+eur(c)+' al mes.');toast('¡Es tuya!');return render()}
  const tot=p*(it.model==='house'?1.1:1);if(S.money<tot)return toast('Necesitas '+eur(tot)+(it.model==='house'?' (precio + 10 % de impuestos y notaría)':''));
  S.money-=tot;S.own.push({u:S.uid++,id,paid:p,val:p,mode:it.model==='house'?(it.hab?'vacia':'alquiler'):''});log('Compras: '+it.n+' ('+eur(p)+').');toast('Comprado: '+it.n);
  if(it.hab&&!homeItem()&&age()>=18)toast('Puedes irte a vivir allí desde Compras');render()}
function sell(u){const i=S.own.findIndex(o=>o.u===u);if(i<0)return;const o=S.own[i],it=SHOP[o.id];
  if(it.model==='pet')return toast('Las mascotas son de la familia');
  let v=o.val,tax=Math.max(0,v-o.paid)*.19;const l=S.loans.find(l=>l.house===u);let lb=l?l.bal:0;
  ask('Vender '+it.n,`Te dan ${eur(v)}${tax?' (pagas '+eur(tax)+' de impuestos por la ganancia)':''}${lb?' y se cancela la hipoteca pendiente de '+eur(lb):''}.`,[{t:'Cancelar'},{t:'Vender',pri:1,fn:()=>{
    S.money+=v-tax-lb;if(l)S.loans=S.loans.filter(x=>x!==l);S.own.splice(S.own.indexOf(o),1);if(S.home==='own:'+u)S.home=age()>=18?'alquiler':'padres';log('Vendes '+it.n.toLowerCase()+' por '+eur(v)+'.');render()}}])}
function setMode(u,m){const o=S.own.find(o=>o.u===u);if(!o)return;
  if(m==='vivir'){if(age()<18)return toast('Necesitas 18 años para independizarte');S.own.forEach(x=>{if(x.mode==='vivir')x.mode='vacia'});S.home='own:'+u}
  else if(S.home==='own:'+u)S.home='alquiler';o.mode=m;render()}
const amtNow=()=>UI.amt==='all'?Math.max(0,S.money):Math.min(UI.amt,Math.max(0,S.money));
function invBuy(id){const p=S.prices[id],a=amtNow();if(a<1)return toast('No tienes dinero');S.money-=a;const h=S.inv[id]||(S.inv[id]={q:0,c:0});h.q+=a/p;h.c+=a;toast('Inviertes '+eur(a));render()}
function invSell(id,all){const h=S.inv[id];if(!h)return;const p=S.prices[id];let q=all?h.q:Math.min(h.q,(UI.amt==='all'?Infinity:UI.amt)/p);
  const cost=h.c*q/h.q,val=q*p,tax=Math.max(0,val-cost)*.19;S.money+=val-tax;h.q-=q;h.c-=cost;if(h.q<1e-9)delete S.inv[id];
  toast('Vendes '+eur(val)+(tax?' · impuestos '+eur(tax):''));render()}
function bizOpen(id){const N=NEG[id];if(!hasReq(N.req))return toast('Necesitas '+missing(N.req).join(', '));if(S.biz.some(b=>b.id===id))return toast('Ya tienes este negocio: amplíalo');
  if(S.money<N.cost)return toast('Necesitas '+eur(N.cost));S.money-=N.cost;S.biz.push({u:S.uid++,id,lvl:1,m:0,inv:N.cost,avg:null,last:0});log('Abres: '+N.n+'.');toast('¡Negocio abierto!');render()}
const bizUpCost=b=>NEG[b.id].cost*.8*Math.pow(1.35,b.lvl);
function bizUp(u){const b=S.biz.find(b=>b.u===u),c=bizUpCost(b);if(S.money<c)return toast('Necesitas '+eur(c));S.money-=c;b.lvl++;b.inv+=c;log('Amplías tu '+NEG[b.id].n.toLowerCase()+' (local '+b.lvl+').');render()}
function bizSell(u){const b=S.biz.find(b=>b.u===u),v=bizVal(b);ask('Vender '+NEG[b.id].n,'Te ofrecen '+eur(v)+'.',[{t:'Cancelar'},{t:'Vender',pri:1,fn:()=>{S.money+=v*.85;S.biz=S.biz.filter(x=>x!==b);log('Vendes tu '+NEG[b.id].n.toLowerCase()+' por '+eur(v)+'.');render()}}])}
function loan(amt){const inc=monthlyIncome();const max=Math.min(75000,inc*10);if(age()<18)return toast('Necesitas 18 años');if(amt>max)return toast('El banco te presta como mucho '+eur(max));
  const c=pmt(amt,.075/12,60);S.loans.push({n:'Préstamo personal',bal:amt,r:.075,cuota:c});S.money+=amt;log('Pides un préstamo de '+eur(amt)+' ('+eur(c)+' al mes durante 5 años).');render()}
function payLoan(i){const l=S.loans[i];if(!l)return;if(S.money<l.bal)return toast('Necesitas '+eur(l.bal));S.money-=l.bal;S.loans.splice(i,1);toast('Préstamo liquidado');render()}

// ================================================================
//  INTERFAZ
// ================================================================
const TABS=[['vida','Vida','M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0'],['estudios','Estudios','M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5'],['trabajo','Trabajo','M3 8h18v12H3zM9 8V5h6v3M3 13h18'],['negocios','Negocios','M3 21h18M5 21V9l7-5 7 5v12M9 21v-5h6v5'],['finanzas','Finanzas','M3 17l6-6 4 4 8-8M15 7h6v6'],['compras','Compras','M5 7h14l-1 13H6zM9 7a3 3 0 0 1 6 0']];
function bar(v,cls){return `<span class="mbar ${cls||''}"><i style="width:${clamp(v,0,100)}%"></i></span>`}
function header(){const st=S.st,last=S.last?S.last.tot:0;
  $('#h-name').textContent=S.name;$('#h-age').textContent=age()+' años · '+fecha();
  $('#h-money').textContent=eur(S.money);$('#h-money').classList.toggle('neg',S.money<0);
  const b=$('#h-bal');b.textContent=(last>=0?'+':'')+eur(last);b.className=last>=0?'pos':'neg';
  $('#h-nw').textContent=eur(netWorth());
  $('#h-stats').innerHTML=[['Salud',st.salud],['Felicidad',st.feli,'o'],['Inteligencia',st.int],['Forma',st.forma,'o'],['Carisma',st.carisma]].map(([n,v,c])=>`<div><span>${n}<b>${Math.round(v)}</b></span>${bar(v,c)}</div>`).join('');
  $('#h-ballab').textContent=S.last&&S.last.n>1?'Último año':'Último mes'}
function show(t){UI.tab=t;document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===t));render();scrollTo(0,0)}
function render(){header();const a=document.activeElement;
  if(a&&a.dataset&&a.dataset.q!=null){const l=$('#lst');if(l)l.innerHTML=LISTS[UI.tab]();return}
  $('#main').innerHTML=VIEWS[UI.tab]()}
const chips=(key,opts)=>`<div class="chips">${opts.map(([v,n])=>`<button class="chip ${UI.f[key]===v?'on':''}" data-a="filter" data-k="${key}" data-v="${esc(v)}">${n}</button>`).join('')}</div>`;
const search=(ph)=>`<input class="search" type="search" placeholder="${ph}" data-q value="${esc(UI.q[UI.tab]||'')}" aria-label="${ph}">`;
const match=n=>{const q=(UI.q[UI.tab]||'').trim().toLowerCase();return !q||n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').includes(q.normalize('NFD').replace(/[\u0300-\u036f]/g,''))};
const reqHtml=req=>{const m=missing(req);return m.length?`<div class="req">Necesitas: ${m.map(esc).join(' · ')}</div>`:''};
const LIMIT=70;

// ---------- VIDA ----------
function avatar(){const a=S.ageM/12,hair=a>70?'#e6e6e6':a>55?'#9b9b9b':S.look.hair,sm=S.st.feli>55?6:S.st.feli>35?1:-4;
  return `<svg viewBox="0 0 120 120" class="ava" aria-hidden="true"><circle cx="60" cy="60" r="58" fill="var(--soft2)"/><path d="M20 120c3-26 20-38 40-38s37 12 40 38z" fill="var(--verde)"/><path d="M50 83l10 12 10-12z" fill="#fff"/><rect x="53" y="68" width="14" height="14" rx="5" fill="${S.look.skin}"/><circle cx="60" cy="52" r="22" fill="${S.look.skin}"/><path d="M37 52c-1-18 10-27 23-27s24 9 23 27c-3-9-11-14-23-14s-20 5-23 14z" fill="${hair}"/><circle cx="52" cy="54" r="2.5" fill="#1d2b22"/><circle cx="68" cy="54" r="2.5" fill="#1d2b22"/>${S.st.int>78?'<g fill="none" stroke="#1d2b22" stroke-width="1.8"><circle cx="52" cy="54" r="6"/><circle cx="68" cy="54" r="6"/><path d="M58 54h4"/></g>':''}<path d="M52 63q8 ${sm} 16 0" stroke="#1d2b22" stroke-width="2.5" fill="none" stroke-linecap="round"/>${a>45?'<path d="M46 45h9M65 45h9" stroke="#0003" stroke-width="1.5"/>':''}<circle cx="96" cy="26" r="13" fill="var(--naranja)"/><text x="96" y="31" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">${age()}</text></svg>`}
function ocupacion(){const j=J();if(S.study&&ST[S.study.id].kind==='res')return ST[S.study.id].n;
  if(j)return j.n+(j.kind!=='fame'&&!j.pt&&j.kind!=='pub'&&!j.pub?' · '+RANKS[S.job.rank].n.toLowerCase():'');
  if(S.retired)return 'Jubilado/a';if(S.paro)return 'En paro';return age()<18?'Sin trabajo':'Sin trabajo'}
function vida(){const st=S.st,a=age(),L=S.last?S.last.L:{};const hi=homeItem();
  const rows=[['Ocupación',ocupacion()],['Estudios',S.study?ST[S.study.id].n:S.curso?ST[S.curso.id].n:'Ahora no estudias'],
    ['Vivienda',hi?SHOP[hi.id].n+' (tuya)':(HOMES[S.home]||HOMES.alquiler).n],['Pareja',S.partner?S.partner.n+(S.partner.married?' (casados)':''):'Sin pareja'],
    ['Hijos',S.kids.length?S.kids.map(k=>k.n+' ('+Math.floor((S.t-k.b)/12)+')').join(', '):'Ninguno']];if(S.fama>=1)rows.push(['Fama',Math.round(S.fama)+' / 100']);
  const homes=Object.entries(HOMES).filter(([k])=>k!=='padres'||a<60).map(([k,h])=>[k,h.n+(h.c?' · '+eur(h.c)+'/mes':'')]).concat(S.own.filter(o=>SHOP[o.id].hab).map(o=>['own:'+o.u,SHOP[o.id].n+' (tuya)']));
  const led=Object.entries(L).sort((x,y)=>y[1]-x[1]);
  return `<section class="hero card">${avatar()}<div><h1>${esc(S.name)}</h1><p class="meta">${S.gen>1?'Generación '+S.gen+' · ':''}familia ${esc(S.fam)} · ${fecha()}</p>
    <dl class="facts">${rows.map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl></div>
    <div class="lifebar" aria-label="Edad"><span>16 años</span>${bar((S.ageM/12-16)/(90-16)*100,'o')}<span>90</span></div></section>
  ${a===16&&!S.study&&!S.job&&S.t<3?`<section class="card hi split"><b>Acabas de terminar la ESO. Decide qué hacer ahora.</b><button class="pri" data-a="go" data-v="estudios">Ir a Estudios</button></section>`:''}
  <h2>${S.last&&S.last.n>1?'Tu último año ('+S.last.n+' meses)':'Tu último mes'}</h2>
  <section class="card">${led.length?`<ul class="ledger">${led.map(([k,v])=>`<li><span>${esc(k)}</span><b class="${v>=0?'pos':'neg'}">${v>=0?'+':''}${eur(v)}</b></li>`).join('')}<li class="tot"><span>Balance</span><b class="${S.last.tot>=0?'pos':'neg'}">${S.last.tot>=0?'+':''}${eur(S.last.tot)}</b></li></ul>`:'<p class="meta">Aún no ha pasado ningún mes. Cuando lo decidas, pulsa «+1 mes» o «+1 año» arriba.</p>'}</section>
  <h2>Cómo vives</h2>
  <section class="card grid2">
    <label>Dónde vives<select data-a="home">${homes.map(([k,n])=>`<option value="${k}" ${S.home===k?'selected':''} ${a<18&&k!=='padres'?'disabled':''}>${esc(n)}</option>`).join('')}</select></label>
    <label>Estilo de vida<select data-a="life">${LIFE.map((l,i)=>`<option value="${i}" ${S.life===i?'selected':''}>${l.n} · ${eur(l.c)}/mes</option>`).join('')}</select></label>
    <div class="full"><span class="lab">Hábitos</span><div class="chips">${Object.entries(HABITS).map(([k,h])=>`<button class="chip ${S.hab[k]?'on':''}" data-a="hab" data-v="${k}">${h.n} · ${eur(h.c)}/mes</button>`).join('')}</div></div>
  </section>
  <h2>Actividades</h2>
  <section class="acts">${ACTIVIDADES.map(([id,n,c,cd,eff,req])=>{const w=S.cool[id]>S.t;return `<button class="act" data-a="act" data-v="${id}" ${w||S.money<c||(req&&!hasReq(req))?'disabled':''}><b>${n}</b><span>${c?eur(c):'Gratis'} · ${Object.entries(eff).map(([k,v])=>(v>0?'+':'')+v+' '+{feli:'felicidad',salud:'salud',int:'inteligencia',forma:'forma',carisma:'carisma'}[k]).join(', ')}</span>${w?`<em>en ${S.cool[id]-S.t} mes${S.cool[id]-S.t>1?'es':''}</em>`:''}</button>`}).join('')}</section>
  <h2>Amor y familia</h2>
  <section class="card"><div class="btns">${S.partner?`<button data-a="rel" data-v="cena">Cena romántica · 120 €</button>${!S.partner.married?`<button data-a="rel" data-v="boda" ${S.partner.m<12?'disabled':''}>Pedir matrimonio${S.partner.m<12?' (tras 1 año)':''}</button>`:''}<button data-a="rel" data-v="hijo" ${a<18?'disabled':''}>Intentar tener un hijo</button><button data-a="rel" data-v="romper">${S.partner.married?'Divorciarte':'Romper'}</button>`:`<button class="pri" data-a="rel" data-v="cita">Buscar pareja · 15 €</button>`}</div>
    ${S.partner?`<p class="meta">Relación con ${esc(S.partner.n)}: ${Math.round(S.partner.rel)} / 100 · ${Math.floor(S.partner.m/12)} años juntos</p>${bar(S.partner.rel,'o')}`:''}</section>
  <h2>Suerte</h2>
  <section class="card"><div class="btns"><button data-a="rel" data-v="primitiva">Jugar a la Primitiva · 1,50 €</button><button data-a="rel" data-v="casino" ${a<18?'disabled':''}>Ruleta del casino · 100 € al rojo</button></div><p class="meta">Probabilidades reales: el bote de la Primitiva sale 1 vez de cada casi 14 millones. En noviembre podrás comprar Lotería de Navidad.</p></section>
  <h2>Tu historia</h2>
  <section class="card"><ul class="log">${S.log.slice(0,40).map(l=>`<li><small>${l.d}</small>${esc(l.t)}</li>`).join('')||'<li class="meta">Tu vida empieza aquí.</li>'}</ul>
  <button class="ghost" data-a="reset">Empezar otra vida desde cero</button></section>`}

// ---------- ESTUDIOS ----------
// Se elige por pasos: 1) tipo de estudios, 2) (universidad) rama, 3) lista de opciones, 4) ficha con la modalidad.
const EST_CATS=[
  {id:'bach',n:'Bachillerato',d:'2 años. El camino para ir a la universidad: al acabar haces la PAU.',lock:'Necesitas la ESO',ok:()=>true,kinds:['bach']},
  {id:'gm',n:'FP de Grado Medio',d:'2 años. Aprendes un oficio y puedes ponerte a trabajar enseguida.',lock:'Necesitas la ESO',ok:()=>true,kinds:['gm']},
  {id:'gs',n:'FP de Grado Superior',d:'2 años. Técnico superior; con su nota también puedes entrar en la universidad.',lock:'Necesitas Bachillerato o un Grado Medio',ok:()=>hasReq('bach_*|gm_*'),kinds:['gs']},
  {id:'uni',n:'Universidad',d:'De 4 a 6 años. Eliges carrera según tu nota de acceso.',lock:'Necesitas aprobar la PAU después del Bachillerato, un Grado Superior o la prueba para mayores de 25',ok:()=>S.notaAcceso!=null,kinds:['grado']},
  {id:'master',n:'Máster y doctorado',d:'1 o 2 años después de la carrera. Algunos son obligatorios para ejercer.',lock:'Necesitas terminar una carrera universitaria',ok:()=>hasReq('grado_*'),kinds:['master']},
  {id:'curso',n:'Cursos y oficios',d:'De 1 a 24 meses. Puedes hacerlos a la vez que trabajas o estudias.',lock:'',ok:()=>true,kinds:['curso']},
  {id:'carnet',n:'Carnets',d:'Coche, moto, camión, barco o avioneta.',lock:'Necesitas 17 o 18 años',ok:()=>age()>=17,kinds:['carnet']},
  {id:'idioma',n:'Idiomas',d:'Inglés, alemán, francés o chino. Abren muchos trabajos.',lock:'',ok:()=>true,kinds:['idioma']},
];
const estItems=c=>Object.values(ST).filter(s=>!s.hidden&&c.kinds.includes(s.kind));
const canDo=s=>!S.tit[s.id]&&hasReq(s.req)&&(s.kind!=='grado'||notaEf(s)>=s.corte||S.notaAcceso>=5);
function titlesCard(){return `<section class="card"><div class="titles"><span class="lab">Tus títulos</span>${Object.keys(S.tit).filter(t=>!t.startsWith('opo_')).map(t=>`<span class="tag">${esc(t==='eso'?'ESO':t.startsWith('mir_')?atomLabel(t):t.startsWith('esp_')?'Especialidad sanitaria':ST[t]?ST[t].n:t)}${S.tit[t].nota&&t!=='eso'&&!ST[t]?.course?' · '+NF2.format(S.tit[t].nota):''}</span>`).join('')}</div>
    <p class="meta">Nota de acceso a la universidad: <b>${S.notaAcceso==null?'aún no tienes':NF2.format(S.notaAcceso)+' / 14'}</b></p>
    ${Object.keys(S.tit).some(t=>t.startsWith('bach_'))?`<button data-a="pau" ${S.cool.pau>S.t?'disabled':''}>Presentarte a la PAU para ${S.notaAcceso==null?'aprobar':'subir nota'} · 120 €${S.cool.pau>S.t?' (en '+(S.cool.pau-S.t)+' meses)':''}</button>`:''}</section>`}
function estudios(){const s=S.study,c=S.curso,E=UI.est;
  const cur=`${s?`<section class="card hi"><small>Estudiando ${s.mode==='dist'?'a distancia':'presencial'}${s.priv?' · universidad privada':''}</small><h3>${esc(ST[s.id].n)}</h3>
    ${bar(s.done/(s.done+s.left)*100)}<p class="meta">Te quedan ${s.left} meses${s.notas.length?' · nota media '+NF2.format(s.notas.reduce((a,b)=>a+b,0)/s.notas.length):''}${s.costM?' · '+eur(s.costM)+'/mes':''}${s.pay?' · cobras '+eur(s.pay)+'/mes':''}</p>
    ${ST[s.id].kind!=='res'?`<div class="seg">${DED.map((d,i)=>`<button class="${S.dedS===i?'on':''}" data-a="dedS" data-v="${i}">${d} dedicación</button>`).join('')}</div><button class="ghost" data-a="quitStudy">Abandonar los estudios</button>`:''}</section>`:''}
  ${c?`<section class="card"><small>Curso en marcha</small><h3>${esc(ST[c.id].n)}</h3><p class="meta">Termina en ${c.left} mes${c.left>1?'es':''}.</p></section>`:''}`;
  // Paso 1: qué tipo de estudios
  if(!E.cat){const justEso=Object.keys(S.tit).length===1&&!s&&!S.job;
    const open=EST_CATS.filter(c=>c.ok()),closed=EST_CATS.filter(c=>!c.ok());
    return `<h1>Estudios</h1>${cur}
    <h2>${justEso?'Has terminado la ESO. ¿Qué quieres hacer ahora?':s?'También puedes hacer':'¿Qué quieres estudiar?'}</h2>
    <div class="paths">${open.map(c=>{const n=estItems(c).filter(canDo).length,busy=(c.kinds[0]==='curso'||c.kinds[0]==='carnet'||c.kinds[0]==='idioma')?!!S.curso:!!s;
      return `<button class="path" data-a="estCat" data-v="${c.id}" ${n&&!busy?'':'disabled'}><b>${c.n}</b><span>${c.d}</span><em>${busy?'Termina antes lo que estás haciendo':n?n+' opciones para ti':'Ya lo tienes todo'}</em></button>`}).join('')}
    ${justEso?`<button class="path alt" data-a="go" data-v="trabajo" data-f="para"><b>Dejar de estudiar y ponerte a trabajar</b><span>Desde los 16 hay trabajos sin estudios y de media jornada. Siempre puedes volver a estudiar más adelante.</span><em>Ir a Trabajo</em></button>`:''}</div>
    ${closed.length?`<h3 class="grp">Más adelante</h3><ul class="locked">${closed.map(c=>`<li><b>${c.n}</b><span>${c.lock}</span></li>`).join('')}</ul>`:''}
    ${titlesCard()}`}
  const C=EST_CATS.find(c=>c.id===E.cat);
  // Paso 2 (universidad): rama
  if(C.id==='uni'&&!E.rama)return `<button class="back" data-a="estBack">‹ Volver</button><h1>Universidad</h1>
    <p class="lead">Tu nota de acceso es <b>${NF2.format(S.notaAcceso)}</b>. Primero elige el área que te interesa.${S.ramas.length<5?' Fuera de las ramas de tu Bachillerato la nota cuenta 1,5 puntos menos.':''}</p>
    <div class="paths">${Object.entries(RAMAS).map(([r,n])=>{const g=estItems(C).filter(s=>s.rama===r),ok=g.filter(s=>!S.tit[s.id]&&notaEf(s)>=s.corte).length;
      return `<button class="path" data-a="estRama" data-v="${r}"><b>${n}</b><span>${g.length} carreras</span><em>${ok?'Te llega la nota para '+ok+' en la pública':'Solo en universidad privada'}</em></button>`}).join('')}</div>`;
  // Paso 3: lista
  return `<button class="back" data-a="estBack">‹ Volver</button><h1>${C.id==='uni'?RAMAS[E.rama]:C.n}</h1>
    <p class="lead">${C.id==='uni'?'Toca una carrera para ver la nota de corte, lo que cuesta y sus salidas.':'Toca una opción para ver lo que dura, lo que cuesta y sus salidas.'}</p>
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
  if(jobs.length)lines.push('Salidas: '+jobs.map(j=>j.n+' ('+eur(netAnnual(j.sal)/12)+' netos/mes)').join(', ')+'.');
  else if(s.kind==='bach')lines.push('Al terminar haces la PAU para entrar en la universidad.');
  const m=missing(s.req);if(m.length)lines.push('Necesitas: '+m.join(', ')+'.');
  if(S.tit[id])lines.push('Ya tienes este título.');
  const b=[{t:'Cerrar'}],go=(mode,priv)=>()=>{enroll(id,mode,priv);UI.est={};render()};
  if(!S.tit[id]&&!m.length){
    if(s.course)b.push({t:'Apuntarte',pri:1,fn:go('pres')});
    else if(s.kind==='grado'){if(notaEf(s)>=s.corte){b.push({t:'Universidad pública',pri:1,fn:go('pres')});if(a>=18)b.push({t:'A distancia',fn:go('dist')})}if(id!=='grado_agm')b.push({t:'Universidad privada',fn:go('pres',1)})}
    else{b.push({t:'Presencial',pri:1,fn:go('pres')});if(a>=18)b.push({t:'A distancia',fn:go('dist')})}}
  ask(s.n,lines.join('\n'),b)}

// ---------- TRABAJO ----------
const JOB_CATS=[['para','Para ti'],['sin','Sin estudios'],['pt','Media jornada'],['fp','FP y oficios'],['uni','Universidad'],['opo','Oposiciones'],['fama','Fama y talento']];
function trabajo(){const j=J(),a=age();
  return `<h1>Trabajo</h1>
  ${j?`<section class="card hi"><small>${j.kind==='fame'?'Tu carrera':'Tu trabajo'}</small><h3>${esc(j.n)}</h3>
     ${j.kind==='fame'?`<p class="meta">Fama ${Math.round(S.fama)} / 100 · último mes ${eur(S.job.lastFame||0)}</p>${bar(S.fama,'o')}`
     :`<p class="meta">${j.pt?'Media jornada':j.kind==='pub'||j.pub?'Funcionario/a o plaza fija':'Categoría: '+RANKS[S.job.rank].n} · ${eur(jobGross())} brutos/año · <b>${eur(netAnnual(jobGross())/12)} netos/mes</b> · ${Math.floor(S.job.m/12)} años y ${S.job.m%12} meses</p>
       <span class="lab">Rendimiento ${Math.round(S.job.perf)}</span>${bar(S.job.perf)}`}
     <div class="seg">${DED.map((d,i)=>`<button class="${S.dedW===i?'on':''}" data-a="dedW" data-v="${i}">${['Lo justo','Normal','A tope'][i]}</button>`).join('')}</div>
     <div class="btns">${j.kind!=='fame'&&!j.pt&&j.kind!=='pub'&&!j.pub?`<button data-a="promo">Pedir un ascenso</button>`:''}<button class="ghost" data-a="quit">Dejar el trabajo</button>${a>=63?'<button data-a="retire">Jubilarte</button>':''}</div></section>`:''}
  <section class="tapper"><button id="tap" data-a="tap" ${S.extra>=40||a<16?'disabled':''}><span>${j&&j.kind!=='fame'?'Echar una hora extra':'Hacer una chapuza'}</span><b>+${eur(hourly())}</b></button><p class="meta">Te quedan ${40-S.extra} de 40 horas extra este mes.</p></section>
  ${S.paro?`<section class="card"><b>En paro</b><p class="meta">Cobras ${eur(S.paro.amt)} al mes durante ${S.paro.left} meses más.</p></section>`:''}
  ${S.retired?`<section class="card"><b>Jubilado/a</b><p class="meta">Pensión: ${eur(netAnnual(S.pension)/12)} netos al mes.</p></section>`:''}
  ${!j&&!S.retired&&a>=63?'<section class="card"><button class="pri" data-a="retire">Jubilarte</button><p class="meta">Con menos de 67 años la pensión se reduce.</p></section>':''}
  ${S.opo?`<section class="card hi"><small>Preparando oposición</small><h3>${esc(OPO[S.opo.id].n)}</h3>${bar((1-S.opo.left/(S.opo.att?12:OPO[S.opo.id].prep))*100,'o')}<p class="meta">Examen en ${S.opo.left} meses${S.opo.att?' · intento '+(S.opo.att+1):''} · academia 150 €/mes · la dedicación se ajusta en Estudios${fullTime()?' · trabajando a jornada completa tienes menos opciones':''}</p><div class="seg">${DED.map((d,i)=>`<button class="${S.dedS===i?'on':''}" data-a="dedS" data-v="${i}">${d} dedicación</button>`).join('')}</div><button class="ghost" data-a="quitOpo">Dejar de prepararla</button></section>`:''}
  ${S.mirPct!=null?`<section class="card hi"><h3>Elige tu especialidad MIR</h3><p class="meta">Quedaste por delante del ${Math.round(S.mirPct*100)} % de aspirantes.</p><div class="list">${MIR.map(([id,n,mp,y,sal])=>`<div class="row"><div class="info"><b>${n}</b><div class="meta">${y} años de residencia · luego ${eur(sal)} brutos/año${S.mirPct<mp?' · necesitas estar por delante del '+Math.round(mp*100)+' %':''}</div></div><button class="pri" data-a="mir" data-v="${id}" ${S.mirPct<mp?'disabled':''}>Elegir</button></div>`).join('')}</div><button data-a="mirAgain">Repetir el MIR el año que viene</button></section>`:''}
  ${chips('trabajo',JOB_CATS)}${search('Buscar trabajo…')}<div id="lst">${LISTS.trabajo()}</div>`}
function trabajoList(){const f=UI.f.trabajo;
  if(f==='opo')return Object.values(OPO).filter(o=>match(o.n)).map(o=>{const ok=hasReq(o.req);return `<div class="row"><div class="info"><b>${esc(o.n)}</b><div class="meta">${o.prep} meses de preparación${o.res==='mir'?' · decide tu especialidad médica':o.res?' · residencia de '+o.res[0]+' años y luego '+eur(o.sal)+'/año':' · plaza fija de '+eur(o.sal)+' brutos/año ('+eur(netAnnual(o.sal)/12)+' netos/mes)'} · ${o.p>=.5?'fácil':o.p>=.15?'difícil':o.p>=.07?'muy difícil':'durísima'}</div>${reqHtml(o.req)}</div><button class="pri" data-a="opo" data-v="${o.id}" ${ok&&!S.opo?'':'disabled'}>Preparar</button></div>`}).join('');
  let list=Object.values(JOBS).filter(j=>j.kind!=='pub'&&match(j.n));
  if(f==='para')list=list.filter(j=>hasReq(j.req)&&j.kind!=='fame').sort((x,y)=>y.sal-x.sal);else list=list.filter(j=>j.sec===f);
  if(f==='fama')return list.map(j=>{const ok=hasReq(j.req)&&age()<=j.maxAge;return `<div class="row"><div class="info"><b>${esc(j.n)}</b><div class="meta">Depende de tu ${j.stat} y de tu fama · en la cima hasta ${eur(j.top)} al mes${j.maxAge<99?' · hay que empezar antes de los '+(j.maxAge+1)+' años':''}${j.help?' · ayuda tener '+atomLabel(j.help):''}</div>${reqHtml(j.req)}</div><button class="pri" data-a="apply" data-v="${j.id}" ${ok&&S.job?.id!==j.id?'':'disabled'}>Empezar</button></div>`}).join('');
  const tot=list.length;list=list.slice(0,LIMIT);
  return (f==='para'&&!tot?'<p class="meta">Ahora mismo no cumples los requisitos de ningún trabajo. Mira las demás categorías para ver qué te piden.</p>':'')+list.map(j=>{const ok=hasReq(j.req),cool=S.cool['ap_'+j.id]>S.t,mine=S.job&&S.job.id===j.id;
    return `<div class="row"><div class="info"><b>${esc(j.n)}</b><div class="meta">${eur(j.sal)} brutos/año · ${eur(netAnnual(j.sal)/12)} netos/mes${j.pt?' · media jornada':''}${ok?' · probabilidad de que te cojan '+Math.round(chance(j)*100)+' %':''}</div>${reqHtml(j.req)}</div>
    <button class="pri" data-a="apply" data-v="${j.id}" ${ok&&!cool&&!mine?'':'disabled'}>${mine?'Es tu trabajo':cool?'El mes que viene':'Solicitar'}</button></div>`}).join('')+(tot>LIMIT?`<p class="meta">Se muestran ${LIMIT} de ${tot}. Usa el buscador para encontrar más.</p>`:'')}

// ---------- NEGOCIOS ----------
function negocios(){return `<h1>Negocios</h1><p class="lead">Monta tu propio negocio a partir de los 18 años. Pagarás 310 € al mes de cuota de autónomos y un 25 % de impuestos sobre el beneficio. Si tienes otro trabajo a jornada completa, rinden menos.</p>
  ${S.biz.length?`<h2>Tus negocios</h2><div class="list">${S.biz.map(b=>{const N=NEG[b.id];return `<div class="row"><div class="info"><b>${esc(N.n)}</b> <span class="tag">${b.lvl} local${b.lvl>1?'es':''}</span><div class="meta">Último mes: <span class="${b.last>=0?'pos':'neg'}">${eur(b.last)}</span> · media ${eur(b.avg||0)}/mes · valor ${eur(bizVal(b))}</div></div><div class="btns"><button class="pri" data-a="bizUp" data-u="${b.u}" ${S.money<bizUpCost(b)?'disabled':''}>Ampliar · ${eur(bizUpCost(b))}</button><button data-a="bizSell" data-u="${b.u}">Vender</button></div></div>`}).join('')}</div>`:''}
  <h2>Abrir un negocio</h2>${search('Buscar negocio…')}<div id="lst">${LISTS.negocios()}</div>`}
function negociosList(){return Object.values(NEG).filter(n=>match(n.n)).map(n=>{const ok=hasReq(n.req),own=S.biz.some(b=>b.id===n.id);
  return `<div class="row"><div class="info"><b>${esc(n.n)}</b><div class="meta">Inversión ${eur(n.cost)} · beneficio medio ${eur(n.prof)}/mes · riesgo ${n.vol<.3?'bajo':n.vol<.6?'medio':'alto'}</div>${reqHtml(n.req)}</div><button class="pri" data-a="bizOpen" data-v="${n.id}" ${ok&&!own&&S.money>=n.cost?'':'disabled'}>${own?'Ya lo tienes':'Abrir'}</button></div>`}).join('')}

// ---------- FINANZAS ----------
function spark(h){const mn=Math.min(...h),mx=Math.max(...h);return `<svg class="spark" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true"><polyline points="${h.map((v,i)=>(i/(h.length-1)*100).toFixed(1)+','+(30-(v-mn)/(mx-mn||1)*28).toFixed(1)).join(' ')}" style="stroke:${h[h.length-1]>=h[Math.max(0,h.length-13)]?'var(--verde)':'var(--naranja)'}"/></svg>`}
function finanzas(){const iv=invVal(),ov=ownVal(),bv=S.biz.reduce((s,b)=>s+bizVal(b),0),d=debt(),nw=netWorth();
  const parts=[['Dinero en cuenta',Math.max(0,S.money)],['Cuenta remunerada',S.ahorro],['Inversiones',iv],['Inmuebles y bienes',ov],['Negocios',bv]];const mx=Math.max(1,...parts.map(p=>p[1]));
  return `<h1>Finanzas</h1>
  <section class="card"><small>Patrimonio neto</small><div class="big">${eur(nw)}</div>
   <div class="bars">${parts.map(([n,v])=>`<div><span>${n}</span><b>${eur(v)}</b>${bar(v/mx*100)}</div>`).join('')}<div><span>Deudas</span><b class="neg">-${eur(d)}</b>${bar(d/mx*100,'o')}</div></div></section>
  <section class="card"><span class="lab">Cantidad para operar</span><div class="chips">${[100,1000,10000,100000,1e6,'all'].map(v=>`<button class="chip ${UI.amt===v?'on':''}" data-a="amt" data-v="${v}">${v==='all'?'Todo':eur(v)}</button>`).join('')}</div></section>
  <section class="card"><div class="split"><div><small>Cuenta remunerada · 2 % TAE</small><div class="big sm">${eur(S.ahorro)}</div></div><div class="btns"><button class="pri" data-a="dep">Ingresar</button><button data-a="wd">Retirar</button></div></div></section>
  <h2>Invertir</h2>${chips('fin',[['Fondo','Fondos indexados'],['Acción','Acciones'],['Renta fija','Renta fija'],['Materia prima','Oro y plata'],['Cripto','Criptomonedas']])}
  <div id="lst">${LISTS.finanzas()}</div>
  <h2>Préstamos</h2><section class="card">${S.loans.length?S.loans.map((l,i)=>`<div class="row"><div class="info"><b>${esc(l.n)}</b><div class="meta">Pendiente ${eur(l.bal)} · cuota ${eur(l.cuota)}/mes · interés ${NF1.format(l.r*100)} %</div></div><button data-a="payLoan" data-v="${i}">Liquidar</button></div>`).join(''):'<p class="meta">No tienes préstamos.</p>'}
   <span class="lab">Pedir un préstamo personal (7,5 %, 5 años)</span><div class="btns">${[3000,10000,30000,75000].map(v=>`<button data-a="loan" data-v="${v}" ${age()<18?'disabled':''}>${eur(v)}</button>`).join('')}</div>
   <p class="meta">El banco te presta hasta 10 veces tus ingresos mensuales (máximo 75.000 €). Si tu cuenta queda en negativo pagas un 1,5 % de intereses al mes.</p></section>`}
function finanzasList(){return ACT.filter(a=>a.type===UI.f.fin).map(a=>{const h=S.hist[a.id],p=S.prices[a.id],ch=p/h[Math.max(0,h.length-13)]-1,my=S.inv[a.id];
  return `<div class="row asset"><div class="info"><b>${esc(a.n)}</b><div class="meta"><b>${eur(p)}</b> · <span class="${ch>=0?'pos':'neg'}">${pct(ch)} en un año</span>${a.div?' · dividendo '+NF1.format(a.div*100)+' %':''}</div>
   ${my?`<div class="meta">Tienes ${eur(my.q*p)} · <span class="${my.q*p>=my.c?'pos':'neg'}">${pct(my.q*p/my.c-1)}</span></div>`:''}</div>${spark(h)}
   <div class="btns"><button class="pri" data-a="invBuy" data-v="${a.id}" ${S.money<1?'disabled':''}>Comprar</button><button data-a="invSell" data-v="${a.id}" ${my?'':'disabled'}>Vender</button><button data-a="invSellAll" data-v="${a.id}" ${my?'':'disabled'}>Vender todo</button></div></div>`}).join('')}

// ---------- COMPRAS ----------
const CATS=[...new Set(TIENDA.map(t=>t[1]))];
function compras(){return `<h1>Compras</h1>${chips('compras',[['mio','Lo que tienes ('+S.own.length+')'],...CATS.map(c=>[c,c])])}${UI.f.compras==='mio'?'':search('Buscar…')}<div id="lst">${LISTS.compras()}</div>`}
function comprasList(){const f=UI.f.compras;
  if(f==='mio')return S.own.length?S.own.map(o=>{const it=SHOP[o.id],g=o.val/o.paid-1;return `<div class="row"><div class="info"><b>${esc(it.n)}</b><div class="meta">Vale ${eur(o.val)} · pagaste ${eur(o.paid)} · <span class="${g>=0?'pos':'neg'}">${pct(g)}</span>${it.up?' · '+eur(it.up)+'/mes':''}${o.mode==='alquiler'&&it.yld?' · alquiler '+eur(o.val*it.yld/12)+'/mes':''}</div>
    ${it.model==='house'?`<div class="chips">${it.hab?`<button class="chip ${o.mode==='vivir'?'on':''}" data-a="mode" data-u="${o.u}" data-v="vivir">Vivir aquí</button>`:''}${it.yld?`<button class="chip ${o.mode==='alquiler'?'on':''}" data-a="mode" data-u="${o.u}" data-v="alquiler">Alquilar</button>`:''}<button class="chip ${o.mode==='vacia'?'on':''}" data-a="mode" data-u="${o.u}" data-v="vacia">Sin uso</button></div>`:''}</div>
    ${it.model==='pet'?'':`<button data-a="sell" data-u="${o.u}">Vender</button>`}</div>`}).join(''):'<p class="meta">Todavía no tienes nada. Todo lo que compres aparecerá aquí.</p>';
  return Object.values(SHOP).filter(i=>i.cat===f&&match(i.n)).map(i=>{const p=shopPrice(i),ok=hasReq(i.req),n=S.own.filter(o=>o.id===i.id).length;
    const g={car:'pierde valor con los años',classic:'suele revalorizarse',house:'sigue el precio de la vivienda',art:'su valor sube y baja',relic:'suele revalorizarse',collect:'su valor sube y baja',wine:'mejora con los años',jewel:'mantiene su valor',watch:'suele revalorizarse',boat:'pierde valor',plane:'pierde valor',tech:'pierde valor rápido',pet:'+ felicidad'}[i.model];
    return `<div class="row"><div class="info"><b>${esc(i.n)}</b>${n?` <span class="tag">tienes ${n}</span>`:''}<div class="meta"><b>${eur(p)}</b>${i.up?' · '+eur(i.up)+'/mes':''} · felicidad +${i.fel} · ${g}${i.yld?' · alquilado rinde '+NF1.format(i.yld*100)+' % al año':''}</div>${reqHtml(i.req)}</div>
    <div class="btns"><button class="pri" data-a="buy" data-v="${i.id}" ${ok&&S.money>=p*(i.model==='house'?1.1:1)?'':'disabled'}>Comprar</button>${i.model==='house'&&p>=50000?`<button data-a="buyM" data-v="${i.id}" ${ok&&age()>=18&&S.money>=p*.3?'':'disabled'}>Con hipoteca</button>`:''}</div></div>`}).join('')}
const VIEWS={vida,estudios,trabajo,negocios,finanzas,compras};
const LISTS={vida:()=>'',estudios:estudiosList,trabajo:trabajoList,negocios:negociosList,finanzas:finanzasList,compras:comprasList};

// ---------- modal ----------
function ask(title,text,btns,force){const m={title,text,btns:btns||[{t:'Vale',pri:1}],force};if(UI.modal&&!force){UI.queue.push(m);return}if(UI.modal)UI.queue.unshift(UI.modal);openModal(m)}
function openModal(m){UI.modal=m;$('#m-t').textContent=m.title;$('#m-x').textContent=m.text;
  $('#m-b').innerHTML=m.btns.map((b,i)=>`<button class="${b.pri?'pri':''}" data-mb="${i}">${esc(b.t)}</button>`).join('');$('#modal').hidden=false;$('#m-b button:last-child').focus()}
function closeModal(i){const m=UI.modal;$('#modal').hidden=true;UI.modal=null;const b=m&&m.btns[i];if(b&&b.fn)b.fn();if(UI.queue.length&&!UI.modal)openModal(UI.queue.shift());save();render()}
$('#m-b').addEventListener('click',e=>{const b=e.target.closest('[data-mb]');if(b)closeModal(+b.dataset.mb)});

// ---------- eventos de la interfaz ----------
const A={
  filter:d=>{UI.f[d.k]=d.v;UI.q[UI.tab]='';render()},
  go:d=>{if(d.f)UI.f[d.v]=d.f;if(d.v==='estudios')UI.est={};show(d.v)},
  estCat:d=>{UI.est={cat:d.v};UI.q.estudios='';render();scrollTo(0,0)},estRama:d=>{UI.est.rama=d.v;UI.q.estudios='';render();scrollTo(0,0)},
  estBack:()=>{if(UI.est.rama)UI.est={cat:UI.est.cat};else UI.est={};UI.q.estudios='';render();scrollTo(0,0)},estAll:()=>{UI.est.all=1;render()},estInfo:d=>estInfo(d.v),
  act:d=>doAct(d.v),rel:d=>{REL[d.v]();render()},
  hab:d=>{S.hab[d.v]=!S.hab[d.v];render()},
  enroll:d=>enroll(d.v,d.m||'pres',!!d.p),
  dedS:d=>{S.dedS=+d.v;render()},dedW:d=>{S.dedW=+d.v;render()},
  quitStudy:()=>ask('¿Abandonar?','Perderás lo que llevas de '+ST[S.study.id].n+'.',[{t:'Cancelar'},{t:'Abandonar',pri:1,fn:()=>{log('Abandonas '+ST[S.study.id].n+'.');S.study=null}}]),
  pau:()=>{if(S.money<120)return toast('Necesitas 120 €');S.money-=120;pau(false);render()},
  apply:d=>apply(d.v),promo:()=>{tryPromote(true);render()},
  quit:()=>ask('¿Dejar el trabajo?','Si te vas por tu cuenta no cobrarás el paro.',[{t:'Cancelar'},{t:'Dejarlo',pri:1,fn:()=>{log('Dejas tu trabajo de '+J().n.toLowerCase()+'.');S.job=null}}]),
  retire:()=>retire(),opo:d=>startOpo(d.v),quitOpo:()=>{S.opo=null;render()},
  mir:d=>chooseMir(d.v),mirAgain:()=>{S.mirPct=null;S.opo={id:'mir',left:12,att:1};render()},
  tap:(d,el)=>{if(S.extra>=40)return;const v=hourly();S.extra++;S.money+=v;S.extraEarn=(S.extraEarn||0)+v;S.st.feli-=.05;
    const r=el.getBoundingClientRect(),f=document.createElement('div');f.className='float';f.textContent='+'+eur(v);f.style.left=(r.left+r.width/2+rint(-40,40))+'px';f.style.top=(r.top+10)+'px';document.body.appendChild(f);setTimeout(()=>f.remove(),900);
    header();const m=el.parentNode.querySelector('.meta');if(m)m.textContent='Te quedan '+(40-S.extra)+' de 40 horas extra este mes.';if(S.extra>=40)el.disabled=true},
  bizOpen:d=>bizOpen(d.v),bizUp:d=>bizUp(+d.u),bizSell:d=>bizSell(+d.u),
  amt:d=>{UI.amt=d.v==='all'?'all':+d.v;render()},
  dep:()=>{const a=amtNow();S.money-=a;S.ahorro+=a;render()},wd:()=>{const a=Math.min(S.ahorro,UI.amt==='all'?S.ahorro:UI.amt);S.ahorro-=a;S.money+=a;render()},
  invBuy:d=>invBuy(d.v),invSell:d=>invSell(d.v,false),invSellAll:d=>invSell(d.v,true),
  loan:d=>loan(+d.v),payLoan:d=>payLoan(+d.v),
  buy:d=>buy(d.v,false),buyM:d=>buy(d.v,true),sell:d=>sell(+d.u),mode:d=>setMode(+d.u,d.v),
  next:()=>advanceN(1),year:()=>advanceN(12),
  tab:d=>{if(d.v==='estudios'&&UI.tab==='estudios')UI.est={};show(d.v)},
  reset:()=>ask('¿Empezar de cero?','Perderás esta vida y todo tu dinero.',[{t:'Cancelar'},{t:'Empezar de cero',pri:1,fn:()=>{S=newLife();save();startScreen()}}]),
};
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el||el.disabled||el.tagName==='SELECT')return;const f=A[el.dataset.a];if(f){f(el.dataset,el);if(!['tap','next','year','tab'].includes(el.dataset.a))save()}});
document.addEventListener('change',e=>{const el=e.target;if(el.dataset.a==='home'){if(el.value!=='padres'&&age()<18){toast('Necesitas 18 años');return render()}S.home=el.value;S.own.forEach(o=>{if(o.mode==='vivir'&&'own:'+o.u!==S.home)o.mode='vacia'});const h=homeItem();if(h)h.mode='vivir';S.rentMul=1;log('Te mudas: '+(h?SHOP[h.id].n.toLowerCase():HOMES[S.home].n.toLowerCase())+'.');save();render()}
  if(el.dataset.a==='life'){S.life=+el.value;save();render()}});
document.addEventListener('input',e=>{if(e.target.dataset.q!=null){UI.q[UI.tab]=e.target.value;const l=$('#lst');if(l)l.innerHTML=LISTS[UI.tab]()}});

// ---------- inicio ----------
function startScreen(){UI.tab='vida';
  $('#m-t').textContent='Una vida nueva';
  $('#m-x').textContent='';
  const box=$('#m-b');UI.modal={btns:[]};
  box.innerHTML=`<p class="meta" style="margin:0 0 10px">Tienes 16 años y acabas de terminar la ESO. Naces en una familia ${esc(S.fam)} y tienes ${eur(S.money)} ahorrados. Todo lo demás lo decides tú.</p>
   <label>Tu nombre<input id="nm" value="${esc(S.name)}" maxlength="40"></label><button class="pri" id="go">Empezar a vivir</button>`;
  $('#modal').hidden=false;$('#nm').focus();
  $('#go').onclick=()=>{const v=$('#nm').value.trim();if(v)S.name=v;S.started=true;$('#modal').hidden=true;UI.modal=null;log('Naces en una familia '+S.fam+'. Acabas de terminar la ESO.');save();UI.est={};show('estudios')}}
$('#nav').innerHTML=TABS.map(([id,n,d])=>`<button data-a="tab" data-v="${id}"><svg viewBox="0 0 24 24"><path d="${d}"/></svg>${n}</button>`).join('');
// El tiempo solo avanza cuando el jugador pulsa «+1 mes» o «+1 año».
// Un año se para antes si hay algo que decidir o el personaje muere; los avisos se enseñan al final.
function advanceN(n){if(!S.started||UI.modal||UI.dead)return;const agg={};let tot=0,m=0;
  for(let i=0;i<n;i++){advance(true);m++;for(const k in S.last.L)agg[k]=(agg[k]||0)+S.last.L[k];tot+=S.last.tot;if(UI.dead||(UI.modal&&UI.modal.btns.length>1)||UI.queue.some(q=>q.btns.length>1))break}
  S.last={L:agg,tot,n:m};if(m<n&&!UI.dead)toast('Se para el tiempo: tienes algo que decidir');save();render()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});addEventListener('pagehide',save);
window.__magnate={advance,advanceN,get S(){return S}};
show(UI.tab);if(!S.started)startScreen();
}
