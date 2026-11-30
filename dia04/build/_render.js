const W=$('world');let TA=0;
const WHT='#fbfaf2';
const inv=tn=>{const n=TMAP.n,o=TMAP.o;if(tn<=n[0])return o[0]+(tn-n[0]);for(let i=1;i<n.length;i++)if(tn<=n[i])return o[i-1]+(tn-n[i-1])*(o[i]-o[i-1])/(n[i]-n[i-1]);return o[o.length-1]+(tn-n[n.length-1])};
function shot(t){
  const S=[[-9,7.1,'room',540,1060,1.0,1.06],[7.1,10.8,'room',540,1230,1.9,2.05],[10.8,15.5,'room',540,1060,1.0,1.06],[15.5,18.5,'closet',540,1000,1.0,1.05],
   [18.5,20.5,'street',540,1050,1.0,1.04],[20.5,31.9,'fit',540,1040,1.0,1.05],[31.9,37.1,'store',540,1050,1.0,1.06],[37.1,39.7,'fit',540,1040,1.0,1.12],
   [39.7,42.0,'store',600,1050,1.0,1.06],[42.0,44.0,'split',0,0,1,1],[44.0,46.3,'street',540,1050,1.05,1.1],[46.3,50.5,'park',560,1080,1.0,1.12],[50.5,99,'vote',0,0,1,1]];
  for(const s of S)if(t>=s[0]&&t<s[1])return{scene:s[2],cx:s[3],cy:s[4],z:lerp(s[5],s[6],seg(t,s[0],s[1])),t0:s[0]};
}
// qué lleva puesto en el probador
function fitOutfit(t){ if(t<24.5)return 'suit'; if(t<28.25)return 'track'; if(t<37.1)return 'hawaii'; return 'street'; }
function curtainK(t){ // 1 cerrada, 0 abierta
  const ev=[[20.5,21.35],[24.4,25.25],[28.2,29.05],[37.1,38.49]];let k=0;
  for(const [c,o] of ev){ if(t>=c-0.25&&t<c) k=Math.max(k,seg(t,c-0.25,c)); if(t>=c&&t<o) k=1; if(t>=o&&t<o+0.3) k=Math.max(k,1-seg(t,o,o+0.3)); }
  return k;
}
function render(tn){
  const t=inv(tn);TA=tn;const sh=shot(t);
  const L0=Math.min(1,lvl(tn)*1.2);const mouth=L0>0.08?L0*(0.5+0.5*Math.abs(Math.sin(TA*13))):0;
  const after=t>=38.49;
  const base={teeth:WHT,pimp:0,mouth,blink:(TA%3.3)<.12,t:TA,outfit:after?'street':'old'};
  let shk=0;for(const [a,amp] of [[8.72,12],[9.2,18],[24.0,14],[27.9,14],[31.7,14],[38.49,16],[49.44,22]]){if(t>=a&&t<a+.35)shk=Math.max(shk,amp*(1-seg(t,a,a+.35)))}
  const hx=Math.sin(TA*0.9)*7+Math.sin(TA*2.1)*3, hy=Math.cos(TA*0.7)*6;
  const cam=`translate(${540+Math.sin(t*95)*shk+hx},${960+Math.cos(t*80)*shk+hy}) scale(${sh.z*(1+0.012*Math.sin(TA*0.8))}) translate(${-sh.cx},${-sh.cy})`;
  let s='';
  const walkBob=()=>-Math.abs(Math.sin(TA*11))*16;
  if(sh.scene==='room'){
    let o={...base,expr:'happy'};
    if(t>=7.1&&t<10.8)o.expr='shock';
    if(t>=10.8)o.expr=t<11.5?'tired':'determined';
    s+=`<g transform="${cam}">${ROOM}<g transform="translate(540,1600) scale(1.05)">${dani(o)}</g></g>`;
  } else if(sh.scene==='closet'){
    s+=`<g transform="${cam}">${CLOSETBG}<g transform="translate(930,1720) scale(.62)">${dani({...base,expr:'tired'})}</g></g>`;
  } else if(sh.scene==='street'){
    const x=t<44?lerp(-150,1200,seg(t,18.5,20.5)):lerp(-150,1250,seg(t,44.0,46.3));
    s+=`<g transform="${cam}">${STREETBG}<g transform="translate(${x},${1700+walkBob()}) scale(.85)">${dani({...base,expr:t<44?'determined':'grin',shine:t>=44?1:0})}</g></g>`;
  } else if(sh.scene==='fit'){
    const k=curtainK(t), of=fitOutfit(t);
    let ex='happy';
    if(t>=22.4&&t<24.4||t>=26.8&&t<28.2||t>=30.4&&t<31.9)ex='tired';
    if(t>=37.1&&t<38.49)ex='determined';
    if(t>=38.49)ex=t<39.5?'shock':'grin';
    const o={...base,expr:ex,outfit:of,shine:t>=38.49?1:0};
    s+=`<g transform="${cam}">${FITBG}<g transform="translate(540,1620) scale(1.0)">${dani(o)}</g>`;
    if(t>=38.49)s+=sparkles(540,1000,TA,10,330);
    s+=CURTAIN(k)+`</g>`;
  } else if(sh.scene==='store'){
    const late=t>=39.7;
    s+=`<g transform="${cam}">${STOREBG}`;
    if(!late){ // foco sobre el conjunto
      const k=eout(seg(t,32.88,33.3));
      s+=`<path d="M540 200L300 1500H780Z" fill="#fff6a8" opacity="${.35*k}"/>`;
      s+=`<g transform="translate(330,1700) scale(.85)">${dani({...base,expr:t<32.9?'tired':'grin',look:1})}</g>`;
      s+=`<g transform="translate(860,1690) scale(.85)">${clerk({t:TA})}</g>`;
    } else {
      s+=`<g transform="translate(400,1700) scale(.9)">${dani({...base,expr:'grin',shine:1,arms:t<41?'up':'down'})}</g>${sparkles(400,1050,TA,7,240)}`;
      s+=`<g transform="translate(860,1690) scale(.85)">${clerk({t:TA,clap:t>=40.1,wow:t<40.1})}</g>`;
    }
    s+=`</g>`;
  } else if(sh.scene==='split'){
    s+=`<defs><clipPath id="cl"><rect x="0" y="0" width="538" height="1920"/></clipPath><clipPath id="cr"><rect x="542" y="0" width="538" height="1920"/></clipPath></defs>`;
    const fig=(x,of)=>`<g transform="translate(${x},1700) scale(.8)">${dani({...base,expr:of==='old'?'tired':'grin',outfit:of,shine:of==='old'?0:1})}</g>`;
    s+=`<g clip-path="url(#cl)"><g transform="translate(-270,0)">${ROOM}</g><rect width="540" height="1920" fill="#000" opacity=".3"/>${fig(270,'old')}</g>`;
    s+=`<g clip-path="url(#cr)"><g transform="translate(270,0)">${STOREBG}</g>${fig(810,'street')}${sparkles(810,1100,TA,7,220)}</g><rect x="533" width="14" height="1920" fill="#fff"/>`;
  } else if(sh.scene==='park'){
    const x=lerp(-150,300,eout(seg(t,46.3,47.6)));const walking=t<47.6;
    const sa=eout(seg(t,47.8,48.6));
    s+=`<g transform="${cam}">${PARKBG}<g transform="translate(${x},${1720+(walking?walkBob():0)}) scale(.85)">${dani({...base,expr:t<47.7?'happy':t<49.4?'determined':'shock'})}</g>`;
    s+=`<g transform="translate(790,1640) scale(.95)">${silhouette({a:sa})}</g></g>`;
  }
  W.innerHTML=s+(sh.scene!=='vote'?`<rect width="1080" height="1920" fill="url(#vig)"/>`:'');
  if(sh.scene==='park')W.innerHTML+=`<rect width="1080" height="1920" fill="#0b0716" opacity="${.25+.25*seg(t,47.7,49.4)}"/>`;
  if(t>=10.85&&t<13.4||t>=5.4&&t<7.1)W.innerHTML+=`<rect width="1080" height="1920" fill="#0b0716" opacity=".4"/>`;

  $('hud').style.display=t<50.5?'flex':'none';
  const gp=t<38.55?15:15+Math.round(5*eout(seg(t,38.55,39.2)));
  $('glowpct').textContent=gp+'%';$('glowpct').style.color='#33d17a';$('gfill').style.width=(gp*2)+'%';
  $('glowbar').style.transform=`scale(${t>=38.55&&t<39.2?1+.06*Math.sin(TA*30):1})`;
  $('chipboda').style.transform=`scale(${t>=13.6&&t<14.2?1+.12*Math.sin(seg(t,13.6,14.2)*Math.PI):1})`;
  const lv=[[0,'MODO 2019','#ff4757',10],[38.49,'STREETWEAR','#33d17a',100]];
  let L=lv[0];for(const l of lv)if(t>=l[0])L=l;
  const op=pop(t,12.64,50.4);const showM=op.o>0&&sh.scene!=='split';
  $('olor').style.opacity=showM?op.o:0;$('olor').style.transform=`scale(${op.s})`;
  $('olorlvl').textContent=L[1];$('olorlvl').style.color=L[2];$('olor').style.borderColor=L[2];
  $('ofill').style.width=L[3]+'%';$('ofill').style.background=L[2];

  place('t_dia',t,0.12,2.3,540,470,-4);
  place('chk1',t,1.52,5.3,260,640,-3);place('chk2',t,2.56,5.3,540,600,2);place('chk3',t,3.88,5.3,820,640,4);
  place('msgL',t,5.45,7.05,540,560,-2);
  place('t_2019',t,8.0,10.75,540,560,-3);
  place('t_cad',t,9.2,10.75,540,780,-12,1.2);
  place('pollres',t,10.88,13.4,540,600,-2);
  place('t_27',t,13.6,15.45,540,560,-3);
  place('lab1',t,16.4,18.45,330,420,-4);place('lab2',t,16.64,18.45,750,420,4);place('lab3',t,17.84,18.45,540,1180,-2);
  place('t_tiendas',t,18.76,20.45,540,560,-3);
  place('opt1',t,20.62,24.35,540,480,-2);place('opt2',t,24.56,28.15,540,480,2);place('opt3',t,28.32,31.85,540,480,-2);
  place('t_juicio',t,22.46,24.35,540,640,3);
  place('t_sema',t,26.93,28.15,540,660,-3);
  place('t_abuelo',t,30.48,31.85,540,660,3);
  place('x1',t,23.9,24.4,820,1000,-8);place('x2',t,27.8,28.2,820,1000,8);place('x3',t,31.6,31.9,820,1000,-8);
  {const p=pop(t,33.44,37.05);$('items').style.opacity=p.o;$('items').style.display=p.o>0?'flex':'none';$('items').style.left='40px';$('items').style.top='430px';
   [['it1',33.44],['it2',34.88],['it3',35.52]].forEach(([id,a])=>{const q=pop(t,a,37.05);$(id).style.opacity=q.o;$(id).style.transform=`scale(${q.s})`})}
  place('t_drum',t,37.3,38.45,540,520,0,1+.05*Math.sin(TA*30));
  place('t_ting',t,38.49,39.6,780,520,-10);
  place('t_plus',t,38.7,39.65,260,600,6);
  place('t_ese',t,38.55,39.65,540,1100,-3);
  place('t_clap',t,40.16,41.95,760,560,6,1+.05*Math.sin(TA*28));
  place('t_antes',t,42.0,43.95,270,440,-4);place('t_desp',t,42.1,43.95,810,440,4);
  place('cart',t,42.72,43.95,540,1060,-2,.9);
  {const p=pop(t,42.8,43.95);const el=$('arrow');el.style.opacity=p.o;el.style.left='120px';el.style.top=(1480+Math.sin(TA*10)*24)+'px';el.style.transform=`scale(${p.s}) rotate(18deg)`;}
  place('t_novayais',t,43.84,46.25,540,560,-3,1+.03*Math.sin(TA*14));
  place('t_q',t,48.0,49.4,790,640,6,1+.05*Math.sin(TA*6));
  place('t_noella',t,49.44,50.45,540,560,-3);
  const vs=t>=50.5;$('vote').style.display=vs?'block':'none';
  if(vs){
    {const p=pop(t,50.55,99);$('v_q').style.opacity=p.o;$('v_q').style.transform=`scale(${p.s}) rotate(-2deg)`}
    [['v1',52.0],['v2',52.72],['v3',53.6]].forEach(([id,a],i)=>{const p=pop(t,a,99);const el=$(id);el.style.opacity=p.o;
      const hl=t>=a&&t<a+.8?1.06:1;el.style.transform=`scale(${p.s*hl}) rotate(${[-4,0,4][i]+Math.sin(TA*3+i)*1.5}deg)`});
    place('v_btn',t,54.24,99,540,1105,0,1+.04*Math.sin(TA*8));
    place('v_sig',t,55.44,99,540,1395,0);
    $('v_dani').innerHTML=`<g transform="translate(540,${lerp(2500,2170,eout(seg(t,50.7,51.3)))}) scale(.72)">${dani({...base,expr:'grin',arms:'wave',shine:1})}</g>`;
  }
  caption(tn);
  $('flash').style.opacity=[7.1,10.8,15.5,18.5,20.5,31.9,38.49,39.7,42.0,44.0,46.3,50.5].reduce((m,a)=>Math.max(m,t>=a&&t<a+.25?.8*(1-seg(t,a,a+.25)):0),0);
}
window.render=render;render(0);
