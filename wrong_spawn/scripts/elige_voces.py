"""De todas las tomas de un casting, mide cuales suenan a lo que tienen que ser, y elige la mejor semilla de cada opcion.
Uso: elige_voces.py <ep/casting.py> <carpeta de tomas> <carpeta con los modelos de comprobacion>     Escribe <carpeta>/eleccion.json
Mira cuatro cosas: que se entienda (Whisper), el tono medio, si es hombre o mujer, y si parece de la edad pedida (CLAP). El oido final es el del canal."""
import sys,os,re,glob,json,warnings; warnings.filterwarnings('ignore'); os.environ.setdefault('HF_HUB_DISABLE_XET','1')
from difflib import SequenceMatcher; import numpy as np,torch,librosa
from inventa_voces_casting import casting
NUM={'26':'twenty six','52':'fifty two','12':'twelve','1':'one','1000000':'one million','2':'two'}
def limpia(t): t=re.sub(r'(?<=\d),(?=\d)','',t.lower()); t=re.sub(r'\d+',lambda m:NUM.get(m[0],m[0]),t.replace('-',' ')); return re.findall(r"[a-z']+",t)
EDAD={'chico':['a teenage boy talking','an adult man talking','an old man talking','a woman talking'],'viejo':['an old man talking','a teenage boy talking','a young woman talking','a child talking'],'vieja':['an old woman talking','a child talking','a man talking','a young woman talking'],'hombre':['an adult man talking','a child talking','an old man talking','a woman talking'],'mujer':['an adult woman talking','a child talking','a man talking','an old woman talking']}
TIPO={'narrador':dict(A='hombre',B='hombre',C='mujer',D='hombre',E='viejo'),'chico':dict.fromkeys('ABCD','chico'),'norm':dict(A='hombre',B='viejo',C='hombre',D='hombre'),'clerigo':dict(A='viejo',B='hombre',C='vieja',D='hombre'),'mama':dict.fromkeys('ABC','mujer'),'aldeanos':dict(A='hombre',B='mujer',C='viejo')}
def main():
    from faster_whisper import WhisperModel; from transformers import AutoFeatureExtractor,Wav2Vec2ForSequenceClassification,ClapModel,ClapProcessor
    f,d,mod=sys.argv[1:4]; K=casting(f); W=WhisperModel('Systran/faster-whisper-small',device='cpu',compute_type='int8',cpu_threads=os.cpu_count())
    g=mod+'/wav2vec2-large-xlsr-53-gender-recognition-librispeech'; GF=AutoFeatureExtractor.from_pretrained(g); GM=Wav2Vec2ForSequenceClassification.from_pretrained(g).eval(); fem=[i for i,n in GM.config.id2label.items() if 'fem' in n.lower()][0]
    c=mod+'/clap-htsat-unfused'; CP=ClapProcessor.from_pretrained(c); CM=ClapModel.from_pretrained(c).eval(); R={}
    for p,C in K.CASTING.items():
        for o in C['ops']:
            for a in sorted(glob.glob(f'{d}/{p}_{o[0]}_*.wav')):
                y,_=librosa.load(a,sr=16000); y=librosa.effects.trim(y,top_db=38)[0]; dur=len(y)/16000; dice=C.get('otras',{}).get(o[0],C['dice'])
                S,_=W.transcribe(y,language='en',beam_size=3); oye=' '.join(s.text for s in S).strip(); A,B=limpia(dice),limpia(oye); ent=('potato' in B)*1. if p=='norm' else SequenceMatcher(None,A,B).ratio()
                f0=librosa.yin(y,fmin=55,fmax=500,sr=16000,frame_length=1024); e=librosa.feature.rms(y=y,frame_length=1024,hop_length=256)[0][:len(f0)]; f0=f0[:len(e)][e>e.max()*.15]; hz=float(np.median(f0)); viv=float(np.std(12*np.log2(f0/hz)))
                with torch.no_grad():
                    m=float(torch.softmax(GM(**GF(y[:16000*12],sampling_rate=16000,return_tensors='pt')).logits,-1)[0,fem]); z=librosa.resample(y,orig_sr=16000,target_sr=48000)
                    q=torch.softmax(CM(**CP(text=EDAD[TIPO[p][o[0]]],audio=z,sampling_rate=48000,return_tensors='pt',padding=True)).logits_per_audio,-1)[0,0].item()
                sexo=m if o[4]=='m' else 1-m; lo,hi=o[3]; tono=1. if lo<=hz<=hi else max(0,1-abs(np.log2(hz/(lo if hz<lo else hi)))*2)
                nota=2.5*ent+1.2*sexo+1.0*tono+.8*q+.05*min(viv,6)-(.6 if not 3<dur<26 else 0)
                R.setdefault(f'{p}_{o[0]}',[]).append(dict(archivo=os.path.basename(a),nota=round(nota,2),entiende=round(ent,2),hz=round(hz),sexo=round(sexo,2),edad=round(q,2),viveza=round(viv,1),seg=round(dur,1),oye=oye))
    for k,L in R.items():
        L.sort(key=lambda r:-r['nota']); print(k); [print('   ',{a:b for a,b in r.items() if a!='oye' or r['entiende']<.97}) for r in L]
    json.dump(R,open(d+'/eleccion.json','w'),ensure_ascii=False,indent=1)
if __name__=='__main__': main()
