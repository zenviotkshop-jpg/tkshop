// node render.cjs <carpeta> [perfil_a perfil_b perfil_c banner]   Saca los PNG del canal a tamano real.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const {cara,busto,cama,L}=require('./personaje.js'),M=require('./mundos.js');
const F=fs.readFileSync(path.join(__dirname,'fuentes/dela-gothic-one-latin-400-normal.woff2')).toString('base64');
const svg=(w,h,vb,c)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb}">${c}</svg>`;
const G=17; // linea gorda: en el movil la foto se ve a 98 px
// fondo de la foto: cuatro cunas, una por mundo, que salen de detras de la cabeza
const cunas=()=>{const c=[['#39c0ff','#59c437'],['#8d2bd0','#ff4f9a'],['#ff7a2e','#c62f2f'],['#33c4c0','#ffd98a']];const p=a=>[Math.cos(a*Math.PI/180)*3000,Math.sin(a*Math.PI/180)*3000];
 return [[90,222],[222,270],[270,318],[318,450]].map(([a,b],i)=>{const A=p(a),B=p(b);return `<linearGradient id="q${i}" gradientUnits="userSpaceOnUse" x1="0" y1="-540" x2="0" y2="330"><stop offset="0" stop-color="${c[i][0]}"/><stop offset="1" stop-color="${c[i][1]}"/></linearGradient><path d="M0,60 L${A} L${B}Z" fill="url(#q${i})" stroke="#fff" stroke-width="12"/>`}).join('')};
const retrato=(o,fondo)=>fondo+`<g transform="translate(0,28) scale(1.18)">${busto(G)}${cara({g:G,...o})}</g>`;
const T={
 perfil_a:()=>[1080,1080,svg(1080,1080,'-540 -540 1080 1080',retrato({},cunas()))],
 // media cara dibujada y media en cubos de 36 px, puestos a mano. L linea, H/h pelo, M/m antifaz, C pestanas, P/p piel, N cuello, W blanco, B rayas
 perfil_b:()=>{const C={L,H:'#5a2f22',h:'#7d4632',M:'#7a4dff',m:'#5a30d6',C:'#fff4d6',P:'#ffc79a',p:'#f8b083',N:'#f19f70',W:'#fff',B:'#4aa3ff'};
  const D=`..............|..............|..............|LL............|HHL...........|HHL.LLL.......|hHLLHHHL......|hHHHHhHHLLL...|LLLLLLLHHHHL..|MMMMMMMLHhHHL.|MCMMCMMLHHLL..|MMCCMMMmmLHHL.|LLLLLLLLmmLL..|LWWWWWLPPLHL..|LWWWWWLPpLLLL.|LWLLWWLPpPPPL.|LWLLWWLPpPpPL.|LWWWWWLPpPPPL.|LLLLLLPPpLLL..|PPPPPPPPpL....|LLLLLPPPpL....|WWLWLPPpL.....|LLLLLPPpL.....|PPPPPPpL......|LLLLLLL.......|NNNLL.........|NLWWWLLL......|LWWWWLWBWLL...|LLWWLBWWBWWLL.|LWLLWBWWBWWBWL`.split('|');
  const cubo=(q,r,c)=>`<rect x="${q*36}" y="${r*36-540}" width="36.5" height="36.5" fill="${c}"/><path d="M${q*36},${r*36-538} h36" stroke="#fff" stroke-width="5" opacity=".16"/><path d="M${q*36+34},${r*36-540} v36" stroke="#000" stroke-width="5" opacity=".12"/>`;
  let f='';for(let r=0;r<30;r++)for(let q=0;q<15;q++){f+=cubo(q,r,r>25?((q+r)%3?'#59c437':'#66d143'):r>23&&(q*7)%5<3?'#59c437':['#2ea8f5','#36aef8','#3fb4fa'][(q*5+r*3)%3])}
  D.forEach((l,r)=>[...l].forEach((k,q)=>{if(C[k])f+=cubo(q,r,C[k])}));
  const rayos=Array.from({length:9},(_,i)=>`<path transform="rotate(${92+i*20})" d="M0,0 L900,-78 L900,78Z" fill="#ff7ab8" opacity=".55"/>`).join('');
  return[1080,1080,svg(1080,1080,'-540 -540 1080 1080',retrato({},`<rect x="-540" y="-540" width="1080" height="1080" fill="#ff4f9a"/>${rayos}`)+f+`<rect x="-8" y="-540" width="16" height="1080" fill="#fff"/>`)]},
 banner:()=>{const W=2560,H=1440,S=130,X=[-200,690,1250,1930,2800],K=['bloques','ciudad','prehistoria','antigua'],dx=[-60,556,1112,1780],ES=[1,1,1.08,1.03];
  const p=K.map((k,i)=>{const a=X[i],b=X[i+1];return `<clipPath id="k${i}"><path d="M${a+S},0 L${b+S},0 L${b-S},${H} L${a-S},${H}Z"/></clipPath><g clip-path="url(#k${i})"><g transform="translate(${dx[i]},${900*(1-ES[i])}) scale(${ES[i]})">${M[k]()}</g></g>`}).join('')+X.slice(1,4).map(b=>`<path d="M${b+S},-10 L${b-S},${H+10}" stroke="#fff" stroke-width="14"/>`).join('');
  const c=cama(15),B=`<ellipse cx="775" cy="1118" rx="330" ry="34" fill="${L}" opacity=".45"/><g transform="translate(775,682) scale(.5)">${c.detras}${cara({g:16})}${c.delante}</g>`;
  const t=(s,x,y,z,f,e='')=>`<text x="${x}" y="${y}" font-family="D" font-size="${z}" fill="${f}" stroke="${L}" stroke-width="${z*.2}" stroke-linejoin="round" paint-order="stroke" ${e}>${s}</text>`;
  return[W,H,svg(W,H,`0 0 ${W} ${H}`,p+B+`<g id="tit"></g>`)+`<script>window.titulo=()=>{const N='http://www.w3.org/2000/svg',g=document.getElementById('tit'),z=146,L='${L}',X0=1062;let fin=0;
   const linea=(p,c,y,gi,dy)=>{let x=X0;[...p].forEach((s,i)=>{const t=document.createElementNS(N,'text');t.textContent=s;const A={'font-family':'D','font-size':z,fill:c,stroke:L,'stroke-width':34,'stroke-linejoin':'round','paint-order':'stroke',x,y};for(const k in A)t.setAttribute(k,A[k]);g.append(t);const w=t.getComputedTextLength(),m=x+w/2;t.setAttribute('transform','translate(0,'+dy[i]+') rotate('+gi[i]+' '+m+' '+(y-z*.37)+')');x+=w+4});fin=Math.max(fin,x)};
   linea('WRONG','#fff',664,[-3,2,-2,3,-2],[0,-4,3,-3,2]);linea('SPAWN','#ffd23f',798,[2,-2,180,-2,3],[-2,2,0,-3,2]);
   const w=fin-X0+20,q=document.createElementNS(N,'g');q.innerHTML='<rect x="'+(X0-14)+'" y="828" width="'+w+'" height="76" rx="38" fill="'+L+'"/><text x="'+(X0-14+w/2)+'" y="882" text-anchor="middle" font-family="D" font-size="45" fill="#fff">What if you lived in<tspan fill="#ffd23f">…?</tspan></text>';g.append(q);window.ancho=fin}</script>`]},
 perfil_c:()=>[1080,1080,svg(1080,1080,'-540 -540 1080 1080',retrato({boca:'grito'},`<rect x="-540" y="-540" width="1080" height="1080" fill="#ffd23f"/>${Array.from({length:12},(_,i)=>`<path transform="rotate(${i*30})" d="M0,0 L-120,-900 L120,-900Z" fill="#ffb800"/>`).join('')}`))],
};
(async()=>{const [out,...q]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});const b=await chromium.launch();
 const foto=async(w,h,html,n)=>{const p=await b.newPage({viewport:{width:w,height:h}});await p.setContent(`<style>@font-face{font-family:D;src:url(data:font/woff2;base64,${F})}*{margin:0}body{width:${w}px;height:${h}px;overflow:hidden}svg,canvas{display:block;position:absolute;left:0;top:0}</style>${html}`);await p.evaluate(()=>document.fonts.load('40px D').then(()=>document.fonts.ready));await p.evaluate(()=>window.titulo&&titulo());await p.screenshot({path:path.join(out,'WrongSpawn_'+n+'.png')});await p.close()};
 const L2=q.length?q:Object.keys(T);await Promise.all(L2.map(async n=>{const[w,h,s]=T[n]();await foto(w,h,s,n)}));await b.close()})();
