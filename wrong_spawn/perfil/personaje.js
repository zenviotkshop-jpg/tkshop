// El protagonista de Wrong Spawn: alguien en pijama que se despierta donde no toca. SVG propio, centrado en la cara (0,0); la cara mide unos 420x470.
const L='#1a1230'; // color de linea
const PIEL='#ffc79a',PIEL2='#f19f70',PELO='#5a2f22',PELO2='#7d4632',ANT='#7a4dff',ANT2='#5a30d6';
// mechon: de la base a la punta y vuelta, con curva
const mechones=(lista,r0)=>{ // [angulo, largo, inclinacion, medio ancho] en grados y px
  const P=(a,r)=>[Math.cos(a*Math.PI/180)*r,Math.sin(a*Math.PI/180)*r*1.04-30];
  let d='';lista.forEach(([a,l,k,w],i)=>{const A=P(a-w,r0),B=P(a+w,r0),T=P(a+k,r0+l),c1=P(a-w*.7,r0+l*.62),c2=P(a+w*.95,r0+l*.45);
    d+=(i?'L':'M')+A.map(n=>n.toFixed(1))+`Q${c1.map(n=>n.toFixed(1))} ${T.map(n=>n.toFixed(1))}Q${c2.map(n=>n.toFixed(1))} ${B.map(n=>n.toFixed(1))}`});return d+'Z'};
const PELAZO=[[-184,46,-16,9],[-166,70,-12,9],[-148,62,-16,10],[-128,104,-8,10],[-108,84,-4,10],[-89,128,8,10],[-69,86,12,10],[-50,112,10,10],[-31,66,14,10],[-13,74,12,9],[5,44,15,9]];
function pelo(g){const d=mechones(PELAZO,196);return `<clipPath id="cpelo"><path d="${d}"/></clipPath><path d="${d}" fill="${PELO}" stroke="${L}" stroke-width="${g}" stroke-linejoin="round"/>
 <g clip-path="url(#cpelo)"><path d="M-128,-238 Q-104,-226 -84,-190 M6,-330 Q0,-262 14,-200 M128,-254 Q100,-226 84,-190 M-190,-150 Q-172,-138 -160,-120 M206,-140 Q180,-134 164,-118" fill="none" stroke="${PELO2}" stroke-width="20" stroke-linecap="round"/></g><path d="${d}" fill="none" stroke="${L}" stroke-width="${g}" stroke-linejoin="round"/>`}
function antifaz(g){return `<path d="M-214,-128 C-140,-150 140,-150 214,-128 L212,-92 C140,-112 -140,-112 -212,-92Z" fill="${ANT2}" stroke="${L}" stroke-width="${g*.8}" stroke-linejoin="round"/>
 <path d="M-172,-150 C-176,-212 -96,-222 0,-206 C96,-222 176,-212 172,-150 C170,-92 92,-74 38,-98 C18,-107 -18,-107 -38,-98 C-92,-74 -170,-92 -172,-150Z" fill="${ANT}" stroke="${L}" stroke-width="${g}" stroke-linejoin="round"/>
 <path d="M-150,-172 C-140,-200 -80,-202 -30,-192" fill="none" stroke="#b79bff" stroke-width="11" stroke-linecap="round"/>
 <g fill="none" stroke="#fff4d6" stroke-width="12" stroke-linecap="round"><path d="M-128,-152 Q-88,-116 -48,-150 M-120,-134 L-132,-119 M-88,-128 L-88,-110 M-56,-136 L-45,-121"/><path d="M128,-152 Q88,-116 48,-150 M120,-134 L132,-119 M88,-128 L88,-110 M56,-136 L45,-121"/></g>`}
// parp 0..1: parpados; ant 0..1: el antifaz baja hasta tapar los ojos
function cara({g=13,miraX=0,miraY=0,boca='dientes',parp=0,ant=0}={}){
 const ojo=(x,rx,ry,px)=>parp>=1?`<path d="M${x-rx*.8},10 Q${x},${ry*.62} ${x+rx*.8},10" fill="none" stroke="${L}" stroke-width="${g*1.1}" stroke-linecap="round"/>`:`<ellipse cx="${x}" cy="6" rx="${rx}" ry="${ry}" fill="#fff" stroke="${L}" stroke-width="${g}"/><circle cx="${x+px+miraX}" cy="${8+miraY}" r="19" fill="${L}"/><circle cx="${x+px+miraX+6}" cy="${1+miraY}" r="6.5" fill="#fff"/>${parp>0?`<clipPath id="pj${x<0?0:1}"><ellipse cx="${x}" cy="6" rx="${rx+g/2}" ry="${ry+g/2}"/></clipPath><g clip-path="url(#pj${x<0?0:1})"><rect x="${x-rx-g}" y="${6-ry-g}" width="${2*(rx+g)}" height="${(2*ry+g)*parp}" fill="${PIEL2}"/><path d="M${x-rx-g},${6-ry+(2*ry)*parp} h${2*(rx+g)}" stroke="${L}" stroke-width="${g*.9}"/></g><ellipse cx="${x}" cy="6" rx="${rx}" ry="${ry}" fill="none" stroke="${L}" stroke-width="${g}"/>`:''}`;
 const bocas={dientes:`<path d="M-86,126 C-60,104 -26,120 0,112 C28,104 58,122 88,120 C104,122 102,170 84,176 C50,184 26,168 0,178 C-28,186 -58,172 -84,180 C-104,180 -106,132 -86,126Z" fill="#fff" stroke="${L}" stroke-width="${g}" stroke-linejoin="round"/><path d="M-92,150 C-50,144 50,150 94,146 M-52,118 L-54,176 M-18,116 L-18,180 M18,111 L18,174 M52,116 L53,176" fill="none" stroke="${L}" stroke-width="${g*.5}"/>`,
  o:`<ellipse cx="0" cy="150" rx="27" ry="33" fill="#5b1230" stroke="${L}" stroke-width="${g}"/>`,linea:`<path d="M-42,146 L42,146" stroke="${L}" stroke-width="${g}" stroke-linecap="round"/>`,sonrisa:`<path d="M-66,130 Q0,192 66,130" fill="none" stroke="${L}" stroke-width="${g}" stroke-linecap="round"/>`,triste:`<path d="M-52,166 Q0,116 52,166" fill="none" stroke="${L}" stroke-width="${g}" stroke-linecap="round"/>`,
  habla:`<path d="M-46,124 C-30,108 30,108 46,124 C54,160 32,184 0,184 C-32,184 -54,160 -46,124Z" fill="#5b1230" stroke="${L}" stroke-width="${g}"/><path d="M-26,170 C-14,154 14,154 26,170 C14,182 -14,182 -26,170Z" fill="#ff6b81"/>`,
  risa:`<path d="M-88,108 Q0,92 88,108 C94,184 44,218 0,218 C-44,218 -94,184 -88,108Z" fill="#5b1230" stroke="${L}" stroke-width="${g}" stroke-linejoin="round"/><path d="M-78,112 Q0,98 78,112 L74,134 Q0,122 -74,134Z" fill="#fff"/><path d="M-46,196 C-24,166 24,166 46,196 C24,212 -24,212 -46,196Z" fill="#ff6b81"/>`,
  grito:`<path d="M-54,122 C-40,96 44,96 56,122 C70,160 48,204 0,204 C-48,204 -68,160 -54,122Z" fill="#5b1230" stroke="${L}" stroke-width="${g}"/><path d="M-34,184 C-18,160 22,160 36,184 C20,202 -20,202 -34,184Z" fill="#ff6b81"/><path d="M-42,118 C-24,106 26,106 44,118 L40,130 C20,124 -20,124 -38,130Z" fill="#fff"/>`};
 return `<g>${pelo(g)}
 ${[-1,1].map(s=>`<g transform="translate(${s*206},24) scale(${s},1)"><ellipse rx="40" ry="54" fill="${PIEL}" stroke="${L}" stroke-width="${g}"/><path d="M-6,-24 Q22,-10 6,24" fill="none" stroke="${PIEL2}" stroke-width="11" stroke-linecap="round"/></g>`).join('')}
 <path id="crn" d="M-202,-60 C-212,-232 212,-232 202,-60 C208,62 184,156 112,212 C62,250 -62,250 -112,212 C-184,156 -208,62 -202,-60Z" fill="${PIEL}" stroke="${L}" stroke-width="${g}"/>
 <path d="M196,-40 C200,62 178,150 108,206 C62,240 -56,242 -104,208 C-20,222 82,196 122,132 C150,86 160,20 160,-60Z" fill="${PIEL2}" opacity=".55"/>
 ${ant>0?'':antifaz(g)}
 <path d="M-150,92 Q-92,128 -34,98 M150,92 Q92,128 34,98" fill="none" stroke="#c8748a" stroke-width="13" stroke-linecap="round" opacity=".75"/>
 ${ojo(-90,80,88,10)}${ojo(90,74,82,-8)}
 <path d="M-12,70 Q2,92 20,74" fill="none" stroke="${L}" stroke-width="${g*.85}" stroke-linecap="round"/>
 ${ant>0?`<g transform="translate(0,${156*ant})">${antifaz(g)}</g>`:''}
 ${bocas[boca]}
 </g>`}
// Hombros con el pijama de rayas, para el retrato
function busto(g=13){const r=[];for(let x=-460;x<=460;x+=66)r.push(`<path d="M${x},150 L${x*1.12},720" stroke="#4aa3ff" stroke-width="24"/>`);
 return `<clipPath id="cb"><path d="M-430,720 C-430,420 -330,330 -120,286 L120,286 C330,330 430,420 430,720Z"/></clipPath>
 <path d="M-430,720 C-430,420 -330,330 -120,286 L120,286 C330,330 430,420 430,720Z" fill="#f3f7ff"/><g clip-path="url(#cb)">${r.join('')}<path d="M150,280 C330,330 430,420 430,720 L300,720 C300,480 250,360 150,280Z" fill="#23306b" opacity=".22"/></g>
 <path d="M-430,720 C-430,420 -330,330 -120,286 L120,286 C330,330 430,420 430,720Z" fill="none" stroke="${L}" stroke-width="${g}"/>
 <path d="M-78,190 L-78,300 Q0,372 78,300 L78,190Z" fill="${PIEL2}" stroke="${L}" stroke-width="${g}"/>
 <path d="M-104,268 L-170,330 L-60,420 L0,340 L60,420 L170,330 L104,268 Q0,392 -104,268Z" fill="#fff" stroke="${L}" stroke-width="${g}" stroke-linejoin="round"/>
 <path d="M0,340 L0,720" stroke="${L}" stroke-width="${g*.7}"/><circle cx="26" cy="470" r="15" fill="#ffd23f" stroke="${L}" stroke-width="${g*.6}"/><circle cx="26" cy="580" r="15" fill="#ffd23f" stroke="${L}" stroke-width="${g*.6}"/>`}
// La cama, de frente: cabecero, almohada, manta de retales (un color por mundo) y las manos agarradas a la manta. Mismo centro que la cara
function cama(g=13,{manos=true}={}){const C=['#59c437','#ff4f9a','#ff8a3d','#33c4c0'],q=[];for(let j=0;j<5;j++)for(let i=-4;i<4;i++)q.push(`<rect x="${i*124}" y="${352+j*124}" width="124" height="124" fill="${C[(i+4+j*3)%4]}"/><rect x="${i*124+13}" y="${365+j*124}" width="98" height="98" rx="12" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="14 12" opacity=".7"/>`);
 const M='M-452,372 C-300,318 300,318 452,372 L486,884 C300,908 -300,908 -486,884Z',mano=s=>`<g transform="translate(${s*176},352) scale(${s},1)"><path d="M-62,18 C-70,-40 -40,-58 0,-56 C48,-54 70,-32 62,20 C58,52 -54,52 -62,18Z" fill="${PIEL}" stroke="${L}" stroke-width="${g}"/><path d="M-22,-6 L-24,40 M10,-6 L10,44 M38,-4 L36,38" stroke="${L}" stroke-width="${g*.7}" stroke-linecap="round"/></g>`;
 return {detras:`<path d="M-400,930 L-400,-70 C-400,-190 -250,-150 -200,-210 C-120,-300 120,-300 200,-210 C250,-150 400,-190 400,-70 L400,930Z" fill="#a8643a" stroke="${L}" stroke-width="${g}" stroke-linejoin="round"/><path d="M-344,880 L-344,-44 C-330,-110 -230,-100 -172,-164 C-100,-236 100,-236 172,-164 C230,-100 330,-110 344,-44 L344,880Z" fill="#c98250"/>${[-400,400].map(x=>`<circle cx="${x}" cy="-104" r="42" fill="#e9a765" stroke="${L}" stroke-width="${g}"/>`).join('')}
 <path d="M-326,236 C-356,120 -352,-40 -300,-70 C-150,-44 150,-44 300,-70 C352,-40 356,120 326,236 C260,268 -260,268 -326,236Z" fill="#fff" stroke="${L}" stroke-width="${g}" stroke-linejoin="round"/><path d="M-300,196 Q-270,150 -286,96 M300,196 Q270,150 286,96" fill="none" stroke="#c9d3ee" stroke-width="14" stroke-linecap="round"/><g transform="scale(.84,1)">${busto(g)}</g>`,
 delante:`<g transform="translate(0,74)"><clipPath id="cm"><path d="${M}"/></clipPath><g clip-path="url(#cm)">${q.join('')}<path d="M300,330 C330,500 340,700 330,900 L520,900 L500,340Z" fill="${L}" opacity=".16"/></g><path d="${M}" fill="none" stroke="${L}" stroke-width="${g}" stroke-linejoin="round"/>
 <path d="M-456,372 C-300,318 300,318 456,372 L462,436 C300,384 -300,384 -462,436Z" fill="#fff" stroke="${L}" stroke-width="${g}" stroke-linejoin="round"/>${manos?mano(-1)+mano(1):''}</g>`}}
module.exports={cara,busto,cama,L,PIEL,PIEL2,ANT};
