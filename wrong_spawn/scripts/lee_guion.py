"""Lee un guion con las voces elegidas (muestras de ep/voces/), con ganas y sin pausas de mas. Se ejecuta con el Python de qwen-tts.
lee_guion.py tomas <guion.json> <casting.py> <modelo Base> <carpeta> [n tomas] [solo id,id]   genera varias tomas de cada linea; si la linea lleva tonos (quinto campo: "misterio,ganas"), las tomas se reparten entre ellos
lee_guion.py anima <casting.py> <modelo Base> <papel_letra> <muestra de salida.wav>            la misma garganta, con mas energia: lee frases con ganas y se queda con la toma mas viva que siga siendo ella
lee_guion.py estilos <casting.py> <modelo VoiceDesign> <modelo Base> <papel_letra> [n]          una muestra por tono (TONOS): la interpretacion sale del modelo que diseña voces y la garganta, de la elegida
Las muestras de EN_USO (en casting.py) mandan sobre las del casting."""
import sys,os,json,time,warnings; warnings.filterwarnings('ignore'); import numpy as np,torch,soundfile as sf,librosa; sys.path.insert(0,os.path.dirname(__file__)); from reparto import casting
def modelo(p):
    from qwen_tts import Qwen3TTSModel; torch.set_num_threads(os.cpu_count()); return Qwen3TTSModel.from_pretrained(p,device_map='cpu',dtype=torch.bfloat16,attn_implementation='sdpa')
def medidas(y,sr):
    y=librosa.effects.trim(librosa.resample(y.astype(np.float32),orig_sr=sr,target_sr=16000),top_db=35)[0]; f=librosa.yin(y,fmin=60,fmax=500,sr=16000,frame_length=1024); e=librosa.feature.rms(y=y,frame_length=1024,hop_length=256)[0][:len(f)]; v=e>e.max()*.12; f=f[:len(e)][v]; hz=float(np.median(f)); st=12*np.log2(f/hz)
    return dict(hz=hz,rango=float(np.percentile(st,95)-np.percentile(st,10)),viv=float(np.std(np.clip(st,-14,14))),voz=float(v.mean()),dur=len(y)/16000)
def lee(m,textos,ref,ref_txt,sem,mt=None,garganta=None):
    P=m.create_voice_clone_prompt(ref_audio=ref,ref_text=ref_txt)[0]
    if garganta is not None: P.ref_spk_embedding=garganta.to(P.ref_spk_embedding.dtype).reshape(P.ref_spk_embedding.shape) # el tono de esta muestra con la voz de la otra
    torch.manual_seed(sem); return m.generate_voice_clone(text=textos,language=['English']*len(textos),voice_clone_prompt=[P]*len(textos),max_new_tokens=mt or int(max(map(len,textos))/11*12.5*1.5)+30)
if __name__=='__main__':
    q,*A=sys.argv[1:]; t0=time.time()
    if q=='anima':
        cas,mod,quien,sal=A; K=casting(cas); d=os.path.dirname(cas); p,l=quien.split('_'); c=K.CASTING[p]; ref=f'{d}/voces/{quien}.flac'; rt=c.get('otras',{}).get(l,c['dice']); m=modelo(mod); T=K.CON_GANAS[p]; R=[]; emb=lambda w,sr:m.create_voice_clone_prompt(ref_audio=(w,sr),ref_text='x')[0].ref_spk_embedding.float().flatten(); y0,s0=sf.read(ref); E0=emb(y0.astype(np.float32),s0)
        for v in range(2): # segunda vuelta: la mejor de la primera hace de muestra
            for s in range(2):
                x,sr=lee(m,T*3,ref,rt,s+10*v)
                for i,y in enumerate(x): k=medidas(y,sr); k.update(sim=float(torch.cosine_similarity(E0,emb(y,sr),0)),txt=T[i%len(T)],y=y,sr=sr,ritmo=len(T[i%len(T)].split())/k['dur']*60,v=v); k['nota']=k['rango']*.12+k['viv']*.15+k['ritmo']/90+k['voz']*1.5+(k['hz']/150 if k['hz']<215 else 0)-(5 if k['sim']<.90 else 0); R.append(k)
                print(f'vuelta {v+1}.{s+1}: {time.time()-t0:.0f} s',flush=True)
            R.sort(key=lambda k:-k['nota']); b=R[0]; sf.write(sal,b['y'],b['sr']); open(sal[:-4]+'.txt','w').write(b['txt']); ref=sal; rt=b['txt']
            for k in R[:5]: print({a:round(b,2) if isinstance(b,float) else b for a,b in k.items() if a not in('y','sr')})
    elif q=='estilos':
        cas,md,mb,quien=A[:4]; n=int(A[4]) if len(A)>4 else 3; K=casting(cas); d=os.path.dirname(cas); p,l=quien.split('_'); desc=next(o[2] for o in K.CASTING[p]['ops'] if o[0]==l); T=K.TONOS[p]; ref=f'{d}/voces/{K.EN_USO[p][0]}'; tmp=os.environ.get('TMPD','build'); os.makedirs(tmp,exist_ok=True)
        m=modelo(md); X=[(e,i,x) for e,(i,x) in T.items() for _ in range(n)]; torch.manual_seed(5); Y=[]
        for i in range(0,len(X),6): y,sr=m.generate_voice_design(text=[x[2] for x in X[i:i+6]],language=['English']*len(X[i:i+6]),instruct=[desc+x[1]+K.EN for x in X[i:i+6]],max_new_tokens=220); Y+=y; print('diseño',len(Y),f'{time.time()-t0:.0f} s',flush=True)
        for j,(x,y) in enumerate(zip(X,Y)): sf.write(f'{tmp}/tono_{x[0]}_{j%n}.wav',y,sr)
        del m; m=modelo(mb); emb=lambda w,s:m.create_voice_clone_prompt(ref_audio=(w,s),ref_text='x')[0].ref_spk_embedding.float().flatten(); y0,s0=sf.read(ref); E0=emb(y0.astype(np.float32),s0); print('referencia',{a:round(b,2) for a,b in medidas(y0,s0).items()})
        for j,(x,y) in enumerate(zip(X,Y)):
            z,sz=lee(m,[x[2]]*2,(y,sr),x[2],j,garganta=E0)
            for h,w in enumerate(z): k=medidas(w,sz); sf.write(f'{tmp}/tono_{x[0]}_{j%n}_{h}.wav',w,sz); print(x[0],j%n,h,'parecido',round(float(torch.cosine_similarity(E0,emb(w,sz),0)),3),'(diseño',round(float(torch.cosine_similarity(E0,emb(y,sr),0)),3),')',{a:round(b,2) for a,b in k.items()},f'{time.time()-t0:.0f} s',flush=True)
    else:
        gu,cas,mod,out=A[:4]; n=int(A[4]) if len(A)>4 else 4; solo=A[5].split(',') if len(A)>5 else None; K=casting(cas); d=os.path.dirname(cas); os.makedirs(out,exist_ok=True); m=modelo(mod); L=[l for l in json.load(open(gu)) if not solo or l[0] in solo]; h=0
        muestra=lambda p,e:(lambda r:(os.path.join(d,'voces',r[0]),r[1] or open(os.path.join(d,'voces',r[0].rsplit('.',1)[0]+'.txt')).read()))((f'{p}_{e}.flac','') if e not in('','ganas') else K.EN_USO[p])
        tonos=lambda l:(l[4].split(',') if len(l)>4 else [''])
        for p in dict.fromkeys(l[1] for l in L):
            G=None
            if any(e not in('','ganas') for l in L if l[1]==p for e in tonos(l)): y0,s0=sf.read(muestra(p,'')[0]); G=m.create_voice_clone_prompt(ref_audio=(y0.astype(np.float32),s0),ref_text='x')[0].ref_spk_embedding # la garganta, siempre la misma; el tono, el que pida la linea
            for s in range(n):
                for e in dict.fromkeys(tonos(l)[s%len(tonos(l))] for l in L if l[1]==p):
                    ref,rt=muestra(p,e); F=sorted([l for l in L if l[1]==p and tonos(l)[s%len(tonos(l))]==e and not os.path.exists(f'{out}/{l[0]}_{s}.wav')],key=lambda l:-len(l[2]))
                    for i in range(0,len(F),8):
                        B=F[i:i+8]; x,sr=lee(m,[l[2] for l in B],ref,rt,s*100+i+7,garganta=G)
                        for l,y in zip(B,x): sf.write(f'{out}/{l[0]}_{s}.wav',y,sr); h+=len(y)/sr
                        print(f'{p} {e} toma {s}: {h:.0f} s de voz en {time.time()-t0:.0f} s',flush=True)
