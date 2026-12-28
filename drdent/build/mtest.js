const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));
const js=require('fs').readFileSync(__dirname+'/mouth.js','utf8');
const cases=JSON.parse(process.argv[3]);
for(const [name,o] of cases){const p=await b.newPage({viewport:{width:1080,height:1920}});p.on("pageerror",e=>console.log("ERR",e.message));
await p.setContent(`<html><body style="margin:0"><svg width="1080" height="1920" viewBox="0 0 1080 1920"><defs id="d"></defs><g id="g" transform="translate(540,960) scale(1.15)"></g></svg><script>${js}</script><script>document.getElementById('d').innerHTML=MOUTH_DEFS;document.getElementById('g').innerHTML=mouthSVG(${JSON.stringify(o)});</script></body></html>`);
await p.screenshot({path:process.argv[2]+'/'+name+'.jpg',type:'jpeg',quality:85,clip:{x:0,y:500,width:1080,height:920}});await p.close();}
await b.close()})();
