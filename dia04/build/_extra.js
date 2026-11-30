
function grinMouth(o,TC,my){
  const J=(o.strip?0:(o.mouth||0))*34;
  let s=`<rect x="-82" y="${my-24}" width="164" height="${74+J}" rx="34" fill="#5a1e24" stroke="${OL}" stroke-width="8"/>`;
  s+=`<rect x="-70" y="${my-16}" width="140" height="28" rx="8" fill="${TC}" stroke="${OL}" stroke-width="4"/><rect x="-62" y="${my+18+J}" width="124" height="22" rx="8" fill="${TC}" stroke="${OL}" stroke-width="4"/>`;
  for(const x of[-40,-14,14,40])s+=`<path d="M${x} ${my-14}v24M${x} ${my+20+J}v18" stroke="${OL}" stroke-width="3" opacity=".6"/>`;
  if(o.strip>=1)s+=`<rect x="-76" y="${my-20}" width="152" height="34" rx="10" fill="#9b5cff" opacity=".82" stroke="#5b2bb0" stroke-width="4"/>`;
  if(o.strip>=2)s+=`<rect x="-68" y="${my+14}" width="136" height="30" rx="10" fill="#9b5cff" opacity=".82" stroke="#5b2bb0" stroke-width="4"/>`;
  if(o.shine)for(const [x,y] of[[-46,my-6],[30,my+24],[56,my-8]])s+=`<path transform="translate(${x},${y}) scale(${o.shine})" d="M0 -16l4 12 12 4-12 4-4 12-4-12-12-4 12-4z" fill="#fff"/>`;
  return s;
}
function stripbox(x,y,s=1){return `<g transform="translate(${x},${y}) scale(${s})">
  <rect x="-80" y="-110" width="160" height="200" rx="16" fill="#8f4dff" stroke="${OL}" stroke-width="8"/>
  <rect x="-80" y="-110" width="160" height="44" rx="14" fill="#6a2fd6" stroke="${OL}" stroke-width="8"/>
  <path d="M-30 -20c10-14 22-6 30-4 8-2 20-10 30 4 8 12 0 34-4 46-3 10-6 20-12 20s-6-14-14-14-8 14-14 14-9-10-12-20c-4-12-12-34-4-46z" fill="#fff" stroke="${OL}" stroke-width="5"/>
  <path transform="translate(44,-50)" d="M0 -14l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#fff6a8"/>
  <rect x="-60" y="56" width="120" height="16" rx="8" fill="#c9a6ff"/></g>`}
function cashier(o){
  const g=o.glasses||0, m=o.mouth||0;let s='';
  s+=`<path d="M-150 0C-150 -150 -110 -200 0 -205C110 -200 150 -150 150 0Z" fill="#e4572e" stroke="${OL}" stroke-width="8"/>
   <path d="M-40 -200L0 -150 40 -200" fill="#fff" stroke="${OL}" stroke-width="6"/><rect x="50" y="-140" width="70" height="34" rx="6" fill="#fff" stroke="${OL}" stroke-width="5"/><text x="85" y="-115" text-anchor="middle" font-family="P" font-weight="900" font-size="20" fill="#14101f">MARI</text>`;
  s+=`<g transform="translate(0,-330)">`;
  s+=`<path d="M60 -80C150 -60 170 60 120 120C140 40 110 -10 70 -20Z" fill="#7a3b1e" stroke="${OL}" stroke-width="7"/>`;
  s+=`<circle r="125" fill="#f6c9a0" stroke="${OL}" stroke-width="8"/>`;
  s+=`<path d="M-128 -10C-140 -120 -40 -150 20 -140C90 -140 140 -90 128 -20C90 -80 20 -100 -60 -80C-90 -70 -110 -40 -128 -10Z" fill="#7a3b1e" stroke="${OL}" stroke-width="7"/>`;
  s+=`<path d="M-120 -70Q0 -190 120 -70L120 -96Q0 -210 -120 -96Z" fill="#2fa36b" stroke="${OL}" stroke-width="7"/><path d="M60 -96q70 -10 90 16l-40 10z" fill="#2fa36b" stroke="${OL}" stroke-width="6"/>`;
  for(const sx of[-1,1]){const x=sx*45;
    s+= o.heart?`<path transform="translate(${x},-5) scale(1.3)" d="M0 10C-26 -6 -14 -26 0 -12C14 -26 26 -6 0 10Z" fill="#ff4f8b" stroke="${OL}" stroke-width="3"/>`
      :`<ellipse cx="${x}" cy="-5" rx="22" ry="${o.scared?28:20}" fill="#fff" stroke="${OL}" stroke-width="6"/><circle cx="${x}" cy="-3" r="8" fill="${OL}"/>`;
    s+=`<path d="M${x-24} ${o.scared?-48:-38}q24 -12 48 0" fill="none" stroke="#7a3b1e" stroke-width="9" stroke-linecap="round"/>`}
  if(o.blush)s+=`<ellipse cx="-70" cy="40" rx="24" ry="13" fill="#ff7a9a" opacity=".7"/><ellipse cx="70" cy="40" rx="24" ry="13" fill="#ff7a9a" opacity=".7"/>`;
  s+=`<path d="M-8 10q8 22 16 0" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`;
  s+= o.scared?`<ellipse cx="0" cy="68" rx="22" ry="${14+m*18}" fill="#5a1e24" stroke="${OL}" stroke-width="6"/>`
     :`<path d="M-40 55Q0 ${85+m*20} 40 55" fill="${m>.1?'#5a1e24':'none'}" stroke="${OL}" stroke-width="7" stroke-linecap="round"/>`;
  if(g>0){const gy=lerp(-170,-8,g);
    s+=`<g transform="translate(0,${gy})"><rect x="-92" y="-26" width="80" height="52" rx="20" fill="#14101f" stroke="${OL}" stroke-width="6"/><rect x="12" y="-26" width="80" height="52" rx="20" fill="#14101f" stroke="${OL}" stroke-width="6"/><path d="M-12 -6h24" stroke="#14101f" stroke-width="8"/><path d="M-80 -14l20 0M24 -14l20 0" stroke="#fff" stroke-width="6" opacity=".5"/></g>`}
  s+=`</g>`;
  return s;
}
function SUPER(){
  let s=`<rect x="-600" y="-400" width="2300" height="2000" fill="#f3ecdf"/><rect x="-600" y="-400" width="2300" height="560" fill="#e8dfcd"/>`;
  for(let i=-3;i<12;i++)s+=`<rect x="${i*160}" y="40" width="110" height="22" rx="11" fill="#fff"/>`;
  s+=`<g transform="translate(170,250)"><rect width="740" height="110" rx="20" fill="#2fa36b" stroke="#14101f" stroke-width="8"/><text x="370" y="80" text-anchor="middle" font-family="L" font-size="74" fill="#fff">SÚPER BARRIO</text></g>`;
  const cols=['#ff4757','#ffd93b','#3d7bff','#33d17a','#ff9f43','#a55eea','#ffffff'];
  for(const [x0,w] of [[-120,520],[640,560]]){
    s+=`<rect x="${x0}" y="430" width="${w}" height="760" fill="#cfc6b4" stroke="#14101f" stroke-width="8"/>`;
    for(let r=0;r<4;r++){const y=470+r*180;
      for(let k=0;k<Math.floor(w/62);k++){const c=cols[(k*3+r*5+Math.abs(x0))%7];const hh=90+((k*7+r*3)%4)*14;
        s+=`<rect x="${x0+12+k*62}" y="${y+140-hh}" width="52" height="${hh}" rx="6" fill="${c}" stroke="#14101f" stroke-width="4"/><rect x="${x0+20+k*62}" y="${y+150-hh}" width="36" height="14" rx="4" fill="#fff" opacity=".6"/>`}
      s+=`<rect x="${x0}" y="${y+140}" width="${w}" height="22" fill="#9d927c" stroke="#14101f" stroke-width="5"/>`}}
  s+=`<g transform="translate(760,520) rotate(6)"><rect width="190" height="80" rx="12" fill="#ff4757" stroke="#14101f" stroke-width="6"/><text x="95" y="56" text-anchor="middle" font-family="L" font-size="44" fill="#ffd93b">OFERTA</text></g>`;
  s+=`<rect x="-600" y="1190" width="2300" height="1000" fill="#e3ded3"/>`;
  for(let i=-8;i<20;i++)for(let j=0;j<10;j++)if((i+j)%2)s+=`<rect x="${i*110}" y="${1190+j*80}" width="110" height="80" fill="#d4cec1"/>`;
  return s;
}
function COUNTER(){
  return `<g transform="translate(560,1180)"><rect x="0" y="0" width="640" height="420" fill="#3d4a5c" stroke="#14101f" stroke-width="9"/>
   <rect x="-20" y="-40" width="680" height="54" rx="10" fill="#22262e" stroke="#14101f" stroke-width="8"/>
   <rect x="30" y="80" width="580" height="16" fill="#2fa36b"/><text x="320" y="230" text-anchor="middle" font-family="L" font-size="80" fill="#fff" opacity=".9">CAJA 2</text>
   <g transform="translate(470,-150)"><rect width="120" height="110" rx="10" fill="#14101f"/><rect x="12" y="12" width="96" height="56" rx="6" fill="#5cf08a"/></g></g>`}
const SUPERBG=SUPER();

function maskLayer(k,dry){ // k: 0..1 cuánto cubre, dry: 0..1 se agrieta
  const col=dry>0.5?'#b4cfe9':'#8fb9e0';
  let s=`<g opacity="${Math.min(1,k*1.2)}"><path d="M-172 -40C-180 -150 -90 -175 0 -172C95 -175 180 -150 172 -40C170 80 110 168 0 172C-110 168-170 80-172 -40Z" fill="${col}" stroke="#2a1a12" stroke-width="5"/>`;
  for(let i=0;i<22;i++){const x=((i*73)%300)-150,y=((i*41)%300)-150;if(x*x/170/170+y*y/170/170<.85)s+=`<circle cx="${x}" cy="${y}" r="${4+i%4}" fill="#6d98c7" opacity=".5"/>`}
  if(dry>0)for(let i=0;i<6;i++){const x=((i*97)%260)-130,y=((i*61)%220)-100;s+=`<path d="M${x} ${y}l14 10 -6 14 12 8" fill="none" stroke="#5d7fa8" stroke-width="4" opacity="${dry}"/>`}
  return s+`</g>`;
}
function phoneFrame(inner,w=620,h=1100){return `<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="70" fill="#14101f" stroke="#2a1a12" stroke-width="10"/><rect x="${-w/2+22}" y="${-h/2+22}" width="${w-44}" height="${h-44}" rx="52" fill="#000"/>${inner}<rect x="-70" y="${-h/2+34}" width="140" height="30" rx="15" fill="#14101f"/>`}
function BATH(){
  let s=`<rect x="-600" y="-400" width="2300" height="2000" fill="#cfeef0"/>`;
  for(let i=-6;i<16;i++)for(let j=0;j<16;j++)s+=`<rect x="${i*100+2}" y="${-400+j*100+2}" width="96" height="96" fill="#bfe5e8" stroke="#a9d6da" stroke-width="3"/>`;
  s+=`<g transform="translate(240,300)"><rect width="600" height="560" rx="30" fill="#e9f8ff" stroke="#14101f" stroke-width="10"/><rect x="26" y="26" width="548" height="508" rx="18" fill="#b9e3f2"/><path d="M80 120l120 -80M120 300l200 -140M420 90l60 -40" stroke="#fff" stroke-width="18" stroke-linecap="round" opacity=".6"/></g>`;
  s+=`<rect x="-600" y="1240" width="2300" height="1000" fill="#f3f5f7"/>`;
  s+=`<g transform="translate(220,1120)"><rect width="640" height="70" rx="18" fill="#fff" stroke="#14101f" stroke-width="9"/><ellipse cx="320" cy="34" rx="200" ry="20" fill="#dbe8ef"/><rect x="300" y="-60" width="40" height="70" rx="10" fill="#c0c7d0" stroke="#14101f" stroke-width="7"/><rect x="300" y="-70" width="110" height="26" rx="10" fill="#c0c7d0" stroke="#14101f" stroke-width="7"/><rect x="40" y="70" width="560" height="200" fill="#fff" stroke="#14101f" stroke-width="9"/></g>`;
  s+=`<g transform="translate(90,1030)"><rect width="50" height="90" rx="12" fill="#ff8fc0" stroke="#14101f" stroke-width="6"/><rect x="12" y="-20" width="26" height="24" rx="5" fill="#fff" stroke="#14101f" stroke-width="5"/></g><g transform="translate(900,1000)"><rect width="70" height="120" rx="14" fill="#8fe3ff" stroke="#14101f" stroke-width="6"/></g>`;
  s+=`<rect x="960" y="380" width="20" height="500" fill="#c0c7d0"/><rect x="900" y="420" width="130" height="300" rx="16" fill="#ff6fa3" stroke="#14101f" stroke-width="7"/>`;
  return s;
}
function KITCHEN(){
  let s=`<rect x="-600" y="-400" width="2300" height="2000" fill="#ffe9b8"/>`;
  for(let i=-6;i<16;i++)s+=`<rect x="${i*120}" y="-400" width="60" height="2000" fill="#fff1cf" opacity=".6"/>`;
  s+=`<g transform="translate(60,330)">${[0,1,2,3].map(i=>`<rect x="${i*250}" y="0" width="230" height="300" rx="14" fill="#7fc8a9" stroke="#14101f" stroke-width="8"/><circle cx="${i*250+200}" cy="150" r="10" fill="#14101f"/>`).join('')}</g>`;
  s+=`<g transform="translate(-40,1050)"><rect width="1200" height="60" rx="10" fill="#e9e3d3" stroke="#14101f" stroke-width="8"/><rect y="60" width="1200" height="420" fill="#7fc8a9" stroke="#14101f" stroke-width="8"/>${[0,1,2,3].map(i=>`<rect x="${30+i*290}" y="100" width="260" height="340" rx="12" fill="#6ab894" stroke="#14101f" stroke-width="6"/>`).join('')}</g>`;
  s+=`<g transform="translate(120,920)"><rect width="140" height="130" rx="16" fill="#ff7a6a" stroke="#14101f" stroke-width="7"/><rect x="20" y="-20" width="100" height="26" rx="8" fill="#14101f"/></g><g transform="translate(760,960)"><rect width="70" height="90" rx="10" fill="#fff" stroke="#14101f" stroke-width="6"/><rect x="85" y="20" width="70" height="70" rx="10" fill="#ffd93b" stroke="#14101f" stroke-width="6"/></g>`;
  s+=`<rect x="-600" y="1480" width="2300" height="900" fill="#d9b48a"/>`;
  for(let i=-8;i<20;i++)for(let j=0;j<8;j++)if((i+j)%2)s+=`<rect x="${i*110}" y="${1480+j*90}" width="110" height="90" fill="#c9a274"/>`;
  return s;
}
function CAFE(){
  let s=`<rect x="-600" y="-400" width="2300" height="2000" fill="#7fc7ff"/><circle cx="880" cy="200" r="90" fill="#fff3a8"/>`;
  s+=`<rect x="-600" y="600" width="2300" height="900" fill="#e8d2b0"/><rect x="-600" y="600" width="2300" height="40" fill="#c9ab84"/>`;
  s+=`<g transform="translate(60,380)"><path d="M0 0h960l-40 140H40z" fill="#ff6f61" stroke="#14101f" stroke-width="9"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${i*120} 0h60l-5 140h-50z" fill="#fff" opacity=".85"/>`).join('')}</g>`;
  s+=`<g transform="translate(170,700)"><rect width="740" height="480" rx="20" fill="#5a3b2a" stroke="#14101f" stroke-width="9"/><rect x="30" y="30" width="330" height="300" rx="12" fill="#bfe3ff"/><rect x="390" y="30" width="320" height="300" rx="12" fill="#bfe3ff"/><text x="370" y="420" text-anchor="middle" font-family="L" font-size="80" fill="#ffd93b">CAFÉ LUNA</text></g>`;
  s+=`<rect x="-600" y="1300" width="2300" height="1000" fill="#c9c3b8"/>`;
  for(let i=-8;i<20;i++)s+=`<rect x="${i*120}" y="1300" width="6" height="1000" fill="#b3ac9f"/>`;
  if(0)s+=`<g transform="translate(540,1420)"><ellipse cx="0" cy="0" rx="230" ry="50" fill="#fff" stroke="#14101f" stroke-width="9"/><rect x="-14" y="0" width="28" height="260" fill="#14101f"/><g transform="translate(-90,-40)"><rect x="-34" y="-50" width="68" height="60" rx="10" fill="#fff" stroke="#14101f" stroke-width="6"/><path d="M-10 -70q10 -20 0 -40M10 -70q10 -20 0 -40" stroke="#fff" stroke-width="6" fill="none" opacity=".8"/></g><g transform="translate(90,-40)"><rect x="-34" y="-50" width="68" height="60" rx="10" fill="#fff" stroke="#14101f" stroke-width="6"/></g></g>`;
  return s;
}
const BATHBG=BATH(),KITBG=KITCHEN(),CAFEBG=CAFE();

function jar(x,y,s=1){return `<g transform="translate(${x},${y}) scale(${s}) rotate(-12)"><path d="M-48 -150h96l-12 210h-72z" fill="#1f47c9" stroke="${OL}" stroke-width="8" stroke-linejoin="round"/><rect x="-52" y="-160" width="104" height="22" fill="#2a5ae0" stroke="${OL}" stroke-width="6"/><rect x="-30" y="60" width="60" height="50" rx="8" fill="#e9eef5" stroke="${OL}" stroke-width="7"/><path d="M-30 -110v120" stroke="#5f8cff" stroke-width="10" stroke-linecap="round" opacity=".7"/><rect x="-26" y="-40" width="52" height="8" rx="4" fill="#fff" opacity=".9"/><rect x="-20" y="-24" width="40" height="5" rx="3" fill="#fff" opacity=".6"/></g>`}
function itemDraw(k){
  if(k==='box')return stripbox(150,-540,1.05);
  if(k==='jar')return jar(150,-520,1.15);
  if(k==='phone')return `<g transform="translate(150,-560) rotate(-8)"><rect x="-50" y="-95" width="100" height="190" rx="18" fill="#14101f" stroke="${OL}" stroke-width="7"/><rect x="-40" y="-82" width="80" height="164" rx="10" fill="#4fd1ff"/></g>`;
  if(k==='glass')return `<g transform="translate(150,-520)"><path d="M-40 -70h80l-10 120h-60z" fill="#c9f1ff" stroke="${OL}" stroke-width="7" opacity=".95"/><path d="M-34 -30h68l-6 76h-56z" fill="#6fd0ff"/></g>`;
  return '';
}
function TABLE(){return `<g transform="translate(540,1460)"><ellipse cx="0" cy="0" rx="260" ry="56" fill="#fff" stroke="#14101f" stroke-width="9"/><rect x="-14" y="10" width="28" height="300" fill="#14101f"/><g transform="translate(-110,-30)"><rect x="-38" y="-56" width="76" height="66" rx="12" fill="#fff" stroke="#14101f" stroke-width="6"/><path d="M38 -40q24 0 24 18t-24 18" fill="none" stroke="#14101f" stroke-width="6"/><path d="M-10 -76q10 -20 0 -40M10 -76q10 -20 0 -40" stroke="#fff" stroke-width="6" fill="none" opacity=".9"/></g><g transform="translate(110,-30)"><rect x="-38" y="-56" width="76" height="66" rx="12" fill="#fff" stroke="#14101f" stroke-width="6"/><path d="M-38 -40q-24 0-24 18t24 18" fill="none" stroke="#14101f" stroke-width="6"/></g></g>`}
function momFull(o){ // origen en los pies
  const sc=o.scared,m=o.mouth||0;let s=`<ellipse cx="0" cy="0" rx="150" ry="24" fill="#000" opacity=".2"/>`;
  for(const sx of[-1,1])s+=`<rect x="${sx*55-22}" y="-130" width="44" height="120" fill="#f6c9a0" stroke="${OL}" stroke-width="7"/><path d="M${sx*55-40} -6h80v-18c0-14-80-14-80 0z" fill="#7a3b1e" stroke="${OL}" stroke-width="6"/>`;
  s+=`<path d="M-120 -120L-90 -470Q0 -500 90 -470L120 -120Z" fill="#9b59b6" stroke="${OL}" stroke-width="8"/><path d="M-70 -400h140l14 260h-168z" fill="#fff" stroke="${OL}" stroke-width="6"/><circle cx="0" cy="-300" r="10" fill="#ff6fa3"/>`;
  const arm=(sx)=>sc?`M${sx*90} -450 Q${sx*170} -560 ${sx*95} -650`:`M${sx*90} -450 Q${sx*150} -330 ${sx*120} -250`;
  for(const sx of[-1,1])s+=`<path d="${arm(sx)}" fill="none" stroke="${OL}" stroke-width="62" stroke-linecap="round"/><path d="${arm(sx)}" fill="none" stroke="#9b59b6" stroke-width="48" stroke-linecap="round"/>`;
  s+=`<g transform="translate(0,-640)"><circle cx="0" cy="-125" r="55" fill="#b8b8c8" stroke="${OL}" stroke-width="7"/><circle r="120" fill="#f6c9a0" stroke="${OL}" stroke-width="8"/><path d="M-122 -10C-130 -110 -30 -140 20 -132C90 -132 132 -80 122 -10C100 -70 40 -100 -40 -84C-80 -76 -110 -40 -122 -10Z" fill="#b8b8c8" stroke="${OL}" stroke-width="7"/>`;
  for(const sx of[-1,1]){const x=sx*42;s+=`<circle cx="${x}" cy="0" r="${sc?30:26}" fill="#fff" stroke="${OL}" stroke-width="6"/><circle cx="${x}" cy="2" r="${sc?6:9}" fill="${OL}"/>`}
  s+=`<path d="M-14 0h28" stroke="${OL}" stroke-width="6"/>`;
  s+= sc?`<ellipse cx="0" cy="66" rx="${30+m*8}" ry="${34+m*10}" fill="#5a1e24" stroke="${OL}" stroke-width="6"/>`:`<path d="M-30 60q30 18 60 0" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"/>`;
  for(const sx of[-1,1])s+=`<circle cx="${sx*(sc?95:120)}" cy="${sc?10:390}" r="30" fill="#f6c9a0" stroke="${OL}" stroke-width="7"/>`;
  return s+`</g>`;
}
function CLOSET(){
  let s=`<rect x="-600" y="-400" width="2300" height="2000" fill="#2b2150"/>`;
  s+=`<g transform="translate(140,300)"><rect width="800" height="1180" rx="20" fill="#6b4630" stroke="#14101f" stroke-width="12"/><rect x="40" y="40" width="720" height="1100" fill="#3a2618"/>
   <rect x="40" y="160" width="720" height="16" fill="#9a9a9a"/>
   <g transform="translate(200,176)"><path d="M0 0l-30 30h60z" fill="none" stroke="#c9c9c9" stroke-width="6"/><path d="M-120 30h240l-20 240h-200z" fill="#e9e2c0" stroke="#14101f" stroke-width="7"/><circle cx="-30" cy="120" r="22" fill="#8a6a3a"/><circle cx="40" cy="190" r="14" fill="#8a6a3a"/></g>
   <g transform="translate(470,176)"><path d="M0 0l-30 30h60z" fill="none" stroke="#c9c9c9" stroke-width="6"/><path d="M-120 30h240l-20 240h-200z" fill="#e9e2c0" stroke="#14101f" stroke-width="7"/><circle cx="10" cy="150" r="26" fill="#8a6a3a"/></g>
   <rect x="40" y="840" width="720" height="16" fill="#5a3a24"/><ellipse cx="400" cy="1000" rx="120" ry="40" fill="#6b8a2a" opacity=".8"/>
   <path d="M330 990q30-50 60-10q30-40 60 10" fill="none" stroke="#9fd14f" stroke-width="10" opacity=".9"/></g>`;
  s+=`<rect x="-600" y="1480" width="2300" height="900" fill="#5a3b2a"/>`;
  return s;
}
function STREET(){
  let s=`<rect x="-600" y="-400" width="2300" height="2000" fill="#8fd3ff"/><circle cx="160" cy="220" r="80" fill="#fff3a8"/>`;
  const B=[[-200,420,300,'#ff9f43'],[110,300,260,'#ff6f61'],[380,380,300,'#a55eea'],[690,260,280,'#3d7bff'],[980,360,300,'#33d17a']];
  for(const [x,y,w,c] of B){s+=`<rect x="${x}" y="${y}" width="${w}" height="${1400-y}" fill="${c}" stroke="#14101f" stroke-width="9"/>`;
    for(let r=0;r<6;r++)for(let k=0;k<3;k++)s+=`<rect x="${x+28+k*(w-56)/3}" y="${y+40+r*150}" width="${(w-56)/3-24}" height="90" rx="8" fill="#fff6c9" stroke="#14101f" stroke-width="5" opacity=".95"/>`}
  s+=`<rect x="-600" y="1300" width="2300" height="160" fill="#c9c3b8"/><rect x="-600" y="1460" width="2300" height="900" fill="#555b66"/>`;
  for(let i=-6;i<20;i++)s+=`<rect x="${i*160}" y="1640" width="90" height="20" rx="6" fill="#fff" opacity=".85"/>`;
  s+=`<g transform="translate(860,1000)"><rect x="-8" width="16" height="300" fill="#14101f"/><circle cy="0" r="40" fill="#ffd93b" stroke="#14101f" stroke-width="7"/></g>`;
  return s;
}
function STORE(){
  let s=`<rect x="-600" y="-400" width="2300" height="2000" fill="#f4f1ec"/>`;
  s+=`<g transform="translate(240,250)"><rect width="600" height="130" rx="22" fill="#14101f"/><text x="300" y="92" text-anchor="middle" font-family="L" font-size="80" fill="#ff4fd8" stroke="#fff" stroke-width="2">BARRIO STORE</text></g>`;
  for(let i=-3;i<12;i++)s+=`<rect x="${i*160}" y="60" width="110" height="22" rx="11" fill="#fff" stroke="#e0dbd2"/>`;
  const rack=(x,cols)=>`<g transform="translate(${x},620)"><rect x="0" y="0" width="420" height="14" fill="#9aa3ad" stroke="#14101f" stroke-width="5"/><rect x="0" y="0" width="12" height="640" fill="#9aa3ad"/><rect x="408" y="0" width="12" height="640" fill="#9aa3ad"/>${cols.map((c,i)=>`<g transform="translate(${50+i*80},14)"><path d="M0 0l-16 18h32z" fill="none" stroke="#14101f" stroke-width="4"/><path d="M-50 18h100l-8 260h-84z" fill="${c}" stroke="#14101f" stroke-width="6"/></g>`).join('')}</g>`;
  s+=rack(-120,['#14101f','#e8dcc6','#3d7bff','#ff6f61','#33d17a'])+rack(760,['#a55eea','#ffd93b','#e8dcc6','#2b2d33','#ff9f43']);
  s+=`<rect x="-600" y="1300" width="2300" height="1000" fill="#d9d2c4"/>`;for(let i=-8;i<20;i++)s+=`<rect x="${i*140}" y="1300" width="6" height="1000" fill="#c7bfaf"/>`;
  return s;
}
function FITTING(){
  let s=`<rect x="-600" y="-400" width="2300" height="2000" fill="#efe7ff"/>`;
  s+=`<g transform="translate(140,330)"><rect width="800" height="1150" fill="#fff" stroke="#14101f" stroke-width="10"/><rect x="40" y="40" width="720" height="1070" fill="#e6ddf5"/></g>`;
  s+=`<rect x="-600" y="1420" width="2300" height="900" fill="#cdbfe6"/>`;
  s+=`<g transform="translate(20,320)"><rect width="1040" height="20" fill="#9aa3ad" stroke="#14101f" stroke-width="5"/></g>`;
  return s;
}
function CURTAIN(k){ // k=0 abierta, 1 cerrada
  const w=lerp(120,560,k);let s='';
  for(const side of[-1,1]){const x0=side<0?20:1060-w;s+=`<g transform="translate(${x0},340)"><rect width="${w}" height="1120" fill="#d63031" stroke="#14101f" stroke-width="8"/>${Array.from({length:Math.max(1,Math.floor(w/60))},(_,i)=>`<path d="M${30+i*60} 0v1120" stroke="#a82424" stroke-width="10"/>`).join('')}</g>`}
  return s;
}
function PARK(){
  let s=`<rect x="-600" y="-400" width="2300" height="2000" fill="#141a3a"/>`;
  for(let i=0;i<40;i++)s+=`<circle cx="${(i*137)%1200-60}" cy="${(i*83)%700-200}" r="${2+i%3}" fill="#fff" opacity=".8"/>`;
  s+=`<circle cx="820" cy="120" r="70" fill="#fff6c9"/>`;
  s+=`<path d="M-600 1200Q0 1100 600 1200T1700 1180V2000H-600Z" fill="#1f3a2a"/>`;
  for(const x of[-80,1000])s+=`<g transform="translate(${x},700)"><rect x="-20" y="200" width="40" height="400" fill="#3a2618"/><circle cx="0" cy="120" r="180" fill="#2a5a3a" stroke="#14101f" stroke-width="8"/></g>`;
  s+=`<rect x="-600" y="1420" width="2300" height="900" fill="#3a3f4a"/>`;
  s+=`<g transform="translate(540,600)"><path d="M0 0v820" stroke="#14101f" stroke-width="22"/><path d="M0 0q60 -40 110 0" fill="none" stroke="#14101f" stroke-width="18"/><circle cx="110" cy="24" r="34" fill="#ffe8a0"/><path d="M110 40L-120 820H340Z" fill="#ffe8a0" opacity=".18"/></g>`;
  s+=`<g transform="translate(560,1300)"><rect x="-200" y="0" width="400" height="34" rx="10" fill="#7a4f33" stroke="#14101f" stroke-width="7"/><rect x="-200" y="-90" width="400" height="30" rx="10" fill="#7a4f33" stroke="#14101f" stroke-width="7"/><rect x="-170" y="34" width="20" height="120" fill="#14101f"/><rect x="150" y="34" width="20" height="120" fill="#14101f"/></g>`;
  return s;
}
function silhouette(o){ // figura misteriosa
  return `<g opacity="${o.a??1}"><ellipse cx="0" cy="0" rx="120" ry="22" fill="#000" opacity=".4"/><path d="M-80 0l10-330h140l10 330z" fill="#0b0716"/><path d="M-110 -320q110 -90 220 0l-20 200h-180z" fill="#0b0716"/><circle cx="0" cy="-440" r="105" fill="#0b0716"/><path d="M-110 -470q110 -150 220 0" fill="#0b0716"/>
   <circle cx="-35" cy="-450" r="9" fill="#ff4757"/><circle cx="35" cy="-450" r="9" fill="#ff4757"/></g>`}
function clerk(o){ // dependiente (cuerpo completo, origen en pies)
  const c=o.clap?Math.abs(Math.sin((o.t||0)*14)):0;let s=`<ellipse rx="140" ry="22" fill="#000" opacity=".2"/>`;
  for(const sx of[-1,1])s+=`<rect x="${sx*50-24}" y="-260" width="48" height="250" fill="#2b2d33" stroke="${OL}" stroke-width="7"/><rect x="${sx*50-40}" y="-24" width="80" height="26" rx="10" fill="#fff" stroke="${OL}" stroke-width="6"/>`;
  s+=`<path d="M-110 -250L-100 -560Q0 -600 100 -560L110 -250Z" fill="#14101f" stroke="${OL}" stroke-width="8"/><rect x="40" y="-500" width="54" height="30" rx="5" fill="#ff4fd8"/>`;
  const hy=-420+(o.clap?0:0);
  const hx=o.clap?lerp(60,8,c):150;
  for(const sx of[-1,1])s+=`<path d="M${sx*100} -540Q${sx*170} -460 ${sx*hx} ${o.clap?-470:-330}" fill="none" stroke="${OL}" stroke-width="56" stroke-linecap="round"/><path d="M${sx*100} -540Q${sx*170} -460 ${sx*hx} ${o.clap?-470:-330}" fill="none" stroke="#14101f" stroke-width="42" stroke-linecap="round"/><circle cx="${sx*hx}" cy="${o.clap?-470:-330}" r="28" fill="#c98b62" stroke="${OL}" stroke-width="6"/>`;
  s+=`<g transform="translate(0,-700)"><circle r="110" fill="#c98b62" stroke="${OL}" stroke-width="8"/><path d="M-112 -10Q-110 -130 0 -132Q110 -130 112 -10Q110 -70 60 -80Q0 -60 -60 -80Q-100 -70 -112 -10Z" fill="#ffd93b" stroke="${OL}" stroke-width="7"/><path d="M-100 -60h200" stroke="${OL}" stroke-width="6"/>`;
  for(const sx of[-1,1])s+=`<circle cx="${sx*38}" cy="0" r="10" fill="${OL}"/>`;
  s+= o.wow?`<ellipse cx="0" cy="55" rx="22" ry="26" fill="#5a1e24" stroke="${OL}" stroke-width="6"/>`:`<path d="M-30 45q30 22 60 0" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"/>`;
  return s+`</g>`;
}
const CLOSETBG=CLOSET(),STREETBG=STREET(),STOREBG=STORE(),FITBG=FITTING(),PARKBG=PARK();
