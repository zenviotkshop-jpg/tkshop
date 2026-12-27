#!/usr/bin/env python3
"""Estudia un video de referencia: formato, ritmo de cortes, volumen, palabras por minuto, transcripcion y hojas de fotogramas.
Uso: analiza.py <video> <nombre> [--modelo small|turbo] [--idioma en]
Deja todo en referencias/<nombre>/ (fuera de git: es material de otro canal, se mira y no se copia).
Necesita ffmpeg y pip install -r scripts/requisitos.txt. Si la descarga del modelo falla, HF_HUB_DISABLE_XET=1 ya va puesto."""
import os; os.environ.setdefault('HF_HUB_DISABLE_XET','1')
import sys,re,json,subprocess,argparse,numpy as np
from concurrent.futures import ThreadPoolExecutor
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
MODELOS=dict(small='Systran/faster-whisper-small',turbo='mobiuslabsgmbh/faster-whisper-large-v3-turbo')
def ff(*a): return subprocess.run(['ffmpeg','-hide_banner','-nostats','-y',*a],capture_output=True,text=True,check=True).stderr
def ficha(v):
    j=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration:stream=codec_type,width,height,avg_frame_rate','-of','json',v]))
    s=next((x for x in j['streams'] if x['codec_type']=='video'),None)
    if not s: sys.exit('Ese archivo no tiene imagen: hace falta el video, no solo el audio')
    n,d=map(int,s['avg_frame_rate'].split('/')); return dict(dur=float(j['format']['duration']),ancho=s['width'],alto=s['height'],fps=round(n/d,2) if d else 0,audio=any(x['codec_type']=='audio' for x in j['streams']))
def mira(v,O,F): # todo lo que sale de leer el video, en una sola pasada: cortes, volumen, hoja de los primeros 30 s (los que deciden si la gente se queda) y hoja del video entero
    D=F['dur']; g=f"[0:v]split=3[a][b][c];[a]fps=8,scale=160:-2,scdet=threshold=9,nullsink;[b]trim=0:30,fps={24/min(30,D):.5f},scale=320:-2,tile=6x4[i];[c]fps={48/D:.6f},scale=240:-2,tile=8x6[e]"
    e=ff('-i',v,'-filter_complex',g,'-map','[i]','-frames:v','1',f'{O}/inicio.jpg','-map','[e]','-frames:v','1',f'{O}/entero.jpg',*(['-map','0:a:0','-af','ebur128','-f','null','-'] if F['audio'] else []))
    return [float(x) for x in re.findall(r'lavfi\.scd\.time: ([\d.]+)',e)],float(re.findall(r'I:\s+(-?[\d.]+) LUFS',e)[-1]) if F['audio'] else None
def sonido(v): return np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',v,'-vn','-ac','1','-ar','16000','-f','f32le','-']),np.float32)
def transcribe(v,O,modelo,idioma):
    from faster_whisper import WhisperModel,BatchedInferencePipeline
    m=BatchedInferencePipeline(WhisperModel(MODELOS[modelo],device='cpu',compute_type='int8',cpu_threads=os.cpu_count()))
    seg,i=m.transcribe(sonido(v),language=idioma,batch_size=8,vad_filter=True); S=[(s.start,s.end,s.text.strip()) for s in seg]
    open(f'{O}/transcripcion.txt','w').write('\n'.join(f'[{int(a)//60:02d}:{int(a)%60:02d}] {t}' for a,b,t in S)+'\n'); return S,i.language
def main():
    p=argparse.ArgumentParser(); p.add_argument('video'); p.add_argument('nombre'); p.add_argument('--modelo',choices=MODELOS,default='turbo'); p.add_argument('--idioma'); a=p.parse_args()
    if not re.fullmatch(r'[\w-]+',a.nombre): sys.exit('El nombre, sin espacios ni barras: por ejemplo vida_en_roma')
    if not os.path.isfile(a.video): sys.exit(f'No existe {a.video}')
    O=os.path.normpath(f'{R}/referencias/{a.nombre}'); os.makedirs(O,exist_ok=True); F=ficha(a.video)
    with ThreadPoolExecutor(1) as ex: # el video se mira mientras se transcribe
        m=ex.submit(mira,a.video,O,F); S,idi=transcribe(a.video,O,a.modelo,a.idioma) if F['audio'] else ([],None); C,V=m.result()
    pal=sum(len(t.split()) for *_,t in S); habla=sum(b-a_ for a_,b,_ in S); D=F['dur']; tramo=lambda x,y:sum(x<=t<y for t in C)
    J=dict(**F,cortes=len(C),plano_medio=round(D/(len(C)+1),2),cortes_primeros_30s=tramo(0,30),cortes_por_minuto=[tramo(i*60,i*60+60) for i in range(int(D//60)+1)],lufs=V,idioma=idi,palabras=pal,palabras_por_minuto=round(pal/D*60) if pal else 0,ppm_hablando=round(pal/habla*60) if habla else 0,primeras_palabras=' '.join(t for a_,_,t in S if a_<30))
    json.dump(J,open(f'{O}/ficha.json','w'),ensure_ascii=False,indent=1); print(json.dumps(J,ensure_ascii=False,indent=1)); print('Listo en',O)
if __name__=='__main__': main()
