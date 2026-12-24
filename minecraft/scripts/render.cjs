// node render.cjs <episodio> <carpeta> <fps> <inicio> <fin> [paso]  |  node render.cjs <episodio> hoja <t1,t2,...> <salida.jpg>
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const D=__dirname;const[EP,...A]=process.argv.slice(2);const DE=path.join(D,'..',EP),INFO=path.join(D,'../build',EP+'.json');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:400,height:700}});
p.on('console',m=>{const t=m.text();if(!/Driver Message/.test(t))console.log(t.slice(0,1500))});p.on('pageerror',e=>console.log('ERR',e.message,e.stack?.slice(0,400)));
const f=fs.readFileSync(path.join(D,'../assets/montserrat-latin-900-normal.woff2')).toString('base64');
await p.setContent(`<style>@font-face{font-family:Mont;font-weight:900;src:url(data:font/woff2;base64,${f})}canvas{width:200px}</style><canvas id=gl></canvas><canvas id=out width=1080 height=1920></canvas>`);
if(process.env.ESC)await p.evaluate(x=>{window.ESC=x},+process.env.ESC);const v=path.join(DE,'voz.json');if(fs.existsSync(v))await p.evaluate(x=>{window.VOZ=x},JSON.parse(fs.readFileSync(v)));
await p.addScriptTag({path:path.join(D,'../build/'+EP+'.js')});await p.evaluate(()=>window.listo);const I=await p.evaluate(()=>({dur:DUR,planos:PLANOS,ev:EVENTOS,pal:PALABRAS}));fs.writeFileSync(INFO,JSON.stringify(I));
const foto=async t=>Buffer.from((await p.evaluate(t=>{pinta(t);return document.getElementById('out').toDataURL('image/jpeg',.94)},t)).split(',')[1],'base64');
if(A[0]==='hoja'){let i=0;fs.mkdirSync(A[2],{recursive:true});const ts=A[1]==='planos'?I.planos.flatMap(([a,b])=>[a+(b-a)*.15,a+(b-a)*.8]):A[1].split(',').map(Number);const[k,K]=(A[3]||'0/1').split('/').map(Number);for(const t of ts){if(i%K===k)fs.writeFileSync(path.join(A[2],String(i).padStart(3,'0')+'.jpg'),await foto(t));i++}console.log('dur',I.dur.toFixed(2),'planos',I.planos.length)}
else{const[out,fps,a,z,paso]=[A[0],+A[1],+A[2],+A[3],+A[4]||1];fs.mkdirSync(out,{recursive:true});for(let i=a;i<z&&i<Math.round(I.dur*fps);i+=paso){const n=path.join(out,'f'+String(i).padStart(5,'0')+'.jpg');if(!fs.existsSync(n))fs.writeFileSync(n,await foto(i/fps))}console.log('hecho',a,z)}
await b.close()})().catch(e=>{console.log('FALLO',e.message);process.exit(1)});
