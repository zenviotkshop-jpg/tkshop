"""Inventa las voces del casting de un episodio, en ingles, con Qwen3-TTS VoiceDesign (Apache 2.0). Se ejecuta con el Python que tiene qwen-tts.
Uso: inventa_voces.py <ep/casting.py> <modelo> <carpeta> <semilla> [papel,papel_letra...]
Escribe <carpeta>/<papel>_<letra>_<semilla>.wav y no repite lo que ya esta."""
import sys,os,time,warnings; warnings.filterwarnings('ignore'); import torch,soundfile as sf; from reparto import casting
if __name__=='__main__':
    from qwen_tts import Qwen3TTSModel
    f,mod,out,sem=sys.argv[1:5]; sem=int(sem); K=casting(f); pide=sys.argv[5].split(',') if len(sys.argv)>5 else list(K.CASTING); solo=[p for p in K.CASTING if any(q.split('_')[0]==p for q in pide)]; os.makedirs(out,exist_ok=True); torch.set_num_threads(os.cpu_count()); t=time.time(); h=0
    m=Qwen3TTSModel.from_pretrained(mod,device_map='cpu',dtype=torch.bfloat16,attn_implementation='sdpa'); print(f'modelo listo en {time.time()-t:.0f} s',flush=True); t=time.time()
    for p in solo:
        c=K.CASTING[p]; L=[(o,f'{out}/{p}_{o[0]}_{sem}.wav') for o in c['ops'] if p in pide or f'{p}_{o[0]}' in pide]; L=[x for x in L if not os.path.exists(x[1])]
        if not L: continue
        D=[c.get('otras',{}).get(o[0],c['dice']) for o,_ in L]; torch.manual_seed(sem*1000+len(p))
        x,sr=m.generate_voice_design(text=D,language=['English']*len(L),instruct=[o[2]+K.EN for o,_ in L],max_new_tokens=int(max(map(len,D))/11*12.5*1.7)+40)
        for (o,s),y in zip(L,x): sf.write(s,y,sr); h+=len(y)/sr
        print(f'{p} {sem}: {h:.0f} s de voz en {time.time()-t:.0f} s',flush=True)
