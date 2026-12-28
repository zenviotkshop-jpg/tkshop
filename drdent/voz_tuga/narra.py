"""Narración del anuncio con la voz de Tuga (Qwen3-TTS local): 3 tomas por frase, elige la que Whisper entiende mejor y aplica los ajustes de voces.json."""
import json,os,sys,subprocess,re,unicodedata,numpy as np,soundfile as sf,librosa
from difflib import SequenceMatcher
H=os.path.dirname(os.path.abspath(__file__));Q='/tmp/claude-0/s/140433023594/scratchpad/qwen';T=Q+'/narra';os.makedirs(T,exist_ok=True)
V=json.load(open(H+'/voces.json'))['tuga']
L=[l.strip() for l in open(sys.argv[1],encoding='utf8') if l.strip()]
N=int(sys.argv[3]) if len(sys.argv)>3 else 3
fr=[];
for i,l in enumerate(L):
  for k in range(N): fr.append({'sal':f'{T}/l{i:02d}_t{k}.wav','dice':l,'ref':H+'/tuga.flac','ref_texto':V['texto'],'semilla':V['semilla']+k*7+i*31})
W={'modelo':Q+'/base','lote':1,'frases':fr,'whisper':Q+'/whisper','oye':[f['sal'] for f in fr]}
json.dump(W,open(T+'/trabajo.json','w'),ensure_ascii=False)
subprocess.run([Q+'/py/bin/python',H+'/clona.py',T+'/trabajo.json'],check=True,env={**os.environ,'HF_HUB_OFFLINE':'1','OMP_NUM_THREADS':str(os.cpu_count())})
O=json.load(open(T+'/trabajo_oido.json'))
norm=lambda s:re.sub(r'[^a-zñ ]','',unicodedata.normalize('NFKD',s.lower()).encode('ascii','ignore').decode().replace('n~','n'))
sys.path.insert(0,H);from talla import talla
parts=[];tl=[];t=0.;sr=44100
for i,l in enumerate(L):
  best=max(range(N),key=lambda k:SequenceMatcher(None,norm(l),norm(O[f'{T}/l{i:02d}_t{k}.wav'])).ratio()-0.002*abs(len(sf.read(f'{T}/l{i:02d}_t{k}.wav')[0])/24000-len(l)/14))
  sc=SequenceMatcher(None,norm(l),norm(O[f'{T}/l{i:02d}_t{best}.wav'])).ratio()
  x,s0=sf.read(f'{T}/l{i:02d}_t{best}.wav');x=librosa.resample(x if x.ndim==1 else x.mean(1),orig_sr=s0,target_sr=sr)
  x,_=librosa.effects.trim(x,top_db=38)
  y=talla(x,sr,V['talla'],V['hz'],V['piso'],V['viveza'],ritmo=V['ritmo']);y=y/np.abs(y).max()*.9
  print(f'{i}: toma {best} ({sc:.2f}) oye: {O[f"{T}/l{i:02d}_t{best}.wav"]}',flush=True)
  tl.append([round(t,3),round(t+len(y)/sr,3),l]);parts+= [y,np.zeros(int(.32*sr))];t+=len(y)/sr+.32
sf.write(sys.argv[2],np.concatenate(parts),sr);json.dump(tl,open(sys.argv[2][:-4]+'_tiempos.json','w'),ensure_ascii=False)
print('total',round(t,2),'s')
