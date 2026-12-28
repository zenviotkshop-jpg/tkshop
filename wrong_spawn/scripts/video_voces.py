"""Un video corto por papel para elegir voz desde el movil: cada opcion con su letra grande y lo que dice, todas al mismo volumen.
Uso: video_voces.py <ep/casting.py> <carpeta de tomas con sus eleccion_<papel>.json> <carpeta de salida>"""
import sys,os,json,subprocess,tempfile,html; from concurrent.futures import ThreadPoolExecutor; from reparto import casting
H=os.path.dirname(os.path.abspath(__file__)); COLOR=dict(narrador='#7a4dff',chico='#2e9bff',norm='#3f9d4a',clerigo='#a43bc4',mama='#ff5f8f',aldeanos='#e08a1e')
JS="const {chromium}=require('playwright'),fs=require('fs');(async()=>{const J=JSON.parse(fs.readFileSync(process.argv[2]));const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});for(const [h,o] of J){await p.setContent(h);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:o})}await b.close()})()"
def tarjeta(p,c,o,dice,F):
    e=html.escape; n=len(c['ops']); puntos=''.join(f"<i style='background:{'#ffd23f' if x[0]==o[0] else '#ffffff55'}'>{x[0]}</i>" for x in c['ops'])
    return f"""<style>@font-face{{font-family:D;src:url(data:font/woff2;base64,{F})}}*{{margin:0;box-sizing:border-box}}body{{width:1280px;height:720px;background:radial-gradient(circle at 30% 40%,{COLOR[p]},#1a1230 120%);color:#fff;font-family:'Liberation Sans',Arial,sans-serif;padding:52px 64px;display:grid;grid-template-columns:330px 1fr;gap:56px;grid-template-rows:auto 1fr auto}}
h1{{font:400 50px D;grid-column:1/3}}h1 small{{display:block;font:400 27px 'Liberation Sans',Arial;opacity:.85;margin-top:8px}}.l{{background:#fff;color:#1a1230;border-radius:44px;font:400 230px/330px D;height:330px;text-align:center;align-self:center}}.t{{align-self:center}}h2{{font-size:50px;margin-bottom:22px;color:#ffd23f}}p{{font-size:32px;line-height:1.4}}nav{{grid-column:1/3;display:flex;gap:14px}}i{{font:400 24px/48px D;width:48px;height:48px;border-radius:50%;text-align:center;color:#1a1230}}</style><h1>{e(c['titulo'])}<small>{e(c['es'])}</small></h1><div class=l>{o[0]}</div><div class=t><h2>{e(o[1])}</h2><p>“{e(dice)}”</p></div><nav>{puntos}</nav>"""
def hace(p,c,E,d,out,F,T):
    J=[]; L=[]
    for o in c['ops']: png=f'{T}/{p}_{o[0]}.png'; J.append((tarjeta(p,c,o,c.get('otras',{}).get(o[0],c['dice']),F),png)); L.append((png,f"{d}/{E[p+'_'+o[0]]}"))
    j=f'{T}/{p}.json'; json.dump(J,open(j,'w')); subprocess.run(['node',T+'/r.cjs',j],check=True); S=[]
    for i,(png,w) in enumerate(L): # recorta silencios, iguala volumen y deja aire delante y detras
        s=f'{T}/{p}_{i}.mp4'; S.append(s); a='silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000,adelay=700:all=1,apad=pad_dur=1.0'
        wav=s[:-4]+'.wav'; subprocess.run(['ffmpeg','-v','error','-y','-i',w,'-af',a,'-ac','2',wav],check=True); D=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',wav]))
        subprocess.run(['ffmpeg','-v','error','-y','-loop','1','-framerate','25','-t',f'{D:.3f}','-i',png,'-i',wav,'-c:v','libx264','-preset','veryfast','-tune','stillimage','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest',s],check=True)
    l=f'{T}/{p}.txt'; open(l,'w').write(''.join(f"file '{s}'\n" for s in S)); sal=f'{out}/Voces_{list(COLOR).index(p)+1}_{p}.mp4'; subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',l,'-c','copy','-movflags','+faststart',sal],check=True); return sal
if __name__=='__main__':
    import base64; f,d,out=sys.argv[1:4]; K=casting(f); R={k:v for p in K.CASTING if os.path.exists(f'{d}/eleccion_{p}.json') for k,v in json.load(open(f'{d}/eleccion_{p}.json')).items()}; E={k:v[0]['archivo'] for k,v in R.items()}; os.makedirs(out,exist_ok=True); F=base64.b64encode(open(H+'/../perfil/fuentes/dela-gothic-one-latin-400-normal.woff2','rb').read()).decode()
    with tempfile.TemporaryDirectory() as T:
        open(T+'/r.cjs','w').write(JS)
        with ThreadPoolExecutor(2) as ex: [print(x) for x in ex.map(lambda k:hace(k[0],k[1],E,d,out,F,T),[k for k in K.CASTING.items() if all(f'{k[0]}_{o[0]}' in E for o in k[1]['ops'])])]
