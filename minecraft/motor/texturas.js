// Texturas 16x16 ORIGINALES generadas por codigo (no se usa ningun archivo del juego)
import * as THREE from 'three';
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export const hex=h=>{h=h.replace('#','');return[0,2,4].map(i=>parseInt(h.substr(i,2),16))};
const cl=v=>Math.max(0,Math.min(255,v|0));
export const sh=(c,k)=>c.map(v=>cl(v*k));
const N=16;const list=[];export const LAY={};
function T(name,fn){const d=new Uint8Array(N*N*4),r=rng(name.split('').reduce((a,c)=>a*31+c.charCodeAt(0)|0,7));
 const px=(x,y,c,a=255)=>{x=(x+16)&15;y=(y+16)&15;const i=((15-y)*N+x)*4;d[i]=cl(c[0]);d[i+1]=cl(c[1]);d[i+2]=cl(c[2]);d[i+3]=a};
 fn(px,r);LAY[name]=list.length;list.push(d)}
const fill=(px,r,c,a=.08,cell=1)=>{const m={};for(let y=0;y<16;y++)for(let x=0;x<16;x++){const k=(x/cell|0)+','+(y/cell|0);m[k]??=1+(r()*2-1)*a;px(x,y,sh(c,m[k]*(1+(r()*2-1)*a*.4)))}};
const rect=(px,x,y,w,h,c,r,a=0)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)px(x+i,y+j,r?sh(c,1+(r()*2-1)*a):c)};
T('yeso',(p,r)=>{fill(p,r,[236,236,236],.05,2);for(let i=0;i<14;i++)p(r()*16|0,r()*16|0,sh([236,236,236],.86))});
T('lana',(p,r)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++)p(x,y,sh([235,235,235],.9+((x+y*3)%4==0?.07:0)+r()*.07))});
T('adoquin',(p,r)=>{fill(p,r,[88,92,112],.05);const B=[[0,0,8,4],[8,0,8,4],[-4,4,8,4],[4,4,8,4],[0,8,8,4],[8,8,8,4],[-4,12,8,4],[4,12,8,4]];
 for(const[x,y,w,h]of B){const k=.94+r()*.22;for(let j=0;j<h-1;j++)for(let i=0;i<w-1;i++)p(x+i,y+j,sh([136,139,160],k*(.94+r()*.1)*(j==0?1.1:j==h-2?.9:1)))}});
T('losa',(p,r)=>{fill(p,r,[150,150,168],.05,2);for(let i=0;i<16;i++){p(i,15,[92,94,112]);p(15,i,[98,100,118]);p(i,0,[176,176,194]);p(0,i,[170,170,188])}});
T('mosaico',(p,r)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const a=Math.abs(x-7.5)+Math.abs(y-7.5);const c=a<4?[238,196,92]:a<7?[214,92,52]:a<10?[244,226,190]:[58,96,150];p(x,y,sh(c,.92+r()*.14))}for(let i=0;i<16;i++){p(i,15,[70,66,80]);p(15,i,[70,66,80])}});
T('tablas',(p,r)=>{for(let y=0;y<16;y++){const b=y>>2,k=[.95,1.06,.88,1][b];for(let x=0;x<16;x++)p(x,y,sh([112,74,44],k*(y%4==3?.66:1)*(.93+r()*.12)))}for(const[b,x]of[[0,5],[1,12],[2,3],[3,9]])for(let j=0;j<3;j++)p(x,b*4+j,[66,42,26])});
T('tablasc',(p,r)=>{for(let y=0;y<16;y++){const b=y>>2,k=[.97,1.05,.92,1][b];for(let x=0;x<16;x++)p(x,y,sh([196,150,92],k*(y%4==3?.74:1)*(.95+r()*.08)))}for(const[b,x]of[[0,4],[1,11],[2,7],[3,14]])for(let j=0;j<3;j++)p(x,b*4+j,[140,100,58])});
T('tronco',(p,r)=>{for(let x=0;x<16;x++){const k=.75+r()*.4;for(let y=0;y<16;y++)p(x,y,sh([84,56,36],k*(.9+r()*.18)))}});
T('teja',(p,r)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const row=y>>2,xx=(x+(row%2)*2)%4,k=[.8,1.08,1.14,.92][xx]*(y%4==3?.6:1);p(x,y,sh([206,88,48],k*(.93+r()*.12)))}});
T('piedra',(p,r)=>{fill(p,r,[96,92,108],.05);const B=[[0,0,8,8],[8,0,8,8],[-4,8,8,8],[4,8,8,8]];for(const[x,y,w,h]of B){const k=.93+r()*.16;for(let j=0;j<h-1;j++)for(let i=0;i<w-1;i++)p(x+i,y+j,sh([172,164,172],k*(.95+r()*.09)*(j==0||i==0?1.08:1)*(j==h-2||i==w-2?.88:1)))}});
T('piedrac',(p,r)=>{fill(p,r,[222,210,190],.045,2);for(let i=0;i<16;i++){p(i,15,[168,154,138]);p(i,0,[240,230,212])}});
T('nieve',(p,r)=>{fill(p,r,[238,244,255],.03,1);for(let i=0;i<10;i++)p(r()*16|0,r()*16|0,[212,224,248])});
T('oro',(p,r)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++)p(x,y,sh([246,190,54],(.85+((x*3+y*5)%7)/18)*(.95+r()*.1)));for(let i=0;i<16;i++){p(i,0,[255,236,140]);p(i,15,[176,112,28])}});
T('hojas',(p,r)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const k=.6+r()*.75;p(x,y,sh([42,124,66],k),r()<.14?0:255)}});
T('hojasn',(p,r)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const k=.6+r()*.7;p(x,y,y<3+(r()*3|0)?[232,240,255]:sh([36,110,62],k))}});
T('hiedra',(p,r)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const f=r();p(x,y,f<.07?[240,92,140]:f<.1?[255,214,84]:sh([54,132,58],.6+r()*.7),r()<.3?0:255)}});
const win=(p,r,on)=>{rect(p,0,0,16,16,[74,46,30],r,.12);for(const[x,y]of[[2,2],[9,2],[2,9],[9,9]])for(let j=0;j<5;j++)for(let i=0;i<5;i++){const c=on?[255,172-(j*6)+(i==1?10:0),58+(i+j==4?60:0)]:[48,66,110];p(x+i,y+j,on?c:sh(c,i+j==3?1.7:.9+r()*.1))}};
T('ventana',(p,r)=>win(p,r,1));T('ventanao',(p,r)=>win(p,r,0));
T('puertaa',(p,r)=>{rect(p,0,0,16,16,[120,62,34],r,.1);rect(p,2,2,12,6,[78,40,24],r,.1);rect(p,3,3,4,4,[255,172,64]);rect(p,9,3,4,4,[255,172,64]);rect(p,2,10,12,6,[96,48,28],r,.1)});
T('puertab',(p,r)=>{rect(p,0,0,16,16,[120,62,34],r,.1);rect(p,2,1,12,5,[96,48,28],r,.1);rect(p,2,8,12,6,[96,48,28],r,.1);rect(p,12,0,2,2,[250,204,80])});
T('farol',(p,r)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const e=Math.max(Math.abs(x-7.5),Math.abs(y-7.5));p(x,y,e>6.8?[44,34,40]:sh([255,182,84],1.02-e*.045+((x*7+y*3)%5==0?-.12:0)))}});
T('bombilla',(p,r)=>fill(p,r,[255,255,255],.02));
T('agua',(p,r)=>fill(p,r,[60,120,210],.12,2));
T('corcho',(p,r)=>fill(p,r,[184,128,78],.14));
T('arena',(p,r)=>{fill(p,r,[240,216,164],.045,1);for(let i=0;i<16;i++)p(r()*16|0,r()*16|0,r()<.5?[214,186,132]:[255,240,204])});
T('follaje',(p,r)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const k=.70+r()*.42;p(x,y,sh([232,232,232],k),r()<.12?0:255)}});
T('cesped',(p,r)=>{fill(p,r,[112,178,78],.13,1);for(let i=0;i<7;i++)p(r()*16|0,r()*16|0,[164,214,104])});
T('pizarra',(p,r)=>{fill(p,r,[40,84,66],.05,2);for(let i=0;i<5;i++){const x=r()*10|0,y=r()*16|0;for(let k=0;k<5;k++)p(x+k,y,[62,106,88])}});
T('papel',(p,r)=>{fill(p,r,[238,238,238],.02,2);for(const[x,y]of[[3,3],[11,11]]){for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])p(x+a,y+b,[206,206,206]);p(x,y,[250,250,250])}});
// ---- materiales del pueblo nuevo (van al final: el orden de las demas no cambia) ----
const hojas4=(p,r,f)=>{for(const[x,y]of[[1,1],[9,1],[1,9],[9,9]])for(let j=0;j<6;j++)for(let i=0;i<6;i++)p(x+i,y+j,f(i,j,r))};
T('cristal',(p,r)=>{rect(p,0,0,16,16,[44,54,92],r,.06);hojas4(p,r,(i,j)=>sh([66,108,178],(i+j===4||i+j===5?1.7:1-j*.03)*(.93+r()*.10)))});
T('cristalz',(p,r)=>{rect(p,0,0,16,16,[58,56,92],r,.06);hojas4(p,r,(i,j)=>sh([255,248,232],(j>3?.93:1)*(.96+r()*.04)))});
T('chapa',(p,r)=>{fill(p,r,[232,236,244],.03,4);for(let i=0;i<16;i++){p(i,15,[168,176,196]);p(15,i,[176,184,204]);p(i,0,[250,252,255]);p(0,i,[246,248,255])}for(const[x,y]of[[2,2],[12,2],[2,12],[12,12]])p(x,y,[150,158,180])});
T('lona',(p,r)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++)p(x,y,sh([228,228,228],(.90+.10*Math.cos(x/16*6.283))*((x+y)&1?1:.95)*(.97+r()*.05)));for(let y=1;y<16;y+=3)p(15,y,[150,150,150])});
T('lonap',(p,r)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++)p(x,y,sh([236,236,236],((x+y*2)%5<2?.90:1)*(.96+r()*.06)));for(let i=0;i<16;i+=3)for(const q of[1,14]){p(i,q,[90,84,90]);p(q,i,[90,84,90])}});
export function makeArray(){const n=list.length,data=new Uint8Array(n*N*N*4);list.forEach((d,i)=>data.set(d,i*N*N*4));
 const t=new THREE.DataArrayTexture(data,N,N,n);t.format=THREE.RGBAFormat;t.type=THREE.UnsignedByteType;t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestMipmapLinearFilter;t.generateMipmaps=true;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;t.needsUpdate=true;return t}
