const {chromium}=require('playwright');const fs=require('fs');const {execSync}=require('child_process');
const v=process.argv[2],only=process.argv[3];const FPS=+process.env.FPS||30;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/page.html#'+v);await p.waitForTimeout(800);await p.evaluate(()=>document.fonts.ready);
const info=await p.evaluate(()=>({DUR,SFX}));
if(only){for(const t of only.split(',')){await p.evaluate(t=>render(t),+t);await p.waitForTimeout(50);await p.screenshot({path:`prev-${v}-${t}.png`})}await b.close();return}
const dir=`fr-${v}`;fs.mkdirSync(dir,{recursive:true});
const N=Math.round(info.DUR*FPS);
for(let i=0;i<N;i++){await p.evaluate(t=>render(t),i/FPS);await p.screenshot({path:`${dir}/${String(i).padStart(5,'0')}.jpg`,type:'jpeg',quality:92})}
fs.writeFileSync(`sfx-${v}.json`,JSON.stringify(info));await b.close();console.log('frames',N);})();
