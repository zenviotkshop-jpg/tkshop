const CONFIG={producto:'medicube Zero Pore Mud Mask', precio:'12,00 €', envio:'Envío gratis'};
$('prodname').textContent=CONFIG.producto;$('precio').textContent=CONFIG.precio;$('envio').textContent=CONFIG.envio;
const W=$('world');let TA=0;
const WHT='#fbfaf2';
const inv=tn=>{const n=TMAP.n,o=TMAP.o;if(tn<=n[0])return o[0]+(tn-n[0]);for(let i=1;i<n.length;i++)if(tn<=n[i])return o[i-1]+(tn-n[i-1])*(o[i]-o[i-1])/(n[i]-n[i-1]);return o[o.length-1]+(tn-n[n.length-1])};
function shot(t){
  const S=[[-9,4.45,'room',540,1060,1.0,1.06],[4.45,10.0,'selfie',0,0,1,1],[10.0,15.5,'room',540,1060,1.0,1.08],[15.5,17.8,'room',540,930,2.0,2.15],
   [17.8,20.4,'bath',540,1040,1.1,1.16],[20.4,23.25,'bath',540,930,2.0,2.15],[23.25,27.5,'kitchen',560,1040,1.0,1.08],[27.5,32.84,'bath',540,930,2.0,2.2],
   [32.84,34.55,'split',0,0,1,1],[34.55,39.0,'bath',540,1040,1.08,1.14],[39.0,44.25,'cafe',540,1180,1.05,1.15],[44.25,99,'vote',0,0,1,1]];
  for(const s of S)if(t>=s[0]&&t<s[1])return{scene:s[2],cx:s[3],cy:s[4],z:lerp(s[5],s[6],seg(t,s[0],s[1]))};
}
const pimpAt=t=>t<29.9?1:lerp(1,.3,eio(seg(t,29.9,30.6)));
const maskAt=t=>t<20.5?0:t<28.84?eout(seg(t,20.5,21.4)):1-seg(t,28.84,29.9);
function render(tn){
  const t=inv(tn);TA=tn;const sh=shot(t);
  const L0=Math.min(1,lvl(tn)*1.2);const mouth=L0>0.08?L0*(0.5+0.5*Math.abs(Math.sin(TA*13))):0;
  const pimp=pimpAt(t), mask=maskAt(t), wet=t>=28.84&&t<31.2?1-seg(t,30.6,31.2):0;
  let shk=0;for(const [a,amp] of [[8.48,18],[9.04,12],[24.9,26],[25.6,14],[31.07,12],[43.04,16]]){if(t>=a&&t<a+.35)shk=Math.max(shk,amp*(1-seg(t,a,a+.35)))}
  const hx=Math.sin(TA*0.9)*7+Math.sin(TA*2.1)*3, hy=Math.cos(TA*0.7)*6;
  const cam=`translate(${540+Math.sin(t*95)*shk+hx},${960+Math.cos(t*80)*shk+hy}) scale(${sh.z*(1+0.012*Math.sin(TA*0.8))}) translate(${-sh.cx},${-sh.cy})`;
  const base={teeth:WHT,pimp,mask,wet,mouth,blink:(TA%3.3)<.12,t:TA};
  let s='';
  if(sh.scene==='room'){
    let o={...base,expr:'happy',arms:'down'};
    if(t<4.45){o.arms='hold';o.item='phone';o.expr=t<1.4?'happy':'grin';o.shine=t>=2.84?1:0}
    if(t>=10&&t<15.5)o.expr=t<10.7?'tired':'determined';
    if(t>=15.5)o.expr='shock';
    s+=`<g transform="${cam}">${ROOM}<g transform="translate(540,1600) scale(1.05)">${dani(o)}</g></g>`;
  } else if(sh.scene==='selfie'){
    const hd=t>=7.15, zs=hd?lerp(1.6,3.3,eout(seg(t,7.15,7.6))):1.6;
    const fx=hd?lerp(540,640,eout(seg(t,7.15,7.6))):540, fy=hd?lerp(890,900,eout(seg(t,7.15,7.6))):890;
    const o={...base,expr:t<7.15?'grin':'shock',shine:t<7.15?1:0};
    s+=`<g transform="${cam}">${ROOM}<g transform="translate(540,1600) scale(1.05)">${dani({...o,arms:'hold',item:'phone'})}</g></g><rect width="1080" height="1920" fill="#0b0716" opacity=".55"/>`;
    s+=`<defs><clipPath id="scr"><rect x="-266" y="-506" width="532" height="1012" rx="50"/></clipPath></defs>`;
    const k=eout(seg(t,4.45,4.8));
    s+=`<g transform="translate(540,${lerp(2400,1000,k)}) rotate(${lerp(10,-2,k)})">${phoneFrame('',576,1056)}<g clip-path="url(#scr)"><g transform="scale(${zs}) translate(${-fx},${-fy})">${ROOM}<g transform="translate(540,1600) scale(1.05)">${dani(o)}</g></g>`;
    if(hd){const kk=eout(seg(t,7.6,8.0));s+=[[-110,40],[115,30],[95,70],[-130,5]].map(([x,y],i)=>`<circle cx="${(540+x*1.05-fx)*zs}" cy="${(875+y*1.05-fy)*zs}" r="${(40+i*6)*kk}" fill="none" stroke="#ff4757" stroke-width="8"/>`).join('');
      s+=`<rect x="-250" y="-490" width="120" height="60" rx="14" fill="#ff4757"/><text x="-190" y="-448" text-anchor="middle" font-family="L" font-size="40" fill="#fff">HD</text>`}
    s+=`<circle cx="0" cy="430" r="52" fill="none" stroke="#fff" stroke-width="10"/><circle cx="0" cy="430" r="38" fill="#fff"/></g></g>`;
  } else if(sh.scene==='bath'){
    let o={...base,expr:'happy',arms:'down'};
    if(t<20.4){o.arms='hold';o.item='jar';o.rays=t>=18.5}
    if(t>=20.4&&t<23.25){o.expr=mask>0.8?'tired':'determined'}
    if(t>=27.5&&t<32.84){o.expr=t<30.5?'determined':t<31.07?'shock':'happy';o.shine=0}
    if(t>=34.55){o.arms='hold';o.item='jar'}
    s+=`<g transform="${cam}">${BATHBG}<g transform="translate(540,1640) scale(1.05)">${dani(o)}</g>`;
    if(t>=28.84&&t<29.9)for(let i=0;i<10;i++){const k=(TA*1.6+i/10)%1;s+=`<path transform="translate(${400+i*30},${780+k*260})" d="M0 -14C6 -4 10 2 10 6a10 10 0 0 1-20 0c0-4 4-10 10-20z" fill="#8fe3ff" stroke="#14101f" stroke-width="3" opacity="${1-k}"/>`}
    if(t>=31.07&&t<34.55)s+=sparkles(540,900,TA,9,260);
    s+=`</g>`;
  } else if(sh.scene==='kitchen'){
    const dx=lerp(-200,360,eout(seg(t,23.25,24.1))), bob=t<24.1?-Math.abs(Math.sin(TA*12))*16:0;
    const scared=t>=24.85;
    const o={...base,expr:scared?'shock':'tired',arms:t>=25.45?'up':'hold',item:'glass'};
    const mx=lerp(1300,780,eout(seg(t,24.5,24.85)));
    s+=`<g transform="${cam}">${KITBG}<g transform="translate(${dx},${1680+bob}) scale(.95)">${dani(o)}</g>`;
    s+=`<g transform="translate(${mx},${1660+(scared?-Math.abs(Math.sin(TA*14))*14:0)}) scale(.9)">${momFull({scared,mouth:scared?Math.abs(Math.sin(TA*11)):0})}</g></g>`;
  } else if(sh.scene==='split'){
    s+=`<defs><clipPath id="cl"><rect x="0" y="0" width="538" height="1920"/></clipPath><clipPath id="cr"><rect x="542" y="0" width="538" height="1920"/></clipPath></defs>`;
    const face=(x,p)=>`<g transform="translate(${x},1830) scale(1.15)">${dani({...base,expr:'happy',pimp:p,mask:0,wet:0})}</g>`;
    s+=`<g clip-path="url(#cl)"><g transform="translate(-270,0)">${BATHBG}</g><rect width="540" height="1920" fill="#000" opacity=".3"/>${face(270,1)}</g>`;
    s+=`<g clip-path="url(#cr)"><g transform="translate(270,0)">${BATHBG}</g>${face(810,.3)}${sparkles(810,1050,TA,7,240)}</g><rect x="533" width="14" height="1920" fill="#fff"/>`;
  } else if(sh.scene==='cafe'){
    const heart=t>=40.9&&t<41.66;
    s+=`<g transform="${cam}">${CAFEBG}<g transform="translate(790,${1430-Math.abs(Math.sin(TA*3))*5}) rotate(${Math.sin(TA*1.3)*2} 0 -200) scale(.85)">${cashier({heart,blush:t>=40.0,mouth:t>=39.3&&t<41.5?.2+.2*Math.sin(TA*9):0})}</g>`;
    s+=`<g transform="translate(300,1720) scale(.8)">${dani({...base,expr:t>=41.66?'shock':'happy'})}</g>${TABLE()}`;
    if(t>=40.0&&t<41.66)for(let i=0;i<4;i++){const k=((TA*.6+i/4)%1);s+=`<path transform="translate(${790+Math.sin(TA*2+i)*120},${980-k*300}) scale(1.4)" d="M0 10C-26 -6 -14 -26 0 -12C14 -26 26 -6 0 10Z" fill="#ff4f8b" stroke="#14101f" stroke-width="3" opacity="${1-k}"/>`}
    s+=`</g>`;
  }
  W.innerHTML=s+(sh.scene!=='vote'&&sh.scene!=='selfie'?`<rect width="1080" height="1920" fill="url(#vig)"/>`:'');
  if(t>=41.66&&t<44.25)W.innerHTML+=`<rect width="1080" height="1920" fill="#0b0716" opacity=".6"/>`;
  if(t>=17.9&&t<20.45||t>=10.6&&t<13.4)W.innerHTML+=`<rect width="1080" height="1920" fill="#0b0716" opacity=".4"/>`;

  $('hud').style.display=t<44.25?'flex':'none';
  const gp=t<31.1?10:10+Math.round(5*eout(seg(t,31.1,31.8)));
  $('glowpct').textContent=gp+'%';$('glowpct').style.color='#33d17a';$('gfill').style.width=(gp*2)+'%';
  $('glowbar').style.transform=`scale(${t>=31.1&&t<31.8?1+.06*Math.sin(TA*30):1})`;
  $('chipboda').style.transform=`scale(${t>=13.5&&t<14.1?1+.12*Math.sin(seg(t,13.5,14.1)*Math.PI):1})`;
  const lv=[[0,'VOLCÁN ACTIVO','#ff4757',100],[30.1,'GRANITOS','#ff9f43',50],[30.6,'PIEL SUAVE','#33d17a',20]];
  let L=lv[0];for(const l of lv)if(t>=l[0])L=l;
  const op=pop(t,12.4,44.1);const showM=op.o>0&&!(t>=32.84&&t<34.55);
  $('olor').style.opacity=showM?op.o:0;$('olor').style.transform=`scale(${op.s})`;
  $('olorlvl').textContent=L[1];$('olorlvl').style.color=L[2];$('olor').style.borderColor=L[2];
  $('ofill').style.width=L[3]+'%';$('ofill').style.background=L[2];

  place('t_dia',t,0.12,2.3,540,470,-4);
  place('chk1',t,1.44,4.4,330,640,-3);
  place('chk2',t,2.84,4.4,750,640,3);
  place('t_hd',t,7.2,8.45,540,300,-3);
  place('pollres',t,10.7,13.4,540,600,-2);
  place('t_28',t,13.5,15.45,540,560,-3);
  place('t_volc',t,16.55,17.8,540,560,3);
  place('order',t,17.95,19.2,540,520,-2);
  place('prod',t,19.2,20.45,540,700,1.5);
  place('t_capa',t,20.6,21.6,540,560,-3);
  place('t_timer',t,21.7,23.2,540,560,-2);
  $('hand').setAttribute('transform',`rotate(${TA*360} 48 48)`);
  place('t_aaah',t,24.87,26.0,760,560,-6,1+.04*Math.sin(TA*30));
  place('t_soyyo',t,25.5,27.45,400,640,3);
  place('t_ting',t,31.07,32.3,780,560,-10);
  place('t_plus',t,31.2,32.8,260,600,6);
  place('t_suave',t,32.0,32.82,540,1080,-2);
  place('t_poros',t,32.84,34.4,540,1080,2);
  place('t_antes',t,32.9,34.5,270,440,-4);
  place('t_desp',t,33.05,34.5,810,440,4);
  place('cart',t,35.25,36.4,540,1060,-2,.9);
  {const p=pop(t,35.35,36.4);const el=$('arrow');el.style.opacity=p.o;el.style.left='120px';el.style.top=(1480+Math.sin(TA*10)*24)+'px';el.style.transform=`scale(${p.s}) rotate(18deg)`;}
  place('t_esperad',t,36.6,38.95,540,560,-3,1+.03*Math.sin(TA*14));
  place('t_cita',t,40.9,41.62,540,560,-3);
  {const el=$('phone');const vis=t>=41.7&&t<44.25;el.style.display=vis?'':'none';if(vis){const k=eout(seg(t,41.7,42.0));el.style.opacity=k;el.style.transform=`scale(${(.8+.2*k)*(t>43.04?1+.06*eout(seg(t,43.04,43.3)):1)})`;
    $('typing').style.display=t<43.04?'flex':'none';$('msg').style.opacity=t>=43.04?1:0;
    [...document.querySelectorAll('.dot')].forEach((d,i)=>d.style.transform=`translateY(${-Math.abs(Math.sin(TA*8+i))*10}px)`)}}
  const vs=t>=44.25;$('vote').style.display=vs?'block':'none';
  if(vs){
    {const p=pop(t,44.3,99);$('v_q').style.opacity=p.o;$('v_q').style.transform=`scale(${p.s}) rotate(-2deg)`}
    [['v1',45.76],['v2',46.56],['v3',47.52]].forEach(([id,a],i)=>{const p=pop(t,a,99);const el=$(id);el.style.opacity=p.o;
      const hl=t>=a&&t<a+.8?1.06:1;el.style.transform=`scale(${p.s*hl}) rotate(${[-4,0,4][i]+Math.sin(TA*3+i)*1.5}deg)`});
    place('v_btn',t,48.16,99,540,1105,0,1+.04*Math.sin(TA*8));
    place('v_sig',t,49.36,99,540,1395,0);
    $('v_dani').innerHTML=`<g transform="translate(540,${lerp(2500,2170,eout(seg(t,44.5,45.1)))}) scale(.72)">${dani({...base,expr:'grin',arms:'wave',shine:1,mask:0,wet:0})}</g>`;
  }
  caption(tn);
  $('flash').style.opacity=[4.45,10.0,17.8,23.25,27.5,32.84,39.0,44.25,31.07].reduce((m,a)=>Math.max(m,t>=a&&t<a+.25?.8*(1-seg(t,a,a+.25)):0),0);
}
window.render=render;render(0);
