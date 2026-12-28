const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/'+(process.env.PAGE||'index.html')+'');await p.evaluate(()=>document.fonts.ready);
for(const t of process.argv.slice(3).map(Number)){await p.evaluate(t=>render(t),t);await p.screenshot({path:`${process.argv[2]}/s_${t.toFixed(2)}.jpg`,type:'jpeg',quality:80});}
await b.close()})();
