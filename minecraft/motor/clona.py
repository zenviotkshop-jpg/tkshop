"""Lee frases con una voz inventada aqui (motor/voces/*.flac): siempre la misma garganta. Se ejecuta con el Python de qwen-tts (ver GUIA.md); lo llama scripts/voz_nueva.py.
clona.py <trabajo.json>   {modelo, lote, frases:[{sal, dice, ref, ref_texto, semilla}]}: escribe cada sal   |   {whisper, oye:[audios]}: escribe <trabajo>_oido.json con lo que Whisper entiende en cada uno"""
import sys,os,time,json,warnings; warnings.filterwarnings('ignore'); import numpy as np,torch,soundfile as sf
def habla(W):
    from qwen_tts import Qwen3TTSModel; t0=time.time(); m=Qwen3TTSModel.from_pretrained(W['modelo'],device_map='cpu',dtype=torch.bfloat16,attn_implementation='sdpa'); R={}; K=[]; dec=m.model.speech_tokenizer.decode
    def suena(L): # de una en una y con solo tres segundos de la muestra por delante: 20 frases a la vez con la muestra entera no caben en 15 GB, y se tarda la mitad
        Y=[]
        for e,n in zip(L,K): c=e['audio_codes']; k=max(0,n-38); w,sr=dec([{'audio_codes':c[k:]}]); w=w[0]; Y.append(np.concatenate([np.zeros(round(k*len(w)/(c.shape[0]-k)),w.dtype),w]))
        return Y,sr
    m.model.speech_tokenizer.decode=suena
    L=sorted([f for f in W['frases'] if not os.path.exists(f['sal'])],key=lambda f:-len(f['dice'])); B=W.get('lote',10); h=0. # juntas las que duran parecido, para no esperar a la mas larga
    for i in range(0,len(L),B):
        C=L[i:i+B]
        for f in C:
            if f['ref'] not in R: R[f['ref']]=m.create_voice_clone_prompt(ref_audio=f['ref'],ref_text=f['ref_texto'])[0]
        K[:]=[len(R[f['ref']].ref_code) for f in C]; torch.manual_seed(C[0]['semilla']*1000+i); x,sr=m.generate_voice_clone(text=[f['dice'] for f in C],language=['Spanish']*len(C),voice_clone_prompt=[R[f['ref']] for f in C],max_new_tokens=int(max(len(f['dice']) for f in C)/11*12.5*1.4)+25)
        for f,y in zip(C,x): sf.write(f['sal'],y,sr); h+=len(y)/sr
        print(f"{i+len(C)} de {len(L)}: {h:.0f} s de voz en {time.time()-t0:.0f} s",flush=True)
def oye(W):
    import librosa; from transformers import WhisperForConditionalGeneration,WhisperProcessor; from transformers.utils import logging; logging.set_verbosity_error(); P=WhisperProcessor.from_pretrained(W['whisper']); m=WhisperForConditionalGeneration.from_pretrained(W['whisper'],dtype=torch.bfloat16,attn_implementation='sdpa').eval(); O={}; L=W['oye']
    for i in range(0,len(L),6):
        X=[]
        for p in L[i:i+6]: y,sr=sf.read(p); y=y if y.ndim==1 else y.mean(1); X.append(librosa.resample(np.pad(y,int(.2*sr)).astype(np.float32),orig_sr=sr,target_sr=16000))
        with torch.no_grad(): g=m.generate(P(X,sampling_rate=16000,return_tensors='pt').input_features.to(torch.bfloat16),language='es',task='transcribe',max_new_tokens=220,num_beams=1)
        O.update({p:t.strip() for p,t in zip(L[i:i+6],P.batch_decode(g,skip_special_tokens=True))})
    return O
if __name__=='__main__':
    torch.set_num_threads(os.cpu_count()); W=json.load(open(sys.argv[1]))
    if W.get('frases'): habla(W)
    if W.get('oye'): json.dump(oye(W),open(sys.argv[1][:-5]+'_oido.json','w'),ensure_ascii=False)
