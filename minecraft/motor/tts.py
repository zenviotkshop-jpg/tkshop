"""Voz libre, sin creditos: Supertonic 3 (de Supertone, licencia OpenRAIL-M), que se ejecuta aqui con onnxruntime, sin internet. Un minuto de voz tarda unos 20 segundos.
Trae diez voces (F1-F5 y M1-M5) y se pueden mezclar: {'M4':2,'F3':1} es una voz nueva, que no es de nadie. No imita a personas: no usarlo para eso, lo prohibe su licencia.
El modelo (145 MB) no va en el repositorio: lo baja solo de npm la primera vez, y comprueba que es el de siempre."""
import base64,hashlib,io,json,os,re,tarfile,urllib.request,numpy as np
from unicodedata import normalize
CASA=os.environ.get('VOZ_LIBRE',os.path.expanduser('~/.cache/tuga_voz')); NOMBRES={n:i for i,n in enumerate('F1 F2 F3 F4 F5 M1 M2 M3 M4 M5'.split())}
PAQ={'':'e4044a7b662183de4bd55fe46a262adef92b0399469bb70f868edc4513613f7a','-2':'f5e5ab0102ed807fd0698db6ad8a15d210de0b024843886f32651bfc0e720b3d','-3':'03e4d097a97ac66523c5d5540efb6eb0653378e1e80b0dd34f3ba6df8da9bef9'}
def baja():
    if os.path.exists(CASA+'/voice.bin'): return
    T={}
    for s,h in PAQ.items():
        n='donki-lle-voice-multi'+s; b=urllib.request.urlopen(f'https://registry.npmjs.org/@3sln/{n}/-/{n}-0.1.1.tgz',timeout=300).read(); assert hashlib.sha256(b).hexdigest()==h,f'{n} ha cambiado: no usarlo sin mirarlo'
        t=tarfile.open(fileobj=io.BytesIO(b)); T[s]={m.name[8:]:t.extractfile(m).read().decode() for m in t.getmembers() if m.name.endswith('.js')} # los .js solo se leen como texto
    v=T['']['voice.js']; v=json.loads(v[v.index('{'):v.rindex('}')+1]); os.makedirs(CASA,exist_ok=True)
    for n,f in sorted(v['files'].items(),key=lambda q:q[0]=='voice.bin'):
        b=b''.join(base64.b64decode(T[m[1] or ''][m[2]].split('"')[1]) for m in (re.match(r'@3sln/donki-lle-voice-multi(-\d)?@0\.1\.1/(c/\d+\.js)$',p) for p in f['parts'])); assert len(b)==f['size'] and '/' not in n; open(f'{CASA}/{n}','wb').write(b)
class Voz:
    def __init__(s,hilos=1):
        import onnxruntime as ort; baja(); o=ort.SessionOptions(); o.intra_op_num_threads=hilos; o.inter_op_num_threads=1; o.log_severity_level=3
        s.dp,s.te,s.ve,s.vo=(ort.InferenceSession(f'{CASA}/{n}.onnx',o,providers=['CPUExecutionProvider']) for n in('duration_predictor','text_encoder','vector_estimator','vocoder'))
        s.idx=np.fromfile(CASA+'/unicode_indexer.bin','<i4'); c=json.load(open(CASA+'/tts.json')); s.sr=c['ae']['sample_rate']; k=c['ttl']['chunk_compress_factor']; s.ld=c['ttl']['latent_dim']*k; s.ch=c['ae']['base_chunk_size']*k
        a=np.fromfile(CASA+'/voice.bin','<f4',offset=48); s.TTL=a[:128000].reshape(10,50,256); s.DP=a[128000:129280].reshape(10,8,16)
    def di(s,t,mezcla,vel=1.,semilla=0,pasos=12):
        w=sum(mezcla.values()); ttl,dp=(sum(M[NOMBRES[n]]*(p/w) for n,p in mezcla.items())[None].astype('f4') for M in(s.TTL,s.DP))
        t=re.sub(r'\s+',' ',normalize('NFKD',t.replace('«','"').replace('»','"').replace('…','...'))).strip(); t+='' if t[-1] in '.!?,;:"\')' else '.'; i=s.idx[[ord(c) for c in f'<es>{t}</es>']].astype('i8')[None]; assert (i>=0).all(),('letra que el modelo no conoce',t); m=np.ones((1,1,i.shape[1]),'f4')
        d=float(s.dp.run(None,{'text_ids':i,'style_dp':dp,'text_mask':m})[0].ravel()[0])/vel; e=s.te.run(None,{'text_ids':i,'style_ttl':ttl,'text_mask':m})[0]; n=int(np.ceil(d*s.sr/s.ch)); x=np.random.default_rng(semilla).standard_normal((1,s.ld,n)).astype('f4'); lm=np.ones((1,1,n),'f4')
        for k in range(pasos): x=s.ve.run(None,{'noisy_latent':x,'text_emb':e,'style_ttl':ttl,'text_mask':m,'latent_mask':lm,'current_step':np.array([k],'f4'),'total_step':np.array([pasos],'f4')})[0]
        return s.vo.run(None,{'latent':x})[0].ravel()[:int(d*s.sr)].astype(float)
