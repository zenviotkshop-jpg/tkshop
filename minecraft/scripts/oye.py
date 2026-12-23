#!/usr/bin/env python3
"""Escucha la voz montada con un reconocedor sin conexion y la compara con el guion, frase a frase.
Uso: oye.py <episodio> <carpeta_modelo> [audio]     (audio por defecto: <episodio>/voz.wav)
Alinear NO detecta palabras que faltan; esto si. Un parecido por debajo de ~0,7 hay que mirarlo (las palabras inventadas, como Tuga u Ojeras, no las conoce).
Modelo: pip install pocketsphinx, y de sourceforge.net/projects/cmusphinx (Acoustic and Language Models / Spanish) bajar cmusphinx-es-5.2.tar.gz (descomprimido), es-20k.lm.gz y es.dict."""
import sys,os,json,re,subprocess,unicodedata; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from concurrent.futures import ProcessPoolExecutor; from difflib import SequenceMatcher
EP,D=sys.argv[1],sys.argv[2]; W=sys.argv[3] if len(sys.argv)>3 else f'{EP}/voz.wav'
def oye(tr):
    from pocketsphinx import Decoder
    d=Decoder(hmm=f'{D}/cmusphinx-es-5.2/model_parameters/voxforge_es_sphinx.cd_ptm_4000',lm=f'{D}/es-20k.lm.gz',dict=f'{D}/es.dict',loglevel='FATAL'); o=[]
    for i,t,a,b in tr:
        x=subprocess.check_output(['ffmpeg','-v','error','-i',W,'-af',f'atrim={max(0,a-.12)}:{b+.12},asetpts=PTS-STARTPTS,adelay=250:all=1,apad=pad_dur=0.3','-ac','1','-ar','16000','-f','s16le','-'])
        d.start_utt(); d.process_raw(x,full_utt=True); d.end_utt(); h=d.hyp(); o.append((i,t,h.hypstr if h else ''))
    return o
lim=lambda s:re.sub(r'[^a-z ]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
if __name__=='__main__':
    import alinear as A
    J=json.load(open(W[:-4]+'.json' if os.path.exists(W[:-4]+'.json') else f'{EP}/voz.json')); k=0; T=[]
    for l in A.guion(EP): n=len(l[1].split(' ')); T.append((l[0],l[1],J[k][0],J[k+n-1][1])); k+=n
    q=-(-len(T)//3)
    with ProcessPoolExecutor(3) as ex:
        for r in ex.map(oye,[T[i:i+q] for i in range(0,len(T),q)]):
            for i,t,h in r: p=SequenceMatcher(None,lim(t).replace(' ',''),lim(h).replace(' ','')).ratio(); print(f"{'OJO ' if p<.7 else '    '}{p:.2f} {i}: {lim(t)}  =>  {h}")
