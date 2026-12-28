// Boca macro "realista" en SVG (procedural). mouthSVG(o) devuelve <g> centrado en (0,0), ancho útil ~900.
// o.y: amarillez 0..1 · o.stain: manchas 0..1 · o.wipe: x hasta donde ya está limpio (barrido) o null · o.open: 0..1 apertura extra
const MOUTH_DEFS=`
<filter id="mSkinTex" x="-10%" y="-10%" width="120%" height="120%">
  <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" seed="7" result="n"/>
  <feColorMatrix in="n" type="matrix" values="0 0 0 0 .5  0 0 0 0 .3  0 0 0 0 .24  0 0 0 .55 -.18" result="c"/>
  <feComposite in="c" in2="SourceGraphic" operator="in" result="t"/>
  <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
</filter>
<filter id="mLipTex" x="-5%" y="-5%" width="110%" height="110%">
  <feTurbulence type="fractalNoise" baseFrequency=".02 .5" numOctaves="2" seed="3" result="n"/>
  <feColorMatrix in="n" type="matrix" values="0 0 0 0 .35  0 0 0 0 .08  0 0 0 0 .1  0 0 0 .28 0" result="c"/>
  <feComposite in="c" in2="SourceGraphic" operator="in" result="t"/>
  <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
</filter>
<filter id="mEnamel" x="-10%" y="-10%" width="120%" height="120%">
  <feTurbulence type="fractalNoise" baseFrequency=".05 .3" numOctaves="2" seed="11" result="n"/>
  <feColorMatrix in="n" type="matrix" values="0 0 0 0 .7  0 0 0 0 .62  0 0 0 0 .45  0 0 0 .12 0" result="c"/>
  <feComposite in="c" in2="SourceGraphic" operator="in" result="t"/>
  <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
</filter>
<filter id="mB2"><feGaussianBlur stdDeviation="2"/></filter>
<filter id="mB5"><feGaussianBlur stdDeviation="5"/></filter>
<filter id="mB12"><feGaussianBlur stdDeviation="12"/></filter>
<filter id="mB28"><feGaussianBlur stdDeviation="28"/></filter>
<radialGradient id="mSkin" cx="42%" cy="30%" r="80%"><stop offset="0" stop-color="#eebc9d"/><stop offset=".55" stop-color="#d49a7a"/><stop offset="1" stop-color="#93604a"/></radialGradient>
<linearGradient id="mConv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a2410" stop-opacity=".45"/><stop offset=".22" stop-color="#3a2410" stop-opacity=".06"/><stop offset=".5" stop-color="#fff" stop-opacity=".10"/><stop offset=".78" stop-color="#3a2410" stop-opacity=".06"/><stop offset="1" stop-color="#3a2410" stop-opacity=".45"/></linearGradient>
<linearGradient id="mUpLip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8636a"/><stop offset=".7" stop-color="#9e4a55"/><stop offset="1" stop-color="#7a3240"/></linearGradient>
<linearGradient id="mLoLip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a3a48"/><stop offset=".3" stop-color="#c06872"/><stop offset="1" stop-color="#a5545e"/></linearGradient>
<radialGradient id="mCav" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#4a1219"/><stop offset="1" stop-color="#14050a"/></radialGradient>
<linearGradient id="mGum" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b85a66"/><stop offset="1" stop-color="#e48c93"/></linearGradient>
<radialGradient id="mTongue" cx="50%" cy="20%" r="70%"><stop offset="0" stop-color="#c25a63"/><stop offset="1" stop-color="#6b2129"/></radialGradient>
`;
function _mix(a,b,k){const p=x=>[1,3,5].map(i=>parseInt(x.substr(i,2),16));const A=p(a),B=p(b);k=Math.max(0,Math.min(1,k));return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('')}
let _gid=0;
function mouthSVG(o){
  const Y=o.y||0, ST=o.stain||0, open=o.open||0;
  const id=(++_gid)%100000;
  // geometría de la abertura (sonrisa)
  const upIn=(x)=>-78+Math.pow(x/400,2)*84;            // borde interior labio superior
  const loIn=(x)=>178+open*40-Math.pow(x/400,2)*176;   // borde interior labio inferior
  let s='';
  // piel
  s+=`<rect x="-700" y="-700" width="1400" height="1400" fill="url(#mSkin)" filter="url(#mSkinTex)"/>`;
  s+=`<path d="M-470 -330C-520 -150 -520 120 -430 300" stroke="#7d4a3a" stroke-width="36" fill="none" opacity=".28" filter="url(#mB28)"/><path d="M470 -330C520 -150 520 120 430 300" stroke="#7d4a3a" stroke-width="36" fill="none" opacity=".28" filter="url(#mB28)"/>`;
  s+=`<ellipse cx="-160" cy="-520" rx="420" ry="200" fill="#fff3ea" opacity=".18" filter="url(#mB28)"/>`;
  for(let k=0;k<140;k++){const x=((k*137)%1300)-650,y=((k*89)%1300)-650;if(Math.abs(y)<260&&Math.abs(x)<440)continue;s+=`<circle cx="${x}" cy="${y}" r="${1.5+(k%3)}" fill="#8a5640" opacity=".18"/>`}
  s+=`<path d="M-40 -330Q-30 -230 -50 -175M40 -330Q30 -230 50 -175" stroke="#a86e55" stroke-width="26" opacity=".22" fill="none" filter="url(#mB12)"/>`; // filtrum
  s+=`<ellipse cx="0" cy="330" rx="260" ry="60" fill="#8f5a46" opacity=".35" filter="url(#mB28)"/>`;
  // labio superior (exterior)
  const upLip=`M-420 0C-330 -95 -170 -170 -60 -168Q-20 -165 0 -138Q20 -165 60 -168C170 -170 330 -95 420 0C300 -40 160 ${upIn(160)} 0 ${upIn(0)}C-160 ${upIn(160)} -300 -40 -420 0Z`;
  // labio inferior (exterior)
  const loLip=`M-420 0C-300 280 300 280 420 0C300 ${loIn(330)} 160 ${loIn(170)} 0 ${loIn(0)}C-160 ${loIn(170)} -300 ${loIn(330)} -420 0Z`;
  // abertura
  const cav=`M-420 0C-300 -40 -160 ${upIn(160)} 0 ${upIn(0)}C160 ${upIn(160)} 300 -40 420 0C300 ${loIn(330)} 160 ${loIn(170)} 0 ${loIn(0)}C-160 ${loIn(170)} -300 ${loIn(330)} -420 0Z`;
  s+=`<clipPath id="cv${id}"><path d="${cav}"/></clipPath>`;
  s+=`<path d="${cav}" fill="url(#mCav)"/>`;
  s+=`<g clip-path="url(#cv${id})">`;
  // lengua y dientes inferiores en sombra
  s+=`<ellipse cx="0" cy="${170+open*40}" rx="330" ry="110" fill="url(#mTongue)" opacity=".8"/>`;
  const lower=[[-36,64],[36,64],[-100,60],[100,60],[-160,54],[160,54],[-215,48],[215,48]];
  for(const [cx,w] of lower){const top=96+open*30+Math.pow(cx/400,2)*60;const c=_mix('#d9d2c2','#a98a45',Y*.9);
    s+=`<path d="M${cx-w/2+3} ${top+70}L${cx-w/2+2} ${top+14}Q${cx-w/2+2} ${top} ${cx-w/2+14} ${top}H${cx+w/2-14}Q${cx+w/2-2} ${top} ${cx+w/2-2} ${top+14}L${cx+w/2-3} ${top+70}Z" fill="${c}" opacity=".5"/>`}
  s+=`<rect x="-420" y="80" width="840" height="200" fill="#1a0609" opacity=".45" filter="url(#mB12)"/>`;
  // encía superior
  s+=`<path d="M-420 -60H420V${upIn(400)+30}C300 ${upIn(300)+40} 160 ${upIn(160)+42} 0 ${upIn(0)+42}C-160 ${upIn(160)+42} -300 ${upIn(300)+40} -420 ${upIn(400)+30}Z" fill="url(#mGum)"/>`;
  // dientes superiores: [centro x, ancho, alto]
  const T=[[-47,92,176],[47,92,176],[-132,76,156],[132,76,156],[-203,64,160],[203,64,160],[-262,54,126],[262,54,126],[-312,46,104],[312,46,104]];
  // orden: de los lados hacia el centro (los centrales encima)
  const order=[8,9,6,7,4,5,2,3,0,1];
  const wipe=o.wipe;
  for(const i of order){const [cx,w,h]=T[i];
    const side=Math.abs(cx)/340;
    const clean=wipe==null?0:Math.max(0,Math.min(1,(wipe-cx)/50+.5));
    const yy=Y*(1-clean), stn=ST*(1-clean);
    const base=_mix('#f4f0e6','#e2cc8e',yy), cerv=_mix('#ece2cc','#bf9342',yy), edge=_mix('#e6ebf0','#d3c28f',yy*.8);
    const top=upIn(cx)+28, bot=top+h, l=cx-w/2, r=cx+w/2;
    const gid=`tg${id}_${i}`;
    s+=`<linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${cerv}"/><stop offset=".28" stop-color="${base}"/><stop offset=".78" stop-color="${base}"/><stop offset="1" stop-color="${edge}"/></linearGradient>`;
    const canine=(i===4||i===5);
    const d=canine?`M${l+4} ${top}C${l} ${top+h*.5} ${l+4} ${bot-34} ${l+14} ${bot-18}Q${cx-6} ${bot+8} ${cx} ${bot+6}Q${cx+6} ${bot+8} ${r-14} ${bot-18}C${r-4} ${bot-34} ${r} ${top+h*.5} ${r-4} ${top}Z`:`M${l+5} ${top}C${l} ${top+h*.5} ${l+1} ${bot-30} ${l+12} ${bot-10}Q${l+20} ${bot+2} ${cx} ${bot+2}Q${r-20} ${bot+2} ${r-12} ${bot-10}C${r-1} ${bot-30} ${r} ${top+h*.5} ${r-5} ${top}Z`;
    s+=`<path d="${d}" fill="url(#${gid})" filter="url(#mEnamel)"/>`;
    // sombra lateral (curvatura del diente) y perspectiva del arco
    s+=`<path d="${d}" fill="url(#mConv)"/><path d="${d}" fill="#4a2e18" opacity="${.04+side*.4}"/>`;
    s+=`<path d="M${(cx>0?r:l)-(cx>0?14:-14)} ${top+6}V${bot-14}" stroke="#7a5a3a" stroke-width="16" opacity=".22" filter="url(#mB5)"/>`;
    // borde incisal translúcido
    s+=`<path d="M${l+12} ${bot-14}Q${cx} ${bot-2} ${r-12} ${bot-14}" stroke="#aebfd0" stroke-width="10" fill="none" opacity="${.35*(1-yy*.6)}" filter="url(#mB2)"/>`;
    // brillo especular
    s+=`<ellipse cx="${cx-w*.18}" cy="${top+h*.42}" rx="${w*.08}" ry="${h*.26}" fill="#fff" opacity="${(.55-side*.35)*(1-yy*.45)}" filter="url(#mB5)"/>`;
    // manchas: línea de encía y entre dientes
    if(stn>0){
      s+=`<path d="M${l+6} ${top+10}Q${cx} ${top+26} ${r-6} ${top+10}" stroke="#7a4f16" stroke-width="16" fill="none" opacity="${.55*stn}" filter="url(#mB5)"/>`;
      s+=`<path d="M${l+3} ${top+20}V${bot-30}M${r-3} ${top+20}V${bot-30}" stroke="#6b4210" stroke-width="7" opacity="${.5*stn}" filter="url(#mB2)"/>`;
      s+=`<ellipse cx="${cx+(i%2?10:-12)}" cy="${top+h*.6}" rx="${w*.12}" ry="${h*.06}" fill="#8a5a1c" opacity="${.25*stn}" filter="url(#mB5)"/>`;
    }
  }
  // sombra interior de las comisuras y bajo el labio superior
  s+=`<path d="M-420 0C-300 -40 -160 ${upIn(160)} 0 ${upIn(0)}C160 ${upIn(160)} 300 -40 420 0" stroke="#2a0b10" stroke-width="30" fill="none" opacity=".45" filter="url(#mB12)"/>`;
  s+=`<ellipse cx="-410" cy="20" rx="90" ry="70" fill="#14050a" opacity=".85" filter="url(#mB12)"/><ellipse cx="410" cy="20" rx="90" ry="70" fill="#14050a" opacity=".85" filter="url(#mB12)"/>`;
  s+=`</g>`;
  // labios
  s+=`<path d="${upLip}" fill="url(#mUpLip)" filter="url(#mLipTex)"/>`;
  s+=`<path d="M-200 -120Q-90 -150 -40 -140" stroke="#f3c2b8" stroke-width="10" fill="none" opacity=".35" filter="url(#mB5)"/><path d="M200 -120Q90 -150 40 -140" stroke="#f3c2b8" stroke-width="10" fill="none" opacity=".35" filter="url(#mB5)"/>`;
  s+=`<path d="${loLip}" fill="url(#mLoLip)" filter="url(#mLipTex)"/>`;
  s+=`<ellipse cx="0" cy="${loIn(0)+60}" rx="170" ry="26" fill="#ffd9d3" opacity=".38" filter="url(#mB12)"/><ellipse cx="-40" cy="${loIn(0)+52}" rx="60" ry="9" fill="#fff" opacity=".35" filter="url(#mB5)"/>`;
  s+=`<clipPath id="ll${id}"><path d="${loLip}"/></clipPath><clipPath id="ul${id}"><path d="${upLip}"/></clipPath>`;
  let wl='',wu='';for(let k=-10;k<=10;k++){const x=k*36;wl+=`<path d="M${x} ${loIn(x)+4}q${k*1.5} 50 ${k*2.5} 110" stroke="#7a3440" stroke-width="2.5" opacity=".25" fill="none"/>`;wu+=`<path d="M${x*.95} ${-170+Math.pow(x/400,2)*130}q${k} 40 ${k*2} 90" stroke="#6a2c38" stroke-width="2.5" opacity=".22" fill="none"/>`}
  s+=`<g clip-path="url(#ll${id})">${wl}</g><g clip-path="url(#ul${id})">${wu}</g>`;
  s+=`<ellipse cx="-418" cy="4" rx="22" ry="16" fill="#5a2a2a" opacity=".5" filter="url(#mB5)"/><ellipse cx="418" cy="4" rx="22" ry="16" fill="#5a2a2a" opacity=".5" filter="url(#mB5)"/>`;
  s+=`<path d="M-300 ${loIn(300)+8}Q0 ${loIn(0)+26} 300 ${loIn(300)+8}" stroke="#ffe3dc" stroke-width="4" opacity=".45" fill="none" filter="url(#mB2)"/>`;
  // borde bermellón suave
  s+=`<path d="${upLip}" fill="none" stroke="#c98a84" stroke-width="5" opacity=".35" filter="url(#mB2)"/>`;
  s+=`<path d="M-420 0C-300 280 300 280 420 0" fill="none" stroke="#b87a72" stroke-width="6" opacity=".35" filter="url(#mB2)"/>`;
  return s;
}
